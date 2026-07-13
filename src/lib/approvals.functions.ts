import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listApprovals = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const { data, error } = await supabase
      .from("approvals")
      .select("*, proposals(content, bid_amount, jobs(title, client_name))")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw new Error(error.message);
    return { approvals: data ?? [] };
  });

export const decideApproval = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z.object({ id: z.string().uuid(), decision: z.enum(["approved", "rejected"]) }).parse(d),
  )
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { data: appr, error } = await supabase
      .from("approvals")
      .update({ decision: data.decision, decided_at: new Date().toISOString() })
      .eq("id", data.id)
      .select("*, proposals(id, job_id)")
      .single();
    if (error) throw new Error(error.message);
    if (appr?.proposals) {
      await supabase
        .from("proposals")
        .update({ status: data.decision === "approved" ? "approved" : "rejected" })
        .eq("id", appr.proposals.id);
      if (data.decision === "approved") {
        await supabase.from("jobs").update({ status: "approved" }).eq("id", appr.proposals.job_id);
      }
    }
    return { ok: true };
  });
