# SENTINEL : Open-Source Intelligence Portal

An advanced, professionally curated portal for OSINT, intelligence agencies, military, navy, tradecraft, strategy, news, and investigations - built like an actual analyst's workbench, not a link dump.

> Open-source intelligence, structured like an agency.
<img width="1799" height="974" alt="image" src="https://github.com/user-attachments/assets/767b47f8-d4c8-42a5-974f-11de3a863daa" /> <img width="1761" height="979" alt="image" src="https://github.com/user-attachments/assets/4cf0fc36-980b-40d6-b4f7-0fabaca23594" />
<img width="1631" height="965" alt="image" src="https://github.com/user-attachments/assets/6210ca8a-c96a-4de8-9f39-011dd1dde0eb" /><img width="1618" height="948" alt="image" src="https://github.com/user-attachments/assets/80677ea9-eaaa-4ad5-8ef9-9e7f7b109513" />



## What It Does

SENTINEL brings together the tools, doctrine, and workflow an OSINT analyst actually needs - curated resource directories, live news aggregation, and AI-assisted analysis - in one research-grade interface.

- **Daily Intel** - live RSS feeds from multiple sources, distilled into an AI-generated Daily Brief in the style of a President's Daily Brief
- **Investigations** - a Bellingcat-style case workspace: create cases, attach evidence, work public or private, publish findings
- **Strategy Room** - an interactive map for placing assets, threats, incidents, and objectives, paired with AI-generated course-of-action (COA) analysis using ends-ways-means framing
- **AI Analysis** - structured analytic estimates written to ICD-203 standards (BLUF, key judgments with estimative language and confidence levels, alternative hypotheses, intelligence gaps, recommended collection)
- **OSINT Vault** - a catalogue of recon, GEOINT, social media, breach-data, and dark-web tools
- **Agencies, Military, Navy, Tradecraft, Strategy, History, Resources** - curated directories covering intelligence agencies worldwide, military doctrine and equipment, naval/maritime tracking, analytic tradecraft standards, strategic thought from Sun Tzu to Boyd, OSINT history, and a library of archives, journals, courses, and podcasts

## Tech Stack

- **Framework:** TanStack Start (React 19 + Vite 7), file-based routing via TanStack Router
- **Styling:** Tailwind CSS v4 + shadcn/ui (Radix primitives)
- **Data & Auth:** Supabase (Postgres, Auth, Row-Level Security, Storage for evidence files)
- **Maps:** Leaflet / React-Leaflet for the Strategy Room
- **AI:** Server functions calling Gemini (2.5 Flash for briefs, 2.5 Pro for deep analysis) via an AI gateway
- **News:** RSS/Atom aggregation with `fast-xml-parser`
- **Deployment:** Cloudflare (via `@cloudflare/vite-plugin` + `wrangler`)

## Project Structure

```
src/
├── routes/                 # File-based pages - news, osint, agencies, military,
│                            # navy, tradecraft, strategy, strategy-room, analysis,
│                            # investigations, history, resources, auth
├── components/
│   ├── ui/                 # shadcn/ui primitives
│   ├── StrategyMap.tsx     # Leaflet map for the Strategy Room
│   ├── ResourceGrid.tsx    # Renders curated resource categories
│   └── PageShell.tsx       # Shared page layout
├── data/                   # Curated static datasets - agencies, military, navy,
│                            # osint, tradecraft, strategy, history, resources, news-sources
├── lib/
│   ├── ai.functions.ts     # Server functions: daily brief, ICD-203 analysis, strategy COAs
│   └── news.functions.ts   # RSS aggregation server function
├── integrations/supabase/  # Supabase client, auth middleware, generated types
└── hooks/use-auth.ts       # Auth state hook

supabase/migrations/        # Postgres schema - profiles, roles (RLS-backed), cases
```

## Data Model

Supabase-backed with Row-Level Security throughout:

- `profiles` - user display info, linked to `auth.users`
- `user_roles` - role-based access (`admin` / `analyst` / `viewer`) via a `has_role()` security-definer function
- `cases` - investigation records (title, summary, classification, tags, public/private visibility), owned per-user with public cases readable by anyone

## Getting Started

```bash
npm install
npm run dev
```

You'll need a Supabase project (URL + anon key) and an AI gateway key (`LOVABLE_API_KEY`) set as environment variables for the auth, investigations, and AI-analysis features to work - the resource directories and static pages work without them.

```bash
npm run build     # production build
npm run preview   # preview the build
npm run lint       # eslint
npm run format     # prettier
```

## Deployment

Configured for Cloudflare via `wrangler.jsonc` and `@cloudflare/vite-plugin` - `npm run build` followed by a Wrangler deploy will ship it.

## License

No license specified yet - add one if you intend to open this up for others to use or contribute to.
