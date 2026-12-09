/**
 * City detail copy — the template chrome around the collection entry on the
 * shared CityDetailPage component, keyed by locale. English is the source of
 * truth; zh/fr/ar/es are machine-assisted translations that follow the
 * terminology already established in src/i18n/ui.ts and still need
 * native-speaker review.
 *
 * Entry frontmatter (name, Chinese name, country, intro, cost figures,
 * highlights, universities list, FAQs, markdown body) renders whatever the
 * localized collection carries and is NOT duplicated here. `{name}`
 * placeholders in templates are replaced with the entry's own name.
 *
 * `npm run check` enforces key parity: every locale must implement the full
 * CityDetailStrings interface.
 */
import type { Locale } from '../../lib/i18n';

export interface CityDetailStrings {
  /** <title> template (must stay unique per locale — validator). */
  metaTitleTemplate: string;
  crumb: string;
  /** Labels under the hero cost figures (figures stay in the entry). */
  costs: {
    studentPerMonth: string;
    travellerPerDay: string;
    bestTime: string;
  };
  highlights: {
    eyebrow: string;
    title: string;
  };
  faq: {
    eyebrow: string;
    title: string;
  };
  side: {
    uniTitle: string;
    uniLink: string;
    ctaTitle: string;
    ctaText: string;
    planTrip: string;
    applyStudy: string;
  };
}

export const CITY_DETAIL: Record<Locale, CityDetailStrings> = {
  en: {
    metaTitleTemplate: '{name} City Guide: Costs & Universities',
    crumb: 'Cities',
    costs: {
      studentPerMonth: 'student / month',
      travellerPerDay: 'traveller / day',
      bestTime: 'best time to visit',
    },
    highlights: {
      eyebrow: 'Highlights',
      title: 'What the city is for',
    },
    faq: {
      eyebrow: 'City FAQ',
      title: 'Common questions',
    },
    side: {
      uniTitle: 'Universities here',
      uniLink: 'All university profiles',
      ctaTitle: 'See it with us',
      ctaText: 'Private tours, group programmes and student placements run through this city every season.',
      planTrip: 'Plan a trip',
      applyStudy: 'Apply to study',
    },
  },

  zh: {
    metaTitleTemplate: '{name}城市指南：费用与大学',
    crumb: '城市',
    costs: {
      studentPerMonth: '学生 / 月',
      travellerPerDay: '旅行者 / 天',
      bestTime: '最佳旅行时间',
    },
    highlights: {
      eyebrow: '城市亮点',
      title: '这座城市能给你什么',
    },
    faq: {
      eyebrow: '城市常见问题',
      title: '常见问题',
    },
    side: {
      uniTitle: '这里的大学',
      uniLink: '查看全部大学档案',
      ctaTitle: '和我们一起去',
      ctaText: '私人定制游、团体项目与学生入学安置每个季度都会经过这座城市。',
      planTrip: '规划行程',
      applyStudy: '申请留学',
    },
  },

  fr: {
    metaTitleTemplate: 'Guide de {name} : coûts et universités',
    crumb: 'Villes',
    costs: {
      studentPerMonth: 'étudiant / mois',
      travellerPerDay: 'voyageur / jour',
      bestTime: 'meilleure période',
    },
    highlights: {
      eyebrow: 'Points forts',
      title: 'Ce que la ville a à offrir',
    },
    faq: {
      eyebrow: 'FAQ ville',
      title: 'Questions fréquentes',
    },
    side: {
      uniTitle: 'Universités sur place',
      uniLink: 'Tous les profils d’université',
      ctaTitle: 'Voyagez avec nous',
      ctaText: 'Tours privés, programmes en groupe et placements étudiants passent par cette ville chaque saison.',
      planTrip: 'Planifier un voyage',
      applyStudy: 'Candidater pour les études',
    },
  },

  ar: {
    metaTitleTemplate: 'دليل مدينة {name}: التكاليف والجامعات',
    crumb: 'المدن',
    costs: {
      studentPerMonth: 'طالب / شهر',
      travellerPerDay: 'مسافر / يوم',
      bestTime: 'أفضل وقت للزيارة',
    },
    highlights: {
      eyebrow: 'أبرز المعالم',
      title: 'ما الذي تقدمه هذه المدينة',
    },
    faq: {
      eyebrow: 'أسئلة المدينة الشائعة',
      title: 'الأسئلة الشائعة',
    },
    side: {
      uniTitle: 'الجامعات هنا',
      uniLink: 'كل ملفات الجامعات',
      ctaTitle: 'شاهدها معنا',
      ctaText: 'الجولات الخاصة والبرامج الجماعية ووضع الطلاب تمر بهذه المدينة في كل موسم.',
      planTrip: 'خطط لرحلة',
      applyStudy: 'تقدّم للدراسة',
    },
  },

  es: {
    metaTitleTemplate: 'Guía de {name}: costes y universidades',
    crumb: 'Ciudades',
    costs: {
      studentPerMonth: 'estudiante / mes',
      travellerPerDay: 'viajero / día',
      bestTime: 'mejor época para visitar',
    },
    highlights: {
      eyebrow: 'Destacados',
      title: 'Lo que ofrece esta ciudad',
    },
    faq: {
      eyebrow: 'FAQ de la ciudad',
      title: 'Preguntas frecuentes',
    },
    side: {
      uniTitle: 'Universidades aquí',
      uniLink: 'Todos los perfiles de universidades',
      ctaTitle: 'Visítala con nosotros',
      ctaText: 'Tours privados, programas grupales y admisiones de estudiantes pasan por esta ciudad cada temporada.',
      planTrip: 'Planificar un viaje',
      applyStudy: 'Solicitar estudios',
    },
  },

  de: {
    metaTitleTemplate: 'Stadtführer {name}: Kosten & Universitäten',
    crumb: 'Städte',
    costs: {
      studentPerMonth: 'Studierende / Monat',
      travellerPerDay: 'Reisende / Tag',
      bestTime: 'beste Reisezeit',
    },
    highlights: {
      eyebrow: 'Highlights',
      title: 'Wofür die Stadt gut ist',
    },
    faq: {
      eyebrow: 'Stadt-FAQ',
      title: 'Häufige Fragen',
    },
    side: {
      uniTitle: 'Universitäten hier',
      uniLink: 'Alle Universitätsprofile',
      ctaTitle: 'Erleben Sie sie mit uns',
      ctaText: 'Private Touren, Gruppenprogramme und Studienvermittlung laufen jede Saison durch diese Stadt.',
      planTrip: 'Reise planen',
      applyStudy: 'Für ein Studium bewerben',
    },
  },

  ja: {
    metaTitleTemplate: '{name}都市ガイド：費用と大学',
    crumb: '都市',
    costs: {
      studentPerMonth: '学生 / 月',
      travellerPerDay: '旅行者 / 日',
      bestTime: 'ベストシーズン',
    },
    highlights: {
      eyebrow: '見どころ',
      title: 'この都市が持つ魅力',
    },
    faq: {
      eyebrow: '都市の FAQ',
      title: 'よくある質問',
    },
    side: {
      uniTitle: 'この街の大学',
      uniLink: '大学プロフィール一覧',
      ctaTitle: '私たちと一緒に巡る',
      ctaText: '個人ツアー、グループプログラム、学生の進学手配が毎シーズンこの都市を訪れます。',
      planTrip: '旅を計画する',
      applyStudy: '留学に申し込む',
    },
  },

  pt: {
    metaTitleTemplate: 'Guia de {name}: custos e universidades',
    crumb: 'Cidades',
    costs: {
      studentPerMonth: 'estudante / mês',
      travellerPerDay: 'viajante / dia',
      bestTime: 'melhor época',
    },
    highlights: {
      eyebrow: 'Destaques',
      title: 'Para que serve a cidade',
    },
    faq: {
      eyebrow: 'FAQ da cidade',
      title: 'Perguntas frequentes',
    },
    side: {
      uniTitle: 'Universidades aqui',
      uniLink: 'Todos os perfis de universidade',
      ctaTitle: 'Conheça com a gente',
      ctaText: 'Tours privados, programas em grupo e matrículas de estudantes passam por esta cidade a cada temporada.',
      planTrip: 'Planejar uma viagem',
      applyStudy: 'Candidatar-se para estudar',
    },
  },

  hi: {
    metaTitleTemplate: '{name} शहर गाइड: लागत और विश्वविद्यालय',
    crumb: 'शहर',
    costs: {
      studentPerMonth: 'विद्यार्थी / माह',
      travellerPerDay: 'यात्री / दिन',
      bestTime: 'घूमने का सर्वोत्तम समय',
    },
    highlights: {
      eyebrow: 'मुख्य आकर्षण',
      title: 'यह शहर किसके लिए है',
    },
    faq: {
      eyebrow: 'शहर FAQ',
      title: 'सामान्य प्रश्न',
    },
    side: {
      uniTitle: 'यहाँ के विश्वविद्यालय',
      uniLink: 'सभी विश्वविद्यालय प्रोफ़ाइल',
      ctaTitle: 'हमारे साथ देखिए',
      ctaText: 'निजी टूर, समूह प्रोग्राम और विद्यार्थी प्रवेश हर सत्र में इस शहर से गुज़रते हैं।',
      planTrip: 'यात्रा की योजना बनाएँ',
      applyStudy: 'पढ़ाई के लिए आवेदन करें',
    },
  },
};

/* Profile-template copy for the new-site detail design (see
   universities-index.ts for the rationale). */
export interface CityDetailProfileStrings {
  lastUpdated: string;
  tocLabel: string;
  relatedHeading: string;
  faqHeading: string;
  inlineHeading: string;
  inlineBody: string;
  bottomHeading: string;
  bottomBody: string;
  waTravelDesk: string;
  callPrompt: string;
  stickyWhatsapp: string;
  stickyCall: string;
  serviceName: string;
  serviceDescription: string;
  articleHeadline: string;
}

export const CITY_DETAIL_PROFILE: Record<Locale, CityDetailProfileStrings> = {
  en: {
    lastUpdated: 'Last updated',
    tocLabel: 'On this page',
    relatedHeading: 'Related next steps',
    faqHeading: 'Asked about {name}',
    inlineHeading: 'Need a route for {name}?',
    inlineBody: 'Message the travel desk with your trip purpose and month. We will map a realistic plan and next steps.',
    bottomHeading: 'Ready to convert city research into a practical plan?',
    bottomBody:
      'Send your city, travel month, and whether your route is study-focused, travel-focused, or mixed. We will reply with a clear next-step path.',
    waTravelDesk: 'WhatsApp the Travel Desk',
    callPrompt: 'Need to call instead?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Call',
    serviceName: '{name} study and travel planning support',
    serviceDescription: 'Route planning support for international students and travellers considering {name}, China.',
    articleHeadline: '{name} city guide for China routes',
  },
  zh: {
    lastUpdated: '最后更新',
    tocLabel: '本页内容',
    relatedHeading: '相关下一步',
    faqHeading: '关于 {name} 的常见问题',
    inlineHeading: '需要一条 {name} 的路线？',
    inlineBody: '把出行目的和月份发给旅行顾问。我们会规划切实可行的方案和后续步骤。',
    bottomHeading: '准备好把城市调研转化为实用计划了吗？',
    bottomBody:
      '发送你的城市、出行月份，以及路线侧重学习、旅行还是两者兼顾。我们会回复清晰的下一步路径。',
    waTravelDesk: '通过 WhatsApp 联系旅行顾问',
    callPrompt: '需要打电话？',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: '电话',
    serviceName: '{name} 学习与旅行规划支持',
    serviceDescription: '为考虑前往中国 {name} 的国际学生和旅行者提供路线规划支持。',
    articleHeadline: '{name} 中国路线城市指南',
  },
  fr: {
    lastUpdated: 'Dernière mise à jour',
    tocLabel: 'Sur cette page',
    relatedHeading: 'Étapes suivantes',
    faqHeading: 'Questions sur {name}',
    inlineHeading: 'Besoin d’un itinéraire pour {name} ?',
    inlineBody:
      'Envoyez votre motif de voyage et le mois au desk voyages. Nous tracerons un plan réaliste et les prochaines étapes.',
    bottomHeading: 'Prêt à transformer vos recherches de ville en plan concret ?',
    bottomBody:
      'Envoyez votre ville, le mois de voyage et si votre parcours est axé études, voyage ou mixte. Nous répondrons avec une étape suivante claire.',
    waTravelDesk: 'WhatsApp du desk voyages',
    callPrompt: 'Besoin d’appeler plutôt ?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Appeler',
    serviceName: 'Accompagnement études et voyages pour {name}',
    serviceDescription:
      'Accompagnement à la planification d’itinéraire pour étudiants internationaux et voyageurs envisageant {name}, en Chine.',
    articleHeadline: 'Guide de la ville de {name} pour les parcours en Chine',
  },
  ar: {
    lastUpdated: 'آخر تحديث',
    tocLabel: 'في هذه الصفحة',
    relatedHeading: 'الخطوات التالية ذات الصلة',
    faqHeading: 'أسئلة عن {name}',
    inlineHeading: 'تحتاج مسارًا إلى {name}؟',
    inlineBody: 'أرسل غرض رحلتك والشهر إلى مكتب السفر. سنرسم خطة واقعية والخطوات التالية.',
    bottomHeading: 'جاهز لتحويل بحث المدينة إلى خطة عملية؟',
    bottomBody:
      'أرسل مدينتك وشهر السفر وما إذا كان مسارك للدراسة أو السفر أو مختلطًا. سنرد بمسار واضح للخطوة التالية.',
    waTravelDesk: 'واتساب مكتب السفر',
    callPrompt: 'تحتاج إلى الاتصال بدلًا من ذلك؟',
    stickyWhatsapp: 'واتساب',
    stickyCall: 'اتصال',
    serviceName: 'دعم تخطيط الدراسة والسفر في {name}',
    serviceDescription: 'دعم تخطيط المسار للطلاب الدوليين والمسافرين الذين يفكرون في {name} بالصين.',
    articleHeadline: 'دليل مدينة {name} لمسارات الصين',
  },
  es: {
    lastUpdated: 'Última actualización',
    tocLabel: 'En esta página',
    relatedHeading: 'Siguientes pasos',
    faqHeading: 'Preguntas sobre {name}',
    inlineHeading: '¿Necesitas una ruta para {name}?',
    inlineBody:
      'Envía el motivo de tu viaje y el mes al equipo de viajes. Trazaremos un plan realista y los siguientes pasos.',
    bottomHeading: '¿Listo para convertir la investigación de la ciudad en un plan práctico?',
    bottomBody:
      'Envía tu ciudad, el mes de viaje y si tu ruta se centra en estudios, viaje o ambos. Responderemos con un siguiente paso claro.',
    waTravelDesk: 'WhatsApp del equipo de viajes',
    callPrompt: '¿Prefieres llamar?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Llamar',
    serviceName: 'Apoyo de planificación de estudios y viajes en {name}',
    serviceDescription:
      'Apoyo de planificación de rutas para estudiantes internacionales y viajeros que consideran {name}, China.',
    articleHeadline: 'Guía de la ciudad de {name} para rutas por China',
  },
  de: {
    lastUpdated: 'Zuletzt aktualisiert',
    tocLabel: 'Auf dieser Seite',
    relatedHeading: 'Nächste Schritte',
    faqHeading: 'Fragen zu {name}',
    inlineHeading: 'Brauchen Sie eine Route nach {name}?',
    inlineBody:
      'Senden Sie Reisezweck und Monat an das Reise-Desk. Wir skizzieren einen realistischen Plan und die nächsten Schritte.',
    bottomHeading: 'Bereit, Ihre Stadtrecherche in einen praktischen Plan zu verwandeln?',
    bottomBody:
      'Senden Sie Ihre Stadt, den Reisemonat und ob Ihre Route auf Studium, Reise oder beides ausgerichtet ist. Wir antworten mit einem klaren nächsten Schritt.',
    waTravelDesk: 'WhatsApp an das Reise-Desk',
    callPrompt: 'Lieber anrufen?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Anrufen',
    serviceName: 'Studien- und Reiseplanung für {name}',
    serviceDescription:
      'Routenplanung für internationale Studierende und Reisende, die {name} in China erwägen.',
    articleHeadline: 'Stadtführer {name} für China-Routen',
  },
  ja: {
    lastUpdated: '最終更新',
    tocLabel: 'このページの内容',
    relatedHeading: '関連する次のステップ',
    faqHeading: '{name} についての質問',
    inlineHeading: '{name} へのルートが必要ですか？',
    inlineBody:
      '旅行の目的と月を旅行デスクにお送りください。現実的なプランと次のステップを整理します。',
    bottomHeading: '都市の調査を実用的な計画に変える準備はできましたか？',
    bottomBody:
      '都市、旅行月、留学中心・旅行中心・両方のどれかを送ってください。明確な次の一歩を返信します。',
    waTravelDesk: '旅行デスクに WhatsApp',
    callPrompt: '電話が必要ですか？',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: '電話',
    serviceName: '{name} の留学・旅行計画サポート',
    serviceDescription: '中国の {name} を検討する留学生と旅行者向けのルート計画サポート。',
    articleHeadline: '{name} 中国ルート都市ガイド',
  },
  pt: {
    lastUpdated: 'Última atualização',
    tocLabel: 'Nesta página',
    relatedHeading: 'Próximos passos',
    faqHeading: 'Perguntas sobre {name}',
    inlineHeading: 'Precisa de uma rota para {name}?',
    inlineBody:
      'Envie o motivo da viagem e o mês ao desk de viagens. Vamos traçar um plano realista e os próximos passos.',
    bottomHeading: 'Pronto para transformar a pesquisa da cidade em um plano prático?',
    bottomBody:
      'Envie sua cidade, o mês da viagem e se sua rota é focada em estudo, viagem ou mista. Responderemos com um próximo passo claro.',
    waTravelDesk: 'WhatsApp para o desk de viagens',
    callPrompt: 'Prefere ligar?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Ligar',
    serviceName: 'Apoio de planejamento de estudos e viagens em {name}',
    serviceDescription:
      'Apoio ao planejamento de rotas para estudantes internacionais e viajantes que consideram {name}, na China.',
    articleHeadline: 'Guia da cidade de {name} para rotas na China',
  },
  hi: {
    lastUpdated: 'अंतिम अद्यतन',
    tocLabel: 'इस पेज पर',
    relatedHeading: 'संबंधित अगले कदम',
    faqHeading: '{name} के बारे में पूछे गए प्रश्न',
    inlineHeading: '{name} के लिए मार्ग चाहिए?',
    inlineBody:
      'अपनी यात्रा का उद्देश्य और महीना ट्रैवल डेस्क को भेजें। हम एक व्यावहारिक योजना और अगले कदम तैयार करेंगे।',
    bottomHeading: 'शहर की जानकारी को व्यावहारिक योजना में बदलने के लिए तैयार हैं?',
    bottomBody:
      'अपना शहर, यात्रा का महीना और यह बताएँ कि आपका मार्ग अध्ययन-केंद्रित, यात्रा-केंद्रित या मिश्रित है। हम स्पष्ट अगला कदम बताएँगे।',
    waTravelDesk: 'ट्रैवल डेस्क को WhatsApp करें',
    callPrompt: 'इसके बजाय कॉल करना है?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'कॉल',
    serviceName: '{name} में अध्ययन और यात्रा योजना सहायता',
    serviceDescription: 'चीन के {name} पर विचार करने वाले अंतरराष्ट्रीय छात्रों और यात्रियों के लिए मार्ग योजना सहायता।',
    articleHeadline: 'चीन मार्गों के लिए {name} शहर गाइड',
  },
};

/* Generic, localized section labels used on non-English locale pages. */
export interface CityDetailLabelStrings {
  fit: string;
  costs: string;
  highlights: string;
  universities: string;
  cautions: string;
  studentCost: string;
  travellerCost: string;
  bestSeason: string;
}

export const CITY_DETAIL_LABELS: Record<Locale, CityDetailLabelStrings> = {
  en: { fit: 'City fit', costs: 'Costs', highlights: 'Highlights', universities: 'University routes', cautions: 'Cautions and practicalities', studentCost: 'Student monthly estimate', travellerCost: 'Traveller daily estimate', bestSeason: 'Best season window' },
  zh: { fit: '城市匹配', costs: '费用', highlights: '亮点', universities: '大学路径', cautions: '注意事项与实用性', studentCost: '学生每月估算', travellerCost: '旅行者每日估算', bestSeason: '最佳季节' },
  fr: { fit: 'Adéquation de la ville', costs: 'Coûts', highlights: 'Points forts', universities: 'Parcours universitaires', cautions: 'Précautions et aspects pratiques', studentCost: 'Estimation mensuelle étudiante', travellerCost: 'Estimation journalière voyageur', bestSeason: 'Meilleure saison' },
  ar: { fit: 'ملاءمة المدينة', costs: 'التكاليف', highlights: 'أبرز الملامح', universities: 'المسارات الجامعية', cautions: 'تحذيرات ونواحٍ عملية', studentCost: 'التقدير الشهري للطالب', travellerCost: 'التقدير اليومي للمسافر', bestSeason: 'أفضل موسم' },
  es: { fit: 'Ajuste de la ciudad', costs: 'Costes', highlights: 'Destacados', universities: 'Rutas universitarias', cautions: 'Precauciones y aspectos prácticos', studentCost: 'Estimación mensual de estudiante', travellerCost: 'Estimación diaria de viajero', bestSeason: 'Mejor temporada' },
  de: { fit: 'Passung der Stadt', costs: 'Kosten', highlights: 'Highlights', universities: 'Universitätsrouten', cautions: 'Hinweise und Praktisches', studentCost: 'Monatliche Schätzung für Studierende', travellerCost: 'Tägliche Schätzung für Reisende', bestSeason: 'Beste Reisezeit' },
  ja: { fit: '都市との相性', costs: '費用', highlights: '見どころ', universities: '大学ルート', cautions: '注意点と実務', studentCost: '学生の月額目安', travellerCost: '旅行者の日額目安', bestSeason: 'ベストシーズン' },
  pt: { fit: 'Adequação da cidade', costs: 'Custos', highlights: 'Destaques', universities: 'Rotas universitárias', cautions: 'Cuidados e aspectos práticos', studentCost: 'Estimativa mensal de estudante', travellerCost: 'Estimativa diária de viajante', bestSeason: 'Melhor temporada' },
  hi: { fit: 'शहर उपयुक्तता', costs: 'लागत', highlights: 'मुख्य बातें', universities: 'विश्वविद्यालय मार्ग', cautions: 'सावधानियाँ और व्यावहारिक बातें', studentCost: 'छात्र मासिक अनुमान', travellerCost: 'यात्री दैनिक अनुमान', bestSeason: 'सर्वोत्तम मौसम' },
};
