import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PenLine, Send } from "lucide-react";
import { listProposals, requestApproval } from "@/lib/proposals.functions";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const qo = queryOptions({ queryKey: ["proposals"], queryFn: () => listProposals() });

export const Route = createFileRoute("/_authenticated/proposals")({
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Page,
  head: () => ({ meta: [{ title: "Proposals — FreelanceClaw" }] }),
});

function Page() {
  const { data } = useSuspenseQuery(qo);
  const qc = useQueryClient();
  const reqFn = useServerFn(requestApproval);
  const req = useMutation({
    mutationFn: (proposalId: string) => reqFn({ data: { proposalId } }),
    onSuccess: () => { toast.success("Sent for approval"); qc.invalidateQueries(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });

  return (
    <div className="space-y-6">
      <PageHeader title="AI Proposal Writer" description="Generated proposals with RAG-injected proof points." icon={PenLine} />
      {data.proposals.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-muted-foreground">
          No proposals yet — open the Job Hunter and click <b>Draft</b> on a job.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.proposals.map((p) => (
            <article key={p.id} className="glass-panel flex flex-col rounded-2xl p-5">
              <header className="mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-semibold">{p.jobs?.title ?? "Untitled job"}</h3>
                  <p className="text-xs text-muted-foreground">{p.jobs?.client_name ?? "—"} · v{p.version} · {p.model}</p>
                </div>
                <Badge variant="outline" className="capitalize">{p.status.replace("_", " ")}</Badge>
              </header>
              <p className="line-clamp-6 whitespace-pre-wrap text-sm text-foreground/90">{p.content}</p>
              <footer className="mt-4 flex items-center justify-between">
                <span className="num text-xs text-muted-foreground">Bid: {p.bid_amount ?? "—"}</span>
                {p.status === "draft" && (
                  <Button size="sm" disabled={req.isPending} onClick={() => req.mutate(p.id)}>
                    <Send className="mr-2 h-3 w-3" /> Request approval
                  </Button>
                )}
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
