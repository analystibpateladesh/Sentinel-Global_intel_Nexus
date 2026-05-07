import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ResourceGrid } from "@/components/ResourceGrid";
import { navyCategories } from "@/data/navy";

export const Route = createFileRoute("/navy")({
  head: () => ({
    meta: [
      { title: "Navy & Maritime — SENTINEL" },
      { name: "description", content: "Naval doctrine, fleet trackers, AIS, submarines, and maritime intelligence resources." },
      { property: "og:title", content: "Navy & Maritime — SENTINEL" },
      { property: "og:description", content: "Naval doctrine and maritime OSINT." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="OPERATIONS — MARITIME"
      title="Navy & Maritime"
      description="Naval doctrine, fleet trackers, AIS platforms, submarine OSINT, and maritime intelligence literature."
    >
      <ResourceGrid categories={navyCategories} />
    </PageShell>
  ),
});
