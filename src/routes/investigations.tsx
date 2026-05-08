import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { PageShell } from "@/components/PageShell";
import { Plus, Lock, Globe, FileText, Loader2 } from "lucide-react";

export const Route = createFileRoute("/investigations")({
  head: () => ({
    meta: [
      { title: "Investigations — SENTINEL" },
      { name: "description", content: "Bellingcat-style investigation workspace: build cases, upload evidence, geolocate, publish reports." },
    ],
  }),
  component: InvestigationsPage,
});

interface Case {
  id: string; title: string; summary: string | null;
  status: string; classification: string; tags: string[] | null;
  is_public: boolean; created_at: string; updated_at: string; user_id: string;
}

function InvestigationsPage() {
  const { user, loading } = useAuth();
  const nav = useNavigate();
  const [cases, setCases] = useState<Case[]>([]);
  const [publicCases, setPublicCases] = useState<Case[]>([]);
  const [busy, setBusy] = useState(true);
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  async function load() {
    setBusy(true);
    const { data: pub } = await supabase.from("cases").select("*").eq("is_public", true).order("updated_at", { ascending: false }).limit(20);
    setPublicCases((pub ?? []) as Case[]);
    if (user) {
      const { data: mine } = await supabase.from("cases").select("*").eq("user_id", user.id).order("updated_at", { ascending: false });
      setCases((mine ?? []) as Case[]);
    }
    setBusy(false);
  }
  useEffect(() => { if (!loading) load(); }, [user, loading]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setCreating(true);
    const { data, error } = await supabase.from("cases").insert({
      user_id: user.id, title, summary, classification: "UNCLASSIFIED",
    }).select().single();
    setCreating(false);
    if (!error && data) { nav({ to: "/investigations/$id", params: { id: data.id } }); }
  }

  return (
    <PageShell
      eyebrow="OPERATIONS DIVISION // INVESTIGATIONS"
      title="Investigations Workspace"
      description="Open a case, upload photos and documents, pin geolocations, and publish a Bellingcat-style open-source investigation."
    >
      {!user && !loading && (
        <div className="border hairline bg-card p-6 rounded-sm mb-8">
          <div className="font-mono text-xs text-amber mb-2">// ACCESS REQUIRED</div>
          <p className="text-muted-foreground mb-4">Sign in to create investigations and upload evidence.</p>
          <Link to="/auth" className="inline-block bg-terminal text-primary-foreground px-4 py-2 rounded-sm font-mono text-xs hover:opacity-90">► AUTHENTICATE</Link>
        </div>
      )}

      {user && (
        <section className="mb-10">
          <div className="flex items-baseline justify-between border-b hairline pb-2 mb-4">
            <h2 className="font-mono text-terminal">▮ MY CASES</h2>
            <span className="font-mono text-[10px] text-muted-foreground">{cases.length} ACTIVE</span>
          </div>
          <form onSubmit={create} className="grid md:grid-cols-[1fr_2fr_auto] gap-2 mb-4">
            <input required placeholder="Case title…" value={title} onChange={(e) => setTitle(e.target.value)}
              className="bg-card border hairline px-3 py-2 font-mono text-sm focus:border-terminal outline-none" />
            <input placeholder="One-line summary (optional)…" value={summary} onChange={(e) => setSummary(e.target.value)}
              className="bg-card border hairline px-3 py-2 font-mono text-sm focus:border-terminal outline-none" />
            <button disabled={creating || !title} className="bg-terminal text-primary-foreground px-4 py-2 rounded-sm font-mono text-xs hover:opacity-90 disabled:opacity-50 inline-flex items-center gap-1">
              <Plus className="h-3.5 w-3.5" /> OPEN CASE
            </button>
          </form>
          {busy ? <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" /> : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {cases.map((c) => <CaseCard key={c.id} c={c} />)}
              {!cases.length && <div className="text-muted-foreground font-mono text-xs col-span-full">No cases yet. Open one above.</div>}
            </div>
          )}
        </section>
      )}

      <section>
        <div className="flex items-baseline justify-between border-b hairline pb-2 mb-4">
          <h2 className="font-mono text-terminal">▮ PUBLISHED INVESTIGATIONS</h2>
          <span className="font-mono text-[10px] text-muted-foreground">PUBLIC INTEL</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {publicCases.map((c) => <CaseCard key={c.id} c={c} />)}
          {!publicCases.length && !busy && <div className="text-muted-foreground font-mono text-xs col-span-full">No public investigations yet.</div>}
        </div>
      </section>
    </PageShell>
  );
}

function CaseCard({ c }: { c: Case }) {
  return (
    <Link to="/investigations/$id" params={{ id: c.id }}
      className="group block border hairline rounded-sm bg-card p-4 hover:border-terminal hover:glow-terminal transition">
      <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
        <span className="text-amber">{c.classification}</span>
        {c.is_public ? <Globe className="h-3 w-3 text-terminal" /> : <Lock className="h-3 w-3" />}
      </div>
      <div className="mt-2 font-medium text-foreground group-hover:text-terminal flex items-start gap-2">
        <FileText className="h-4 w-4 mt-0.5 text-terminal shrink-0" />
        <span className="flex-1 line-clamp-2">{c.title}</span>
      </div>
      {c.summary && <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{c.summary}</p>}
      <div className="mt-3 flex items-center justify-between font-mono text-[9px] text-muted-foreground">
        <span>STATUS: <span className="text-terminal">{c.status.toUpperCase()}</span></span>
        <span>{new Date(c.updated_at).toLocaleDateString()}</span>
      </div>
    </Link>
  );
}
