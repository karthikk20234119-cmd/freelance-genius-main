import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Settings as Cog, Save } from "lucide-react";
import { getSettings, updateSettings } from "@/lib/settings.functions";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const qo = queryOptions({ queryKey: ["settings"], queryFn: () => getSettings() });

export const Route = createFileRoute("/_authenticated/settings")({
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Page,
  head: () => ({ meta: [{ title: "Settings — FreelanceClaw" }] }),
});

function Page() {
  const { data } = useSuspenseQuery(qo);
  const upd = useServerFn(updateSettings);
  const [form, setForm] = useState({
    bio: "", skills: "", default_hourly_rate: 75, telegram_chat_id: "", daily_submit_limit: 15, preferred_model: "google/gemini-2.5-flash",
  });
  useEffect(() => {
    if (data.settings) setForm({
      bio: data.settings.bio ?? "",
      skills: (data.settings.skills ?? []).join(", "),
      default_hourly_rate: Number(data.settings.default_hourly_rate ?? 75),
      telegram_chat_id: data.settings.telegram_chat_id ?? "",
      daily_submit_limit: data.settings.daily_submit_limit ?? 15,
      preferred_model: data.settings.preferred_model ?? "google/gemini-2.5-flash",
    });
  }, [data.settings]);

  const save = useMutation({
    mutationFn: () => upd({ data: {
      bio: form.bio, skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      default_hourly_rate: Number(form.default_hourly_rate), telegram_chat_id: form.telegram_chat_id || null,
      daily_submit_limit: Number(form.daily_submit_limit), preferred_model: form.preferred_model,
    } }),
    onSuccess: () => toast.success("Saved"),
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Profile, AI model, Telegram approval, and worker integration." icon={Cog} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold">Profile</h2>
          <p className="text-sm text-muted-foreground">Used to personalize generated proposals.</p>
          <div className="mt-4 space-y-3">
            <div><Label>Bio</Label><Textarea rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Senior full-stack engineer..." /></div>
            <div><Label>Skills (comma-separated)</Label><Input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="React, TypeScript, AI" /></div>
            <div><Label>Default hourly rate (USD)</Label><Input type="number" value={form.default_hourly_rate} onChange={(e) => setForm({ ...form, default_hourly_rate: Number(e.target.value) })} /></div>
          </div>
        </section>

        <section className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold">Automation</h2>
          <div className="mt-4 space-y-3">
            <div><Label>Preferred AI model</Label><Input value={form.preferred_model} onChange={(e) => setForm({ ...form, preferred_model: e.target.value })} /></div>
            <div><Label>Daily submit limit</Label><Input type="number" value={form.daily_submit_limit} onChange={(e) => setForm({ ...form, daily_submit_limit: Number(e.target.value) })} /></div>
            <div><Label>Telegram chat ID</Label><Input value={form.telegram_chat_id} onChange={(e) => setForm({ ...form, telegram_chat_id: e.target.value })} placeholder="123456789" /></div>
          </div>
        </section>

        <section className="glass-panel rounded-2xl p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold">Python worker integration</h2>
          <p className="text-sm text-muted-foreground">Your external worker POSTs scraped jobs to FreelanceClaw and polls approved submissions.</p>
          <div className="mt-4 space-y-2 rounded-xl bg-secondary/50 p-4 font-mono text-xs">
            <div><span className="text-muted-foreground">POST</span> /api/public/worker/jobs — push scraped jobs (HMAC-signed)</div>
            <div><span className="text-muted-foreground">GET</span>  /api/public/worker/queue — poll approved proposals</div>
            <div><span className="text-muted-foreground">POST</span> /api/public/worker/responses — report submission outcomes</div>
            <div><span className="text-muted-foreground">POST</span> /api/public/telegram/webhook — Telegram callback</div>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Set <code>WORKER_HMAC_SECRET</code> on both sides and sign each request body with <code>HMAC-SHA256</code> in the <code>X-Worker-Signature</code> header.</p>
        </section>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => save.mutate()} disabled={save.isPending}><Save className="mr-2 h-4 w-4" /> Save settings</Button>
      </div>
    </div>
  );
}
