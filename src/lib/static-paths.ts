/**
 * getStaticPaths helpers for the [slug] route shells. Every locale's shell
 * (src/pages/[<locale>/]<section>/[slug].astro) delegates here so the set of
 * generated slugs is defined once; the page markup lives in
 * src/components/pages/<Section>DetailPage.astro.
 *
 * Each helper takes the shell's locale: localized routes generate the same
 * slugs as English, resolved through localizedEntries so a missing
 * translation falls back to the English entry (the route still exists).
 */
import { getCollection } from 'astro:content';
import { DEFAULT_LOCALE, type Locale } from './i18n';
import { localizedEntries, entrySlug } from './content';
import { COMPARISONS } from '../data/comparisons';

/**
 * Routes retired in the China-only IA (see specs/redirect-plan.md). The
 * content files stay in src/content until the content package removes them;
 * filtering here keeps their pages out of the build. Permanent redirects for
 * every retired URL live in netlify.toml (and astro.config.mjs redirects).
 * The Japan entries were 410 on the new site; this repo keeps them 301 to the
 * closest surviving page so existing in-copy links still resolve (Option B).
 */
export const REMOVED = {
  cities: ['kyoto', 'osaka', 'tokyo'],
  // /countries/china merged into the study pillar; Japan is retired entirely.
  countries: ['china', 'japan'],
  guides: ['japan-travel-guide'],
  comparisons: ['china-vs-japan-travel'],
} as const;

export function isRemoved(collection: keyof typeof REMOVED, slug: string): boolean {
  return (REMOVED[collection] as readonly string[]).includes(slug);
}

function withoutRemoved<T>(entries: T[], collection: keyof typeof REMOVED, slugOf: (entry: T) => string): T[] {
  return entries.filter((entry) => !isRemoved(collection, slugOf(entry)));
}

export async function blogPaths(locale: Locale = DEFAULT_LOCALE) {
  const entries = localizedEntries(await getCollection('blog'), locale);
  return entries.map((post) => ({ params: { slug: entrySlug(post) }, props: { post } }));
}

export async function guidePaths(locale: Locale = DEFAULT_LOCALE) {
  const entries = withoutRemoved(
    localizedEntries(await getCollection('guides'), locale),
    'guides',
    entrySlug
  );
  return entries.map((g) => ({ params: { slug: entrySlug(g) }, props: { guide: g } }));
}

export async function cityPaths(locale: Locale = DEFAULT_LOCALE) {
  const entries = withoutRemoved(
    localizedEntries(await getCollection('cities'), locale),
    'cities',
    entrySlug
  );
  return entries.map((c) => ({ params: { slug: entrySlug(c) }, props: { city: c } }));
}

export async function universityPaths(locale: Locale = DEFAULT_LOCALE) {
  const entries = localizedEntries(await getCollection('universities'), locale);
  return entries.map((u) => ({ params: { slug: entrySlug(u) }, props: { university: u } }));
}

export async function countryPaths(locale: Locale = DEFAULT_LOCALE) {
  const entries = withoutRemoved(
    localizedEntries(await getCollection('countries'), locale),
    'countries',
    entrySlug
  );
  return entries.map((c) => ({ params: { slug: entrySlug(c) }, props: { country: c } }));
}

export function comparePaths() {
  // Slugs are identical across locales; the en set is the slug source of truth.
  return COMPARISONS.en
    .filter((c) => !isRemoved('comparisons', c.slug))
    .map((c) => ({ params: { slug: c.slug }, props: { c } }));
}
