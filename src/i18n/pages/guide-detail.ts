/**
 * Guide detail copy — the template strings around the entry on the shared
 * GuideDetailPage component, keyed by locale. Entry frontmatter (title,
 * description, tags, faqs, body) renders whatever the route shell resolved —
 * en source or a localized copy — and is NOT part of this dictionary.
 * English is the source of truth; zh/fr/ar/es are machine-assisted
 * translations that follow the terminology already established in
 * src/i18n/ui.ts and still need native-speaker review.
 *
 * `npm run check` enforces key parity: every locale must implement the full
 * GuideDetailStrings interface.
 */
import type { Locale } from '../../lib/i18n';
import type { Pillar } from './guides-index';

export interface GuideDetailStrings {
  /** Section name for /guides — breadcrumbs. */
  crumb: string;
  /** "{pillar} guide" eyebrow above the title, e.g. "Education guide". */
  pillarGuide: Record<Pillar, string>;
  /** "Updated {date}" — {date} is the formatted updatedDate/pubDate. */
  updated: string;
  /** "{n} min read" — {n} is the guide's readTime. */
  readTime: string;
  /** In-page FAQ section heading. */
  faqHeading: string;
  /** Sticky table-of-contents title. */
  tocTitle: string;
  cta: { eyebrow: string; text: string; primary: string; secondary: string };
}

export const GUIDE_DETAIL: Record<Locale, GuideDetailStrings> = {
  en: {
    crumb: 'Guides',
    pillarGuide: { education: 'Education guide', tourism: 'Travel guide', trade: 'Trade guide' },
    updated: 'Updated {date}',
    readTime: '{n} min read',
    faqHeading: 'Quick answers',
    tocTitle: 'On this page',
    cta: {
      eyebrow: 'Next step',
      text: 'Want this guide applied to your case? The fit check takes four questions — or talk to the desk directly.',
      primary: 'Run the fit check',
      secondary: 'Contact us',
    },
  },

  zh: {
    crumb: '指南',
    pillarGuide: { education: '教育指南', tourism: '旅行指南', trade: '贸易指南' },
    updated: '更新于 {date}',
    readTime: '阅读约 {n} 分钟',
    faqHeading: '快速回答',
    tocTitle: '本页内容',
    cta: {
      eyebrow: '下一步',
      text: '想让这篇指南应用到你的情况？适配检查只要四个问题——或直接与案头团队聊聊。',
      primary: '运行适配检查',
      secondary: '联系我们',
    },
  },

  fr: {
    crumb: 'Guides',
    pillarGuide: { education: 'Guide d’études', tourism: 'Guide voyage', trade: 'Guide commerce' },
    updated: 'Mis à jour {date}',
    readTime: '{n} min de lecture',
    faqHeading: 'Réponses rapides',
    tocTitle: 'Sur cette page',
    cta: {
      eyebrow: 'Étape suivante',
      text: 'Vous voulez ce guide appliqué à votre cas ? Le test de compatibilité tient en quatre questions — ou parlez directement au bureau.',
      primary: 'Faire le test de compatibilité',
      secondary: 'Nous contacter',
    },
  },

  ar: {
    crumb: 'الأدلة',
    pillarGuide: { education: 'دليل تعليمي', tourism: 'دليل سفر', trade: 'دليل تجارة' },
    updated: 'حُدّث {date}',
    readTime: '{n} دقيقة قراءة',
    faqHeading: 'إجابات سريعة',
    tocTitle: 'في هذه الصفحة',
    cta: {
      eyebrow: 'الخطوة التالية',
      text: 'تريد تطبيق هذا الدليل على حالتك؟ فحص الملاءمة أربعة أسئلة — أو تحدث مع المكتب مباشرة.',
      primary: 'اجرِ فحص الملاءمة',
      secondary: 'تواصل معنا',
    },
  },

  es: {
    crumb: 'Guías',
    pillarGuide: { education: 'Guía de educación', tourism: 'Guía de viajes', trade: 'Guía de comercio' },
    updated: 'Actualizada {date}',
    readTime: '{n} min de lectura',
    faqHeading: 'Respuestas rápidas',
    tocTitle: 'En esta página',
    cta: {
      eyebrow: 'Siguiente paso',
      text: '¿Quiere esta guía aplicada a su caso? La prueba de compatibilidad son cuatro preguntas — o hable directamente con el escritorio.',
      primary: 'Hacer la prueba de compatibilidad',
      secondary: 'Contáctenos',
    },
  },

  de: {
    crumb: 'Guides',
    pillarGuide: { education: 'Bildungs-Guide', tourism: 'Reise-Guide', trade: 'Handels-Guide' },
    updated: 'Aktualisiert {date}',
    readTime: '{n} Min. Lesezeit',
    faqHeading: 'Kurze Antworten',
    tocTitle: 'Auf dieser Seite',
    cta: {
      eyebrow: 'Nächster Schritt',
      text: 'Soll dieser Guide auf Ihren Fall angewandt werden? Der Eignungscheck umfasst vier Fragen — oder sprechen Sie direkt mit dem Desk.',
      primary: 'Eignungscheck starten',
      secondary: 'Kontaktieren Sie uns',
    },
  },

  ja: {
    crumb: 'ガイド',
    pillarGuide: { education: '教育ガイド', tourism: '旅行ガイド', trade: '貿易ガイド' },
    updated: '{date} 更新',
    readTime: '読了時間 約 {n} 分',
    faqHeading: 'クイック回答',
    tocTitle: 'このページ',
    cta: {
      eyebrow: '次のステップ',
      text: 'このガイドをご自身のケースに当てはめたいですか？マッチング診断は質問 4 つ — または直接デスクにご相談ください。',
      primary: 'マッチング診断をする',
      secondary: 'お問い合わせ',
    },
  },

  pt: {
    crumb: 'Guias',
    pillarGuide: { education: 'Guia de educação', tourism: 'Guia de viagem', trade: 'Guia de comércio' },
    updated: 'Atualizado {date}',
    readTime: 'leitura de {n} min',
    faqHeading: 'Respostas rápidas',
    tocTitle: 'Nesta página',
    cta: {
      eyebrow: 'Próximo passo',
      text: 'Quer este guia aplicado ao seu caso? A avaliação de perfil tem quatro perguntas — ou fale diretamente com a mesa.',
      primary: 'Fazer a avaliação de perfil',
      secondary: 'Fale conosco',
    },
  },

  hi: {
    crumb: 'गाइड',
    pillarGuide: { education: 'शिक्षा गाइड', tourism: 'यात्रा गाइड', trade: 'व्यापार गाइड' },
    updated: 'अपडेट {date}',
    readTime: '{n} मिनट पठन',
    faqHeading: 'त्वरित जवाब',
    tocTitle: 'इस पृष्ठ पर',
    cta: {
      eyebrow: 'अगला क़दम',
      text: 'चाहते हैं कि यह गाइड आपके मामले पर लागू हो? फ़िट जाँच में चार सवाल हैं — या सीधे डेस्क से बात करें।',
      primary: 'फ़िट जाँच करें',
      secondary: 'संपर्क करें',
    },
  },
};
