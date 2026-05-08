import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { ClientTime } from "@/components/ClientTime";
import { Markdown } from "@/components/Markdown";
import { getIntelNews } from "@/lib/news.functions";
import { generateDailyBrief } from "@/lib/ai.functions";
import { ExternalLink, Loader2, Sparkles, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "Daily Intelligence — SENTINEL" },
      { name: "description", content: "Live aggregated intelligence, military, cyber & geopolitical news with AI-generated daily brief." },
    ],
  }),
  component: NewsPage,
});

const CATS = [
  { id: "all", label: "ALL" },
  { id: "intel", label: "INTEL" },
  { id: "military", label: "MILITARY" },
  { id: "cyber", label: "CYBER" },
  { id: "geo", label: "GEO" },
  { id: "osint", label: "OSINT" },
];

function NewsPage() {
  const fetchNews = useServerFn(getIntelNews);
  const generate = useServerFn(generateDailyBrief);
  const [cat, setCat] = useState("all");
  const [brief, setBrief] = useState<string | null>(null);
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefErr, setBriefErr] = useState<string | null>(null);

  const { data: items = [], isLoading, refetch, isFetching } = useQuery({
    queryKey: ["news"],
    queryFn: () => fetchNews(),
    staleTime: 5 * 60_000,
  });

  const filtered = useMemo(() => cat === "all" ? items : items.filter((i) => i.category === cat), [items, cat]);

  async function makeBrief() {
    setBriefBusy(true); setBriefErr(null);
    try {
      const heads = items.slice(0, 30).map((i) => `[${i.category.toUpperCase()}] ${i.title} — ${i.source}`);
      const r = await generate({ data: { headlines: heads } });
      setBrief(r.brief);
    } catch (e) { setBriefErr((e as Error).message); }
    finally { setBriefBusy(false); }
  }

  return (
    <PageShell
      eyebrow="DIRECTORATE OF CURRENT INTELLIGENCE"
      title="Daily Intelligence"
      description="Aggregated open-source feeds from defense, intelligence, cyber and geopolitical outlets. Generate an AI-synthesized daily brief in seconds."
    >
      <div className="flex flex-wrap items-center gap-2 mb-4 font-mono text-xs">
        <span className="text-terminal">▮</span>
        <span className="text-muted-foreground">UPDATED</span>
        <ClientTime className="text-foreground" />
        <button onClick={() => refetch()} disabled={isFetching} className="ml-2 inline-flex items-center gap-1 px-2 py-1 border hairline hover:border-terminal text-muted-foreground hover:text-terminal disabled:opacity-50">
          <RefreshCw className={`h-3 w-3 ${isFetching ? "animate-spin" : ""}`} /> REFRESH
        </button>
        <button onClick={makeBrief} disabled={briefBusy || !items.length} className="inline-flex items-center gap-1 px-2 py-1 bg-terminal text-primary-foreground hover:opacity-90 disabled:opacity-50">
          <Sparkles className="h-3 w-3" /> {briefBusy ? "SYNTHESIZING…" : "GENERATE BRIEF"}
        </button>
      </div>

      {(brief || briefErr) && (
        <section className="mb-8 declass relative p-6 md:p-8 rounded-sm">
          <div className="absolute top-3 right-3 stamp">DAILY BRIEF</div>
          <div className="font-mono text-[10px] opacity-60">PRESIDENT'S DAILY BRIEF // SENTINEL SYNTHESIS</div>
          {briefErr && <div className="text-classified font-mono text-xs mt-3">{briefErr}</div>}
          {brief && <Markdown text={brief} className="mt-4 max-w-3xl" />}
        </section>
      )}

      <div className="flex flex-wrap gap-1 mb-4 font-mono text-[10px]">
        {CATS.map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)} className={`px-2.5 py-1 border hairline ${cat === c.id ? "bg-terminal text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
            {c.label}
          </button>
        ))}
        <span className="ml-auto text-muted-foreground self-center">{filtered.length} ITEMS</span>
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs"><Loader2 className="h-4 w-4 animate-spin" /> LOADING FEEDS…</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-3">
          {filtered.map((it, i) => (
            <a key={i} href={it.link} target="_blank" rel="noopener noreferrer" className="group block border hairline rounded-sm bg-card p-4 hover:border-terminal hover:glow-terminal transition-all">
              <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground mb-2">
                <span className="text-amber">[{it.category.toUpperCase()}]</span>
                <span>{it.source}</span>
              </div>
              <div className="font-medium text-foreground group-hover:text-terminal flex items-start gap-2">
                <span className="flex-1">{it.title}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-50 shrink-0 mt-1" />
              </div>
              {it.summary && <p className="mt-2 text-xs text-muted-foreground line-clamp-3">{it.summary}</p>}
              <div className="mt-2 font-mono text-[9px] text-muted-foreground">{new Date(it.pubDate).toUTCString()}</div>
            </a>
          ))}
        </div>
      )}
    </PageShell>
  );
}
