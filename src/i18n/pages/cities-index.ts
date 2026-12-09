/**
 * Cities index copy — every user-visible string on the shared
 * CitiesIndexPage component, keyed by locale. English is the source of
 * truth; zh/fr/ar/es are machine-assisted translations that follow the
 * terminology already established in src/i18n/ui.ts and still need
 * native-speaker review. Entry frontmatter (names, Chinese names, intros,
 * cost figures) renders whatever the collection carries and is NOT
 * duplicated here — only the labels around the figures live in this file.
 *
 * `npm run check` enforces key parity: every locale must implement the full
 * CitiesIndexStrings interface.
 */
import type { Locale } from '../../lib/i18n';

export interface CitiesIndexStrings {
  /** <title> and meta description (must stay unique per locale — validator). */
  meta: { title: string; description: string };
  crumb: string;
  hero: {
    eyebrow: string;
    title: string;
    lede: string;
  };
  /** Cost lines on each card — figures are composed in the component. */
  card: {
    studentsLabel: string;
    travellersLabel: string;
    perMonth: string;
    perDay: string;
  };
}

export const CITIES_INDEX: Record<Locale, CitiesIndexStrings> = {
  en: {
    meta: {
      title: 'City Guides — Studying & Travelling in China’s Great Cities',
      description:
        'Honest city guides for international students and travellers: Beijing, Shanghai, Guangzhou and Hangzhou — real monthly costs, universities, highlights and best times to visit.',
    },
    crumb: 'Cities',
    hero: {
      eyebrow: 'Cities',
      title: 'Four cities we know street by street.',
      lede: 'Costs from our own student cohorts, food we’ve eaten, campuses we’ve registered students on. Beijing, Shanghai, Guangzhou, Hangzhou.',
    },
    card: {
      studentsLabel: 'Students:',
      travellersLabel: 'Travellers:',
      perMonth: '/mo',
      perDay: '/day',
    },
  },

  zh: {
    meta: {
      title: '城市指南 — 在中国大城市留学与旅行',
      description:
        '面向国际学生和旅行者的坦诚城市指南：北京、上海、广州和杭州——真实的每月开销、大学、亮点与最佳旅行时间。',
    },
    crumb: '城市',
    hero: {
      eyebrow: '城市',
      title: '四座我们闭着眼也能走的城市。',
      lede: '开销来自我们自己的学生群体，餐厅是我们吃过的，校园是我们亲手送学生注册入学的。北京、上海、广州、杭州。',
    },
    card: {
      studentsLabel: '学生：',
      travellersLabel: '旅行者：',
      perMonth: '/月',
      perDay: '/天',
    },
  },

  fr: {
    meta: {
      title: 'Guides des villes — Étudier et voyager dans les grandes villes de Chine',
      description:
        'Guides de villes honnêtes pour étudiants internationaux et voyageurs : Pékin, Shanghai, Canton et Hangzhou — coûts mensuels réels, universités, points forts et meilleures périodes.',
    },
    crumb: 'Villes',
    hero: {
      eyebrow: 'Villes',
      title: 'Quatre villes que nous connaissons rue par rue.',
      lede: 'Des coûts issus de nos propres cohortes d’étudiants, des plats que nous avons goûtés, des campus où nous avons inscrits des étudiants. Pékin, Shanghai, Canton, Hangzhou.',
    },
    card: {
      studentsLabel: 'Étudiants :',
      travellersLabel: 'Voyageurs :',
      perMonth: '/mois',
      perDay: '/jour',
    },
  },

  ar: {
    meta: {
      title: 'أدلة المدن — الدراسة والسفر في مدن الصين الكبرى',
      description:
        'أدلة مدن صادقة للطلاب الدوليين والمسافرين: بكين وشنغهاي وقوانغتشو وهانغتشو — تكاليف شهرية حقيقية وجامعات وأبرز المعالم وأفضل أوقات الزيارة.',
    },
    crumb: 'المدن',
    hero: {
      eyebrow: 'المدن',
      title: 'أربع مدن نعرفها شارعاً بشارع.',
      lede: 'تكاليف من دفعات طلابنا أنفسهم، وطعام ذقناه، وحرم جامعي سجّلنا فيه طلاباً. بكين، شنغهاي، قوانغتشو، هانغتشو.',
    },
    card: {
      studentsLabel: 'الطلاب:',
      travellersLabel: 'المسافرون:',
      perMonth: '/شهر',
      perDay: '/يوم',
    },
  },

  es: {
    meta: {
      title: 'Guías de ciudades — Estudiar y viajar en las grandes ciudades de China',
      description:
        'Guías de ciudades honestas para estudiantes internacionales y viajeros: Pekín, Shanghái, Cantón y Hangzhou — costes mensuales reales, universidades, lo mejor y cuándo visitarlas.',
    },
    crumb: 'Ciudades',
    hero: {
      eyebrow: 'Ciudades',
      title: 'Cuatro ciudades que conocemos calle por calle.',
      lede: 'Costes de nuestras propias cohortes de estudiantes, comida que hemos probado, campus donde hemos matriculado estudiantes. Pekín, Shanghái, Cantón, Hangzhou.',
    },
    card: {
      studentsLabel: 'Estudiantes:',
      travellersLabel: 'Viajeros:',
      perMonth: '/mes',
      perDay: '/día',
    },
  },

  de: {
    meta: {
      title: 'Stadtführer — Studieren & Reisen in Chinas großen Städten',
      description:
        'Ehrliche Stadtführer für internationale Studierende und Reisende: Peking, Shanghai, Guangzhou und Hangzhou — echte Monatskosten, Universitäten, Highlights und beste Reisezeiten.',
    },
    crumb: 'Städte',
    hero: {
      eyebrow: 'Städte',
      title: 'Vier Städte, die wir Haus für Haus kennen.',
      lede: 'Kosten aus unseren eigenen Studierendenjahrgängen, Essen, das wir selbst gegessen haben, Campus, auf denen wir Studierende immatrikuliert haben. Peking, Shanghai, Guangzhou, Hangzhou.',
    },
    card: {
      studentsLabel: 'Studierende:',
      travellersLabel: 'Reisende:',
      perMonth: '/Monat',
      perDay: '/Tag',
    },
  },

  ja: {
    meta: {
      title: '都市ガイド — 中国の大都市で学び、旅する',
      description:
        '外国人学生と旅行者のための率直な都市ガイド：北京、上海、広州、杭州 — 実際の月間費用、大学、見どころ、ベストな訪問時期。',
    },
    crumb: '都市',
    hero: {
      eyebrow: '都市',
      title: '一歩一歩知っている四つの都市。',
      lede: '費用は私たち自身の学生たちの実績から、食事は実際に口にしたもの、キャンパスは学生を登録させた場所。北京、上海、広州、杭州。',
    },
    card: {
      studentsLabel: '学生：',
      travellersLabel: '旅行者：',
      perMonth: '/月',
      perDay: '/日',
    },
  },

  pt: {
    meta: {
      title: 'Guias de cidade — Estudar e viajar nas grandes cidades da China',
      description:
        'Guias de cidade honestos para estudantes internacionais e viajantes: Pequim, Xangai, Guangzhou e Hangzhou — custos mensais reais, universidades, destaques e melhores épocas.',
    },
    crumb: 'Cidades',
    hero: {
      eyebrow: 'Cidades',
      title: 'Quatro cidades que conhecemos rua por rua.',
      lede: 'Custos das nossas próprias turmas de estudantes, comida que provamos, campi onde matriculamos estudantes. Pequim, Xangai, Guangzhou, Hangzhou.',
    },
    card: {
      studentsLabel: 'Estudantes:',
      travellersLabel: 'Viajantes:',
      perMonth: '/mês',
      perDay: '/dia',
    },
  },

  hi: {
    meta: {
      title: 'शहर गाइड — चीन के बड़े शहरों में पढ़ाई और यात्रा',
      description:
        'अंतरराष्ट्रीय विद्यार्थियों और यात्रियों के लिए ईमानदार शहर गाइड: बीजिंग, शंघाई, ग्वांगज़ू और हांगझोऊ — वास्तविक मासिक लागत, विश्वविद्यालय, आकर्षण और यात्रा का सर्वोत्तम समय।',
    },
    crumb: 'शहर',
    hero: {
      eyebrow: 'शहर',
      title: 'चार शहर जिन्हें हम गली-दर-गली जानते हैं।',
      lede: 'लागत हमारे अपने विद्यार्थी-समूहों से, भोजन जो हमने ख़ुद खाया, परिसर जहाँ हमने विद्यार्थियों का पंजीकरण किया। बीजिंग, शंघाई, ग्वांगज़ू, हांगझोऊ।',
    },
    card: {
      studentsLabel: 'विद्यार्थी:',
      travellersLabel: 'यात्री:',
      perMonth: '/माह',
      perDay: '/दिन',
    },
  },
};

/* Profile-template copy for the new-site directory design (see
   universities-index.ts for the rationale). */
export interface CitiesIndexProfileStrings {
  title: string;
  lede: string;
  explainer: string;
  lastUpdated: string;
  directoryHeading: string;
  studentEstimate: string;
  cardCta: string;
  ctaHeading: string;
  ctaBody: string;
  ctaButton: string;
}

export const CITIES_INDEX_PROFILE: Record<Locale, CitiesIndexProfileStrings> = {
  en: {
    title: 'China City Guides',
    lede: "Read practical city pages for Beijing, Shanghai, Hangzhou, Chengdu, Xi'an, and Guangzhou with planning cost ranges and route-focused notes.",
    explainer:
      'These city pages help international students and travellers compare costs, seasons, and route fit before they choose where to study or visit in China. Budget ranges are planning estimates and should be reconfirmed before booking.',
    lastUpdated: 'Last updated',
    directoryHeading: 'Which China city should you shortlist first?',
    studentEstimate: 'Student estimate: US${low}-{high}/month (planning estimate)',
    cardCta: 'Open city guide',
    ctaHeading: 'Want a city plan for study or travel?',
    ctaBody:
      'Send your preferred city, month, and route type. The travel desk will suggest the practical sequence for planning, booking, and support.',
    ctaButton: 'WhatsApp the Travel Desk',
  },
  zh: {
    title: '中国城市指南',
    lede: '阅读北京、上海、杭州、成都、西安和广州的实用城市页面，包含规划费用区间和路线要点。',
    explainer:
      '这些城市页面帮助国际学生和旅行者在选择在中国何处学习或旅行前，比较费用、季节和路线匹配度。预算区间为规划估算，预订前请再次确认。',
    lastUpdated: '最后更新',
    directoryHeading: '你应该先列入哪个中国城市？',
    studentEstimate: '学生估算：US${low}-{high}/月（规划估算）',
    cardCta: '打开城市指南',
    ctaHeading: '想要一份学习或旅行的城市计划？',
    ctaBody: '发送你偏好的城市、月份和路线类型。旅行顾问会给出规划、预订和支持的实用顺序。',
    ctaButton: '通过 WhatsApp 联系旅行顾问',
  },
  fr: {
    title: 'Guides des villes chinoises',
    lede: 'Des pages pratiques pour Pékin, Shanghai, Hangzhou, Chengdu, Xi’an et Guangzhou, avec fourchettes de coûts et notes orientées parcours.',
    explainer:
      'Ces pages aident étudiants internationaux et voyageurs à comparer coûts, saisons et adéquation du parcours avant de choisir où étudier ou séjourner en Chine. Les fourchettes de budget sont indicatives et à reconfirmer avant réservation.',
    lastUpdated: 'Dernière mise à jour',
    directoryHeading: 'Quelle ville chinoise présélectionner en premier ?',
    studentEstimate: 'Estimation étudiante : US${low}-{high}/mois (estimation)',
    cardCta: 'Ouvrir le guide de la ville',
    ctaHeading: 'Vous voulez un plan de ville pour étudier ou voyager ?',
    ctaBody:
      'Envoyez votre ville préférée, le mois et le type de parcours. Le desk voyages proposera la séquence pratique pour planifier, réserver et être accompagné.',
    ctaButton: 'WhatsApp du desk voyages',
  },
  ar: {
    title: 'أدلة المدن الصينية',
    lede: 'صفحات مدن عملية لبكين وشنغهاي وهانغتشو وتشنغدو وشيان وقوانغتشو مع نطاقات تكلفة تخطيطية وملاحظات تركز على المسار.',
    explainer:
      'تساعد صفحات المدن هذه الطلاب الدوليين والمسافرين على مقارنة التكاليف والمواسم وملاءمة المسار قبل اختيار مكان الدراسة أو الزيارة في الصين. نطاقات الميزانية تقديرات تخطيطية ويجب تأكيدها قبل الحجز.',
    lastUpdated: 'آخر تحديث',
    directoryHeading: 'أي مدينة صينية يجب أن تضعها في القائمة أولًا؟',
    studentEstimate: 'تقدير الطالب: US${low}-{high}/شهر (تقدير تخطيطي)',
    cardCta: 'افتح دليل المدينة',
    ctaHeading: 'تريد خطة مدينة للدراسة أو السفر؟',
    ctaBody:
      'أرسل مدينتك المفضلة والشهر ونوع المسار. سيقترح مكتب السفر التسلسل العملي للتخطيط والحجز والدعم.',
    ctaButton: 'واتساب مكتب السفر',
  },
  es: {
    title: 'Guías de ciudades chinas',
    lede: 'Páginas prácticas de Pekín, Shanghái, Hangzhou, Chengdu, Xi’an y Cantón con rangos de coste orientativos y notas centradas en la ruta.',
    explainer:
      'Estas páginas ayudan a estudiantes internacionales y viajeros a comparar costes, estaciones y ajuste de ruta antes de elegir dónde estudiar o visitar en China. Los rangos de presupuesto son estimaciones y deben reconfirmarse antes de reservar.',
    lastUpdated: 'Última actualización',
    directoryHeading: '¿Qué ciudad china deberías preseleccionar primero?',
    studentEstimate: 'Estimación de estudiante: US${low}-{high}/mes (estimación)',
    cardCta: 'Abrir guía de la ciudad',
    ctaHeading: '¿Quieres un plan de ciudad para estudiar o viajar?',
    ctaBody:
      'Envía tu ciudad preferida, el mes y el tipo de ruta. El equipo de viajes sugerirá la secuencia práctica para planificar, reservar y recibir apoyo.',
    ctaButton: 'WhatsApp del equipo de viajes',
  },
  de: {
    title: 'Stadtführer China',
    lede: 'Praktische Stadtseiten zu Peking, Shanghai, Hangzhou, Chengdu, Xi’an und Guangzhou mit geplanten Kostenspannen und routenbezogenen Hinweisen.',
    explainer:
      'Diese Seiten helfen internationalen Studierenden und Reisenden, Kosten, Jahreszeiten und Routenpassung zu vergleichen, bevor sie wählen, wo sie in China studieren oder reisen. Budgetspannen sind Planungsschätzungen und vor der Buchung zu bestätigen.',
    lastUpdated: 'Zuletzt aktualisiert',
    directoryHeading: 'Welche chinesische Stadt sollte ich zuerst auf die Liste setzen?',
    studentEstimate: 'Studierendenschätzung: US${low}-{high}/Monat (Planung)',
    cardCta: 'Stadtführer öffnen',
    ctaHeading: 'Möchten Sie einen Stadtplan zum Studieren oder Reisen?',
    ctaBody:
      'Senden Sie Ihre Wunschstadt, den Monat und die Routenart. Das Reise-Desk schlägt die praktische Reihenfolge für Planung, Buchung und Support vor.',
    ctaButton: 'WhatsApp an das Reise-Desk',
  },
  ja: {
    title: '中国都市ガイド',
    lede: '北京・上海・杭州・成都・西安・広州の実用的な都市ページ。計画用の費用目安とルート重視のメモを掲載。',
    explainer:
      'これらのページは、中国で学ぶ・旅する場所を選ぶ前に、費用・季節・ルート適合度を比較するのに役立ちます。予算範囲は計画用の目安であり、予約前に再確認してください。',
    lastUpdated: '最終更新',
    directoryHeading: 'まずどの中国都市を候補にすべきですか？',
    studentEstimate: '学生目安：US${low}-{high}/月（計画値）',
    cardCta: '都市ガイドを開く',
    ctaHeading: '留学または旅行の都市プランが欲しいですか？',
    ctaBody:
      '希望の都市・月・ルート種別をお送りください。旅行デスクが計画・予約・サポートの実用的な順序を提案します。',
    ctaButton: '旅行デスクに WhatsApp',
  },
  pt: {
    title: 'Guias de cidades chinesas',
    lede: 'Páginas práticas de Pequim, Xangai, Hangzhou, Chengdu, Xi’an e Guangzhou com faixas de custo de planejamento e notas focadas na rota.',
    explainer:
      'Estas páginas ajudam estudantes internacionais e viajantes a comparar custos, estações e adequação da rota antes de escolher onde estudar ou visitar na China. As faixas de orçamento são estimativas e devem ser reconfirmadas antes da reserva.',
    lastUpdated: 'Última atualização',
    directoryHeading: 'Qual cidade chinesa você deve pré-selecionar primeiro?',
    studentEstimate: 'Estimativa de estudante: US${low}-{high}/mês (estimativa)',
    cardCta: 'Abrir guia da cidade',
    ctaHeading: 'Quer um plano de cidade para estudar ou viajar?',
    ctaBody:
      'Envie sua cidade preferida, o mês e o tipo de rota. O desk de viagens sugerirá a sequência prática para planejar, reservar e receber suporte.',
    ctaButton: 'WhatsApp para o desk de viagens',
  },
  hi: {
    title: 'चीन शहर गाइड',
    lede: 'बीजिंग, शंघाई, हांगझोउ, चेंगदू, शीआन और ग्वांगझोउ के व्यावहारिक पेज, नियोजित लागत सीमाओं और मार्ग-केंद्रित नोट्स के साथ।',
    explainer:
      'ये पेज अंतरराष्ट्रीय छात्रों और यात्रियों को चीन में अध्ययन या यात्रा के लिए स्थान चुनने से पहले लागत, मौसम और मार्ग की उपयुक्तता की तुलना करने में मदद करते हैं। बजट सीमाएँ नियोजन अनुमान हैं और बुकिंग से पहले पुष्टि करें।',
    lastUpdated: 'अंतिम अद्यतन',
    directoryHeading: 'आपको सबसे पहले किस चीन शहर को सूची में लेना चाहिए?',
    studentEstimate: 'छात्र अनुमान: US${low}-{high}/माह (नियोजन अनुमान)',
    cardCta: 'शहर गाइड खोलें',
    ctaHeading: 'अध्ययन या यात्रा के लिए शहर योजना चाहिए?',
    ctaBody:
      'अपना पसंदीदा शहर, महीना और मार्ग प्रकार भेजें। ट्रैवल डेस्क योजना, बुकिंग और सहायता का व्यावहारिक क्रम सुझाएगा।',
    ctaButton: 'ट्रैवल डेस्क को WhatsApp करें',
  },
};
