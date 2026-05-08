import { useEffect, useState } from "react";

/** Client-only timestamp to avoid SSR/CSR hydration mismatch. */
export function ClientTime({ format = "utc", className }: { format?: "utc" | "local"; className?: string }) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const tick = () => setNow(format === "utc" ? new Date().toUTCString() : new Date().toLocaleString());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [format]);
  return <span suppressHydrationWarning className={className}>{now || "—"}</span>;
}
