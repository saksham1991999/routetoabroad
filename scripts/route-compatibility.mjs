#!/usr/bin/env node
/**
 * Check the public route baseline and emit preview-compatible aliases/feeds.
 * Run after Astro build and validate-site.mjs, before handing dist/ to Netlify.
 * Run with --verify-only to check the HTML/sitemap without writing anything.
 */
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://routetoabroad.com';
const contract = JSON.parse(readFileSync(new URL('../tests/fixtures/route-compatibility.json', import.meta.url), 'utf8'));
const xmlDocument = inner => '<?xml version="1.0" encoding="UTF-8"?>\n' + inner + '\n';
const tags = (xml, tag) => [...xml.matchAll(new RegExp(`<${tag}>([^<]+)</${tag}>`, 'g'))].map(m => m[1]);
const norm = p => p.replace(/\/+$/, '') || '/';
const slug = (locale, stem) => '/' + [locale === 'en' ? '' : locale, stem.slice(1)].filter(Boolean).join('/');
const withSlash = p => p === '/' ? p : p + '/';
const canonicalUrl = p => SITE + withSlash(p);

function readCanonicals(html) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const urls = [];
  for (const link of head.matchAll(/<link\b[^>]*>/gi)) {
    const attributes = new Map([...link[0].matchAll(/\s([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
      .map(m => [m[1].toLowerCase(), m[2] ?? m[3] ?? m[4]]));
    if (attributes.get('rel')?.toLowerCase().split(/\s+/).includes('canonical')) urls.push(attributes.get('href'));
  }
  return urls;
}

function requireUnique(values, label) {
  assert.equal(new Set(values).size, values.length, `duplicate address in ${label}`);
}

export function isStagingContext(context) {
  return Boolean(context && context !== 'production');
}

export function verifyAndBuild(root, { context, verifyOnly = false } = {}) {
  const dist = join(root, 'dist');
  const read = file => readFileSync(join(dist, file), 'utf8');
  const sitemapIndex = read('sitemap-index.xml');
  const chunkNames = tags(sitemapIndex, 'loc').map(loc => {
    assert.match(loc, /^https:\/\/routetoabroad\.com\/sitemap-\d+\.xml$/, `unexpected sitemap chunk: ${loc}`);
    return new URL(loc).pathname.slice(1);
  });
  assert.ok(chunkNames.length, 'main sitemap contains no chunks');
  requireUnique(chunkNames, 'main sitemap index');
  const urlsByLocale = new Map(contract.locales.map(locale => [locale, new Map()]));
  for (const file of chunkNames) {
    for (const entry of read(file).matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = tags(entry[1], 'loc');
      assert.equal(loc.length, 1, `entry has no unique <loc> in ${file}`);
      const url = new URL(loc[0]);
      const path = norm(url.pathname);
      assert.equal(url.href, canonicalUrl(path), `non-canonical sitemap address: ${loc[0]}`);
      const first = path.split('/')[1];
      assert.notEqual(first, 'en', `English alias in sitemap: ${url.href}`);
      const locale = urlsByLocale.has(first) ? first : 'en';
      const stem = locale === 'en' ? path : path.slice(locale.length + 1) || '/';
      assert.ok(!contract.sitemapExcluded.includes(stem), `excluded path in sitemap: ${url.href}`);
      assert.ok(!urlsByLocale.get(locale).has(stem), `duplicate sitemap address: ${url.href}`);
      urlsByLocale.get(locale).set(stem, entry[0]);
    }
  }
  const mustExist = [...contract.referenceRoutes, ...contract.productionSitemapExtras];
  requireUnique(mustExist, 'pinned route manifest');
  // A sitemap entry introduced in one locale must appear (and self-canonicalize)
  // in every supported locale, even before it is pinned in the manifest.
  const allStems = new Set([...mustExist, ...[...urlsByLocale.values()].flatMap(routes => [...routes.keys()])]);
  const checkedCanonicals = new Set();
  for (const locale of contract.locales) {
    const sitemapRoutes = urlsByLocale.get(locale);
    for (const stem of allStems) {
      const path = slug(locale, stem);
      const indexed = !contract.sitemapExcluded.includes(stem);
      assert.equal(sitemapRoutes.has(stem), indexed, `wrong sitemap inclusion: ${path}`);
      const html = read(join(path.slice(1), 'index.html'));
      const canonicals = readCanonicals(html);
      assert.deepEqual(canonicals, [canonicalUrl(path)], `not self-canonical: ${path}`);
      assert.ok(!checkedCanonicals.has(canonicals[0]), `duplicate HTML canonical: ${canonicals[0]}`);
      checkedCanonicals.add(canonicals[0]);
      if (indexed) {
        assert.ok(!/<meta name="robots" content="[^"]*\bnoindex\b/i.test(html), `indexed page has noindex: ${path}`);
      }
    }
  }
  for (const path of contract.productionFiles) {
    assert.ok(existsSync(join(dist, path.slice(1))), `missing production file: ${path}`);
  }
  if (verifyOnly) return checkedCanonicals.size;

  // Locale feeds are compatibility URLs, not a change to the existing robots
  // Sitemap directive or the production sitemap already used by search tools.
  // Reuse each entry verbatim to retain hreflang, lastmod, and stable canonicals.
  mkdirSync(join(dist, 'sitemaps'), { recursive: true });
  for (const [locale, routes] of urlsByLocale) {
    const inner = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${[...routes.values()].join('')}</urlset>`;
    writeFileSync(join(dist, 'sitemaps', locale + '.xml'), xmlDocument(inner));
  }
  const children = contract.locales.map(l => `<sitemap><loc>${SITE}/sitemaps/${l}.xml</loc></sitemap>`).join('');
  writeFileSync(join(dist, 'sitemap.xml'), xmlDocument(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${children}</sitemapindex>`));
  for (const path of contract.referenceFiles) {
    assert.ok(existsSync(join(dist, path.slice(1))), `missing reference compatibility file: ${path}`);
  }

  // The reference issues /en aliases. Generate only known English routes,
  // including existing legacy redirects with one hop to their final targets.
  // Unknown /en/... paths remain 404. Netlify normalizes the optional source
  // slash, and the destination is the production trailing-slash canonical.
  assert.ok(!existsSync(join(dist, 'en')), 'English alias would shadow a generated /en page');
  assert.ok(!existsSync(join(dist, '_redirects')), 'refusing to overwrite another _redirects file');
  const aliases = new Map([...new Set([...mustExist, ...urlsByLocale.get('en').keys()])].map(p => [p, withSlash(p)]));
  const toml = readFileSync(join(root, 'netlify.toml'), 'utf8');
  for (const block of toml.split('[[redirects]]').slice(1)) {
    const from = block.match(/^\s*from\s*=\s*"([^"]+)"/m)?.[1];
    const to = block.match(/^\s*to\s*=\s*"([^"]+)"/m)?.[1];
    const status = block.match(/^\s*status\s*=\s*(\d+)/m)?.[1];
    if (!from || !to || status !== '301') continue;
    const first = from.split('/')[1];
    if (urlsByLocale.has(first)) continue;
    assert.ok(aliases.has(norm(to)), `legacy English alias has no canonical target: ${from} -> ${to}`);
    assert.ok(!aliases.has(norm(from)), `legacy alias would shadow canonical: ${from}`);
    aliases.set(norm(from), withSlash(norm(to)));
  }
  const lines = [...aliases].map(([from, to]) => `/en${from === '/' ? '' : from} ${to} 301`);
  writeFileSync(join(dist, '_redirects'), lines.join('\n') + '\n');

  if (isStagingContext(context)) {
    assert.ok(!existsSync(join(dist, '_headers')), 'refusing to overwrite another _headers file');
    // Crawlers must be able to read noindex; do not add Disallow: /.
    writeFileSync(join(dist, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n');
    writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /.netlify/functions/\n');
  } else {
    assert.match(read('robots.txt'), /^Sitemap: https:\/\/routetoabroad\.com\/sitemap-index\.xml\s*$/m);
  }
  return checkedCanonicals.size;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const n = verifyAndBuild(process.cwd(), {
    context: process.env.CONTEXT,
    verifyOnly: process.argv.includes('--verify-only'),
  });
  console.log(`Route compatibility: ${n} canonical HTML URLs checked (${process.env.CONTEXT || 'local'}).`);
}
