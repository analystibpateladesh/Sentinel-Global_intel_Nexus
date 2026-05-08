import { createFileRoute, Link } from "@tanstack/react-router";
import { Radar, Globe2, Shield, Anchor, Brain, Library, History, Network, Eye, Newspaper, Target, FileSearch, Sparkles } from "lucide-react";
import { ClientTime } from "@/components/ClientTime";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SENTINEL // Open-Source Intelligence Portal" },
      { name: "description", content: "An advanced, professionally curated portal for OSINT, intelligence agencies, military, navy, tradecraft, strategy, news & investigations." },
    ],
  }),
  component: Index,
});

const sections = [
  { to: "/news", icon: Newspaper, title: "Daily Intel", desc: "Live RSS feeds + AI Daily Brief.", featured: true },
  { to: "/investigations", icon: FileSearch, title: "Investigations", desc: "Bellingcat-style cases — upload evidence, geolocate, publish.", featured: true },
  { to: "/strategy-room", icon: Target, title: "Strategy Room", desc: "Map + AI war-game COAs, ends-ways-means.", featured: true },
  { to: "/analysis", icon: Sparkles, title: "AI Analysis", desc: "ICD-203 grade structured analytic estimate.", featured: true },
  { to: "/osint", icon: Eye, title: "OSINT", desc: "Recon, GEOINT, breach data, dark web." },
  { to: "/agencies", icon: Shield, title: "Agencies", desc: "US, Five Eyes, Europe, Middle East, Asia." },
  { to: "/military", icon: Network, title: "Military", desc: "Doctrine, FMs, equipment, conflict trackers." },
  { to: "/navy", icon: Anchor, title: "Navy & Maritime", desc: "Fleets, AIS, submarines, doctrine." },
  { to: "/tradecraft", icon: Brain, title: "Tradecraft", desc: "Analytic standards, INTs, OPSEC, CI." },
  { to: "/strategy", icon: Globe2, title: "Strategy", desc: "Sun Tzu → Boyd. Think tanks." },
  { to: "/history", icon: History, title: "History", desc: "Room 40 to the Ukraine OSINT war." },
  { to: "/resources", icon: Library, title: "Resources", desc: "Archives, journals, courses, podcasts." },
] as const;

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b hairline">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 scanlines" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="font-mono text-xs text-terminal flex items-center gap-2 mb-6">
            <span className="inline-block h-2 w-2 rounded-full bg-terminal animate-pulse" />
            LIVE FEED // <ClientTime />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl leading-[1.05]">
            Open-source <span className="text-terminal">intelligence</span>,
            <br />structured like an <span className="text-amber">agency</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground text-lg">
            SENTINEL is a research-grade portal for OSINT analysts, hobbyists & students of statecraft.
            Curated tooling, doctrine, declassified archives and methodology — all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs">
            <Link to="/news" className="px-4 py-2.5 bg-terminal text-primary-foreground hover:opacity-90 transition rounded-sm">► DAILY INTELLIGENCE</Link>
            <Link to="/investigations" className="px-4 py-2.5 border border-terminal text-terminal hover:bg-secondary transition rounded-sm">/ OPEN A CASE</Link>
            <Link to="/strategy-room" className="px-4 py-2.5 border hairline text-muted-foreground hover:text-foreground transition rounded-sm">⌖ STRATEGY ROOM</Link>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl font-mono text-xs">
            {[
              { k: "RESOURCES", v: "300+" },
              { k: "DIRECTORATES", v: "12" },
              { k: "AGENCIES", v: "40+" },
              { k: "STATUS", v: "● LIVE" },
            ].map((s) => (
              <div key={s.k} className="border hairline p-3 bg-card/50">
                <div className="text-muted-foreground">{s.k}</div>
                <div className="text-terminal text-lg mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTIONS GRID */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex items-baseline justify-between border-b hairline pb-2 mb-8">
          <h2 className="font-mono text-terminal">▮ DIRECTORATES</h2>
          <span className="font-mono text-[10px] text-muted-foreground">SELECT // ACCESS</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sections.map(({ to, icon: Icon, title, desc, featured }) => (
            <Link
              key={to}
              to={to}
              className={`group relative block border hairline p-5 bg-card hover:border-terminal hover:glow-terminal transition-all ${featured ? "ring-1 ring-terminal/30" : ""}`}
            >
              {featured && <span className="absolute top-2 right-2 font-mono text-[9px] text-amber">NEW</span>}
              <Icon className="h-6 w-6 text-terminal mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-mono text-sm text-foreground group-hover:text-terminal">{title}</div>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{desc}</p>
              <div className="mt-4 font-mono text-[10px] text-muted-foreground group-hover:text-terminal">ACCESS →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* DECLASSIFIED CALLOUT */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="declass relative p-8 md:p-12 rounded-sm overflow-hidden">
          <div className="absolute top-4 right-4 stamp">DECLASSIFIED</div>
          <div className="font-mono text-xs opacity-60">MEMORANDUM // SUBJECT: PORTAL CHARTER</div>
          <h3 className="mt-4 text-2xl md:text-3xl font-bold max-w-2xl">
            "An informed citizen is the first line of defense."
          </h3>
          <p className="mt-4 max-w-2xl opacity-80 text-sm leading-relaxed">
            All material on SENTINEL is drawn from open sources, public records,
            <span className="redact">[REDACTED]</span> declassified archives, and academic publications.
            Nothing here is operational. Everything here is <strong>educational</strong>.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/resources" className="font-mono text-xs px-4 py-2 bg-black text-amber rounded-sm">► OPEN ARCHIVES</Link>
          </div>
        </div>
      </section>

      {/* FEATURE BAR */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-3 font-mono text-xs">
          {[
            { t: "CURATED", d: "Hand-picked, source-verified resources only." },
            { t: "STRUCTURED", d: "Organized like a real intelligence directorate." },
            { t: "ACTIONABLE", d: "Tools you can launch, not just links." },
          ].map((f) => (
            <div key={f.t} className="border hairline p-5 bg-card">
              <div className="text-terminal flex items-center gap-2"><Radar className="h-4 w-4" />{f.t}</div>
              <p className="mt-2 text-muted-foreground normal-case">{f.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
