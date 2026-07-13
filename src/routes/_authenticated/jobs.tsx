import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Radar, Sparkles, PenLine } from "lucide-react";
import { listJobs, scoreJob } from "@/lib/jobs.functions";
import { generateProposal } from "@/lib/proposals.functions";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const jobsQO = queryOptions({ queryKey: ["jobs"], queryFn: () => listJobs() });

export const Route = createFileRoute("/_authenticated/jobs")({
  loader: ({ context }) => context.queryClient.ensureQueryData(jobsQO),
  component: JobsPage,
  head: () => ({ meta: [{ title: "Job Hunter — FreelanceClaw" }] }),
});

function JobsPage() {
  const { data } = useSuspenseQuery(jobsQO);
  const qc = useQueryClient();
  const router = useRouter();
  const scoreFn = useServerFn(scoreJob);
  const genFn = useServerFn(generateProposal);

  const score = useMutation({
    mutationFn: (jobId: string) => scoreFn({ data: { jobId } }),
    onSuccess: () => { toast.success("Job scored"); qc.invalidateQueries({ queryKey: ["jobs"] }); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });
  const generate = useMutation({
    mutationFn: (jobId: string) => genFn({ data: { jobId } }),
    onSuccess: () => { toast.success("Proposal generated"); router.navigate({ to: "/proposals" }); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Job Hunter" description="Scanned opportunities across all configured sources." icon={Radar} />
      <div className="glass-panel overflow-hidden rounded-2xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.jobs.length === 0 && (
              <TableRow><TableCell colSpan={6} className="py-10 text-center text-muted-foreground">No jobs yet — seed demo data from the dashboard or wire up your Python worker.</TableCell></TableRow>
            )}
            {data.jobs.map((j) => (
              <TableRow key={j.id}>
                <TableCell className="max-w-xs">
                  <p className="truncate font-medium">{j.title}</p>
                  <p className="text-xs text-muted-foreground">{j.source}</p>
                </TableCell>
                <TableCell className="text-sm">{j.client_name ?? "—"}<br/><span className="text-xs text-muted-foreground">{j.client_country ?? ""}</span></TableCell>
                <TableCell className="num text-sm">{j.budget_min ?? "?"}–{j.budget_max ?? "?"} <span className="text-xs text-muted-foreground">{j.budget_type ?? ""}</span></TableCell>
                <TableCell>
                  {j.score != null ? (
                    <Badge variant={Number(j.score) >= 70 ? "default" : "secondary"} className="num">{Math.round(Number(j.score))}</Badge>
                  ) : <span className="text-xs text-muted-foreground">—</span>}
                </TableCell>
                <TableCell><Badge variant="outline" className="capitalize">{j.status}</Badge></TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="ghost" disabled={score.isPending} onClick={() => score.mutate(j.id)}>
                    <Sparkles className="mr-1 h-3 w-3" /> Score
                  </Button>
                  <Button size="sm" variant="ghost" disabled={generate.isPending} onClick={() => generate.mutate(j.id)}>
                    <PenLine className="mr-1 h-3 w-3" /> Draft
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
