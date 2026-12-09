# RouteToAbroad v3 — Astro

The RouteToAbroad site: a fully static [Astro 7](https://astro.build) build of
routetoabroad.com. The business is "from anywhere in the world to China" across three desks:
**Study in China**, **China Travel** and **China Sourcing**.

**631 static pages in 9 languages · vanilla-TypeScript interactivity (no UI framework) ·
light-only design (PP Mori, no dark theme)**

---

## Quick start

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build → dist/
npm run preview   # serve dist/ locally
npm run check     # astro check — must stay at 0 errors (also a deploy gate)
node scripts/validate-site.mjs   # QA gate: titles, canonicals, JSON-LD, hreflang, links, sitemap
npm run globe:build     # regenerate src/data/globe.generated.json (hero globe)
npm run icons:generate  # regenerate favicons / PWA icons from public/favicon.svg
npm run images:generate # regenerate imagery via Agnes AI (scripts/images.config.json)
npm run images:process  # optimise raw PNGs → src/assets/images + public/og
```

## Project structure

```
├── astro.config.mjs          # site URL, sitemap, i18n, IA redirects
├── netlify.toml              # build settings, redirects, headers, function config
├── netlify/functions/chat.mts # AI counselor streaming proxy
├── public/
│   ├── fonts/               # PP Mori woff2 (self-hosted)
│   ├── robots.txt           # allows search + AI crawlers explicitly
│   ├── og/                  # generated OG images (1200×630)
│   └── textures/noise.svg   # grain overlay
├── scripts/
│   ├── images.config.json   # every image: prompt, ratio, alt (versioned, regenerable)
│   ├── generate_images.py   # Agnes AI batch generator
│   ├── process-images.mjs   # sharp: resize → JPEG + OG exports
│   └── validate-site.mjs    # QA gate (see Commands)
└── src/
    ├── content.config.ts     # content collections (blog, guides, universities, cities, countries)
    ├── content/              # markdown content, including per-locale trees
    ├── data/                 # faqs, glossary, testimonials, authors, comparisons
    ├── lib/                  # site.ts (NAP + nav), schema.ts (JSON-LD), i18n.ts, content.ts
    ├── styles/               # tokens.css, global.css, rtl.css, tools.css
    ├── components/           # Header, Footer, Seo, JsonLd, forms/, pages/<Route>Page.astro
    ├── layouts/BaseLayout.astro
    ├── i18n/                 # ui.ts (chrome) + pages/*.ts, tools/*.ts (all 9 locales)
    └── pages/                # route shells per locale → static pages
```

## Internationalization

Nine locales: `en` (default, unprefixed root), `zh`, `fr`, `ar`, `es`, `de`, `ja`, `pt`, `hi`
(each under `/<locale>/`). Routing is configured in `astro.config.mjs` with no fallback: a
missing localized route 404s rather than silently serving English. Arabic pages set
`dir="rtl"` and load `src/styles/rtl.css`.

- Chrome strings: `src/i18n/ui.ts`.
- Page copy: `src/i18n/pages/*.ts`.
- Tool strings: `src/i18n/tools/*.ts` (typed `Record<Locale, …>`; `npm run check` enforces key parity).
- Never hardcode `/zh/…` hrefs: use `translatePath(path, locale)` (`src/lib/i18n.ts`); inside tool
  client scripts use `localizeHref` / `intlTag` / `readI18n` (`src/lib/i18n-client.ts`).

## Information architecture

The China-only IA renames the three pillars in every locale tree:

| Old | New |
|---|---|
| `/education` | `/study-in-china` |
| `/tourism` | `/china-travel` |
| `/trade` | `/china-sourcing` |

Japan routes are retired. Production serves 301s from `netlify.toml`; `astro.config.mjs` mirrors
the same map as dev/preview redirects. `scripts/validate-site.mjs` cross-checks the two. Per-pillar
FAQ pages are kept at `/study-in-china/faq`, `/china-travel/faq`, `/china-sourcing/faq`, and
`/blog` is kept as a collection route.

## Design system

The design was ported from the new routetoabroad design. **`docs/css-vocabulary.md` is the
class/token contract** for page templates: prefer the semantic vocabulary (`.wrap`, `.btn`,
`.card`, `.h-section`, `.faq`, …) over the compat aliases.

- **Tokens** in `src/styles/tokens.css`; primitives in `src/styles/global.css`; Arabic overrides
  in `src/styles/rtl.css`. Page-specific CSS lives in the page component's scoped `<style>` (e.g.
  `src/styles/tools.css` for the tools pages), never in `global.css`.
- **Light only** — there is no dark theme and no `[data-theme]` toggle.
- **Type**: self-hosted PP Mori (`--font-mori`), with Arial metric fallbacks; no other webfonts.
- **Homepage experience** (vanilla TS + CSS, no GSAP): loader → split covers → pinned journey
  with a dotted globe, an underlined "where do you live?" input, and a paper-plane path. All
  `prefers-reduced-motion`-gated.

## Tools

`/tools` plus six interactive tools, each one shared `src/components/pages/*Page.astro`
component fed by `src/i18n/tools/*.ts` and a vanilla-TS `<script>`:
`fit-check`, `scholarship-eligibility`, `cost-calculator`, `document-checklist`,
`timeline-planner`, `trade-cost-calculator`.

## Image generation workflow (Agnes AI)

All site imagery is AI-generated from versioned prompts — nothing is hard-coded.

1. Edit prompts/alt text in `scripts/images.config.json` (name, ratio, priority, alt, prompt).
2. `npm run images:generate` (needs `AGNES_AI_API_KEY`) to produce raws.
3. `npm run images:process` to optimise into `src/assets/images` and `public/og`.

Founder portraits are real files — never AI-generate faces for real people.

## Quality gates

Before finishing any change run:

```bash
npm run check && npm run build && node scripts/validate-site.mjs
```

`validate-site.mjs` checks unique titles/descriptions/canonicals per locale, self-canonicals,
reciprocal hreflang, parseable JSON-LD, single H1, image alts, `lang`/`dir`, internal links and
anchors, trailing slashes, OG/Twitter meta and sitemap coverage in both directions.
