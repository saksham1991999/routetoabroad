import type { Locale } from './i18n';
import { SITE, whatsappHref, whatsappMessageFor } from './site';

/** Footer-specific order from the approved design; different from primary navigation. */
export const FOOTER_EXPLORE_PATHS = [
  '/study-in-china', '/china-travel', '/china-sourcing', '/universities',
  '/cities', '/guides', '/compare', '/glossary', '/tools', '/about',
  '/contact', '/for-agents', '/faq',
] as const;
export const FOOTER_LEGAL_PATHS = ['/privacy', '/terms'] as const;

export function contactChannels(locale: Locale) {
  const message = whatsappMessageFor(locale);
  return [
    { href: whatsappHref('china', message), value: SITE.whatsappChinaDisplay, external: true },
    { href: whatsappHref('india', message), value: SITE.phoneIndia, external: true },
    { href: SITE.phoneIndiaHref, value: SITE.phoneIndia, external: false },
    { href: `mailto:${SITE.email}`, value: SITE.email, external: false },
  ] as const;
}
