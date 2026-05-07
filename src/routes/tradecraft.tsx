import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ResourceGrid } from "@/components/ResourceGrid";
import { tradecraftCategories } from "@/data/tradecraft";

export const Route = createFileRoute("/tradecraft")({
  head: () => ({
    meta: [
      { title: "Tradecraft — SENTINEL" },
      { name: "description", content: "Analytic standards, collection disciplines, OPSEC, counterintelligence, and OSINT methodology." },
      { property: "og:title", content: "Tradecraft — SENTINEL" },
      { property: "og:description", content: "How professional analysts think, collect, and protect their work." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="DIRECTORATE OF ANALYSIS"
      title="Tradecraft"
      description="Analytic standards (ICD 203), Structured Analytic Techniques, the collection INTs, OPSEC, counterintelligence, and OSINT methodology."
      classification="UNCLASSIFIED // FOUO-EQUIVALENT REFERENCES"
    >
      <ResourceGrid categories={tradecraftCategories} />
    </PageShell>
  ),
});
