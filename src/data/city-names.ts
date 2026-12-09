/**
 * Localized display names for the cities that host RouteToAbroad offices,
 * keyed by the stable `id` field of SITE.offices (src/lib/site.ts). The
 * English `city` values in SITE stay canonical for schema/NAP data; this map
 * is only for visible chrome copy (PageHero coords rail, homepage stamp).
 *
 * Locales not listed here (and any unknown id) fall back to the English
 * city name via cityName(), so adding a locale never breaks a build.
 */
import { type Locale } from '../lib/i18n';
import { SITE } from '../lib/site';

export type OfficeCityId = (typeof SITE.offices)[number]['id'];

export const CITY_NAMES: Partial<Record<Locale, Record<OfficeCityId, string>>> = {
  en: { chongqing: 'Chongqing' },
  zh: { chongqing: '重庆' },
  fr: { chongqing: 'Chongqing' },
  ar: { chongqing: 'تشونغتشينغ' },
  es: { chongqing: 'Chongqing' },
  de: { chongqing: 'Chongqing' },
  ja: { chongqing: '重慶' },
  pt: { chongqing: 'Chongqing' },
  hi: { chongqing: 'चोंगछिंग' },
};

/** Localized office-city name, falling back to the English name in SITE. */
export function cityName(id: OfficeCityId, locale: Locale): string {
  return (
    CITY_NAMES[locale]?.[id] ??
    SITE.offices.find((o) => o.id === id)?.city ??
    id
  );
}
