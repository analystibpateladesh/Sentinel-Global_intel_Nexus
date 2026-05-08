import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { PageShell } from "@/components/PageShell";
import { useServerFn } from "@tanstack/react-start";
import { analyzeIntelligence } from "@/lib/ai.functions";
import { Markdown } from "@/components/Markdown";
import { Globe, Lock, Upload, Trash2, ExternalLink, Sparkles, Loader2, Save } from "lucide-react";

export const Route = createFileRoute("/investigations/$id")({
  head: () => ({ meta: [{ title: "Case — SENTINEL" }, { name: "description", content: "Investigation case detail with evidence and report." }] }),
  component: CaseDetail,
});

interface Case {
  id: string; user_id: string; title: string; summary: string | null;
  status: string; classification: string; tags: string[] | null;
  is_public: boolean; created_at: string; updated_at: string;
}
interface Evidence {
  id: string; case_id: string; user_id: string; kind: string; title: string;
  url: string | null; storage_path: string | null; source: string | null;
  captured_at: string | null; lat: number | null; lng: number | null; notes: string | null; created_at: string;
}

function CaseDetail() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const analyze = useServerFn(analyzeIntelligence);
  const [c, setC] = useState<Case | null>(null);
  const [evidence, setEvidence] = useState<Evidence[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiOut, setAiOut] = useState<string | null>(null);
  const [aiErr, setAiErr] = useState<string | null>(null);

  // evidence form
  const [evTitle, setEvTitle] = useState("");
  const [evUrl, setEvUrl] = useState("");
  const [evNotes, setEvNotes] = useState("");
  const [evLat, setEvLat] = useState("");
  const [evLng, setEvLng] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function load() {
    setLoading(true);
    const { data: caseData } = await supabase.from("cases").select("*").eq("id", id).maybeSingle();
    setC(caseData as Case | null);
    const { data: ev } = await supabase.from("evidence").select("*").eq("case_id", id).order("created_at", { ascending: false });
    setEvidence((ev ?? []) as Evidence[]);
    setLoading(false);
  }
  useEffect(() => { load(); }, [id]);

  const isOwner = !!user && !!c && user.id === c.user_id;

  async function updateCase(patch: Partial<Case>) {
    if (!c || !isOwner) return;
    setSaving(true);
    await supabase.from("cases").update(patch).eq("id", c.id);
    setSaving(false);
    load();
  }

  async function addEvidence(e: React.FormEvent) {
    e.preventDefault();
    if (!isOwner || !user) return;
    let storagePath: string | null = null;
    let kind = evUrl ? "link" : "note";
    if (file) {
      const path = `${user.id}/${c!.id}/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("evidence").upload(path, file);
      if (!error) { storagePath = path; kind = file.type.startsWith("image/") ? "image" : "file"; }
    }
    await supabase.from("evidence").insert({
      case_id: c!.id, user_id: user.id, kind, title: evTitle || file?.name || "Untitled",
      url: evUrl || null, storage_path: storagePath, notes: evNotes || null,
      lat: evLat ? Number(evLat) : null, lng: evLng ? Number(evLng) : null,
    });
    setEvTitle(""); setEvUrl(""); setEvNotes(""); setEvLat(""); setEvLng(""); setFile(null);
    load();
  }

  async function removeEvidence(eid: string) {
    if (!isOwner) return;
    await supabase.from("evidence").delete().eq("id", eid);
    load();
  }

  async function runAI() {
    if (!c) return;
    setAiBusy(true); setAiErr(null); setAiOut(null);
    const material = `CASE: ${c.title}\n\nSUMMARY: ${c.summary ?? ""}\n\nEVIDENCE:\n${evidence.map((e, i) => `${i+1}. [${e.kind}] ${e.title}${e.url ? ` (${e.url})` : ""}${e.lat != null ? ` @${e.lat},${e.lng}` : ""}${e.notes ? ` — ${e.notes}` : ""}`).join("\n")}`;
    try {
      const r = await analyze({ data: { text: material, question: `Provide a structured analytic estimate of this open-source investigation case.` } });
      setAiOut(r.analysis);
    } catch (e) { setAiErr((e as Error).message); }
    finally { setAiBusy(false); }
  }

  if (loading) return <PageShell title="Loading…">…</PageShell>;
  if (!c) return <PageShell title="Case not found"><Link to="/investigations" className="text-terminal underline">← Back</Link></PageShell>;

  return (
    <PageShell eyebrow={`CASE-FILE // ${c.id.slice(0, 8).toUpperCase()}`} title={c.title} description={c.summary ?? undefined} classification={c.classification}>
      <div className="flex flex-wrap gap-2 mb-6 font-mono text-xs">
        <span className="px-2 py-1 border hairline">STATUS: <span className="text-terminal">{c.status.toUpperCase()}</span></span>
        <span className="px-2 py-1 border hairline">{c.is_public ? <span className="text-terminal inline-flex items-center gap-1"><Globe className="h-3 w-3" /> PUBLIC</span> : <span className="text-amber inline-flex items-center gap-1"><Lock className="h-3 w-3" /> PRIVATE</span>}</span>
        {isOwner && (
          <>
            <button onClick={() => updateCase({ is_public: !c.is_public })} disabled={saving} className="px-2 py-1 border hairline hover:border-terminal text-muted-foreground hover:text-foreground">{c.is_public ? "MAKE PRIVATE" : "PUBLISH"}</button>
            <button onClick={() => updateCase({ status: c.status === "open" ? "closed" : "open" })} disabled={saving} className="px-2 py-1 border hairline hover:border-terminal text-muted-foreground hover:text-foreground">{c.status === "open" ? "CLOSE CASE" : "REOPEN"}</button>
          </>
        )}
        <Link to="/investigations" className="ml-auto text-muted-foreground hover:text-terminal">← All cases</Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="border hairline rounded-sm bg-card p-4">
            <div className="font-mono text-[10px] text-amber border-b hairline pb-2 mb-3">▮ EVIDENCE LOG // {evidence.length}</div>
            {evidence.length === 0 && <div className="text-muted-foreground text-sm">No evidence yet.</div>}
            <ul className="space-y-3">
              {evidence.map((e) => {
                const fileUrl = e.storage_path
                  ? supabase.storage.from("evidence").getPublicUrl(e.storage_path).data.publicUrl
                  : null;
                return (
                  <li key={e.id} className="border hairline p-3 rounded-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-mono text-xs text-amber">[{e.kind.toUpperCase()}]</div>
                      {isOwner && <button onClick={() => removeEvidence(e.id)} className="text-muted-foreground hover:text-classified"><Trash2 className="h-3 w-3" /></button>}
                    </div>
                    <div className="mt-1 font-medium">{e.title}</div>
                    {e.kind === "image" && fileUrl && <img src={fileUrl} alt={e.title} className="mt-2 max-h-72 rounded-sm border hairline" />}
                    {e.url && <a href={e.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-terminal underline">{e.url}<ExternalLink className="h-3 w-3" /></a>}
                    {fileUrl && e.kind !== "image" && <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-terminal underline">Download file<ExternalLink className="h-3 w-3" /></a>}
                    {e.notes && <p className="mt-2 text-xs text-muted-foreground">{e.notes}</p>}
                    {e.lat != null && <div className="mt-1 font-mono text-[10px] text-muted-foreground">📍 {e.lat}, {e.lng}</div>}
                  </li>
                );
              })}
            </ul>
          </div>

          {isOwner && (
            <form onSubmit={addEvidence} className="border hairline rounded-sm bg-card p-4 space-y-2 font-mono text-xs">
              <div className="text-amber mb-1">▮ ADD EVIDENCE</div>
              <input value={evTitle} onChange={(e) => setEvTitle(e.target.value)} placeholder="Title" className="w-full bg-background border hairline px-2 py-1.5 outline-none focus:border-terminal" />
              <input value={evUrl} onChange={(e) => setEvUrl(e.target.value)} placeholder="URL (optional)" className="w-full bg-background border hairline px-2 py-1.5 outline-none focus:border-terminal" />
              <textarea value={evNotes} onChange={(e) => setEvNotes(e.target.value)} placeholder="Notes…" rows={2} className="w-full bg-background border hairline px-2 py-1.5 outline-none focus:border-terminal" />
              <div className="grid grid-cols-2 gap-2">
                <input value={evLat} onChange={(e) => setEvLat(e.target.value)} placeholder="Lat" className="bg-background border hairline px-2 py-1.5 outline-none focus:border-terminal" />
                <input value={evLng} onChange={(e) => setEvLng(e.target.value)} placeholder="Lng" className="bg-background border hairline px-2 py-1.5 outline-none focus:border-terminal" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-terminal">
                <Upload className="h-3.5 w-3.5" />
                <span>{file ? file.name : "Attach photo / document…"}</span>
                <input type="file" className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </label>
              <button type="submit" className="w-full bg-terminal text-primary-foreground py-2 rounded-sm hover:opacity-90 inline-flex items-center justify-center gap-1">
                <Save className="h-3 w-3" /> COMMIT
              </button>
            </form>
          )}
        </div>

        <div className="space-y-3">
          <button onClick={runAI} disabled={aiBusy} className="w-full inline-flex items-center justify-center gap-2 bg-terminal text-primary-foreground px-4 py-2 rounded-sm font-mono text-xs hover:opacity-90 disabled:opacity-50">
            {aiBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            {aiBusy ? "ANALYZING…" : "► AI ANALYTIC ESTIMATE"}
          </button>
          {aiErr && <div className="text-classified font-mono text-xs border hairline p-2">{aiErr}</div>}
          {aiOut && (
            <div className="border hairline rounded-sm bg-card p-4">
              <div className="font-mono text-[10px] text-amber border-b hairline pb-2 mb-3">ANALYTIC ESTIMATE</div>
              <Markdown text={aiOut} />
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
