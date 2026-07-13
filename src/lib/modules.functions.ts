import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// ========== ACE: reflections derived from applications ==========
export const listApplications = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const { data, error } = await supabase
      .from("applications")
      .select("*, jobs(title, client_name, score), proposals(content, version)")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw new Error(error.message);
    return { applications: data ?? [] };
  });

// ========== Memory ==========
export const listMemory = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("memory_events")
      .select("*")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return { memory: data ?? [] };
  });

export const addMemory = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        kind: z.string().min(1).max(40),
        content: z.string().min(1).max(8000),
        pinned: z.boolean().optional(),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("memory_events")
      .insert({ ...data, user_id: context.userId });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const toggleMemoryPin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), pinned: z.boolean() }).parse(d))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("memory_events")
      .update({ pinned: data.pinned })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteMemory = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("memory_events").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ========== Clients ==========
export const listClients = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return { clients: data ?? [] };
  });

export const createClient = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        name: z.string().min(1).max(200),
        company: z.string().max(200).optional(),
        email: z.string().email().optional(),
        phone: z.string().max(60).optional(),
        source: z.string().max(50).optional(),
        notes: z.string().max(4000).optional(),
        lifetime_value: z.number().optional(),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("clients")
      .insert({ ...data, user_id: context.userId });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ========== Leads + Outreach ==========
export const listLeads = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return { leads: data ?? [] };
  });

export const listOutreach = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("outreach_logs")
      .select("*, leads(name, channel)")
      .order("sent_at", { ascending: false })
      .limit(100);
    if (error) throw new Error(error.message);
    return { outreach: data ?? [] };
  });

export const createLead = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        name: z.string().min(1).max(200),
        contact: z.string().max(200).optional(),
        channel: z.string().max(40).optional(),
        notes: z.string().max(4000).optional(),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("leads")
      .insert({ ...data, user_id: context.userId, channel: data.channel ?? "whatsapp" });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ========== Analytics ==========
export const analyticsSummary = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const [jobs, props, apps] = await Promise.all([
      supabase.from("jobs").select("source, score, status, scanned_at"),
      supabase.from("proposals").select("status, created_at"),
      supabase.from("applications").select("outcome, submitted_at"),
    ]);
    const j = jobs.data ?? [];
    const p = props.data ?? [];
    const a = apps.data ?? [];
    const bySource: Record<string, { count: number; avgScore: number }> = {};
    for (const row of j) {
      const k = row.source ?? "unknown";
      bySource[k] ??= { count: 0, avgScore: 0 };
      bySource[k].count += 1;
      if (row.score != null) bySource[k].avgScore += Number(row.score);
    }
    for (const k of Object.keys(bySource)) {
      bySource[k].avgScore = Math.round((bySource[k].avgScore / Math.max(1, bySource[k].count)) * 10) / 10;
    }
    const won = a.filter((x) => x.outcome === "won").length;
    const lost = a.filter((x) => x.outcome === "lost").length;
    return {
      totals: {
        jobs: j.length,
        proposals: p.length,
        applications: a.length,
        won,
        lost,
        winRate: a.length ? Math.round((won / a.length) * 100) : 0,
      },
      bySource,
    };
  });
