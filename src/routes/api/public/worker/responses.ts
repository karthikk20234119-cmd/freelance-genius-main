import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

function verify(sig: string | null, body: string): boolean {
  const secret = process.env.WORKER_HMAC_SECRET;
  if (!secret || !sig) return false;
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const schema = z.object({
  proposal_id: z.string().uuid(),
  job_id: z.string().uuid(),
  user_id: z.string().uuid(),
  outcome: z.enum(["submitted", "failed", "won", "lost"]),
  notes: z.string().max(2000).optional(),
});

export const Route = createFileRoute("/api/public/worker/responses")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.text();
        if (!verify(request.headers.get("x-worker-signature"), body)) {
          return new Response("Invalid signature", { status: 401 });
        }
        const data = schema.parse(JSON.parse(body));
        const submittedAt = new Date().toISOString();
        await supabaseAdmin.from("applications").insert({
          user_id: data.user_id,
          job_id: data.job_id,
          proposal_id: data.proposal_id,
          submitted_at: submittedAt,
          outcome: data.outcome,
          notes: data.notes,
        });
        if (data.outcome === "submitted") {
          await supabaseAdmin.from("proposals").update({ status: "submitted" }).eq("id", data.proposal_id);
          await supabaseAdmin.from("jobs").update({ status: "submitted" }).eq("id", data.job_id);
        } else if (data.outcome === "won" || data.outcome === "lost") {
          await supabaseAdmin.from("jobs").update({ status: data.outcome }).eq("id", data.job_id);
        }
        return Response.json({ ok: true });
      },
    },
  },
});
