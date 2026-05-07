import { Link } from "@tanstack/react-router";
import { Radar } from "lucide-react";

const nav = [
  { to: "/", label: "HOME" },
  { to: "/osint", label: "OSINT" },
  { to: "/agencies", label: "AGENCIES" },
  { to: "/military", label: "MILITARY" },
  { to: "/navy", label: "NAVY" },
  { to: "/tradecraft", label: "TRADECRAFT" },
  { to: "/strategy", label: "STRATEGY" },
  { to: "/history", label: "HISTORY" },
  { to: "/resources", label: "RESOURCES" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b hairline bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 h-14 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <Radar className="h-5 w-5 text-terminal" />
          <span className="font-mono text-sm tracking-widest text-terminal">SENTINEL//INTEL</span>
        </Link>
        <nav className="ml-auto flex items-center gap-1 overflow-x-auto font-mono text-xs">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-terminal bg-secondary" }}
              className="px-3 py-1.5 rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-terminal/40 to-transparent" />
    </header>
  );
}
