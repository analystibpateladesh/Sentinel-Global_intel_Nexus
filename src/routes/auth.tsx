import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageShell } from "@/components/PageShell";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign In — SENTINEL" }, { name: "description", content: "Authenticate to SENTINEL//INTEL workspace." }] }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const { user } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => { if (user) nav({ to: "/investigations" }); }, [user, nav]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin + "/investigations", data: { display_name: name || email.split("@")[0] } },
        });
        if (error) throw error;
        setMsg("Check your email to confirm. Then sign in.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) { setMsg((err as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <PageShell eyebrow="ACCESS CONTROL" title={mode === "signin" ? "Sign In" : "Request Credentials"} description="Authenticated analysts can create investigations, upload evidence, and publish reports.">
      <div className="max-w-md">
        <div className="flex font-mono text-xs mb-6 border hairline rounded-sm overflow-hidden">
          <button onClick={() => setMode("signin")} className={`flex-1 py-2 ${mode === "signin" ? "bg-terminal text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}>► SIGN IN</button>
          <button onClick={() => setMode("signup")} className={`flex-1 py-2 ${mode === "signup" ? "bg-terminal text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}>+ NEW ANALYST</button>
        </div>
        <form onSubmit={submit} className="space-y-3 font-mono text-xs">
          {mode === "signup" && (
            <label className="block">
              <span className="text-muted-foreground">CALLSIGN</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full bg-card border hairline px-3 py-2 outline-none focus:border-terminal" placeholder="Analyst-01" />
            </label>
          )}
          <label className="block">
            <span className="text-muted-foreground">EMAIL</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full bg-card border hairline px-3 py-2 outline-none focus:border-terminal" />
          </label>
          <label className="block">
            <span className="text-muted-foreground">PASSWORD</span>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full bg-card border hairline px-3 py-2 outline-none focus:border-terminal" />
          </label>
          <button type="submit" disabled={busy} className="w-full mt-2 bg-terminal text-primary-foreground py-2.5 rounded-sm hover:opacity-90 disabled:opacity-50">
            {busy ? "..." : mode === "signin" ? "► AUTHENTICATE" : "► REQUEST ACCESS"}
          </button>
          {msg && <div className="text-amber border hairline p-2 mt-2">{msg}</div>}
        </form>
      </div>
    </PageShell>
  );
}
