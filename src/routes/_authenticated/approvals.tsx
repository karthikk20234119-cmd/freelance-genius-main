import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Check, X } from "lucide-react";
import { listApprovals, decideApproval } from "@/lib/approvals.functions";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const qo = queryOptions({ queryKey: ["approvals"], queryFn: () => listApprovals(), refetchInterval: 5000 });

export const Route = createFileRoute("/_authenticated/approvals")({
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Page,
  head: () => ({ meta: [{ title: "Approvals — FreelanceClaw" }] }),
});

function Page() {
  const { data } = useSuspenseQuery(qo);
  const qc = useQueryClient();
  const decFn = useServerFn(decideApproval);
  const dec = useMutation({
    mutationFn: (v: { id: string; decision: "approved" | "rejected" }) => decFn({ data: v }),
    onSuccess: () => { toast.success("Decision recorded"); qc.invalidateQueries(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Telegram Approvals" description="Approve or reject AI-generated proposals. Decisions sync to your Telegram bot." icon={CheckCircle2} />
      {data.approvals.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-muted-foreground">No approvals waiting.</div>
      ) : (
        <div className="space-y-3">
          {data.approvals.map((a) => (
            <div key={a.id} className="glass-panel rounded-2xl p-5">
              <header className="mb-2 flex items-start justify-between">
                <div>
                  <h3 className="font-display font-semibold">{a.proposals?.jobs?.title ?? "—"}</h3>
                  <p className="text-xs text-muted-foreground">{a.proposals?.jobs?.client_name ?? "—"} · bid {a.proposals?.bid_amount ?? "—"}</p>
                </div>
                <Badge variant={a.decision === "pending" ? "secondary" : "outline"} className="capitalize">{a.decision}</Badge>
              </header>
              <p className="line-clamp-4 whitespace-pre-wrap text-sm">{a.proposals?.content}</p>
              {a.decision === "pending" && (
                <div className="mt-4 flex gap-2">
                  <Button size="sm" disabled={dec.isPending} onClick={() => dec.mutate({ id: a.id, decision: "approved" })}>
                    <Check className="mr-1 h-4 w-4" /> Approve
                  </Button>
                  <Button size="sm" variant="outline" disabled={dec.isPending} onClick={() => dec.mutate({ id: a.id, decision: "rejected" })}>
                    <X className="mr-1 h-4 w-4" /> Reject
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
