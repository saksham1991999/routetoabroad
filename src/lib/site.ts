/**
 * Single source of truth for site identity, NAP (name/address/phone)
 * and navigation. Every page, JSON-LD block and the footer read from here
 * so entity details stay consistent for search engines and AI crawlers.
 */

export const SITE = {
  name: 'RouteToAbroad',
  legalName: 'RouteToAbroad Consulting',
  title: 'RouteToAbroad — Study in China, China Travel & China Sourcing',
  description:
    'Your route to China from anywhere in the world. RouteToAbroad places international students in Chinese universities, designs private and group journeys across China, and runs worldwide-to-China sourcing and trade operations from one accountable team.',
  url: 'https://routetoabroad.com',
  email: 'info@routetoabroad.com',
  phoneIndia: '+91 96330 61109',
  phoneIndiaHref: 'tel:+919633061109',
  phoneChina: '+86 400 123 4567', // {{VERIFY}} confirm the China toll-free number before launch
  whatsapp: 'https://wa.me/919633061109',
  hours: 'Mon–Sat, 9:00–18:00 IST',
  founded: 2012, // {{VERIFY}} site copy says 2018, schema said 2012 — confirm
  registeredOffice: {
    id: 'sheridan',
    code: 'USA',
    country: 'US',
    city: 'Sheridan',
    street: '30 N Gould St, Ste R',
    postal: '82801',
    region: 'WY',
    lat: 44.7972,
    lng: -106.9562,
  },
  offices: [
    {
      id: 'delhi',
      code: 'DEL',
      country: 'IN',
      city: 'New Delhi',
      street: 'Level 4, Rectangle 1, Saket District Centre',
      postal: '110017',
      region: 'Delhi',
      lat: 28.6139,
      lng: 77.209,
    },
    {
      id: 'guangzhou',
      code: 'CAN',
      country: 'CN',
      city: 'Guangzhou',
      street: 'Tower B, Victory Plaza, Tianhe District',
      postal: '510000',
      region: 'Guangdong',
      lat: 23.1291,
      lng: 113.2644,
    },
  ],
  socials: {
    facebook: 'https://www.facebook.com/people/Route-To-Abroad/61596993773595/',
    instagram: 'https://www.instagram.com/routetoabroadofficial',
    linkedin: 'https://www.linkedin.com/company/routetoabroad',
    twitter: 'https://twitter.com/routetoabroad',
    youtube: 'https://www.youtube.com/@routetoabroad',
  },
} as const;

/**
 * Registration identifiers shown in the footer legal strip (and reusable by
 * structured data). Values come from the new site's chrome spec; the owner
 * must confirm them before they are treated as final.
 */
export const REGISTRATION = {
  /** Wyoming (USA) entity ID for the LLC. {{VERIFY}} */
  wyomingEntityId: '2026-002131071',
  /** China Unified Social Credit Code (Chongqing entity). {{VERIFY}} */
  chinaUscc: '92500107MAAC0EDW94',
} as const;

// Primary header nav, in the China-only IA order. Header.astro pairs these
// positionally with ui.nav in src/i18n/ui.ts, so both lists must change together.
export const NAV_LINKS = [
  { href: '/study-in-china', label: 'Study in China' },
  { href: '/china-travel', label: 'China Travel' },
  { href: '/china-sourcing', label: 'China Sourcing' },
  { href: '/tools', label: 'Tools' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

// Footer navigation lives in src/i18n/ui.ts (ui.footer.groups): canonical
// hrefs there are the English paths, translated per locale and localized
// through translatePath() in Footer.astro. A separate English-only list here
// went stale the moment footers became multilingual.

export const PILLARS = {
  education: { color: 'var(--edu)', label: 'Education' },
  tourism: { color: 'var(--tourism)', label: 'Tourism' },
  trade: { color: 'var(--trade)', label: 'Trade' },
} as const;

export type PillarKey = keyof typeof PILLARS;

/** Client-carried claims carried over from v1. All flagged for owner confirmation. */
export const CLAIMS = {
  googleRating: '4.9', // {{VERIFY}}
  visaSuccessRate: '98%', // {{VERIFY}}
  studentsPlaced: '500+',
  yearsExperience: '12+',
  countriesServed: 3,
  partnerUniversities: '150+', // {{VERIFY}}
  scholarshipValue: '$2M+', // {{VERIFY}}
} as const;

export const FORMSPREE_ENDPOINT =
  import.meta.env.PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xjgpgllz';

export const ANALYTICS = {
  /** Google Search Console verification token (<meta name="google-site-verification">). */
  googleSiteVerification: import.meta.env.PUBLIC_GSC_VERIFICATION ?? '',
  /** Google Tag Manager container ID, e.g. GTM-XXXXXXXX. */
  gtmId: import.meta.env.PUBLIC_GTM_ID ?? 'GTM-NGNSK3JN',
  /** Google Analytics 4 Measurement ID, e.g. G-XXXXXXXXXX. */
  gaMeasurementId: import.meta.env.PUBLIC_GA_MEASUREMENT_ID ?? '',
  /** PostHog project API key, e.g. phc_... */
  posthogKey:
    import.meta.env.PUBLIC_POSTHOG_KEY ?? 'phc_z8MaPR5QeGzvWRva4eHEWUJHNh4FLXRyJSwsixT9qSta',
  /** PostHog ingest host (defaults to US Cloud). */
  posthogHost: import.meta.env.PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
} as const;

export const CURRENT_YEAR = new Date().getFullYear();
