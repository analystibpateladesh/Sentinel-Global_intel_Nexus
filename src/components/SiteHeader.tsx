import { Link } from "@tanstack/react-router";
import { Radar, Search, User, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { SearchPalette } from "./SearchPalette";
import { useAuth } from "@/hooks/use-auth";

const nav = [
  { to: "/news", label: "DAILY INTEL" },
  { to: "/osint", label: "OSINT" },
  { to: "/agencies", label: "AGENCIES" },
  { to: "/military", label: "MILITARY" },
  { to: "/navy", label: "NAVY" },
  { to: "/tradecraft", label: "TRADECRAFT" },
  { to: "/strategy-room", label: "STRATEGY ROOM" },
  { to: "/analysis", label: "ANALYSIS" },
  { to: "/investigations", label: "INVESTIGATIONS" },
  { to: "/history", label: "HISTORY" },
  { to: "/resources", label: "RESOURCES" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b hairline bg-background/85 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 h-14 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <Radar className="h-5 w-5 text-terminal" />
          <span className="font-mono text-sm tracking-widest text-terminal">SENTINEL//INTEL</span>
        </Link>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-3 h-8 border hairline rounded-sm bg-secondary/40 text-muted-foreground hover:text-foreground hover:border-terminal transition-colors font-mono text-xs"
          aria-label="Search"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Search…</span>
          <kbd className="hidden md:inline ml-2 text-[9px] border hairline px-1 py-0.5">⌘K</kbd>
        </button>
        <nav className="ml-auto flex items-center gap-0.5 overflow-x-auto font-mono text-[11px] no-scrollbar">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-terminal bg-secondary" }}
              className="px-2.5 py-1.5 rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="shrink-0 ml-2 flex items-center gap-1">
          {user ? (
            <>
              <span className="hidden sm:inline font-mono text-[10px] text-terminal max-w-[140px] truncate">{user.email}</span>
              <button onClick={() => signOut()} className="p-1.5 hover:bg-secondary rounded-sm text-muted-foreground hover:text-foreground" title="Sign out">
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <Link to="/auth" className="font-mono text-[11px] px-2 py-1 border hairline rounded-sm text-terminal hover:bg-secondary flex items-center gap-1">
              <User className="h-3 w-3" /> SIGN IN
            </Link>
          )}
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-terminal/40 to-transparent" />
      <SearchPalette open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
