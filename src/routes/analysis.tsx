import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageShell } from "@/components/PageShell";
import { Markdown } from "@/components/Markdown";
import { analyzeIntelligence } from "@/lib/ai.functions";
import { Sparkles, Loader2 } from "lucide-react";

export const Route = createFileRoute("/analysis")({
  head: () => ({
    meta: [
      { title: "AI Analysis — SENTINEL" },
      { name: "description", content: "ICD-203 grade structured analysis: paste raw text or a report and get key judgments, alternative hypotheses and intelligence gaps." },
    ],
  }),
  component: AnalysisPage,
});

function AnalysisPage() {
  const run = useServerFn(analyzeIntelligence);
  const [text, setText] = useState("");
  const [q, setQ] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function go() {
    setBusy(true); setErr(null); setResult(null);
    try {
      const r = await run({ data: { text, question: q || undefined } });
      setResult(r.analysis);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <PageShell
      eyebrow="DIRECTORATE OF ANALYSIS"
      title="Structured Analysis"
      description="Paste raw reporting, news article, transcript or document. The model applies ICD-203 standards: BLUF, key judgments with confidence, alternative hypotheses, gaps, and recommended collection."
      classification="UNCLASSIFIED // FOR ANALYSIS"
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="block font-mono text-xs">
            <span className="text-muted-foreground">RAW MATERIAL ({text.length}/20000)</span>
            <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, 20000))} rows={14}
              placeholder="Paste article, transcript, intercept, OSINT thread, or report excerpt…"
              className="mt-1 w-full bg-card border hairline px-3 py-2 outline-none focus:border-terminal text-sm" />
          </label>
          <label className="block font-mono text-xs">
            <span className="text-muted-foreground">FOCUS QUESTION (optional)</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. What is X actor's most likely next move?"
              className="mt-1 w-full bg-card border hairline px-3 py-2 outline-none focus:border-terminal text-sm" />
          </label>
          <button onClick={go} disabled={busy || text.length < 20} className="inline-flex items-center gap-2 bg-terminal text-primary-foreground px-4 py-2 rounded-sm hover:opacity-90 disabled:opacity-50 font-mono text-xs">
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            {busy ? "ANALYZING…" : "► RUN ANALYSIS"}
          </button>
          {err && <div className="text-classified font-mono text-xs border hairline p-2">{err}</div>}
        </div>
        <div className="border hairline rounded-sm bg-card p-5 min-h-[400px]">
          <div className="font-mono text-[10px] text-amber border-b hairline pb-2 mb-3">ANALYTIC PRODUCT // ICD-203</div>
          {!result && !busy && <div className="text-muted-foreground text-sm">Awaiting input…</div>}
          {busy && <div className="text-muted-foreground font-mono text-xs flex items-center gap-2"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Reasoning…</div>}
          {result && <Markdown text={result} />}
        </div>
      </div>
    </PageShell>
  );
}
