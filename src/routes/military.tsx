import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ResourceGrid } from "@/components/ResourceGrid";
import { militaryCategories } from "@/data/military";

export const Route = createFileRoute("/military")({
  head: () => ({
    meta: [
      { title: "Military — SENTINEL" },
      { name: "description", content: "Doctrine, field manuals, equipment databases, conflict trackers, and special operations references." },
      { property: "og:title", content: "Military — SENTINEL" },
      { property: "og:description", content: "Open military reference: doctrine, equipment, and conflict trackers." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="OPERATIONS — LAND & AIR"
      title="Military"
      description="Doctrinal publications, equipment databases, conflict tracking, and special operations literature — all from open sources."
    >
      <ResourceGrid categories={militaryCategories} />
    </PageShell>
  ),
});
