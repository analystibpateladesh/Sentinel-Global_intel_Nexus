import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ResourceGrid } from "@/components/ResourceGrid";
import { strategyCategories } from "@/data/strategy";

export const Route = createFileRoute("/strategy")({
  head: () => ({
    meta: [
      { title: "Strategy — SENTINEL" },
      { name: "description", content: "Foundational strategic texts, modern think tanks, cyber and hybrid warfare references." },
      { property: "og:title", content: "Strategy — SENTINEL" },
      { property: "og:description", content: "Sun Tzu to Boyd, RAND to MITRE ATT&CK." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="DIRECTORATE OF STRATEGY"
      title="Strategy & Statecraft"
      description="From classical strategists to modern think tanks and cyber-warfare frameworks. Public-domain texts and open research only."
    >
      <ResourceGrid categories={strategyCategories} />
    </PageShell>
  ),
});
