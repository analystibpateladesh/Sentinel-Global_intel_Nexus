export function SiteFooter() {
  return (
    <footer className="border-t hairline mt-20">
      <div className="mx-auto max-w-7xl px-4 py-8 font-mono text-xs text-muted-foreground flex flex-wrap justify-between gap-4">
        <div>
          <div className="text-terminal">SENTINEL//INTEL — OPEN-SOURCE INTELLIGENCE PORTAL</div>
          <div className="mt-1">For research &amp; educational use. All resources are publicly available.</div>
        </div>
        <div className="text-right">
          <div>STATUS: <span className="text-terminal">● OPERATIONAL</span></div>
          <div>CLASSIFICATION: UNCLASSIFIED // OPEN</div>
        </div>
      </div>
    </footer>
  );
}
