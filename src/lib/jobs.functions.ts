import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listJobs = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("scanned_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return { jobs: data ?? [] };
  });

export const createJob = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        title: z.string().min(1).max(300),
        description: z.string().max(20000).optional(),
        source: z.string().max(50).default("manual"),
        url: z.string().url().optional(),
        budget_min: z.number().optional(),
        budget_max: z.number().optional(),
        budget_type: z.string().max(20).optional(),
        client_country: z.string().max(80).optional(),
        client_name: z.string().max(120).optional(),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const { data: job, error } = await supabase
      .from("jobs")
      .insert({ ...data, user_id: userId })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { job };
  });

export const scoreJob = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ jobId: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { data: job, error: jErr } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", data.jobId)
      .single();
    if (jErr || !job) throw new Error("Job not found");

    const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
    if (!LOVABLE_API_KEY) throw new Error("AI gateway not configured");

    const prompt = `Score this freelance job from 0-100 based on fit, clarity, budget, and red flags. Reply ONLY with strict JSON: {"score": number, "reasoning": "short string"}.\n\nTitle: ${job.title}\nBudget: ${job.budget_min ?? "?"}-${job.budget_max ?? "?"} ${job.budget_type ?? ""}\nClient: ${job.client_name ?? "?"} (${job.client_country ?? "?"})\nDescription: ${(job.description ?? "").slice(0, 2000)}`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are a freelance opportunity scorer. Reply only with JSON." },
          { role: "user", content: prompt },
        ],
      }),
    });
    if (!res.ok) throw new Error(`AI error ${res.status}`);
    const json = await res.json();
    const text: string = json.choices?.[0]?.message?.content ?? "{}";
    const match = text.match(/\{[\s\S]*\}/);
    const parsed = match ? JSON.parse(match[0]) : { score: 0, reasoning: "no output" };

    const { data: updated, error: uErr } = await supabase
      .from("jobs")
      .update({
        score: parsed.score,
        score_reasoning: parsed.reasoning,
        scored_at: new Date().toISOString(),
        status: "scored",
      })
      .eq("id", data.jobId)
      .select()
      .single();
    if (uErr) throw new Error(uErr.message);
    return { job: updated };
  });

export const updateJobStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        jobId: z.string().uuid(),
        status: z.enum(["new", "scored", "proposed", "approved", "submitted", "won", "lost", "archived"]),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { error } = await supabase.from("jobs").update({ status: data.status }).eq("id", data.jobId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const dashboardStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const since = new Date(Date.now() - 7 * 86400_000).toISOString();
    const [jobsRes, propsRes, apprRes, appsRes] = await Promise.all([
      supabase.from("jobs").select("score, status, scanned_at"),
      supabase.from("proposals").select("status"),
      supabase.from("approvals").select("decision"),
      supabase.from("applications").select("outcome, submitted_at").gte("submitted_at", since),
    ]);
    const jobs = jobsRes.data ?? [];
    const props = propsRes.data ?? [];
    const apps = appsRes.data ?? [];
    const scored = jobs.filter((j) => j.score != null);
    const avgScore = scored.length
      ? Math.round((scored.reduce((a, b) => a + (Number(b.score) || 0), 0) / scored.length) * 10) / 10
      : 0;
    const won = apps.filter((a) => a.outcome === "won").length;
    const submitted = apps.length;
    return {
      scannedToday: jobs.filter(
        (j) => new Date(j.scanned_at).toDateString() === new Date().toDateString(),
      ).length,
      totalJobs: jobs.length,
      avgScore,
      pendingApprovals: (apprRes.data ?? []).filter((a) => a.decision === "pending").length,
      pendingProposals: props.filter((p) => p.status === "pending_approval").length,
      winRate: submitted ? Math.round((won / submitted) * 100) : 0,
      submittedWeek: submitted,
    };
  });

export const seedDemoJobs = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const demo = [
      {
        title: "Build a Next.js dashboard for analytics SaaS",
        description: "Need a senior React engineer to build a polished analytics dashboard with charts, filters, and auth.",
        source: "upwork",
        budget_min: 3000,
        budget_max: 6000,
        budget_type: "fixed",
        client_country: "United States",
        client_name: "Atlas Metrics",
        score: 87,
        score_reasoning: "Clear scope, real budget, US client with 4.9 rating",
        status: "scored" as const,
        scored_at: new Date().toISOString(),
      },
      {
        title: "AI chatbot for e-commerce store (Shopify)",
        description: "Looking for an AI/ML engineer to add an LLM-powered support chatbot.",
        source: "upwork",
        budget_min: 1500,
        budget_max: 3000,
        budget_type: "fixed",
        client_country: "Germany",
        client_name: "Brückenwerk GmbH",
        score: 72,
        score_reasoning: "Decent budget, well-scoped, slight timeline pressure",
        status: "scored" as const,
        scored_at: new Date().toISOString(),
      },
      {
        title: "Fix WordPress site speed urgent $30",
        description: "Need someone today to make my site faster, low budget.",
        source: "freelancer",
        budget_min: 30,
        budget_max: 50,
        budget_type: "fixed",
        client_country: "Pakistan",
        client_name: "—",
        score: 21,
        score_reasoning: "Low budget, urgent, unclear scope — likely red flag",
        status: "scored" as const,
        scored_at: new Date().toISOString(),
      },
      {
        title: "Long-term React Native developer for fintech app",
        description: "Looking for a senior RN dev for a 6-month engagement on a Series A fintech.",
        source: "linkedin",
        budget_min: 60,
        budget_max: 90,
        budget_type: "hourly",
        client_country: "United Kingdom",
        client_name: "Pence Capital",
        score: 92,
        score_reasoning: "Top-tier client, long engagement, strong rate",
        status: "scored" as const,
        scored_at: new Date().toISOString(),
      },
    ];
    const rows = demo.map((d) => ({ ...d, user_id: userId }));
    const { error } = await supabase.from("jobs").insert(rows);
    if (error) throw new Error(error.message);
    return { inserted: rows.length };
  });
