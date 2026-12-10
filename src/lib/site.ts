import type { Locale } from './i18n';

/**
 * Single source of truth for site identity, NAP (name/address/phone)
 * and navigation. Every page, JSON-LD block and the footer read from here
 * so entity details stay consistent for search engines and AI crawlers.
 */

/**
 * Shape of an operational office. Typed explicitly (rather than inferred as a
 * one-element tuple) so consumers that index the array stay type-safe while
 * the list can still grow: only Chongqing remains after the IA change.
 */
export type Office = {
  id: string;
  code: string;
  country: string;
  city: string;
  street: string;
  postal: string;
  region: string;
  lat: number;
  lng: number;
  localName?: string;
  addressZh?: string;
};

const PHONE_INDIA_DIGITS = '919633061109';
const WHATSAPP_CHINA_DIGITS = '8618802329491';
const WHATSAPP_INDIA = `https://wa.me/${PHONE_INDIA_DIGITS}`;

export const SITE = {
  name: 'Route to Abroad',
  legalName: 'Route to Abroad LLC',
  title: 'Route to Abroad — Study in China, China Travel & China Sourcing',
  description:
    'Your route to China from anywhere in the world. Route to Abroad places international students in Chinese universities, designs private and group journeys across China, and runs worldwide-to-China sourcing and trade operations from one accountable team.',
  url: 'https://routetoabroad.com',
  email: 'info@routetoabroad.com',
  phoneIndia: '+91 96330 61109',
  phoneIndiaHref: `tel:+${PHONE_INDIA_DIGITS}`,
  phoneChina: '+86 400 123 4567', // {{VERIFY}} confirm the China toll-free number before launch
  whatsapp: WHATSAPP_INDIA,
  whatsappIndia: WHATSAPP_INDIA,
  whatsappChina: `https://wa.me/${WHATSAPP_CHINA_DIGITS}`,
  whatsappChinaDisplay: '+86 188 0232 9491',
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
      id: 'chongqing',
      code: 'CKG',
      country: 'CN',
      city: 'Chongqing',
      street: 'Room 609, 6th Floor, No. 18 Yuzhou Road, Shiqiaopu, Jiulongpo District',
      postal: '', // The new site publishes no postal code for the Chongqing office.
      region: '',
      lat: 29.563,
      lng: 106.5516,
      /** Registered Chinese trade name shown in the footer and legal pages. */
      localName: '九龙坡区路至图画商贸中心（个体工商户）',
      /** Full Chinese-language address line. */
      addressZh: '重庆市九龙坡区渝州路街道石桥铺渝州路18号第6层609室',
    },
  ] as Office[],
  socials: {
    facebook: 'https://www.facebook.com/share/19PjW7qfc3/',
    instagram: 'https://www.instagram.com/routetoabroadofficial/',
    linkedin: 'https://www.linkedin.com/company/routetoabroad',
    twitter: 'https://twitter.com/routetoabroad',
    youtube: 'https://www.youtube.com/@routetoabroad',
  },
} as const;

const GENERAL_WHATSAPP_MESSAGES = {
  "en": "Hello RouteToAbroad, I have a question about China.",
  "zh": "Route to Abroad 您好！我有一个和中国相关的问题想咨询。",
  "fr": "Bonjour Route to Abroad, j’ai une question au sujet de la Chine.",
  "ar": "مرحبًا بفريق RouteToAbroad، لدي استفسار عن الصين.",
  "es": "Hola, Route to Abroad. Tengo una consulta sobre China.",
  "de": "Guten Tag, Route to Abroad. Ich habe eine Frage zu China.",
  "ja": "こんにちは、RouteToAbroadです。中国について質問があります。",
  "pt": "Olá, RouteToAbroad, tenho uma pergunta sobre a China.",
  "hi": "नमस्ते RouteToAbroad, चीन को लेकर एक सवाल है।"
} satisfies Record<Locale, string>;

export const GENERAL_WHATSAPP_MESSAGE = GENERAL_WHATSAPP_MESSAGES.en;

const PREVIEW_NO_SEND_MESSAGES: Record<Locale, string> = {
  en: 'Preview: nothing was sent.',
  ar: 'معاينة: لم يتم إرسال أي شيء.',
  de: 'Vorschau: Es wurde nichts gesendet.',
  es: 'Vista previa: no se ha enviado nada.',
  fr: 'Aperçu : aucun message n’a été envoyé.',
  hi: 'पूर्वावलोकन: कुछ नहीं भेजा गया।',
  ja: 'プレビュー：送信されていません。',
  pt: 'Prévia: nada foi enviado.',
  zh: '预览：未发送任何内容。',
};

export function previewNoSendMessage(locale: Locale): string {
  return PREVIEW_NO_SEND_MESSAGES[locale];
}

export function whatsappMessageFor(locale: Locale): string {
  return GENERAL_WHATSAPP_MESSAGES[locale];
}

export function whatsappHref(region: 'china' | 'india', message = GENERAL_WHATSAPP_MESSAGE): string {
  const base = region === 'china' ? SITE.whatsappChina : SITE.whatsappIndia;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Registration identifiers shown in the footer legal strip (and reusable by
 * structured data). Values come from the new site's chrome spec; the owner
 * must confirm them before they are treated as final.
 */
export const REGISTRATION = {
  /** Wyoming (USA) entity ID for the LLC. {{VERIFY}} */
  wyomingEntityId: '2026-002131071',
  /** Jurisdiction of the LLC. */
  wyomingJurisdiction: 'State of Wyoming, USA',
  /** Entity status shown on /about. */
  wyomingStatus: 'In existence and in good standing',
  /** China Unified Social Credit Code (Chongqing entity). {{VERIFY}} */
  chinaUscc: '92500107MAAC0EDW94',
  /** Registered Chinese trade name (individual business). */
  chinaRegisteredName: '九龙坡区路至图画商贸中心（个体工商户）',
  /** Registering authority for the Chongqing entity. */
  chinaAuthority: 'Jiulongpo District Administration for Market Regulation, Chongqing',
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
  education: { color: 'var(--color-blue)', label: 'Education' },
  tourism: { color: 'var(--color-blue)', label: 'Tourism' },
  trade: { color: 'var(--color-blue)', label: 'Trade' },
} as const;

export type PillarKey = keyof typeof PILLARS;

/** Rebase imported resource CTAs onto configured regional desks, preserving the draft. */
export function resourceWhatsAppHref(href?: string): string | null {
  if (!href) return null;
  const imported = /^https:\/\/wa\.me\/(86|91)\d+(?:\?text=([^&#]*))?$/.exec(href);
  if (!imported) return null;
  const region = imported[1] === '86' ? 'china' : 'india';
  if (imported[2] == null) return region === 'china' ? SITE.whatsappChina : SITE.whatsappIndia;
  try {
    return whatsappHref(region, decodeURIComponent(imported[2].replace(/\+/g, ' ')));
  } catch {
    return null;
  }
}

/**
 * Public claims, per the new site: 10+ years, 40+ partner universities,
 * 50,000+ students placed, 98% student-visa success, 200+ vetted factories.
 * Figures are Route to Abroad's own records.
 */
export const CLAIMS = {
  yearsExperience: '10+',
  partnerUniversities: '40+',
  studentsPlaced: '50,000+',
  visaSuccessRate: '98%', // {{VERIFY}}
  vettedFactories: '200+',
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
