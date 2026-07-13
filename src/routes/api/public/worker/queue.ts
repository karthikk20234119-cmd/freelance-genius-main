import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

function verify(sig: string | null, body: string): boolean {
  const secret = process.env.WORKER_HMAC_SECRET;
  if (!secret || !sig) return false;
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const Route = createFileRoute("/api/public/worker/queue")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.text();
        if (!verify(request.headers.get("x-worker-signature"), body)) {
          return new Response("Invalid signature", { status: 401 });
        }
        const { data, error } = await supabaseAdmin
          .from("proposals")
          .select("id, user_id, job_id, content, bid_amount, jobs(url, title)")
          .eq("status", "approved")
          .limit(20);
        if (error) return new Response(error.message, { status: 500 });
        return Response.json({ items: data ?? [] });
      },
    },
  },
});
