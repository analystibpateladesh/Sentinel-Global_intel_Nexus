import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, ExternalLink } from "lucide-react";
import { osintCategories } from "@/data/osint";
import { agencyCategories } from "@/data/agencies";
import { militaryCategories } from "@/data/military";
import { navyCategories } from "@/data/navy";
import { tradecraftCategories } from "@/data/tradecraft";
import { strategyCategories } from "@/data/strategy";
import { resourcesCategories } from "@/data/resources";
import type { ResourceCategory } from "@/components/ResourceGrid";

interface Indexed {
  name: string;
  desc: string;
  url?: string;
  to?: string;
  section: string;
  category: string;
}

const PAGES: { to: string; name: string; desc: string }[] = [
  { to: "/", name: "Home", desc: "SENTINEL portal home" },
  { to: "/news", name: "Daily Intelligence", desc: "Live RSS news + AI brief" },
  { to: "/osint", name: "OSINT", desc: "Open-source intelligence tools" },
  { to: "/agencies", name: "Agencies", desc: "Intelligence services worldwide" },
  { to: "/military", name: "Military", desc: "Doctrine, FMs, trackers" },
  { to: "/navy", name: "Navy & Maritime", desc: "Fleets, AIS, doctrine" },
  { to: "/tradecraft", name: "Tradecraft", desc: "Analytic standards, OPSEC" },
  { to: "/strategy", name: "Strategy", desc: "Foundational texts + think tanks" },
  { to: "/strategy-room", name: "Strategy Room", desc: "Map + AI strategic analysis" },
  { to: "/analysis", name: "AI Analysis", desc: "ICD-203 grade structured analysis" },
  { to: "/investigations", name: "Investigations", desc: "Bellingcat-style case workspace" },
  { to: "/history", name: "History", desc: "Intelligence timeline" },
  { to: "/resources", name: "Resources", desc: "Archives, journals, courses" },
];

function buildIndex(): Indexed[] {
  const sources: { section: string; cats: ResourceCategory[] }[] = [
    { section: "OSINT", cats: osintCategories },
    { section: "AGENCIES", cats: agencyCategories },
    { section: "MILITARY", cats: militaryCategories },
    { section: "NAVY", cats: navyCategories },
    { section: "TRADECRAFT", cats: tradecraftCategories },
    { section: "STRATEGY", cats: strategyCategories },
    { section: "RESOURCES", cats: resourcesCategories },
  ];
  const out: Indexed[] = [];
  for (const s of sources) {
    for (const cat of s.cats) {
      for (const item of cat.items) {
        out.push({ name: item.name, desc: item.desc, url: item.url, section: s.section, category: cat.title });
      }
    }
  }
  for (const p of PAGES) out.push({ name: p.name, desc: p.desc, to: p.to, section: "PAGES", category: "Navigation" });
  return out;
}

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const index = useMemo(buildIndex, []);

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = !tokens.length
    ? index.slice(0, 0)
    : index
        .map((it) => {
          const hay = `${it.name} ${it.desc} ${it.section} ${it.category}`.toLowerCase();
          let score = 0;
          for (const t of tokens) { if (!hay.includes(t)) return null; if (it.name.toLowerCase().includes(t)) score += 3; else score += 1; }
          return { it, score };
        })
        .filter((x): x is { it: Indexed; score: number } => x !== null)
        .sort((a, b) => b.score - a.score)
        .slice(0, 40)
        .map((x) => x.it);

  return (
    <div className="fixed inset-0 z-[60] bg-background/85 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4" onClick={onClose}>
      <div className="w-full max-w-2xl bg-card border hairline rounded-sm shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b hairline px-4 py-3">
          <Search className="h-4 w-4 text-terminal" />
          <input
            autoFocus value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search 300+ resources, pages, agencies, tools…"
            className="flex-1 bg-transparent outline-none font-mono text-sm placeholder:text-muted-foreground"
          />
          <kbd className="font-mono text-[10px] text-muted-foreground border hairline px-1.5 py-0.5">ESC</kbd>
        </div>
        <div className="max-h-[55vh] overflow-y-auto">
          {!q && (
            <div className="p-4">
              <div className="font-mono text-[10px] text-muted-foreground mb-2">▮ JUMP TO</div>
              <div className="grid grid-cols-2 gap-1">
                {PAGES.map((p) => (
                  <Link key={p.to} to={p.to} onClick={onClose} className="font-mono text-xs px-2 py-1.5 hover:bg-secondary rounded-sm text-foreground hover:text-terminal">
                    → {p.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {q && results.length === 0 && (
            <div className="p-8 text-center text-muted-foreground font-mono text-xs">NO MATCH // {q}</div>
          )}
          {results.map((r, i) =>
            r.to ? (
              <Link key={i} to={r.to} onClick={onClose} className="block px-4 py-2.5 hover:bg-secondary border-b hairline">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-mono text-sm text-foreground">{r.name}</div>
                  <span className="font-mono text-[9px] text-amber">{r.section}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{r.desc}</div>
              </Link>
            ) : (
              <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" onClick={onClose} className="block px-4 py-2.5 hover:bg-secondary border-b hairline">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-mono text-sm text-foreground flex items-center gap-1.5">{r.name}<ExternalLink className="h-3 w-3 opacity-50" /></div>
                  <span className="font-mono text-[9px] text-amber">{r.section}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{r.category} — {r.desc}</div>
              </a>
            )
          )}
        </div>
      </div>
    </div>
  );
}
