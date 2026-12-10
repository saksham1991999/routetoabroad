# Institutional content

The About, For Agents, Privacy, Terms, Cities, and Universities routes are rendered by one Astro component. Retain the public route shells in `src/pages`; both old and localized links depend on them.

Each `src/data/institutional/<locale>--<family>.json` is indexed by the unprefixed public path. A record contains the public title, description, mobile message link, reusable text, and top-level sections. Every element is an array of the form `[tag, attributes, ...children]`. An attributes object can also be a shared attribute index from `vocabulary.json` (or null for no attributes). A numeric child refers to a page's own `text` array, while a literal string is direct text. This lets responsive variants display the same sentence without storing it twice. Strings are escaped and links, tags, and attributes pass a strict build-time allowlist. Do not add script, iframe, inline style, event attributes, or remote markup to these data files.

Verified public reference: Route to Abroad's Vercel preview, December 10, 2026. The two statutory identifiers reproduce the reference and remain subject to owner verification against the issuing registers. The temporary claim of current good standing was not retained. Contact links draft messages; no message is sent by opening a profile. Internal paths keep the production site's canonical trailing slash.

Validate edits with:

```sh
node --test tests/institutional.test.mjs
npm run check
npm run build
node scripts/validate-site.mjs
```
