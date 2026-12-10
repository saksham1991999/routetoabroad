#!/usr/bin/env node
/**
 * Site QA: validates every built HTML page for
 *  - unique title + meta description + canonical per locale
 *  - self-canonicalization on every localized, indexable page
 *  - complete + reciprocal hreflang clusters (en/zh/fr/ar/es/de/ja/pt/hi + x-default),
 *    each target being a built page whose own canonical equals the target
 *  - parseable JSON-LD with required fields per type
 *  - single H1
 *  - images with alt
 *  - <html lang>/dir matching the URL locale (ar → dir="rtl")
 *  - sitemap coverage in both directions, source-page-aware
 *  - internal links + fragment anchors resolve against the built file set
 *  - every internal href, canonical and sitemap URL ends in a slash (trailingSlash: 'always'); the root is '/'
 *  - OG/Twitter meta completeness; og:image absolute on host and its file present in dist/
 *  - locale lists agree across astro.config.mjs, src/lib/i18n.ts and this file
 *  - {{VERIFY}} markers survive in src/ (owner-confirmation contract)
 * Usage: node scripts/validate-site.mjs
 *   VALIDATE_SITE_ROOT=<dir>  validate <dir>/dist + <dir>/src instead of ./{dist,src}
 *                             (fault-injection seam; mirrors cwd layout)
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.env.VALIDATE_SITE_ROOT || process.cwd();
const DIST = join(ROOT, 'dist');
const SRC = join(ROOT, 'src');
const SITE = 'https://routetoabroad.com'; // keep in sync with astro.config.mjs `site`

const errors = [];
const warnings = [];

// ---- body-language check (i18n) constants.
// A localized page must carry localized body copy, not an English body under a
// translated <html lang>. The check measures the Latin-script words inside
// <main> and the share that are common English function words. English pages
// measured a median of about 19% (minimum about 7%); non-English locale pages
// measured 0% to 4%. The 10% limit sits between the two groups.
const BODY_LANG_MAX_ENGLISH_SHARE = 0.1;
// A page with fewer Latin-script words than this has no reliable share (zh, ja,
// ar and hi bodies carry few Latin words). Such pages are reported as warnings.
const BODY_LANG_MIN_LATIN_WORDS = 20;
// A page must also contain this many English function words to fail. Proper
// names such as "University of Tokyo" add a few matches to otherwise translated
// pages. A page of English prose has dozens of matches.
const BODY_LANG_MIN_ENGLISH_WORDS = 8;
// Pages a human has approved despite a high English share. Entries are built
// paths such as 'ja/tools/example/index.html'. Keep empty unless approved.
const BODY_LANG_ALLOW = [];
// English function words that are not common words in the other locales.
// Short words such as a, an, as, do, in, on, or, it, is, be, at and by also
// occur in Portuguese, German, Spanish and French, so they are left out.
const BODY_LANG_ENGLISH_WORDS = new Set([
  'the', 'and', 'of', 'to', 'for', 'with', 'you', 'your', 'our',
  'we', 'can', 'this', 'that', 'from', 'are', 'will', 'which', 'not', 'have', 'has',
  'more', 'their', 'they', 'but', 'about', 'when', 'what', 'how', 'there', 'these',
  'its', 'may', 'each', 'all', 'who', 'into', 'than', 'other', 'if',
]);
// i18n: the site supports 9 locales. English lives at the unprefixed root;
// zh / fr / ar / es / de / ja / pt / hi pages live under /<locale>/. This
// list must stay in sync with astro.config.mjs i18n.locales and
// src/lib/i18n.ts LOCALES (the consistency check below enforces it).
// Localized pages are intentional translations of the English page, so
// title/description duplication ACROSS LOCALES is expected — we only error
// on duplicates within the same locale.
const LOCALES = ['en', 'zh', 'fr', 'ar', 'es', 'de', 'ja', 'pt', 'hi'];
const localeOf = (rel) => {
  const seg = rel.split('/')[0];
  return LOCALES.includes(seg) ? seg : 'en';
};

// Product rich results need an offer, review, or rating (Google product snippet rules).
const checkProducts = (node, rel) => {
  if (Array.isArray(node)) return node.forEach((n) => checkProducts(n, rel));
  if (!node || typeof node !== 'object') return;
  if ([].concat(node['@type'] ?? []).includes('Product') &&
      !('offers' in node || 'review' in node || 'aggregateRating' in node)) {
    errors.push(`${rel}: Product "${node.name ?? '?'}" has no offers, review, or aggregateRating`);
  }
  Object.values(node).forEach((v) => checkProducts(v, rel));
};

// ---- locale-list consistency. Adding a locale means touching several
// lists; they must agree or every i18n check below silently drifts.
{
  const readList = (src, re) => {
    const m = src.match(re);
    if (!m) return null;
    return m[1]
      .split(',')
      .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
      .filter(Boolean);
  };
  const lists = [];
  try {
    const configSrc = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
    lists.push(['astro.config.mjs i18n.locales', readList(configSrc, /locales:\s*\[([^\]]*)\]/)]);
  } catch {
    /* config not present at the seam — skip */
  }
  try {
    const i18nSrc = readFileSync(join(SRC, 'lib/i18n.ts'), 'utf8');
    lists.push(['src/lib/i18n.ts LOCALES', readList(i18nSrc, /LOCALES\s*=\s*\[([^\]]*)\]/)]);
  } catch {
    /* src not present at the seam — skip */
  }
  for (const [name, list] of lists) {
    if (!list) {
      errors.push(`locale list unparseable: ${name}`);
      continue;
    }
    const same =
      list.length === LOCALES.length && LOCALES.every((l) => list.includes(l));
    if (!same) {
      errors.push(`locale lists disagree — ${name} = [${list.join(', ')}] vs validator = [${LOCALES.join(', ')}]`);
    }
  }
}

// ---- i18n source-page detection (used by the sitemap check). A built
// localized page is a "source page" when a hand-written .astro file exists
// under src/pages/<locale>/ — either a literal page (<loc>/blog/slug.astro)
// or a dynamic route (<loc>/blog/[slug].astro) whose params produce the
// built slug. astro.config uses fallbackType: '404', so a route WITHOUT a
// locale source is not built at all — meaning every built page must be a
// source page, and this detector failing open would silently re-admit
// orphan fallback pages to the sitemap.
//
// Route shapes are enumerated once (e.g. 'zh/blog/[slug]', 'blog/index' →
// 'blog', 'index' → ''), with the trailing /index stripped and the locale
// prefix separated so a built path compares segment-for-segment.
const sourceRouteShapes = new Set();
{
  const found = [];
  (function collect(dir) {
    let entries = [];
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const p = join(dir, e.name);
      if (e.isDirectory()) collect(p);
      else if (e.name.endsWith('.astro')) found.push(p);
    }
  })(join(SRC, 'pages'));
  for (const p of found) {
    const shape = relative(join(SRC, 'pages'), p)
      .split('\\')
      .join('/')
      .replace(/\.astro$/, '')
      .replace(/(^|\/)index$/, ''); // 'blog/index' → 'blog', 'index' → ''
    sourceRouteShapes.add(shape);
  }
}
function isSourcePageHtml(htmlRel) {
  // htmlRel is a built .html relative path, e.g. 'ar/tools/fit-check/index.html'
  const dir = htmlRel.endsWith('index.html')
    ? htmlRel.slice(0, -'index.html'.length).replace(/\/+$/, '')
    : htmlRel.replace(/\.html$/, '');
  const body = dir === '' ? [] : dir.split('/').filter(Boolean);
  const loc = LOCALES.includes(body[0]) ? body[0] : 'en';
  if (loc !== 'en') body.shift(); // compare the route body only
  for (const shape of sourceRouteShapes) {
    const segs = shape === '' ? [] : shape.split('/');
    const shapeLoc = LOCALES.includes(segs[0]) && segs[0] !== 'en' ? segs[0] : 'en';
    if (shapeLoc !== loc) continue;
    const routeBody = shapeLoc === 'en' ? segs : segs.slice(1);
    if (routeBody.length !== body.length) continue;
    let ok = true;
    for (let i = 0; i < routeBody.length; i++) {
      if (routeBody[i].startsWith('[')) continue; // dynamic param
      if (routeBody[i] !== body[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return true; // a concrete source route produces this page
  }
  return false;
}
// Self-test: the detector must recognize literal pages, dynamic-route pages,
// and the root. A silent regression here once made the reverse-sitemap check
// vacuous (it skipped every page), so the gate now verifies its own tools.
for (const [probe, expected] of [
  ['index.html', true],
  ['about/index.html', true],
  ['blog/x/index.html', true],
  ['zh/about/index.html', true],
  ['zh/tools/fit-check/index.html', true],
  ['zh/blog/any-slug/index.html', true],
  ['404.html', true],
  ['zh/route-with-no-source/index.html', false],
  ['fr/route-with-no-source/index.html', false],
  ['hi/blog/any-slug/index.html', true],
  ['de/route-with-no-source/index.html', false],
]) {
  if (isSourcePageHtml(probe) !== expected) {
    throw new Error(`validate-site: source-page detector self-test failed for "${probe}"`);
  }
}

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// ---- inventory: one walk of dist/ feeds the link resolver + og:image existence ----
const allFiles = walk(DIST).map((f) => relative(DIST, f).split('\\').join('/'));
const fileSet = new Set(allFiles);
const htmlRels = allFiles.filter((f) => f.endsWith('.html'));

const jsonLdTypes = new Map();

// global uniqueness (any duplicate anywhere is an error)
const seenTitles = new Map(); // value -> [rel, ...]
const seenDescs = new Map();
const seenCans = new Map();

// link/anchor resolution state
const pages = []; // { rel, dir, refs: [{ attr, raw, path, hash, hashOnly }] }
const pageIds = new Map(); // rel -> Set<id|name>
const redirectRels = new Map(); // redirect stub rel -> target path (from <meta http-equiv="refresh">)
const linkStats = { checked: 0, broken: 0 };
const fragStats = { checked: 0, dangling: 0 };
const slashOffenders = [];
const ogStats = { pages: 0, files: 0 };

// per-page SEO state collected during the single read pass below, consumed
// by the lang/dir, hreflang and self-canonical checks afterwards
const pageMeta = new Map(); // rel -> { lang, dirRtl, noindex, canonical, hreflang: Map<code, href> }

for (const rel of htmlRels) {
  const file = join(DIST, rel);
  const html = readFileSync(file, 'utf8');

  // Redirect stubs (Astro `redirects`, see astro.config.mjs) are not pages:
  // they carry no title/description/canonical/hreflang of their own. Record
  // their target (so fragment links through them can still be checked) and
  // skip every per-page SEO assertion below.
  const refresh = html.match(
    /<meta[^>]+http-equiv=["']refresh["'][^>]*content=["'][^"']*url=([^"']+)["']/i
  );
  if (refresh) {
    redirectRels.set(rel, refresh[1].trim());
    const dir = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : '';
    pages.push({ rel, dir, refs: [] });
    continue;
  }

  // ---- stale IA / theme strings in real pages (redirect stubs excluded) ----
  // The pillars were renamed to /study-in-china, /china-travel and
  // /china-sourcing; no real page may still link to the retired paths.
  for (const m of html.matchAll(/href=(?:"([^"]*)"|'([^']*)')/g)) {
    const href = m[1] ?? m[2] ?? '';
    const internal = href.startsWith('/') || href.startsWith(SITE);
    if (!internal) continue;
    if (/\/(?:[a-z]{2}\/)?(?:education|tourism|trade)(?:\/|[#?]|$)/.test(href)) {
      errors.push(`${rel}: stale pillar link "${href}" (use /study-in-china, /china-travel or /china-sourcing)`);
    }
  }
  // Japan framing was retired from the China-only business. "Japanese" (the
  // language) is fine; the standalone country name is not.
  if (localeOf(rel) === 'en' && /\bJapan\b/.test(html)) {
    errors.push(`${rel}: stale "Japan" framing in an English page`);
  }
  // Light-only design: no dark-theme selector may survive (CSS is inlined).
  if (/\[data-theme/.test(html)) {
    errors.push(`${rel}: dark-theme selector [data-theme] left in the page`);
  }

  // title
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1];
  if (!title) errors.push(`${rel}: missing <title>`);
  if (title) {
    if (!seenTitles.has(title)) seenTitles.set(title, []);
    seenTitles.get(title).push(rel);
  }

  // meta description
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!desc) errors.push(`${rel}: missing meta description`);
  else {
    if (desc.length < 50) warnings.push(`${rel}: short meta description (${desc.length})`);
    else if (desc.length > 165) warnings.push(`${rel}: long meta description (${desc.length})`);
    if (!seenDescs.has(desc)) seenDescs.set(desc, []);
    seenDescs.get(desc).push(rel);
  }

  // canonical
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) errors.push(`${rel}: missing canonical`);
  else {
    // trailingSlash: 'always': every canonical ends in a slash, including the
    // site root (https://…com/) and the locale roots (https://…com/zh/).
    if (!canonical.endsWith('/')) {
      errors.push(`${rel}: canonical has no trailing slash: ${canonical} (trailingSlash: 'always')`);
    }
    if (!seenCans.has(canonical)) seenCans.set(canonical, []);
    seenCans.get(canonical).push(rel);
  }

  // hreflang links + robots state (consumed by the cluster check below)
  const hreflang = new Map();
  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)) {
    hreflang.set(m[1], m[2]);
  }
  pageMeta.set(rel, {
    lang: html.match(/<html[^>]*\slang="([^"]+)"/)?.[1] ?? null,
    dirRtl: /<html[^>]*\sdir="rtl"/.test(html),
    noindex: /<meta name="robots" content="noindex/.test(html),
    canonical,
    hreflang,
  });

  // OG/Twitter meta completeness + og:image is absolute on host + file exists in dist
  for (const prop of ['og:title', 'og:description', 'og:image']) {
    if (!html.match(new RegExp(`<meta property="${prop}" content="`))) {
      errors.push(`${rel}: missing ${prop}`);
    }
  }
  if (!html.match(/<meta name="twitter:card" content="[^"]+"/)) errors.push(`${rel}: missing twitter:card`);
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (ogImage) {
    ogStats.pages++;
    if (!ogImage.startsWith(SITE + '/')) {
      errors.push(`${rel}: og:image is not an absolute URL on ${SITE}: "${ogImage}"`);
    } else {
      const ogFile = ogImage.slice(SITE.length + 1).split('#')[0].split('?')[0];
      if (fileSet.has(ogFile)) ogStats.files++;
      else errors.push(`${rel}: og:image file missing from dist/: ${ogFile}`);
    }
  }

  // single h1
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s === 0) errors.push(`${rel}: no H1`);
  if (h1s > 1) errors.push(`${rel}: ${h1s} H1 tags`);

  // images alt
  const imgs = html.matchAll(/<img[^>]*>/g);
  for (const img of imgs) {
    const tag = img[0];
    if (!/alt="[^"]*"/.test(tag) && !/alt=/.test(tag)) {
      warnings.push(`${rel}: <img> without alt: ${tag.slice(0, 80)}`);
    }
  }

  // fragment targets: id on any element + legacy <a name>
  const ids = new Set();
  for (const m of html.matchAll(/\sid="([^"]*)"/g)) if (m[1]) ids.add(m[1]);
  for (const m of html.matchAll(/<a\s[^>]*\sname="([^"]*)"/g)) if (m[1]) ids.add(m[1]);
  pageIds.set(rel, ids);

  // collect internal href/src references (resolved after all pages are parsed)
  const dir = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : '';
  const refs = [];
  for (const m of html.matchAll(/\s(href|src)=(?:"([^"]*)"|'([^']*)')/g)) {
    const attr = m[1];
    let raw = (m[2] ?? m[3] ?? '').trim();
    if (!raw || raw === '#') continue;
    if (/^(?:mailto:|tel:|javascript:|data:|sms:|ftp:|ws:)/i.test(raw)) continue;
    // protocol-relative: same-site is internal, anything else is external
    if (raw.startsWith('//')) {
      const host = SITE.replace(/^https?:\/\//i, '');
      const rest = raw.slice(2);
      if (rest === host || rest.startsWith(host + '/')) raw = SITE + rest.slice(host.length);
      else continue;
    }
    let path = null;
    let hash = null;
    let hashOnly = false;
    if (raw === SITE || raw.startsWith(SITE + '/') || raw.startsWith(SITE + '?') || raw.startsWith(SITE + '#'))
      path = raw.slice(SITE.length) || '/';
    else if (raw.startsWith('/')) path = raw;
    else if (/^https?:\/\//i.test(raw)) continue; // external
    else if (raw.startsWith('?')) {
      // query-only link: same page — but it can still carry a fragment
      const qHash = raw.indexOf('#');
      if (qHash === -1) continue;
      path = '';
      hash = raw.slice(qHash + 1) || null;
    } else path = raw; // page-relative

    // split off #fragment then ?query
    const hashIdx = path.indexOf('#');
    if (hashIdx !== -1) {
      hash = path.slice(hashIdx + 1) || null;
      path = path.slice(0, hashIdx);
    }
    const qIdx = path.indexOf('?');
    if (qIdx !== -1) path = path.slice(0, qIdx);
    if (hash && !path) hashOnly = true; // "#foo" → same page

    refs.push({ attr, raw, path, hash, hashOnly });

    // trailing-slash check on href URLs — under trailingSlash: 'always' every
    // internal page link ends in "/". File-like paths (/favicon.ico,
    // /og/default.jpg, /rss.xml) are assets and are exempt.
    const lastSeg = path.split('/').pop() ?? '';
    const isAsset = /\.[a-z0-9]+$/i.test(lastSeg);
    if (attr === 'href' && !hashOnly && path !== '' && !path.endsWith('/') && !isAsset) {
      slashOffenders.push(`${rel}: URL has no trailing slash: ${raw}`);
    }
  }
  pages.push({ rel, dir, refs });

  // JSON-LD parse + per-type requirements
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  for (const block of blocks) {
    let schema;
    try {
      schema = JSON.parse(block[1]);
    } catch (e) {
      errors.push(`${rel}: unparseable JSON-LD — ${e.message}`);
      continue;
    }
    checkProducts(schema, rel);
    const schemas = Array.isArray(schema) ? schema : [schema];
    for (const s of schemas) {
      if (!s['@type']) {
        errors.push(`${rel}: JSON-LD without @type`);
        continue;
      }
      const type = Array.isArray(s['@type']) ? s['@type'][0] : s['@type'];
      jsonLdTypes.set(type, (jsonLdTypes.get(type) ?? 0) + 1);

      if (type === 'FAQPage') {
        const qs = s.mainEntity ?? [];
        if (!qs.length) errors.push(`${rel}: FAQPage with no questions`);
        // every FAQ question text must appear in visible content — strip
        // <script> (JSON-LD) first, otherwise the check confirms itself;
        // decode entities + drop tags so typographic output still matches
        const decode = (s) =>
          s
            .replace(/&amp;/g, '&')
            .replace(/&quot;/g, '"')
            .replace(/&#0?39;|&apos;|’/g, "'")
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>');
        const plain = decode(html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' '))
          .replace(/\s+/g, ' ')
          .toLowerCase();
        for (const q of qs) {
          const needle = decode(q.name || '').replace(/\s+/g, ' ').toLowerCase();
          if (!needle || !plain.includes(needle)) {
            errors.push(`${rel}: FAQPage question not visible in page: "${(q.name || '').slice(0, 60)}"`);
          }
        }
      }
      if (type === 'BreadcrumbList' && !s.itemListElement?.length) {
        errors.push(`${rel}: empty BreadcrumbList`);
      }
      // Institutional profiles only disclose a last-updated date, not first publication.
      const isInstitutionalProfile = /^(?:[a-z]{2}\/)?(?:cities|universities)\/[^/]+\/index\.html$/.test(rel)
        && typeof s.about?.['@id'] === 'string' && s.about['@id'].endsWith('#subject');
      const hasArticleDate = s.datePublished || (isInstitutionalProfile && /^\d{4}-\d{2}-\d{2}$/.test(s.dateModified || ''));
      if (type === 'Article' && (!s.headline || !hasArticleDate || !s.author)) {
        errors.push(`${rel}: Article schema missing headline/datePublished/author`);
      }
      if (type === 'HowTo' && !s.step?.length) errors.push(`${rel}: HowTo without steps`);
      if (type === 'Course' && !s.name) errors.push(`${rel}: Course without name`);
      if (type === 'Organization') {
        for (const field of ['name', 'url', 'logo']) {
          if (field === 'logo' && !s.logo) warnings.push(`${rel}: Organization missing logo`);
          if (field !== 'logo' && !s[field]) errors.push(`${rel}: Organization missing ${field}`);
        }
      }
    }
  }
}

// ---- global uniqueness: any duplicate within the SAME locale is an error.
// Cross-locale duplicates are expected (a localized page is a translation of
// the English page and reuses its title/description for un-translated copy).
function flagDuplicates(map, label) {
  for (const [value, rels] of map) {
    if (rels.length <= 1) continue;
    // Group the offending rels by locale; only a same-locale pair is an error.
    const byLocale = {};
    for (const rel of rels) (byLocale[localeOf(rel)] ??= []).push(rel);
    for (const [loc, sameLocRels] of Object.entries(byLocale)) {
      if (sameLocRels.length > 1) {
        errors.push(
          `duplicate ${label} (${loc}) on ${sameLocRels.length} pages: "${value}" — ${sameLocRels.join(', ')}`
        );
      }
    }
  }
}
flagDuplicates(seenTitles, 'title');
flagDuplicates(seenDescs, 'meta description');
flagDuplicates(seenCans, 'canonical');

// ---- i18n: <html lang> / dir must match the page's URL locale. Pages under
// /ar/ additionally render dir="rtl". With fallbackType: '404' every built
// page has a localized source, so this must hold on every page; the root 404
// (English-only, noindex) is the one deliberate exception.
for (const rel of htmlRels) {
  if (rel === '404.html' || rel.includes('/404/')) continue;
  if (redirectRels.has(rel)) continue; // redirect stubs have no lang/dir contract
  const meta = pageMeta.get(rel);
  const urlLocale = localeOf(rel);
  if (!meta.lang) {
    errors.push(`${rel}: <html> missing lang attribute`);
  } else {
    const langBase = meta.lang.split('-')[0];
    if (langBase !== urlLocale) {
      errors.push(`${rel}: <html lang="${meta.lang}"> does not match URL locale "${urlLocale}"`);
    }
  }
  if (rel.startsWith('ar/')) {
    if (!meta.dirRtl) {
      errors.push(`${rel}: Arabic page missing dir="rtl"`);
    }
  } else if (meta.dirRtl) {
    errors.push(`${rel}: non-Arabic page has dir="rtl"`);
  }
}

// ---- hreflang cluster check. Every indexable page must emit the full
// cluster (en/zh/fr/ar/es + x-default); every target must be a built page
// whose own canonical equals the target URL, and every non-self entry must
// be reciprocated by the target (it links back to this page's canonical).
// The homepage clusters once shipped with a trailing-slash mismatch between
// hreflang targets and canonicals — exactly the class of bug this catches.
{
  const canonicalToRel = new Map();
  for (const [rel, meta] of pageMeta) {
    if (meta.canonical) canonicalToRel.set(meta.canonical, rel);
  }
  const expectedCodes = new Set([...LOCALES, 'x-default']);
  for (const [rel, meta] of pageMeta) {
    if (meta.noindex) continue; // 404s and legal noindex candidates emit no cluster
    if (!meta.canonical) continue; // flagged by the canonical check
    const got = new Set(meta.hreflang.keys());
    const missing = [...expectedCodes].filter((c) => !got.has(c));
    const extra = [...got].filter((c) => !expectedCodes.has(c));
    if (missing.length || extra.length) {
      errors.push(
        `${rel}: hreflang cluster incomplete — missing [${missing.join(', ')}]${extra.length ? `, unexpected [${extra.join(', ')}]` : ''}`
      );
      continue;
    }
    const loc = localeOf(rel);
    for (const [code, href] of meta.hreflang) {
      if (code === loc) {
        // the self-entry must equal the page's own canonical
        if (href !== meta.canonical) {
          errors.push(`${rel}: hreflang "${code}" self-reference ${href} != canonical ${meta.canonical}`);
        }
        continue;
      }
      const targetRel = canonicalToRel.get(href);
      if (!targetRel) {
        errors.push(`${rel}: hreflang "${code}" target ${href} is no built page's canonical`);
        continue;
      }
      if (code === 'x-default' && localeOf(targetRel) !== 'en') {
        errors.push(`${rel}: hreflang x-default must point at the English tree, got ${href}`);
        continue;
      }
      const back = pageMeta.get(targetRel)?.hreflang.get(loc);
      if (back !== meta.canonical) {
        errors.push(
          `${rel}: hreflang "${code}" → ${href} is not reciprocal (target does not link back to ${meta.canonical})`
        );
      }
    }
  }
}

// ---- internal link + fragment anchor resolution (single pass, in-memory) ----
function resolveInternal(path, fromDir) {
  if (path === '' || path === '/') return 'index.html';
  let p = path;
  if (!p.startsWith('/')) {
    // page-relative: resolve against the current page's directory
    const parts = fromDir ? fromDir.split('/') : [];
    for (const seg of p.split('/')) {
      if (seg === '' || seg === '.') continue;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    }
    p = '/' + parts.join('/');
  }
  p = p.replace(/\/+$/, ''); // trailingSlash: 'always' — resolve with or without the slash; the href check flags a missing one
  if (p === '' || p === '/') return 'index.html';
  const clean = p.replace(/^\//, '');
  if (clean === '404') return '404.html'; // links to /404 are ignored (never an error)
  if (fileSet.has(clean + '/index.html')) return clean + '/index.html';
  if (fileSet.has(clean + '.html')) return clean + '.html';
  if (fileSet.has(clean)) return clean; // static asset (css/js/jpg/svg/xml/...)
  return null;
}

for (const page of pages) {
  for (const ref of page.refs) {
    linkStats.checked++;
    const target = ref.hashOnly ? page.rel : resolveInternal(ref.path, page.dir);
    if (!ref.hashOnly && ref.path.replace(/\/+$/, '') === '/404') continue; // links TO /404 ignored
    if (!target) {
      linkStats.broken++;
      errors.push(`${page.rel}: broken internal link "${ref.raw}"`);
      continue;
    }
    if (ref.hash) {
      fragStats.checked++;
      // Follow redirect stubs (e.g. /education#apply -> /study-in-china/#apply):
      // a 301 keeps the original fragment, so the anchor must exist on the
      // final target, not on the stub.
      let finalTarget = target;
      for (let hops = 0; redirectRels.has(finalTarget) && hops < 5; hops++) {
        const next = resolveInternal(redirectRels.get(finalTarget).split('#')[0], '');
        if (!next) break;
        finalTarget = next;
      }
      if (finalTarget.endsWith('.html')) {
        const ids = pageIds.get(finalTarget);
        if (!ids?.has(ref.hash)) {
          fragStats.dangling++;
          errors.push(
            `${page.rel}: dangling fragment "#${ref.hash}" — no matching id/name in ${finalTarget === page.rel ? 'the same page' : finalTarget}`
          );
        }
      }
      // fragments into non-HTML assets (e.g. svg sprites) are not verified
    }
  }
}

// ---- trailing-slash href violations become errors ----
for (const offender of slashOffenders) errors.push(`${offender} (trailingSlash: 'always')`);

// ---- {{VERIFY}} survival: the marker contract is that owners confirm facts ----
const TEXT_EXT = /\.(?:astro|ts|tsx|js|jsx|mjs|cjs|md|mdx|json|css|scss|txt|yaml|yml|html)$/;
let verifyCount = 0;
try {
  for (const f of walk(SRC)) {
    if (!TEXT_EXT.test(f)) continue;
    if (readFileSync(f, 'utf8').includes('{{VERIFY}}')) verifyCount++;
  }
} catch {
  warnings.push(`could not walk src/ for {{VERIFY}} markers at: ${SRC}`);
}
if (verifyCount === 0) {
  errors.push(
    '{{VERIFY}} markers: 0 files found in src/ — owner-confirmation contract broken (content awaiting review was likely deleted silently)'
  );
}

// ---- sitemap coverage ----
const sitemapUrls = [...readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => m[1]
);
for (const url of sitemapUrls) {
  if (!url.endsWith('/')) {
    errors.push(`sitemap URL has no trailing slash: ${url} (trailingSlash: 'always')`);
  }
}
// Built URLs in canonical form: every page URL ends in a slash.
const builtUrls = new Set(
  htmlRels.map((rel) => {
    const u = rel.replace(/index\.html$/, '').replace(/\.html$/, '');
    const withSlash = u === '' || u.endsWith('/') ? u : u + '/';
    return new URL('/' + withSlash, SITE).href;
  })
);

// privacy / terms are indexable but deliberately kept out of the sitemap in
// every locale (a sitemap need not be exhaustive); the root 404 is noindex.
const EXCLUDED_FROM_SITEMAP = new Set(['privacy', 'terms']);

// Legacy URLs that exist only as redirect stubs must never be in the sitemap.
const redirectUrls = new Set(
  [...redirectRels.keys()].map((rel) => {
    const u = rel.replace(/index\.html$/, '').replace(/\.html$/, '');
    const withSlash = u === '' || u.endsWith('/') ? u : u + '/';
    return new URL('/' + withSlash, SITE).href;
  })
);
for (const url of sitemapUrls) {
  if (redirectUrls.has(url)) errors.push(`sitemap includes legacy redirect URL: ${url}`);
}

for (const url of sitemapUrls) {
  if (!builtUrls.has(url)) errors.push(`sitemap URL has no built page: ${url}`);
}
// Reverse direction: the sitemap must not contain error pages (noindex 404s)
// or the excluded legal pages. A 404 or excluded page in the sitemap is an
// error — search engines would crawl what we told them to skip.
for (const url of sitemapUrls) {
  const p = url.replace(SITE, '').replace(/\/$/, '') || '/';
  const tail = p.split('/').filter((s) => s && !LOCALES.includes(s));
  if (tail[tail.length - 1] === '404' || p === '/404') {
    errors.push(`sitemap includes a 404/error page: ${url}`);
  }
  if (EXCLUDED_FROM_SITEMAP.has(tail[tail.length - 1])) {
    errors.push(`sitemap includes excluded legal page: ${url}`);
  }
}
// Every built, indexable, sitemap-eligible page must actually be in the
// sitemap. isSourcePageHtml gates this: with fallbackType: '404' every built
// page has a hand-written source route, so a page failing that check signals
// a build/orphan problem rather than an intentional exclusion.
for (const b of builtUrls) {
  const path = b.replace(SITE, '') || '/';
  if (path === '/404' || path.includes('/404')) continue;
  const tail = path.split('/').filter((s) => s && !LOCALES.includes(s));
  if (EXCLUDED_FROM_SITEMAP.has(tail[tail.length - 1])) continue;
  const pathNoRoot = path.replace(/^\/|\/$/g, '');
  const htmlRel =
    pathNoRoot === ''
      ? 'index.html'
      : pathNoRoot.includes('/')
        ? pathNoRoot + '/index.html'
        : pathNoRoot + '.html';
  if (redirectRels.has(htmlRel)) continue; // redirect stubs are not sitemap pages
  if (!isSourcePageHtml(htmlRel)) continue;
  const inSitemap = sitemapUrls.includes(b);
  if (!inSitemap) errors.push(`built page missing from sitemap: ${path}`);
}

// ---- self-canonical check (i18n). Every non-default-locale page must
// canonicalize to its own localized URL (not the English twin, not a hub
// page). The canonical is the source of truth for "which page is this"; a
// /zh/… page that canonicals to /… or to a parent hub is a regression.
for (const [rel, meta] of pageMeta) {
  const loc = localeOf(rel);
  if (loc === 'en') continue;
  if (meta.noindex) continue; // noindex pages have no canonical requirement
  if (!meta.canonical) continue; // missing canonical already flagged above
  // The page's own URL, derived from the built path.
  const ownPath = rel.replace(/index\.html$/, '').replace(/\.html$/, '');
  const ownUrl = new URL('/' + (ownPath === '' || ownPath.endsWith('/') ? ownPath : ownPath + '/'), SITE).href;
  if (meta.canonical !== ownUrl) {
    errors.push(`${rel}: canonical "${meta.canonical}" != own URL "${ownUrl}" (must self-canonicalize)`);
  }
}

// ---- body-language check (i18n). Runs after the self-canonical check so the
// legal-page list (EXCLUDED_FROM_SITEMAP) is already defined.
const bodyLangStats = { measured: 0, failed: 0, allowed: 0, unmeasured: 0 };
for (const rel of htmlRels) {
  if (rel === '404.html' || rel.includes('/404/')) continue;
  if (redirectRels.has(rel)) continue; // redirect stubs have no body copy
  const loc = localeOf(rel);
  if (loc === 'en') continue;
  // legal pages: same exclusion list the sitemap check uses
  const slug = rel
    .replace(/index\.html$/, '')
    .split('/')
    .filter((s) => s && !LOCALES.includes(s))
    .pop();
  if (EXCLUDED_FROM_SITEMAP.has(slug)) continue;
  const html = readFileSync(join(DIST, rel), 'utf8');
  const mainMatch = html.match(/<main[\s>][\s\S]*?<\/main>/);
  if (!mainMatch) continue;
  const text = mainMatch[0]
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&[a-zA-Z][a-zA-Z0-9]*;/g, ' ');
  // apostrophes stay inside a word so "Xi'an" is not read as the function word "an"
  const words = text.match(/[A-Za-z\u00C0-\u024F]+(?:['’][A-Za-z\u00C0-\u024F]+)*/g) ?? [];
  if (words.length < BODY_LANG_MIN_LATIN_WORDS) {
    bodyLangStats.unmeasured++;
    warnings.push(
      `${rel}: body language not measured (locale ${loc}): ${words.length} Latin-script words, minimum ${BODY_LANG_MIN_LATIN_WORDS}`
    );
    continue;
  }
  bodyLangStats.measured++;
  const english = words.filter((w) => BODY_LANG_ENGLISH_WORDS.has(w.toLowerCase())).length;
  const share = english / words.length;
  if (share <= BODY_LANG_MAX_ENGLISH_SHARE || english < BODY_LANG_MIN_ENGLISH_WORDS) continue;
  const line = `${rel}: body is ${(share * 100).toFixed(1)}% English function words (locale ${loc}, limit ${BODY_LANG_MAX_ENGLISH_SHARE * 100}%)`;
  if (BODY_LANG_ALLOW.includes(rel)) {
    bodyLangStats.allowed++;
    warnings.push(`${line} - allowlisted in BODY_LANG_ALLOW`);
  } else {
    bodyLangStats.failed++;
    errors.push(line);
  }
}

// ---- IA migration expectations -------------------------------------------------
// The China-only IA renames the pillars, keeps /blog and the per-pillar FAQ
// pages under their new names, merges /countries/china into /study-in-china,
// and retires the Japan routes. Required routes must be real pages in every
// locale; retired routes may only exist as redirect stubs (never real pages,
// never sitemap entries).
const localePrefixes = ['', ...LOCALES.filter((l) => l !== 'en').map((l) => l + '/')];
const REQUIRED_ROUTE_BODIES = [
  'study-in-china',
  'study-in-china/faq',
  'china-travel',
  'china-travel/faq',
  'china-sourcing',
  'china-sourcing/faq',
  'blog',
  'guides',
  'faq',
  'tools',
];
const RETIRED_ROUTE_BODIES = [
  'education',
  'education/faq',
  'tourism',
  'tourism/faq',
  'trade',
  'trade/faq',
  'countries/china',
  'countries/japan',
  'cities/kyoto',
  'cities/osaka',
  'cities/tokyo',
  'guides/japan-travel-guide',
  'compare/china-vs-japan-travel',
];
for (const prefix of localePrefixes) {
  for (const body of REQUIRED_ROUTE_BODIES) {
    const rel = `${prefix}${body}/index.html`;
    if (!fileSet.has(rel)) errors.push(`IA: required route missing: /${prefix}${body}/`);
  }
  for (const body of RETIRED_ROUTE_BODIES) {
    const rel = `${prefix}${body}/index.html`;
    if (fileSet.has(rel) && !redirectRels.has(rel)) {
      errors.push(`IA: retired route is still a real page: /${prefix}${body}/ (must 301 from netlify.toml)`);
    }
    const url = new URL(`/${prefix}${body}/`, SITE).href;
    if (sitemapUrls.includes(url)) errors.push(`IA: retired route still in sitemap: /${prefix}${body}/`);
  }
}

// Locale parity: every locale tree mirrors the English tree (i18n has no
// fallback), so each locale must build the same number of real pages as
// English. Redirect stubs and the root 404 are not pages.
{
  const counts = new Map(LOCALES.map((l) => [l, 0]));
  for (const rel of htmlRels) {
    if (rel === '404.html' || rel.includes('/404/')) continue;
    if (redirectRels.has(rel)) continue;
    counts.set(localeOf(rel), (counts.get(localeOf(rel)) ?? 0) + 1);
  }
  const enCount = counts.get('en');
  for (const [loc, n] of counts) {
    if (n !== enCount) errors.push(`IA: locale "${loc}" builds ${n} pages but en builds ${enCount} (locale trees must mirror)`);
  }
}

// ---- redirect integrity: every rule in netlify.toml must point at a page that
// exists in dist/, must not loop, and every forced rule must shadow a matching
// Astro redirect stub (the two redirect maps must agree). Legacy rules are
// checked the same way now that their targets are maintained here.
try {
  const norm = (p) => {
    const q = p.split('#')[0].split('?')[0];
    return q.replace(/\/+$/, '') || '/';
  };
  const targetExists = (to) => {
    if (/^https?:\/\//i.test(to)) return true; // external target
    const path = norm(to);
    if (path === '/') return fileSet.has('index.html');
    const clean = path.replace(/^\//, '');
    return fileSet.has(clean + '/index.html') || fileSet.has(clean + '.html') || fileSet.has(clean);
  };
  const tomlSrc = readFileSync(join(ROOT, 'netlify.toml'), 'utf8');
  const blocks = tomlSrc.split('[[redirects]]').slice(1);
  const rules = blocks.map((block) => ({
    from: block.match(/from\s*=\s*"([^"]+)"/)?.[1],
    to: block.match(/to\s*=\s*"([^"]+)"/)?.[1],
    status: block.match(/status\s*=\s*(\d+)/)?.[1] ?? '301',
    force: /force\s*=\s*true/.test(block),
  }));
  const stubByPath = new Map();
  for (const [rel, target] of redirectRels) {
    const u = rel.replace(/index\.html$/, '').replace(/\.html$/, '');
    stubByPath.set('/' + u.replace(/\/+$/, ''), target);
  }
  const froms = new Set();
  for (const rule of rules) {
    if (!rule.from || !rule.to) {
      errors.push(`netlify.toml: malformed redirect rule ${JSON.stringify(rule)}`);
      continue;
    }
    if (/[:*]/.test(rule.from)) {
      errors.push(`netlify.toml: dynamic redirect source not supported by this check: ${rule.from}`);
      continue;
    }
    const from = norm(rule.from);
    if (froms.has(from)) errors.push(`netlify.toml: duplicate redirect source ${from}`);
    froms.add(from);
    if (rule.status === '410') continue;
    if (!targetExists(rule.to)) {
      errors.push(`netlify.toml: redirect target does not exist in dist: ${rule.from} -> ${rule.to}`);
    }
    if (norm(rule.to) === from) errors.push(`netlify.toml: redirect loop ${rule.from} -> ${rule.to}`);
    if (rule.force) {
      const stub = stubByPath.get(from);
      if (!stub) errors.push(`netlify.toml: forced redirect has no Astro stub: ${rule.from}`);
      else if (norm(stub) !== norm(rule.to)) {
        errors.push(`netlify.toml: forced redirect ${rule.from} -> ${rule.to} disagrees with Astro stub -> ${stub}`);
      }
    }
  }
  for (const [from, target] of stubByPath) {
    if (!targetExists(target)) errors.push(`Astro redirect stub target does not exist in dist: ${from} -> ${target}`);
    if (!froms.has(from)) errors.push(`Astro redirect stub has no netlify.toml rule: ${from}`);
  }
  // Second pass: no rule may point at another redirect source (no chains).
  for (const rule of rules) {
    if (!rule.from || !rule.to || rule.status === '410') continue;
    if (/[:*]/.test(rule.from)) continue;
    if (froms.has(norm(rule.to))) {
      errors.push(`netlify.toml: redirect chain ${rule.from} -> ${rule.to} (target is itself a redirect source)`);
    }
  }
} catch (e) {
  if (e?.code !== 'ENOENT') throw e; // netlify.toml absent at a validator seam: skip
}

// ---- report ----
console.log(`Pages checked: ${htmlRels.length}`);
console.log(`Redirect stubs: ${redirectRels.size}`);
console.log(`Sitemap URLs: ${sitemapUrls.length}`);
console.log('JSON-LD types:', Object.fromEntries([...jsonLdTypes.entries()].sort()));
console.log(`Internal links: ${linkStats.checked} checked, ${linkStats.broken} broken`);
console.log(`Anchors: ${fragStats.checked} checked, ${fragStats.dangling} dangling`);
console.log(`Trailing slashes: ${slashOffenders.length} offending URLs`);
console.log(`OG meta: ${ogStats.pages}/${htmlRels.length} pages complete, ${ogStats.files} og:image files verified`);
console.log(`{{VERIFY}} files: ${verifyCount}`);
console.log(
  `Body language: ${bodyLangStats.measured} locale pages measured, ${bodyLangStats.failed} over ${BODY_LANG_MAX_ENGLISH_SHARE * 100}% English, ${bodyLangStats.allowed} allowlisted, ${bodyLangStats.unmeasured} not measured (<${BODY_LANG_MIN_LATIN_WORDS} Latin words)`
);
console.log('');
if (warnings.length) {
  console.log(`⚠ ${warnings.length} warnings:`);
  warnings.forEach((w) => console.log('  ' + w));
}
if (errors.length) {
  console.log(`✗ ${errors.length} errors:`);
  errors.forEach((e) => console.log('  ' + e));
  process.exit(1);
}
console.log('✓ All checks passed');
