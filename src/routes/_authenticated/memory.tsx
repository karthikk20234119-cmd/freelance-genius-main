import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Database, Pin, PinOff, Plus, Trash2 } from "lucide-react";
import { listMemory, addMemory, toggleMemoryPin, deleteMemory } from "@/lib/modules.functions";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const qo = queryOptions({ queryKey: ["memory"], queryFn: () => listMemory() });

export const Route = createFileRoute("/_authenticated/memory")({
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Page,
  head: () => ({ meta: [{ title: "Memory — FreelanceClaw" }] }),
});

function Page() {
  const { data } = useSuspenseQuery(qo);
  const qc = useQueryClient();
  const [kind, setKind] = useState("proof");
  const [content, setContent] = useState("");

  const addFn = useServerFn(addMemory);
  const pinFn = useServerFn(toggleMemoryPin);
  const delFn = useServerFn(deleteMemory);
  const inv = () => qc.invalidateQueries({ queryKey: ["memory"] });

  const add = useMutation({
    mutationFn: () => addFn({ data: { kind, content, pinned: true } }),
    onSuccess: () => { setContent(""); toast.success("Saved"); inv(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });
  const pin = useMutation({
    mutationFn: (v: { id: string; pinned: boolean }) => pinFn({ data: v }),
    onSuccess: inv,
  });
  const del = useMutation({
    mutationFn: (id: string) => delFn({ data: { id } }),
    onSuccess: () => { toast.success("Deleted"); inv(); },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="RAG Memory Engine"
        description="Pinned proofs, case studies, and tone snippets that get injected into proposals."
        icon={Database}
      />
      <div className="glass-panel space-y-3 rounded-2xl p-5">
        <div className="flex gap-2">
          <Input value={kind} onChange={(e) => setKind(e.target.value)} placeholder="kind (proof, tone, casestudy)" className="max-w-xs" />
        </div>
        <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Paste a proof, case study, or signature line…" rows={3} />
        <div className="flex justify-end">
          <Button disabled={!content || add.isPending} onClick={() => add.mutate()}>
            <Plus className="mr-2 h-4 w-4" /> Add to memory
          </Button>
        </div>
      </div>

      {data.memory.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">No memory yet — add your first proof above.</p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {data.memory.map((m) => (
            <article key={m.id} className="glass-panel space-y-2 rounded-2xl p-4">
              <header className="flex items-center justify-between">
                <Badge variant="outline" className="capitalize">{m.kind}</Badge>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => pin.mutate({ id: m.id, pinned: !m.pinned })}>
                    {m.pinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => del.mutate(m.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </header>
              <p className="whitespace-pre-wrap text-sm">{m.content}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
