import type { Locale } from '../../lib/i18n';

export type Paragraph = { kind: 'p' | 'note'; text: string };
export type ItemList = { kind: 'ul' | 'ol'; items: string[] };
export type ResourceSection = { id: string; heading: string; blocks: (Paragraph | ItemList)[] };
export interface ResourceDetail {
  title: string;
  heading: string;
  description: string;
  summary: string;
  lede: string;
  updated: string;
  datePublished: string;
  dateModified: string;
  tocHeading: string;
  toc: { id: string; title: string }[];
  sections: ResourceSection[];
  table?: { heading: string; headers: string[]; rows: string[][] };
  verdict?: { heading: string; body: string };
  faqs: { heading: string; items: { question: string; answer: string }[]; id: string };
  related: { heading: string; items: { href: string; title: string; text: string }[] };
  cta: { heading: string; body: string; links: { href: string; label: string }[] };
}

const pages = import.meta.glob<Record<string, ResourceDetail>>('./{guides,compare}-*.json', {
  eager: true, import: 'default',
});
export type DetailKind = 'guides' | 'compare';
export function resourceDetails(kind: DetailKind, locale: Locale): Record<string, ResourceDetail> {
  const entries = pages[`./${kind}-${locale}.json`];
  if (!entries) throw new Error(`Missing resource details for ${kind}/${locale}`);
  return entries;
}
