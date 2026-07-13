import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listProposals = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const { data, error } = await supabase
      .from("proposals")
      .select("*, jobs(title, client_name, score)")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw new Error(error.message);
    return { proposals: data ?? [] };
  });

export const generateProposal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ jobId: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const { data: job, error: jErr } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", data.jobId)
      .single();
    if (jErr || !job) throw new Error("Job not found");

    const { data: settings } = await supabase
      .from("user_settings")
      .select("bio, skills, default_hourly_rate, preferred_model")
      .eq("user_id", userId)
      .maybeSingle();

    const { data: memories } = await supabase
      .from("memory_events")
      .select("content")
      .eq("pinned", true)
      .limit(8);

    const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
    if (!LOVABLE_API_KEY) throw new Error("AI gateway not configured");

    const model = settings?.preferred_model ?? "google/gemini-2.5-flash";
    const ctx = (memories ?? []).map((m, i) => `[${i + 1}] ${m.content}`).join("\n");

    const sys = `You are an elite freelance proposal writer. Write a concise (140-220 words), personalized cover letter. Open with a sharp hook about their problem, show 1-2 concrete proofs, propose a clear next step. No fluff. No "I hope this finds you well".`;
    const user = `JOB\nTitle: ${job.title}\nBudget: ${job.budget_min ?? "?"}-${job.budget_max ?? "?"} ${job.budget_type ?? ""}\nClient: ${job.client_name ?? "?"} (${job.client_country ?? "?"})\nDescription: ${(job.description ?? "").slice(0, 2500)}\n\nMY PROFILE\nBio: ${settings?.bio ?? "Senior full-stack engineer"}\nSkills: ${(settings?.skills ?? []).join(", ") || "React, TypeScript, Node, AI"}\nRate: ${settings?.default_hourly_rate ?? 75}/hr\n\nRAG MEMORY (proven proofs to draw from)\n${ctx || "(none yet)"}\n\nWrite the proposal now.`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: sys },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) throw new Error(`AI error ${res.status}`);
    const json = await res.json();
    const content: string = json.choices?.[0]?.message?.content ?? "";

    const { data: existing } = await supabase
      .from("proposals")
      .select("version")
      .eq("job_id", data.jobId)
      .order("version", { ascending: false })
      .limit(1);
    const nextVersion = (existing?.[0]?.version ?? 0) + 1;

    const { data: proposal, error } = await supabase
      .from("proposals")
      .insert({
        user_id: userId,
        job_id: data.jobId,
        version: nextVersion,
        content,
        model,
        rag_context: (memories ?? []).map((m) => m.content),
        status: "draft",
        bid_amount: job.budget_max ?? job.budget_min ?? null,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);

    await supabase.from("jobs").update({ status: "proposed" }).eq("id", data.jobId);
    return { proposal };
  });

export const updateProposal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        id: z.string().uuid(),
        content: z.string().min(1).max(20000).optional(),
        status: z.enum(["draft", "pending_approval", "approved", "rejected", "submitted"]).optional(),
        bid_amount: z.number().optional(),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { id, ...patch } = data;
    const { data: updated, error } = await supabase
      .from("proposals")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { proposal: updated };
  });

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export const requestApproval = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ proposalId: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    await supabase
      .from("proposals")
      .update({ status: "pending_approval" })
      .eq("id", data.proposalId);
    const { data: appr, error } = await supabase
      .from("approvals")
      .insert({ user_id: userId, proposal_id: data.proposalId, decision: "pending" })
      .select()
      .single();
    if (error) throw new Error(error.message);

    // Fetch details for Telegram message
    const { data: proposal } = await supabase
      .from("proposals")
      .select("content, bid_amount, jobs(title, client_name, source)")
      .eq("id", data.proposalId)
      .single();

    const { data: settings } = await supabase
      .from("user_settings")
      .select("telegram_chat_id")
      .eq("user_id", userId)
      .maybeSingle();

    const apiKey = process.env.TELEGRAM_API_KEY || process.env.TELEGRAM_BOT_TOKEN;
    const chatId = settings?.telegram_chat_id || process.env.TELEGRAM_DEFAULT_CHAT_ID;

    if (apiKey && chatId && proposal) {
      try {
        const text = `<b>⚡ NEW PROPOSAL FOR APPROVAL ⚡</b>\n\n` +
          `<b>Job:</b> ${escapeHtml(proposal.jobs?.title ?? "Untitled")}\n` +
          `<b>Platform:</b> ${escapeHtml(proposal.jobs?.source ?? "unknown")}\n` +
          `<b>Client:</b> ${escapeHtml(proposal.jobs?.client_name ?? "—")}\n` +
          `<b>Bid Amount:</b> ${proposal.bid_amount ?? "—"}\n\n` +
          `<b>Proposal:</b>\n<code>${escapeHtml(proposal.content)}</code>`;

        const isGateway = !!process.env.TELEGRAM_API_KEY && !!process.env.ANTIGRAVITY_LS_ADDRESS;
        const url = isGateway
          ? `http://${process.env.ANTIGRAVITY_LS_ADDRESS}/telegram/sendMessage`
          : `https://api.telegram.org/bot${apiKey}/sendMessage`;

        const headers: Record<string, string> = { "Content-Type": "application/json" };
        if (isGateway && process.env.ANTIGRAVITY_CSRF_TOKEN) {
          headers["X-CSRF-Token"] = process.env.ANTIGRAVITY_CSRF_TOKEN;
        }

        const res = await fetch(url, {
          method: "POST",
          headers,
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: [
                [
                  { text: "✅ Approve", callback_data: `approve:${appr.id}` },
                  { text: "❌ Reject", callback_data: `reject:${appr.id}` }
                ]
              ]
            }
          })
        });

        if (res.ok) {
          const json = await res.json() as { result?: { message_id: number } };
          const messageId = json.result?.message_id;
          if (messageId) {
            await supabase
              .from("approvals")
              .update({ telegram_message_id: String(messageId) })
              .eq("id", appr.id);
          }
        } else {
          console.error("Failed to send Telegram message", await res.text());
        }
      } catch (tgErr) {
        console.error("Error sending Telegram message:", tgErr);
      }
    } else {
      console.log("Telegram notification skipped: not configured.");
    }

    return { approval: appr };
  });

