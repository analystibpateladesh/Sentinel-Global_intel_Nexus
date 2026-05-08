import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageShell } from "@/components/PageShell";
import { Markdown } from "@/components/Markdown";
import { strategyAnalysis } from "@/lib/ai.functions";
import { Sparkles, Loader2, MapPin, Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/strategy-room")({
  head: () => ({
    meta: [
      { title: "Strategy Room — SENTINEL" },
      { name: "description", content: "Interactive map, scenario builder and AI strategic analysis: ends-ways-means, COAs, indicators." },
    ],
  }),
  component: StrategyRoom,
});

const StrategyMap = lazy(() => import("@/components/StrategyMap").then((m) => ({ default: m.StrategyMap })));

export interface MapPin {
  id: string;
  lat: number;
  lng: number;
  label: string;
  type: "asset" | "threat" | "incident" | "objective";
}

const TYPES = [
  { id: "asset", color: "#4ade80", label: "ASSET" },
  { id: "threat", color: "#ef4444", label: "THREAT" },
  { id: "incident", color: "#fbbf24", label: "INCIDENT" },
  { id: "objective", color: "#60a5fa", label: "OBJECTIVE" },
] as const;

function StrategyRoom() {
  const run = useServerFn(strategyAnalysis);
  const [pins, setPins] = useState<MapPin[]>([
    { id: "1", lat: 50.45, lng: 30.52, label: "Kyiv", type: "objective" },
    { id: "2", lat: 31.78, lng: 35.22, label: "Jerusalem", type: "incident" },
    { id: "3", lat: 25.03, lng: 121.56, label: "Taipei", type: "asset" },
  ]);
  const [activeType, setActiveType] = useState<MapPin["type"]>("incident");
  const [scenario, setScenario] = useState("");
  const [actors, setActors] = useState("");
  const [out, setOut] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  function addPin(lat: number, lng: number) {
    setPins((p) => [...p, { id: crypto.randomUUID(), lat, lng, label: `${activeType.toUpperCase()} ${p.length + 1}`, type: activeType }]);
  }
  function removePin(id: string) { setPins((p) => p.filter((x) => x.id !== id)); }

  async function go() {
    setBusy(true); setErr(null); setOut(null);
    try {
      const pinSummary = pins.length ? `\n\nMap pins:\n${pins.map((p) => `- ${p.type.toUpperCase()} "${p.label}" @ ${p.lat.toFixed(2)},${p.lng.toFixed(2)}`).join("\n")}` : "";
      const r = await run({
        data: {
          scenario: scenario + pinSummary,
          actors: actors.split(",").map((s) => s.trim()).filter(Boolean),
        },
      });
      setOut(r.analysis);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <PageShell
      eyebrow="DIRECTORATE OF STRATEGY // SITUATION ROOM"
      title="Strategy Room"
      description="Pin assets, threats, incidents and objectives on the map. Define scenario and actors. Run an AI strategist (Clausewitz, Boyd OODA, Lykke ends-ways-means) to produce COAs and indicators."
      classification="UNCLASSIFIED // PLANNING USE"
    >
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
            <span className="text-muted-foreground mr-2">PIN MODE:</span>
            {TYPES.map((t) => (
              <button key={t.id} onClick={() => setActiveType(t.id)}
                className={`px-2 py-1 border hairline ${activeType === t.id ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary"}`}
                style={{ borderLeft: `3px solid ${t.color}` }}>
                {t.label}
              </button>
            ))}
            <span className="ml-auto text-muted-foreground">{pins.length} PINS // CLICK MAP TO ADD</span>
          </div>
          <div className="border hairline rounded-sm overflow-hidden h-[480px]">
            <Suspense fallback={<div className="h-full flex items-center justify-center text-muted-foreground font-mono text-xs">LOADING TACTICAL MAP…</div>}>
              <StrategyMap pins={pins} onAdd={addPin} onRemove={removePin} types={TYPES} />
            </Suspense>
          </div>
          {pins.length > 0 && (
            <div className="border hairline rounded-sm bg-card p-3 max-h-40 overflow-y-auto">
              <div className="font-mono text-[10px] text-amber mb-2">▮ TARGET LIST</div>
              <ul className="space-y-1 font-mono text-xs">
                {pins.map((p) => {
                  const c = TYPES.find((t) => t.id === p.type)?.color;
                  return (
                    <li key={p.id} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full shrink-0" style={{ background: c }} />
                      <span className="text-muted-foreground w-16">{p.type.toUpperCase()}</span>
                      <input value={p.label} onChange={(e) => setPins((arr) => arr.map((x) => x.id === p.id ? { ...x, label: e.target.value } : x))}
                        className="flex-1 bg-transparent outline-none focus:bg-secondary px-1" />
                      <span className="text-muted-foreground text-[10px]">{p.lat.toFixed(2)},{p.lng.toFixed(2)}</span>
                      <button onClick={() => removePin(p.id)} className="p-1 hover:text-classified text-muted-foreground"><Trash2 className="h-3 w-3" /></button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <label className="block font-mono text-xs">
            <span className="text-muted-foreground">SCENARIO</span>
            <textarea value={scenario} onChange={(e) => setScenario(e.target.value)} rows={6}
              placeholder="Describe the strategic situation, timeline, environment…"
              className="mt-1 w-full bg-card border hairline px-3 py-2 outline-none focus:border-terminal text-sm" />
          </label>
          <label className="block font-mono text-xs">
            <span className="text-muted-foreground">ACTORS (comma-separated)</span>
            <input value={actors} onChange={(e) => setActors(e.target.value)} placeholder="e.g. NATO, Russia, China, Houthis"
              className="mt-1 w-full bg-card border hairline px-3 py-2 outline-none focus:border-terminal text-sm" />
          </label>
          <button onClick={go} disabled={busy || scenario.length < 20} className="w-full inline-flex items-center justify-center gap-2 bg-terminal text-primary-foreground px-4 py-2 rounded-sm hover:opacity-90 disabled:opacity-50 font-mono text-xs">
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            {busy ? "WAR-GAMING…" : "► GENERATE COAs"}
          </button>
          {err && <div className="text-classified font-mono text-xs border hairline p-2">{err}</div>}
        </div>
      </div>

      {out && (
        <section className="mt-8 border hairline rounded-sm bg-card p-6">
          <div className="font-mono text-[10px] text-amber border-b hairline pb-2 mb-4">STRATEGIC ESTIMATE // SENTINEL</div>
          <Markdown text={out} />
        </section>
      )}
    </PageShell>
  );
}
