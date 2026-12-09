/**
 * Founder profiles — single source shared by every locale's about page.
 * The founders array used to be duplicated inside all five about.astro
 * files; that duplication is how a co-founder once got deleted from four
 * locales by a single bad edit (see commit 0208e1a). Edit here only.
 * Images are imported here so every page shares one asset pipeline entry.
 * Localized pages read FOUNDERS[locale]; role/bio resolve from AUTHORS.
 */
import type { ImageMetadata } from 'astro';
import { LOCALES, type Locale } from '../lib/i18n';
import { AUTHORS } from './authors';

const minhajImg = (await import('../assets/founders/ceo_minhaj.jpg')).default;

const POINTS = {
  minhaj: {
    en: ['Sets direction and the partnerships we keep', 'Runs the trade desk', '10+ years on the China route'],
    zh: ['把握方向并维系合作网络', '主持贸易业务', '深耕中国方向十余年'],
    fr: ['Fixe le cap et entretient nos partenariats', 'Dirige le pôle commerce', 'Plus de dix ans sur la route de la Chine'],
    ar: ['يحدد التوجه ويحافظ على شراكاتنا', 'يدير مكتب التجارة', 'أكثر من عشر سنوات على طريق الصين'],
    es: ['Marca el rumbo y cultiva nuestras alianzas', 'Dirige el área de comercio', 'Más de diez años en la ruta a China'],
    de: ['Legt die Richtung fest und pflegt unsere Partnerschaften', 'Leitet den Handels-Desk', 'Über zehn Jahre auf der China-Route'],
    ja: ['方針を定め、パートナーシップを維持', '貿易デスクを統括', '中国ルートで10年以上'],
    pt: ['Define a direção e mantém as parcerias que cultivamos', 'Lidera a mesa de comércio', 'Mais de dez anos na rota da China'],
    hi: ['दिशा तय करते हैं और हमारी साझेदारियाँ संभालते हैं', 'ट्रेड डेस्क संभालते हैं', 'चीन के रास्ते पर 10+ वर्ष'],
  },
} satisfies Record<string, Record<Locale, string[]>>;

export interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: ImageMetadata;
  initials: string;
  linkedin?: string;
  verified: boolean;
  points: string[];
}

/** Per-locale founder cards, resolved from AUTHORS + POINTS. */
export const FOUNDERS = Object.fromEntries(
  LOCALES.map((locale) => [
    locale,
    [
      { ...AUTHORS.minhaj, role: AUTHORS.minhaj.role[locale], bio: AUTHORS.minhaj.bio[locale], image: minhajImg, points: POINTS.minhaj[locale] },
    ] satisfies Founder[],
  ])
) as Record<Locale, Founder[]>;
