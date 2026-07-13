import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Brain } from "lucide-react";
import { listApplications } from "@/lib/modules.functions";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Badge } from "@/components/ui/badge";

const qo = queryOptions({ queryKey: ["applications"], queryFn: () => listApplications() });

export const Route = createFileRoute("/_authenticated/ace")({
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Page,
  head: () => ({ meta: [{ title: "ACE — FreelanceClaw" }] }),
});

function Page() {
  const { data } = useSuspenseQuery(qo);
  const apps = data.applications;
  const won = apps.filter((a) => a.outcome === "won").length;
  const lost = apps.filter((a) => a.outcome === "lost").length;
  const pending = apps.length - won - lost;

  return (
    <div className="space-y-6">
      <PageHeader
        title="ACE Reflection Engine"
        description="Self-improving feedback loop that learns from won/lost proposals."
        icon={Brain}
      />
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Won", value: won, tone: "text-emerald-600" },
          { label: "Lost", value: lost, tone: "text-rose-600" },
          { label: "In flight", value: pending, tone: "text-foreground" },
        ].map((s) => (
          <div key={s.label} className="glass-panel rounded-2xl p-5">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={`num font-display text-3xl font-semibold ${s.tone}`}>{s.value}</p>
          </div>
        ))}
      </div>
      {apps.length === 0 ? (
        <EmptyState
          icon={Brain}
          title="Reflection coming online"
          description="ACE analyzes your submitted proposals once you've shipped some applications."
        />
      ) : (
        <div className="glass-panel divide-y divide-border/60 rounded-2xl">
          {apps.map((a) => (
            <div key={a.id} className="flex items-start justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="truncate font-medium">{a.jobs?.title ?? "—"}</p>
                <p className="text-xs text-muted-foreground">
                  {a.jobs?.client_name ?? "—"} · v{a.proposals?.version ?? "—"} · score {a.jobs?.score ?? "—"}
                </p>
              </div>
              <Badge variant={a.outcome === "won" ? "default" : "outline"} className="capitalize">
                {a.outcome ?? "pending"}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
