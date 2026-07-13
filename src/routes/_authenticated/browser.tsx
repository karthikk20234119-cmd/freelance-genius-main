import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { MousePointerClick } from "lucide-react";
import { listApplications } from "@/lib/modules.functions";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const qo = queryOptions({
  queryKey: ["applications-browser"],
  queryFn: () => listApplications(),
  refetchInterval: 8000,
});

export const Route = createFileRoute("/_authenticated/browser")({
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Page,
  head: () => ({ meta: [{ title: "Browser Submit — FreelanceClaw" }] }),
});

function Page() {
  const { data } = useSuspenseQuery(qo);
  const rows = data.applications;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Browser Submission Engine"
        description="Live status of headed-browser submissions powered by your Python worker."
        icon={MousePointerClick}
      />
      {rows.length === 0 ? (
        <EmptyState
          icon={MousePointerClick}
          title="Worker idle"
          description="Approved proposals get pushed to your Python worker via /api/public/worker/queue and appear here once submitted."
        />
      ) : (
        <div className="glass-panel overflow-hidden rounded-2xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Response</TableHead>
                <TableHead>Outcome</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="max-w-sm truncate">{r.jobs?.title ?? "—"}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {r.submitted_at ? new Date(r.submitted_at).toLocaleString() : "queued"}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {r.response_at ? new Date(r.response_at).toLocaleString() : "—"}
                  </TableCell>
                  <TableCell>
                    <Badge variant={r.outcome === "won" ? "default" : "outline"} className="capitalize">
                      {r.outcome ?? (r.submitted_at ? "awaiting reply" : "queued")}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
