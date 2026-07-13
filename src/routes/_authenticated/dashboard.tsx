import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, Radar, Sparkles, CheckCircle2, TrendingUp, Plus } from "lucide-react";
import { dashboardStats, listJobs, seedDemoJobs } from "@/lib/jobs.functions";
import { PageHeader } from "@/components/layout/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const statsQO = queryOptions({ queryKey: ["dashboard-stats"], queryFn: () => dashboardStats() });
const jobsQO = queryOptions({ queryKey: ["jobs-recent"], queryFn: () => listJobs() });

export const Route = createFileRoute("/_authenticated/dashboard")({
  loader: ({ context }) => {
    void context.queryClient.ensureQueryData(statsQO);
    void context.queryClient.ensureQueryData(jobsQO);
  },
  component: Dashboard,
  head: () => ({ meta: [{ title: "Dashboard — FreelanceClaw" }] }),
});

function Dashboard() {
  const { data: stats } = useSuspenseQuery(statsQO);
  const { data: jobsData } = useSuspenseQuery(jobsQO);
  const router = useRouter();
  const qc = useQueryClient();
  const seedFn = useServerFn(seedDemoJobs);
  const seed = useMutation({
    mutationFn: () => seedFn(),
    onSuccess: () => {
      toast.success("Seeded demo jobs");
      qc.invalidateQueries();
      router.invalidate();
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });

  const recent = jobsData.jobs.slice(0, 6);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Operator cockpit"
        description="Live pipeline of scanned jobs, AI-scored opportunities, and pending approvals."
        icon={LayoutDashboard}
        action={
          <Button onClick={() => seed.mutate()} disabled={seed.isPending} variant="outline">
            <Plus className="mr-2 h-4 w-4" /> Seed demo data
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Scanned today" value={stats.scannedToday} icon={Radar} delta={`${stats.totalJobs} total`} />
        <KpiCard label="Avg job score" value={stats.avgScore} icon={Sparkles} trend={stats.avgScore > 60 ? "up" : "flat"} delta={stats.avgScore > 60 ? "good" : "review filters"} />
        <KpiCard label="Pending approvals" value={stats.pendingApprovals} icon={CheckCircle2} delta={`${stats.pendingProposals} drafts`} />
        <KpiCard label="Win rate (7d)" value={`${stats.winRate}%`} icon={TrendingUp} trend={stats.winRate > 20 ? "up" : "flat"} delta={`${stats.submittedWeek} submitted`} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="glass-panel rounded-2xl p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent jobs</h2>
            <Button variant="ghost" size="sm" onClick={() => router.navigate({ to: "/jobs" })}>View all</Button>
          </div>
          {recent.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">
              No jobs yet. Connect a worker or seed demo data to get started.
            </p>
          ) : (
            <div className="divide-y divide-border/60">
              {recent.map((j) => (
                <div key={j.id} className="flex items-start justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{j.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {j.client_name ?? "—"} · {j.client_country ?? "—"} · {j.source}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {j.score != null && (
                      <Badge variant={Number(j.score) >= 70 ? "default" : "secondary"} className="num">
                        {Math.round(Number(j.score))}
                      </Badge>
                    )}
                    <Badge variant="outline" className="capitalize">{j.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <h2 className="font-display text-lg font-semibold">Pipeline this week</h2>
          <p className="mt-1 text-xs text-muted-foreground">Submissions, approvals, and wins.</p>
          <div className="mt-5 space-y-3">
            {[
              { label: "Submitted", value: stats.submittedWeek, color: "from-primary to-accent" },
              { label: "Approved", value: stats.pendingApprovals, color: "from-accent to-cyan-glow" },
              { label: "Win rate", value: `${stats.winRate}%`, color: "from-iris to-lavender" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between rounded-xl bg-secondary/40 p-3">
                <span className="text-sm text-muted-foreground">{row.label}</span>
                <span className={`num font-display text-lg font-semibold bg-gradient-to-r ${row.color} bg-clip-text text-transparent`}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
