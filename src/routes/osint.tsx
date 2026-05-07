import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ResourceGrid } from "@/components/ResourceGrid";
import { osintCategories } from "@/data/osint";

export const Route = createFileRoute("/osint")({
  head: () => ({
    meta: [
      { title: "OSINT Vault — SENTINEL" },
      { name: "description", content: "Curated open-source intelligence tools: search, recon, GEOINT, social, breach data, dark web, and infrastructure." },
      { property: "og:title", content: "OSINT Vault — SENTINEL" },
      { property: "og:description", content: "Tools, frameworks, and search engines used by professional OSINT analysts." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="DIRECTORATE OF OPEN SOURCES"
      title="OSINT Vault"
      description="An operational catalogue of search engines, recon tools, GEOINT platforms, social media collectors, breach data, and infrastructure analysis."
    >
      <ResourceGrid categories={osintCategories} />
    </PageShell>
  ),
});
