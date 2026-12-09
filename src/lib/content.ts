/**
 * Localized content-collection access.
 *
 * Localized copies of collection entries live in per-locale subdirectories
 * (`src/content/blog/zh/<slug>.md`) with the SAME slug as the English file.
 * The glob loader keeps the subdirectory in the entry id (`zh/<slug>`), so
 * these helpers are the single place that knows how to map (slug, locale) →
 * entry:
 *
 *  - `localizedEntries`  → all entries for a locale, falling back to the
 *    English entry for anything not yet translated (keeps every localized
 *    route alive even if a translation lags).
 *  - `localizedEntry`    → one entry by slug for a locale, same fallback.
 *  - `entrySlug`         → the URL slug of an entry, whatever its locale.
 */
import { DEFAULT_LOCALE, LOCALES, type Locale } from './i18n';

interface LocalizedEntry {
  id: string;
  data: { locale?: Locale };
}

export interface EntryWithSlug {
  id: string;
}

/** The URL slug of an entry — localized ids are `<locale>/<slug>`, en ids are `<slug>`. */
export function entrySlug(entry: EntryWithSlug): string {
  return entry.id.includes('/') ? entry.id.split('/').slice(1).join('/') : entry.id;
}

function isBaseEntry(entry: LocalizedEntry): boolean {
  return !entry.id.includes('/');
}

/**
 * Build-time guard: an entry under a subdirectory must carry a KNOWN locale
 * prefix that matches its declared `locale` field. Without this a mistyped
 * locale folder (or a drifting frontmatter field) silently drops content
 * from every locale's routes.
 */
function assertValidLocale(entry: LocalizedEntry): void {
  if (!entry.id.includes('/')) return;
  const prefix = entry.id.split('/')[0];
  if (!LOCALES.includes(prefix as Locale)) {
    throw new Error(
      `Content entry "${entry.id}" lives in an unrecognized locale directory "/${prefix}/" — expected one of: ${LOCALES.join(', ')}`
    );
  }
  const declared = (entry.data as { locale?: Locale }).locale;
  if (declared && declared !== prefix) {
    throw new Error(
      `Content entry "${entry.id}" declares locale "${declared}" but lives in the "/${prefix}/" directory — the two must match`
    );
  }
}

function localePrefix(locale: Locale): string {
  return `${locale}/`;
}

/**
 * All entries for `locale`: localized copies where they exist, English
 * entries where they don't (missing translations must never 404 a route).
 */
export function localizedEntries<T extends LocalizedEntry>(entries: T[], locale: Locale): T[] {
  for (const entry of entries) assertValidLocale(entry);
  if (locale === DEFAULT_LOCALE) return entries.filter(isBaseEntry);
  const localized = entries.filter((e) => e.id.startsWith(localePrefix(locale)));
  const translatedSlugs = new Set(localized.map(entrySlug));
  const fallbacks = entries.filter((e) => isBaseEntry(e) && !translatedSlugs.has(entrySlug(e)));
  return [...localized, ...fallbacks];
}

/**
 * Merge a localized entry's data over its English base entry's data.
 *
 * New profile-template fields (ranking signals, fee items, related links …)
 * are authored only on the English base entries. Localized copies keep their
 * translated legacy fields but may not define the new ones. Spreading the
 * localized data last would overwrite base values with `undefined`, so only
 * defined values are copied. The English entry itself is returned unchanged.
 */
export function dataWithBaseFallback<T extends LocalizedEntry & { data: Record<string, unknown> }>(
  entry: T,
  all: T[]
): T['data'] {
  const slug = entrySlug(entry);
  const base = all.find((e) => isBaseEntry(e) && entrySlug(e) === slug);
  if (!base || base === entry) return entry.data;
  const merged: Record<string, unknown> = { ...base.data };
  for (const [key, value] of Object.entries(entry.data)) {
    if (value !== undefined) merged[key] = value;
  }
  return merged as T['data'];
}

/** One entry by slug for `locale`, falling back to the English entry. */
export function localizedEntry<T extends LocalizedEntry>(
  entries: T[],
  slug: string,
  locale: Locale
): T | undefined {
  for (const entry of entries) assertValidLocale(entry);
  if (locale !== DEFAULT_LOCALE) {
    const hit = entries.find((e) => e.id === `${locale}/${slug}`);
    if (hit) return hit;
  }
  return entries.find((e) => isBaseEntry(e) && entrySlug(e) === slug);
}
