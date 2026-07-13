import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { BarChart3 } from "lucide-react";
import { analyticsSummary } from "@/lib/modules.functions";
import { PageHeader } from "@/components/layout/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";

const qo = queryOptions({ queryKey: ["analytics"], queryFn: () => analyticsSummary() });

export const Route = createFileRoute("/_authenticated/analytics")({
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Page,
  head: () => ({ meta: [{ title: "Analytics — FreelanceClaw" }] }),
});

function Page() {
  const { data } = useSuspenseQuery(qo);
  const t = data.totals;
  const sources = Object.entries(data.bySource);
  const maxCount = Math.max(1, ...sources.map(([, v]) => v.count));

  return (
    <div className="space-y-6">
      <PageHeader title="Weekly Analytics" description="Win rate, ROI per platform, and proposal-quality trend." icon={BarChart3} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <KpiCard label="Jobs" value={t.jobs} icon={BarChart3} />
        <KpiCard label="Proposals" value={t.proposals} icon={BarChart3} />
        <KpiCard label="Applications" value={t.applications} icon={BarChart3} />
        <KpiCard label="Win rate" value={`${t.winRate}%`} icon={BarChart3} trend={t.winRate > 20 ? "up" : "flat"} />
      </div>

      <div className="glass-panel rounded-2xl p-5">
        <h2 className="mb-4 font-display font-semibold">Jobs by source</h2>
        {sources.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">No data yet — scan or seed jobs to populate.</p>
        ) : (
          <div className="space-y-3">
            {sources.map(([src, v]) => (
              <div key={src}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="capitalize">{src}</span>
                  <span className="num text-xs text-muted-foreground">
                    {v.count} jobs · avg score {v.avgScore}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary/60">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${(v.count / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
