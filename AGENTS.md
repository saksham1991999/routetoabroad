# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Astro dev server → http://localhost:4321
npm run build      # Production build → dist/ (631 static pages)
npm run preview    # Serve dist/ locally
npm run check      # astro check — must report 0 errors (deploy gate; enforces i18n key parity)
node scripts/validate-site.mjs   # QA gate: titles, canonicals, JSON-LD, hreflang, links, sitemap
npm run icons:generate   # rebuild favicons / PWA icons
npm run images:generate  # regenerate imagery via Agnes AI (scripts/images.config.json)
npm run images:process   # optimise raw PNGs → src/assets/images + public/og
```

No test runner is configured; `scripts/validate-site.mjs` is the build gate.

## Architecture

RouteToAbroad v3 is a fully static **Astro 7** site (zero UI-framework islands) for a consultancy
working "from anywhere in the world to China" across three desks: **Study in China**,
**China Travel**, **China Sourcing**. All interactivity is vanilla TypeScript in `<script>`
blocks. The design is light-only and uses self-hosted PP Mori.

### Routing & pages
- File-based routing in `src/pages/` → 631 static pages across 9 locales (en unprefixed root,
  plus zh fr ar es de ja pt hi). Includes core pages, 6 interactive tools (`/tools/*`), guides,
  blog, university/city/country programmatic pages, comparison pages, FAQ hub, glossary, legal.
- Pillars are `/study-in-china`, `/china-travel`, `/china-sourcing` (renamed from
  education/tourism/trade in every locale; old paths 301). Japan routes are retired.
- Every route's markup lives in ONE shared component, `src/components/pages/<Route>Page.astro`
  (takes a `locale` prop); `src/pages/**` files are ~6-line shells. Change a page by editing the
  component, never a shell. `[slug]` shells delegate `getStaticPaths` to `src/lib/static-paths.ts`.
- Site URL, sitemap, i18n and the IA redirect map live in `astro.config.mjs`.

### Content
- Content collections (schemas in `src/content.config.ts`): `blog`, `guides`, `universities`,
  `cities`, `countries` (currently empty; routes retired) under `src/content/`.
- Structured data (non-collection): `src/data/` — `faqs.ts` (single source for FAQ pages AND
  FAQPage JSON-LD), `glossary.ts`, `testimonials.ts`, `authors.ts`, `comparisons.ts`.
- Company facts (NAP, phones, socials, claims) live in `src/lib/site.ts` — edit there, never
  inline. JSON-LD builders live in `src/lib/schema.ts`.

### Design system
- `docs/css-vocabulary.md` is the class/token contract. Tokens in `src/styles/tokens.css`,
  primitives in `src/styles/global.css` (no Tailwind), Arabic-only overrides in
  `src/styles/rtl.css`. Page-specific CSS goes in the page component's scoped `<style>` (or a
  namespaced file such as `src/styles/tools.css`) — never in `global.css`.
- **Light only**: no dark theme, no `[data-theme]` toggle.
- Type: self-hosted PP Mori (`--font-mori`) with Arial metric fallbacks; no other webfonts.
- Homepage hero is the 4-step route planner (`src/components/RoutePlanner.astro`, vanilla TS), also
  used in the three desk heroes; reveal animations are `prefers-reduced-motion`-gated.

### Forms & chatbot
- Forms POST via `fetch` to Formspree (endpoint constant `FORMSPREE_ENDPOINT` in
  `src/lib/site.ts` + inline engine in BaseLayout).
- AI counselor: `netlify/functions/chat.mts` streams from Claude; requires `ANTHROPIC_API_KEY`
  and `ANTHROPIC_API_URL` env vars in Netlify.

### Internationalization
- 9 locales via Astro i18n routing, no fallback (a missing localized route 404s). Chrome strings:
  `src/i18n/ui.ts`; page copy: `src/i18n/pages/*.ts`; tool strings: `src/i18n/tools/*.ts`
  (typed `Record<Locale, …>`; `npm run check` enforces key parity).
- Never hardcode `/zh/…` hrefs: use `translatePath(path, locale)` (`src/lib/i18n.ts`); in tool
  client scripts use `localizeHref` / `intlTag` / `readI18n` (`src/lib/i18n-client.ts`).
- RTL: `src/styles/rtl.css` is injected inline on `/ar/` pages only. Wrap phone numbers/hours in
  `<bdi>`. Body prose is still English in every locale (known gap; translations need review).

### Images
- All imagery is generated from versioned prompts in `scripts/images.config.json` (see README).
  Founder portraits are real files — never AI-generate faces for real people.

## Key conventions
- `{{VERIFY}}` markers in content = facts needing owner confirmation; do not remove silently.
- SEO layer (`Seo.astro`, `JsonLd.astro`, `SiteSchemas.astro`) is contract-stable: every page
  passes unique title/description/crumbs/jsonLd.
- After content/page changes run `npm run check && npm run build && node scripts/validate-site.mjs`.
- Facts (phones, hours) in translated strings must interpolate `SITE` (`src/lib/site.ts`), never
  be typed inline.
