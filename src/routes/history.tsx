import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { historyEvents } from "@/data/history";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "History — SENTINEL" },
      { name: "description", content: "A timeline of pivotal moments in modern intelligence history." },
      { property: "og:title", content: "History — SENTINEL" },
      { property: "og:description", content: "From Room 40 to the Ukraine OSINT war — a curated timeline." },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <PageShell
      eyebrow="HISTORICAL RECORD"
      title="A Century of Intelligence"
      description="A condensed timeline of inflection points — failures, triumphs, and the doctrines they produced."
    >
      <div className="relative">
        <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-terminal/40 to-transparent" />
        <ol className="space-y-10">
          {historyEvents.map((e, i) => (
            <li key={e.year} className={`relative md:grid md:grid-cols-2 md:gap-8 ${i % 2 ? "md:[&>*:first-child]:col-start-2" : ""}`}>
              <div className="absolute left-3 md:left-1/2 -translate-x-1/2 top-2 h-3 w-3 rounded-full bg-terminal ring-4 ring-background" />
              <div className="pl-10 md:pl-0 md:pr-10">
                <div className="font-mono text-xs text-amber">FILE // {e.year}</div>
                <h3 className="mt-1 text-xl font-bold">{e.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{e.blurb}</p>
                {e.link && (
                  <a href={e.link} target="_blank" rel="noreferrer noopener" className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-terminal hover:underline">
                    PRIMARY SOURCE <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </PageShell>
  );
}
