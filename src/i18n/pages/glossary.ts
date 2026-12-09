/**
 * Glossary page copy — keyed by locale. English is the source of truth;
 * zh/fr/ar/es are machine-assisted translations following the terminology in
 * src/i18n/ui.ts and still need native-speaker review. The terms themselves
 * live in src/data/glossary.ts (Record<Locale, GlossaryTerm[]>); term names
 * keep their canonical English/Chinese form across locales so anchors and
 * JSON-LD stay stable.
 */
import type { Locale } from '../../lib/i18n';

export interface GlossaryStrings {
  /** <title> and meta description (must stay unique per locale — validator). */
  meta: { title: string; description: string };
  /** Breadcrumb + hero crumb label. */
  crumb: string;
  hero: { eyebrow: string; title: string; lede: string };
  /** aria-label of the category chip nav. */
  tocAria: string;
  /** Heading above the A–Z index. */
  indexHeading: string;
  /** Category display labels, keyed by the GlossaryTerm category enum. */
  categories: Record<'education' | 'visas' | 'exams' | 'travel' | 'trade', string>;
  /** Footer note split around the /contact inline link. */
  notePre: string;
  noteLink: string;
  notePost: string;
}

export const GLOSSARY_PAGE: Record<Locale, GlossaryStrings> = {
  en: {
    meta: {
      title: 'Glossary — CSC, JW202, HSK, AQL & China Terms Explained',
      description:
        'Plain-English definitions for the terms of studying, travelling and trading across China: CSC scholarship, JW202, X1 visa, HSK, AQL, Bill of Lading, Canton Fair and more.',
    },
    crumb: 'Glossary',
    hero: {
      eyebrow: 'Glossary',
      title: 'Every acronym, in plain English.',
      lede: 'The vocabulary of the corridor — defined the way we explain them on calls. Anchors below; link straight to any term.',
    },
    tocAria: 'Glossary categories',
    indexHeading: 'Which China route terms matter most for your decision?',
    categories: {
      education: 'Education',
      visas: 'Visas',
      exams: 'Exams & Language',
      travel: 'Travel',
      trade: 'Trade',
    },
    notePre: 'Something missing? ',
    noteLink: 'Tell us',
    notePost: ' and we’ll add it — the glossary grows with every intake.',
  },

  zh: {
    meta: {
      title: '术语表 — CSC、JW202、HSK、AQL 与中国术语详解',
      description: '用平实语言解释跨越中国的留学、旅行与贸易术语：CSC 奖学金、JW202、X1 签证、HSK、AQL、提单、广交会等。',
    },
    crumb: '术语表',
    hero: {
      eyebrow: '术语表',
      title: '每个缩写，都有平实的解释。',
      lede: '走廊上的词汇——按我们电话里解释的方式定义。下方有锚点；可直接链接到任意术语。',
    },
    tocAria: '术语表分类',
    indexHeading: '哪些中国路线术语对你的决定最重要？',
    categories: {
      education: '教育',
      visas: '签证',
      exams: '考试与语言',
      travel: '旅行',
      trade: '贸易',
    },
    notePre: '还缺什么？',
    noteLink: '告诉我们',
    notePost: '，我们会补上——术语表随每一批学生一起增长。',
  },

  fr: {
    meta: {
      title: 'Glossaire — CSC, JW202, HSK, AQL et les termes de l’Chine expliqués',
      description:
        'Définitions en clair des termes des études, voyages et commerce en Chine : bourse CSC, JW202, visa X1, HSK, AQL, Bill of Lading, Canton Fair et plus.',
    },
    crumb: 'Glossaire',
    hero: {
      eyebrow: 'Glossaire',
      title: 'Chaque acronyme, expliqué simplement.',
      lede: 'Le vocabulaire du corridor — défini comme nous l’expliquons au téléphone. Ancres ci-dessous ; lien direct vers chaque terme.',
    },
    tocAria: 'Catégories du glossaire',
    indexHeading: 'Quels termes de la route Chine comptent le plus pour votre décision ?',
    categories: {
      education: 'Études',
      visas: 'Visas',
      exams: 'Examens & langues',
      travel: 'Voyage',
      trade: 'Commerce',
    },
    notePre: 'Quelque chose manque ? ',
    noteLink: 'Dites-le-nous',
    notePost: ' et nous l’ajouterons — le glossaire grandit à chaque rentrée.',
  },

  ar: {
    meta: {
      title: 'المصطلحات — شرح CSC وJW202 وHSK وAQL ومصطلحات الصين',
      description:
        'تعريفات مبسطة لمصطلحات الدراسة والسفر والتجارة عبر الصين: منحة CSC، نموذج JW202، تأشيرة X1، HSK، AQL، بوليصة الشحن، معرض كانتون وغيرها.',
    },
    crumb: 'المصطلحات',
    hero: {
      eyebrow: 'المصطلحات',
      title: 'كل اختصار، بلغة مبسطة.',
      lede: 'مفردات الممر — معرّفة كما نشرحها على الهاتف. روابط أدناه؛ اربط مباشرة إلى أي مصطلح.',
    },
    tocAria: 'فئات المصطلحات',
    indexHeading: 'أي مصطلحات الطريق إلى الصين تهم قرارك أكثر؟',
    categories: {
      education: 'التعليم',
      visas: 'التأشيرات',
      exams: 'الاختبارات واللغة',
      travel: 'السفر',
      trade: 'التجارة',
    },
    notePre: 'شيء مفقود؟ ',
    noteLink: 'أخبرنا',
    notePost: ' وسنضيفه — قاموس المصطلحات ينمو مع كل دفعة.',
  },

  es: {
    meta: {
      title: 'Glosario — CSC, JW202, HSK, AQL y términos de China explicados',
      description:
        'Definiciones en lenguaje claro de los términos de estudiar, viajar y comerciar en China: beca CSC, JW202, visado X1, HSK, AQL, Bill of Lading, Feria de Cantón y más.',
    },
    crumb: 'Glosario',
    hero: {
      eyebrow: 'Glosario',
      title: 'Cada sigla, en lenguaje claro.',
      lede: 'El vocabulario del corredor — definido como lo explicamos por teléfono. Anclas abajo; enlaza directo a cualquier término.',
    },
    tocAria: 'Categorías del glosario',
    indexHeading: '¿Qué términos de la ruta a China importan más para tu decisión?',
    categories: {
      education: 'Estudios',
      visas: 'Visados',
      exams: 'Exámenes e idiomas',
      travel: 'Viajes',
      trade: 'Comercio',
    },
    notePre: '¿Falta algo? ',
    noteLink: 'Cuéntanos',
    notePost: ' y lo añadimos — el glosario crece con cada ingreso.',
  },

  de: {
    meta: {
      title: 'Glossar — CSC, JW202, HSK, AQL & China-Begriffe erklärt',
      description:
        'Verständliche Definitionen der Begriffe rund um Studieren, Reisen und Handeln in China: CSC-Stipendium, JW202, X1-Visum, HSK, AQL, Bill of Lading, Canton Fair und mehr.',
    },
    crumb: 'Glossar',
    hero: {
      eyebrow: 'Glossar',
      title: 'Jedes Kürzel, klar erklärt.',
      lede: 'Der Wortschatz des Korridors — definiert so, wie wir ihn am Telefon erklären. Anker unten; verlinken Sie direkt zu jedem Begriff.',
    },
    tocAria: 'Glossar-Kategorien',
    indexHeading: 'Welche China-Routen-Begriffe sind für Ihre Entscheidung am wichtigsten?',
    categories: {
      education: 'Bildung',
      visas: 'Visa',
      exams: 'Prüfungen & Sprache',
      travel: 'Reisen',
      trade: 'Handel',
    },
    notePre: 'Etwas fehlt? ',
    noteLink: 'Sagen Sie es uns',
    notePost: ' und wir ergänzen es — das Glossar wächst mit jedem Studiengang.',
  },

  ja: {
    meta: {
      title: '用語集 — CSC、JW202、HSK、AQL と中国の用語解説',
      description: '中国での学び・旅・貿易の用語をわかりやすく解説：CSC 奨学金、JW202、X1 ビザ、HSK、AQL、船荷証券、カントンフェアなど。',
    },
    crumb: '用語集',
    hero: {
      eyebrow: '用語集',
      title: 'どんな略語も、わかりやすく。',
      lede: '回廊の語彙 — 電話での説明と同じ言葉で定義しています。下にアンカーがあります。どの用語にも直接リンクできます。',
    },
    tocAria: '用語集のカテゴリー',
    indexHeading: 'あなたの判断に最も重要な中国ルート用語は？',
    categories: {
      education: '教育',
      visas: 'ビザ',
      exams: '試験と言語',
      travel: '旅行',
      trade: '貿易',
    },
    notePre: '足りない用語がありますか？ ',
    noteLink: 'お知らせください',
    notePost: '。追加します — 用語集は毎回の入学とともに育ちます。',
  },

  pt: {
    meta: {
      title: 'Glossário — CSC, JW202, HSK, AQL e termos da Ásia Oriental explicados',
      description:
        'Definições em linguagem clara dos termos de estudar, viajar e negociar na Ásia Oriental: bolsa CSC, JW202, visto X1, HSK, AQL, Bill of Lading, Canton Fair e mais.',
    },
    crumb: 'Glossário',
    hero: {
      eyebrow: 'Glossário',
      title: 'Cada sigla, em linguagem clara.',
      lede: 'O vocabulário do corredor — definido como explicamos ao telefone. Âncoras abaixo; link direto para qualquer termo.',
    },
    tocAria: 'Categorias do glossário',
    indexHeading: 'Que termos da rota para a China mais importam para a sua decisão?',
    categories: {
      education: 'Educação',
      visas: 'Vistos',
      exams: 'Exames e idiomas',
      travel: 'Viagem',
      trade: 'Comércio',
    },
    notePre: 'Falta algo? ',
    noteLink: 'Avise-nos',
    notePost: ' e adicionamos — o glossário cresce a cada turma.',
  },

  hi: {
    meta: {
      title: 'शब्दावली — CSC, JW202, HSK, AQL और चीन के शब्द समझाए गए',
      description:
        'चीन में पढ़ाई, यात्रा और व्यापार के शब्दों की सरल परिभाषाएँ: CSC छात्रवृत्ति, JW202, X1 वीज़ा, HSK, AQL, बिल ऑफ़ लेडिंग, कैंटन फेयर और अधिक।',
    },
    crumb: 'शब्दावली',
    hero: {
      eyebrow: 'शब्दावली',
      title: 'हर संक्षिप्त रूप, सरल भाषा में।',
      lede: 'गलियारे की शब्दावली — वैसे परिभाषित जैसे हम कॉल पर समझाते हैं। नीचे एंकर हैं; किसी भी शब्द से सीधे जोड़ें।',
    },
    tocAria: 'शब्दावली श्रेणियाँ',
    indexHeading: 'आपके निर्णय के लिए चीन मार्ग के कौन-से शब्द सबसे ज़रूरी हैं?',
    categories: {
      education: 'शिक्षा',
      visas: 'वीज़ा',
      exams: 'परीक्षाएँ और भाषा',
      travel: 'यात्रा',
      trade: 'व्यापार',
    },
    notePre: 'कुछ छूट गया? ',
    noteLink: 'हमें बताएँ',
    notePost: ' और हम जोड़ देंगे — शब्दावली हर प्रवेश सत्र के साथ बढ़ती है।',
  },
};
