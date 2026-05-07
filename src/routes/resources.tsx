import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ResourceGrid } from "@/components/ResourceGrid";
import { resourceCategories } from "@/data/resources";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — SENTINEL" },
      { name: "description", content: "Declassified archives, academic journals, free training, podcasts, and analyst communities." },
      { property: "og:title", content: "Resources — SENTINEL" },
      { property: "og:description", content: "Archives, journals, courses, and communities for intelligence research." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="LIBRARY & ARCHIVES"
      title="Resources"
      description="The reading list. Declassified archives, peer-reviewed journals, free training, podcasts, and analyst communities."
    >
      <ResourceGrid categories={resourceCategories} />
    </PageShell>
  ),
});
