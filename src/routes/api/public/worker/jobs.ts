import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const jobSchema = z.object({
  user_id: z.string().uuid(),
  source: z.string().min(1).max(50),
  source_job_id: z.string().max(200).optional(),
  url: z.string().url().optional(),
  title: z.string().min(1).max(300),
  description: z.string().max(20000).optional(),
  budget_min: z.number().optional(),
  budget_max: z.number().optional(),
  budget_type: z.string().max(20).optional(),
  client_country: z.string().max(80).optional(),
  client_name: z.string().max(120).optional(),
  client_meta: z.any().optional(),
});

function verify(sig: string | null, body: string): boolean {
  const secret = process.env.WORKER_HMAC_SECRET;
  if (!secret || !sig) return false;
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const Route = createFileRoute("/api/public/worker/jobs")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.text();
        if (!verify(request.headers.get("x-worker-signature"), body)) {
          return new Response("Invalid signature", { status: 401 });
        }
        const payload = z.object({ jobs: z.array(jobSchema).max(200) }).parse(JSON.parse(body));
        const { error } = await supabaseAdmin.from("jobs").insert(payload.jobs);
        if (error) return new Response(error.message, { status: 500 });
        return Response.json({ ok: true, inserted: payload.jobs.length });
      },
    },
  },
});
