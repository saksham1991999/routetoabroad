/**
 * Compare index copy — every user-visible string on the shared
 * CompareIndexPage component, keyed by locale. English is the source of
 * truth; zh/fr/ar/es are machine-assisted translations that follow the
 * terminology already established in src/i18n/ui.ts and still need
 * native-speaker review. The comparison cards themselves (headline, answer,
 * entities) come from the locale's own set in src/data/comparisons.ts and are
 * NOT duplicated here.
 *
 * `npm run check` enforces key parity: every locale must implement the full
 * CompareIndexStrings interface.
 */
import type { Locale } from '../../lib/i18n';

export interface CompareIndexStrings {
  /** <title> and meta description (must stay unique per locale — validator). */
  meta: { title: string; description: string };
  crumb: string;
  hero: {
    eyebrow: string;
    title: string;
    lede: string;
  };
  /** The "vs" marker between the two entity names and the card link label. */
  item: {
    vsLabel: string;
    readMore: string;
  };
}

export const COMPARE_INDEX: Record<Locale, CompareIndexStrings> = {
  en: {
    meta: {
      title: 'Comparisons — MBBS China vs India, Universities, Freight',
      description:
        'Side-by-side comparisons with clear verdicts: MBBS in China vs India, Tsinghua vs Peking University, sea vs air freight from China to India — tables, numbers and honest calls.',
    },
    crumb: 'Compare',
    hero: {
      eyebrow: 'Comparisons',
      title: 'Tables and verdicts, not hedging.',
      lede: 'The three comparisons we’re asked weekly, each with the full table, the trade-offs, and an actual answer.',
    },
    item: {
      vsLabel: 'vs',
      readMore: 'Full comparison',
    },
  },

  zh: {
    meta: {
      title: '对比 — 中国与印度 MBBS、大学、货运',
      description:
        '逐项对比并给出明确结论：中国与印度 MBBS、清华与北大、中印海运与空运——完整表格、真实数字与坦诚的判断。',
    },
    crumb: '对比',
    hero: {
      eyebrow: '对比分析',
      title: '给表格和结论，不含糊其辞。',
      lede: '我们每周被问到的三组对比，每组都有完整表格、取舍权衡和一个真正的答案。',
    },
    item: {
      vsLabel: 'VS',
      readMore: '查看完整对比',
    },
  },

  fr: {
    meta: {
      title: 'Comparaisons — MBBS Chine vs Inde, universités, fret',
      description:
        'Des comparaisons côte à côte avec des verdicts clairs : MBBS en Chine vs en Inde, Tsinghua vs Université de Pékin, fret maritime vs aérien de Chine vers l’Inde — tableaux, chiffres et avis francs.',
    },
    crumb: 'Comparer',
    hero: {
      eyebrow: 'Comparaisons',
      title: 'Des tableaux et des verdicts, pas de langue de bois.',
      lede: 'Les trois comparaisons qu’on nous demande chaque semaine, chacune avec le tableau complet, les arbitrages et une vraie réponse.',
    },
    item: {
      vsLabel: 'contre',
      readMore: 'Voir la comparaison complète',
    },
  },

  ar: {
    meta: {
      title: 'مقارنات — MBBS في الصين مقابل الهند، الجامعات، الشحن',
      description:
        'مقارنات جنباً إلى جنب مع أحكام واضحة: MBBS في الصين مقابل الهند، تسينغهوا مقابل جامعة بكين، الشحن البحري مقابل الجوي من الصين إلى الهند — جداول وأرقام وأحكام صادقة.',
    },
    crumb: 'قارن',
    hero: {
      eyebrow: 'المقارنات',
      title: 'جداول وأحكام، لا مراوغة.',
      lede: 'المقارنات الثلاث التي تُطرح علينا أسبوعياً، كل منها بجدولها الكامل ومقايضاتها وإجابة فعلية.',
    },
    item: {
      vsLabel: 'ضد',
      readMore: 'المقارنة الكاملة',
    },
  },

  es: {
    meta: {
      title: 'Comparaciones — MBBS China vs India, universidades, carga',
      description:
        'Comparaciones lado a lado con veredictos claros: MBBS en China vs India, Tsinghua vs Universidad de Pekín, carga marítima vs aérea de China a India — tablas, números y opiniones honestas.',
    },
    crumb: 'Comparar',
    hero: {
      eyebrow: 'Comparaciones',
      title: 'Tablas y veredictos, no evasivas.',
      lede: 'Las tres comparaciones que nos preguntan cada semana, cada una con la tabla completa, los intercambios y una respuesta real.',
    },
    item: {
      vsLabel: 'contra',
      readMore: 'Ver la comparación completa',
    },
  },

  de: {
    meta: {
      title: 'Vergleiche — MBBS China vs. Indien, Universitäten, Fracht',
      description:
        'Vergleiche Seite an Seite mit klaren Urteilen: MBBS in China vs. Indien, Tsinghua vs. Peking-Universität, See- vs. Luftfracht von China nach Indien — Tabellen, Zahlen und ehrliche Einschätzungen.',
    },
    crumb: 'Vergleichen',
    hero: {
      eyebrow: 'Vergleiche',
      title: 'Tabellen und Urteile, kein Ausweichen.',
      lede: 'Die drei Vergleiche, die uns wöchentlich gestellt werden — jeweils mit der vollständigen Tabelle, den Abwägungen und einer echten Antwort.',
    },
    item: {
      vsLabel: 'vs.',
      readMore: 'Vollständiger Vergleich',
    },
  },

  ja: {
    meta: {
      title: '比較 — 中国 vs インド MBBS、大学、輸送',
      description:
        '明確な結論つきの詳細比較：中国 vs インドの MBBS、清華大学 vs 北京大学、中国からインドへの海上 vs 航空輸送 — 表、数字、率直な判断。',
    },
    crumb: '比較',
    hero: {
      eyebrow: '比較',
      title: '表と結論。ごまかしはなし。',
      lede: '毎週お問い合わせいただく三つの比較。それぞれ完全な表、トレードオフ、そして実際の答えを添えています。',
    },
    item: {
      vsLabel: 'vs',
      readMore: '比較全体を見る',
    },
  },

  pt: {
    meta: {
      title: 'Comparações — MBBS China vs Índia, universidades, frete',
      description:
        'Comparações lado a lado com vereditos claros: MBBS na China vs Índia, Tsinghua vs Universidade de Pequim, frete marítimo vs aéreo da China para a Índia — tabelas, números e avaliações honestas.',
    },
    crumb: 'Comparar',
    hero: {
      eyebrow: 'Comparações',
      title: 'Tabelas e vereditos, sem enrolação.',
      lede: 'As três comparações sobre as quais nos perguntam toda semana, cada uma com a tabela completa, os trade-offs e uma resposta de verdade.',
    },
    item: {
      vsLabel: 'vs',
      readMore: 'Comparação completa',
    },
  },

  hi: {
    meta: {
      title: 'तुलना — MBBS चीन vs भारत, विश्वविद्यालय, माल ढुलाई',
      description:
        'साफ़ निर्णय वाली तुलनाएँ: MBBS चीन vs भारत, त्सिंघुआ vs पेकिंग विश्वविद्यालय, चीन से भारत तक समुद्री vs वायु माल ढुलाई — तालिकाएँ, आँकड़े और ईमानदार राय।',
    },
    crumb: 'तुलना',
    hero: {
      eyebrow: 'तुलनाएँ',
      title: 'तालिकाएँ और निर्णय — कोई टालमटोल नहीं।',
      lede: 'तीन तुलनाएँ जो हमें हर सप्ताह पूछी जाती हैं, हर एक में पूरी तालिका, व्यापार-बिंदु और एक असली जवाब।',
    },
    item: {
      vsLabel: 'बनाम',
      readMore: 'पूरी तुलना',
    },
  },
};

/* Profile-template copy for the new-site directory design (see
   universities-index.ts for the rationale). */
export interface CompareIndexProfileStrings {
  explainer: string;
  lastUpdated: string;
  directoryHeading: string;
  laneStudy: string;
  laneTrade: string;
  laneTravel: string;
  cardCta: string;
  ctaHeading: string;
  ctaBody: string;
  ctaButton: string;
}

export const COMPARE_INDEX_PROFILE: Record<Locale, CompareIndexProfileStrings> = {
  en: {
    explainer:
      'These compare pages are built for decision moments where two routes both seem plausible. Each page gives a direct answer first, then a factor-by-factor table so you can decide on fit, cost rhythm, and risk trade-offs without guesswork.',
    lastUpdated: 'Last updated',
    directoryHeading: 'Which comparison page matches your decision right now?',
    laneStudy: 'Study',
    laneTrade: 'Trade',
    laneTravel: 'Travel',
    cardCta: 'Open comparison',
    ctaHeading: 'Want a route recommendation instead of more tabs?',
    ctaBody: 'Share your decision and timeline. Route to Abroad will suggest the next step that fits your context.',
    ctaButton: 'WhatsApp Route to Abroad',
  },
  zh: {
    explainer:
      '这些对比页面专为两条路径都看似可行的决策时刻而设。每页先给出直接答案，再附逐项对照表，让你在适合度、成本节奏和风险权衡上无需猜测。',
    lastUpdated: '最后更新',
    directoryHeading: '现在哪一个对比页面最符合你的决策？',
    laneStudy: '留学',
    laneTrade: '贸易',
    laneTravel: '旅行',
    cardCta: '打开对比',
    ctaHeading: '想要路线建议，而不是更多标签页？',
    ctaBody: '分享你的决策和时间线。Route to Abroad 会建议符合你情况的下一步。',
    ctaButton: '通过 WhatsApp 联系 Route to Abroad',
  },
  fr: {
    explainer:
      'Ces pages de comparaison sont conçues pour les moments de décision où deux parcours semblent plausibles. Chaque page donne d’abord une réponse directe, puis un tableau facteur par facteur pour décider de l’adéquation, du rythme des coûts et des compromis de risque sans deviner.',
    lastUpdated: 'Dernière mise à jour',
    directoryHeading: 'Quelle page de comparaison correspond à votre décision maintenant ?',
    laneStudy: 'Études',
    laneTrade: 'Commerce',
    laneTravel: 'Voyage',
    cardCta: 'Ouvrir la comparaison',
    ctaHeading: 'Vous voulez une recommandation de parcours plutôt que d’autres onglets ?',
    ctaBody:
      'Partagez votre décision et votre calendrier. Route to Abroad proposera l’étape suivante adaptée à votre contexte.',
    ctaButton: 'WhatsApp Route to Abroad',
  },
  ar: {
    explainer:
      'صُممت صفحات المقارنة هذه لحظات القرار حيث يبدو المسارَان معقولين. تمنح كل صفحة إجابة مباشرة أولًا، ثم جدولًا عاملًا بعامل حتى تقرر الملاءمة وإيقاع التكلفة والمقايضات دون تخمين.',
    lastUpdated: 'آخر تحديث',
    directoryHeading: 'أي صفحة مقارنة تناسب قرارك الآن؟',
    laneStudy: 'الدراسة',
    laneTrade: 'التجارة',
    laneTravel: 'السفر',
    cardCta: 'افتح المقارنة',
    ctaHeading: 'تريد توصية بمسار بدلًا من مزيد من التبويبات؟',
    ctaBody: 'شارك قرارك والجدول الزمني. سيقترح Route to Abroad الخطوة التالية المناسبة لسياقك.',
    ctaButton: 'واتساب Route to Abroad',
  },
  es: {
    explainer:
      'Estas páginas de comparación están pensadas para momentos de decisión en los que dos rutas parecen viables. Cada página da primero una respuesta directa y luego una tabla factor por factor para decidir sobre ajuste, ritmo de costes y riesgos sin adivinar.',
    lastUpdated: 'Última actualización',
    directoryHeading: '¿Qué página de comparación corresponde a tu decisión ahora?',
    laneStudy: 'Estudios',
    laneTrade: 'Comercio',
    laneTravel: 'Viaje',
    cardCta: 'Abrir comparación',
    ctaHeading: '¿Quieres una recomendación de ruta en lugar de más pestañas?',
    ctaBody:
      'Comparte tu decisión y tu calendario. Route to Abroad sugerirá el siguiente paso que encaje con tu contexto.',
    ctaButton: 'WhatsApp Route to Abroad',
  },
  de: {
    explainer:
      'Diese Vergleichsseiten sind für Entscheidungsmomente gedacht, in denen zwei Wege plausibel erscheinen. Jede Seite liefert zuerst eine direkte Antwort und dann eine Faktor-für-Faktor-Tabelle, damit Sie Passung, Kostenrhythmus und Risikoabwägungen ohne Raten entscheiden können.',
    lastUpdated: 'Zuletzt aktualisiert',
    directoryHeading: 'Welche Vergleichsseite passt gerade zu Ihrer Entscheidung?',
    laneStudy: 'Studium',
    laneTrade: 'Handel',
    laneTravel: 'Reise',
    cardCta: 'Vergleich öffnen',
    ctaHeading: 'Möchten Sie eine Routenempfehlung statt weiterer Tabs?',
    ctaBody:
      'Teilen Sie Ihre Entscheidung und Ihren Zeitplan. Route to Abroad schlägt den nächsten passenden Schritt vor.',
    ctaButton: 'WhatsApp Route to Abroad',
  },
  ja: {
    explainer:
      'これらの比較ページは、二つのルートがどちらも妥当に見える意思決定の場面のために作られています。各ページはまず直接の答えを示し、次に要因ごとの表で、適合度・コストのリズム・リスクのトレードオフを推測なしで判断できます。',
    lastUpdated: '最終更新',
    directoryHeading: '今のあなたの判断に合う比較ページはどれですか？',
    laneStudy: '留学',
    laneTrade: '貿易',
    laneTravel: '旅行',
    cardCta: '比較を開く',
    ctaHeading: 'さらにタブを開くより、ルートの提案が欲しいですか？',
    ctaBody: 'あなたの判断とスケジュールを共有してください。Route to Abroad が状況に合う次の一歩を提案します。',
    ctaButton: 'Route to Abroad に WhatsApp',
  },
  pt: {
    explainer:
      'Estas páginas de comparação foram feitas para momentos de decisão em que duas rotas parecem plausíveis. Cada página dá primeiro uma resposta direta e depois uma tabela fator a fator para decidir sobre adequação, ritmo de custos e riscos sem adivinhar.',
    lastUpdated: 'Última atualização',
    directoryHeading: 'Qual página de comparação corresponde à sua decisão agora?',
    laneStudy: 'Estudo',
    laneTrade: 'Comércio',
    laneTravel: 'Viagem',
    cardCta: 'Abrir comparação',
    ctaHeading: 'Quer uma recomendação de rota em vez de mais abas?',
    ctaBody:
      'Compartilhe sua decisão e seu cronograma. A Route to Abroad sugerirá o próximo passo adequado ao seu contexto.',
    ctaButton: 'WhatsApp Route to Abroad',
  },
  hi: {
    explainer:
      'ये तुलना पेज उन निर्णय क्षणों के लिए बनाए गए हैं जहाँ दो मार्ग दोनों संभावित लगते हैं। प्रत्येक पेज पहले सीधा उत्तर देता है, फिर कारक-दर-कारक तालिका, ताकि आप उपयुक्तता, लागत की लय और जोखिम के समझौतों पर अनुमान के बिना निर्णय ले सकें।',
    lastUpdated: 'अंतिम अद्यतन',
    directoryHeading: 'अभी आपके निर्णय से कौन-सा तुलना पेज मेल खाता है?',
    laneStudy: 'अध्ययन',
    laneTrade: 'व्यापार',
    laneTravel: 'यात्रा',
    cardCta: 'तुलना खोलें',
    ctaHeading: 'और टैब के बजाय मार्ग की सिफ़ारिश चाहिए?',
    ctaBody: 'अपना निर्णय और समय-रेखा साझा करें। Route to Abroad आपकी स्थिति के अनुसार अगला कदम सुझाएगा।',
    ctaButton: 'Route to Abroad को WhatsApp करें',
  },
};
