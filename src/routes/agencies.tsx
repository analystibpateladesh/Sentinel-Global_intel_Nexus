import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ResourceGrid } from "@/components/ResourceGrid";
import { agencyCategories } from "@/data/agencies";

export const Route = createFileRoute("/agencies")({
  head: () => ({
    meta: [
      { title: "Intelligence Agencies — SENTINEL" },
      { name: "description", content: "Directory of national intelligence services: US, Five Eyes, Europe, Middle East, Asia." },
      { property: "og:title", content: "Intelligence Agencies — SENTINEL" },
      { property: "og:description", content: "Official portals and primers for major intelligence services worldwide." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="FOREIGN LIAISON DIRECTORY"
      title="Intelligence Agencies"
      description="Official sites and authoritative profiles for national intelligence services. Use as a starting point for further research, FOIA requests, and academic work."
    >
      <ResourceGrid categories={agencyCategories} />
    </PageShell>
  ),
});
