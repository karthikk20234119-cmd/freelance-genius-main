import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Plus } from "lucide-react";
import { listLeads, listOutreach, createLead } from "@/lib/modules.functions";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const leadsQO = queryOptions({ queryKey: ["leads"], queryFn: () => listLeads() });
const outreachQO = queryOptions({ queryKey: ["outreach"], queryFn: () => listOutreach() });

export const Route = createFileRoute("/_authenticated/outreach")({
  loader: ({ context }) => {
    void context.queryClient.ensureQueryData(leadsQO);
    void context.queryClient.ensureQueryData(outreachQO);
  },
  component: Page,
  head: () => ({ meta: [{ title: "Outreach — FreelanceClaw" }] }),
});

function Page() {
  const { data: leads } = useSuspenseQuery(leadsQO);
  const { data: out } = useSuspenseQuery(outreachQO);
  const qc = useQueryClient();
  const [form, setForm] = useState({ name: "", contact: "", channel: "whatsapp" });

  const createFn = useServerFn(createLead);
  const create = useMutation({
    mutationFn: () => createFn({ data: form }),
    onSuccess: () => {
      toast.success("Lead added");
      setForm({ name: "", contact: "", channel: "whatsapp" });
      qc.invalidateQueries({ queryKey: ["leads"] });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="WhatsApp Outreach"
        description="Direct outbound to qualified leads. Worker dispatches via Evolution API."
        icon={MessageSquare}
      />

      <div className="glass-panel rounded-2xl p-5">
        <h2 className="mb-3 font-display font-semibold">Quick add lead</h2>
        <div className="flex flex-wrap gap-2">
          <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="max-w-[200px]" />
          <Input placeholder="Phone / handle" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="max-w-[200px]" />
          <Input placeholder="Channel" value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })} className="max-w-[140px]" />
          <Button disabled={!form.name || create.isPending} onClick={() => create.mutate()}>
            <Plus className="mr-2 h-4 w-4" /> Add
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="glass-panel rounded-2xl p-5">
          <h2 className="mb-3 font-display font-semibold">Leads ({leads.leads.length})</h2>
          {leads.leads.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">No leads yet.</p>
          ) : (
            <ul className="divide-y divide-border/60">
              {leads.leads.map((l) => (
                <li key={l.id} className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{l.name}</p>
                    <p className="text-xs text-muted-foreground">{l.contact ?? "—"} · {l.channel}</p>
                  </div>
                  <Badge variant="outline" className="capitalize">{l.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass-panel rounded-2xl p-5">
          <h2 className="mb-3 font-display font-semibold">Recent messages ({out.outreach.length})</h2>
          {out.outreach.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">No outreach logged yet.</p>
          ) : (
            <ul className="space-y-2">
              {out.outreach.slice(0, 12).map((o) => (
                <li key={o.id} className="rounded-xl bg-secondary/40 p-3 text-sm">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{o.leads?.name ?? "—"} · {o.channel}</span>
                    <Badge variant="outline" className="capitalize">{o.direction}</Badge>
                  </div>
                  <p className="mt-1 line-clamp-2">{o.message}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
