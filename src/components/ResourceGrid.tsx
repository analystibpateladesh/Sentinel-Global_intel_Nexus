import { ExternalLink } from "lucide-react";

export interface Resource {
  name: string;
  url: string;
  desc: string;
  tag?: string;
}

export interface ResourceCategory {
  title: string;
  blurb?: string;
  items: Resource[];
}

export function ResourceGrid({ categories }: { categories: ResourceCategory[] }) {
  return (
    <div className="space-y-12">
      {categories.map((cat) => (
        <section key={cat.title}>
          <div className="flex items-baseline justify-between border-b hairline pb-2 mb-4">
            <h2 className="text-lg font-mono text-terminal">▮ {cat.title}</h2>
            <span className="font-mono text-[10px] text-muted-foreground">{cat.items.length} ENTRIES</span>
          </div>
          {cat.blurb && <p className="text-sm text-muted-foreground mb-4 max-w-3xl">{cat.blurb}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {cat.items.map((item) => (
              <a
                key={item.name + item.url}
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group block border hairline rounded-sm bg-card p-4 hover:border-terminal hover:glow-terminal transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-mono text-sm text-foreground group-hover:text-terminal">{item.name}</div>
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-terminal shrink-0 mt-1" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                {item.tag && <div className="mt-3 inline-block font-mono text-[10px] tracking-wider px-1.5 py-0.5 border border-amber/40 text-amber">{item.tag}</div>}
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
