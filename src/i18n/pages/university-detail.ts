/**
 * University detail copy — the template chrome around the collection entry on
 * the shared UniversityDetailPage component, keyed by locale. English is the
 * source of truth; zh/fr/ar/es are machine-assisted translations that follow
 * the terminology already established in src/i18n/ui.ts and still need
 * native-speaker review.
 *
 * Entry frontmatter (name, intro, strengths, programmes, costs, facts, FAQs,
 * markdown body) renders whatever the localized collection carries and is NOT
 * duplicated here. `{name}` placeholders in templates are replaced with the
 * entry's own name.
 *
 * `npm run check` enforces key parity: every locale must implement the full
 * UniversityDetailStrings interface.
 */
import type { Locale } from '../../lib/i18n';

export interface UniversityDetailStrings {
  /** <title> template (must stay unique per locale — validator). */
  metaTitleTemplate: string;
  crumb: string;
  /** Course JSON-LD name template. */
  schemaStudyAtTemplate: string;
  headings: {
    why: string;
    programmes: string;
    /** FAQ section heading — `{name}` replaced with the university name. */
    faqTemplate: string;
  };
  costs: {
    title: string;
    tuition: string;
    dormitory: string;
    living: string;
    estimateCta: string;
    printSheet: string;
  };
  facts: {
    title: string;
    intakes: string;
    taughtIn: string;
    hsk: string;
    scholarships: string;
  };
  cta: {
    title: string;
    text: string;
    button: string;
  };
}

export const UNIVERSITY_DETAIL: Record<Locale, UniversityDetailStrings> = {
  en: {
    metaTitleTemplate: '{name}: Admissions',
    crumb: 'Universities',
    schemaStudyAtTemplate: 'Study at {name}',
    headings: {
      why: 'Why students pick it',
      programmes: 'Programmes international students take',
      faqTemplate: 'Asked about {name}',
    },
    costs: {
      title: 'Costs at a glance',
      tuition: 'Tuition',
      dormitory: 'Dormitory',
      living: 'Living',
      estimateCta: 'Run full cost estimate',
      printSheet: 'Print / Save Fee Sheet',
    },
    facts: {
      title: 'Quick facts',
      intakes: 'Intakes',
      taughtIn: 'Taught in',
      hsk: 'HSK',
      scholarships: 'Scholarships',
    },
    cta: {
      title: 'Want this university?',
      text: 'Get an honest read on your chances — free, within one working day.',
      button: 'Start your file',
    },
  },

  zh: {
    metaTitleTemplate: '{name}：录取与费用',
    crumb: '大学',
    schemaStudyAtTemplate: '在{name}就读',
    headings: {
      why: '为什么学生选择它',
      programmes: '国际学生就读的专业',
      faqTemplate: '关于{name}的常见问题',
    },
    costs: {
      title: '费用一览',
      tuition: '学费',
      dormitory: '宿舍',
      living: '生活费',
      estimateCta: '测算完整费用',
      printSheet: '打印 / 保存费用表',
    },
    facts: {
      title: '快速信息',
      intakes: '入学季',
      taughtIn: '授课语言',
      hsk: 'HSK 要求',
      scholarships: '奖学金',
    },
    cta: {
      title: '想读这所大学？',
      text: '免费获得对你录取机会的坦诚评估——一个工作日内回复。',
      button: '开启你的申请',
    },
  },

  fr: {
    metaTitleTemplate: '{name} : admission et frais',
    crumb: 'Universités',
    schemaStudyAtTemplate: 'Étudier à {name}',
    headings: {
      why: 'Pourquoi les étudiants la choisissent',
      programmes: 'Programmes suivis par les étudiants internationaux',
      faqTemplate: 'Questions sur {name}',
    },
    costs: {
      title: 'Coûts en un coup d’œil',
      tuition: 'Frais de scolarité',
      dormitory: 'Résidence',
      living: 'Vie quotidienne',
      estimateCta: 'Estimer le coût complet',
      printSheet: 'Imprimer / Enregistrer la fiche tarifaire',
    },
    facts: {
      title: 'En bref',
      intakes: 'Rentrées',
      taughtIn: 'Langue d’enseignement',
      hsk: 'HSK',
      scholarships: 'Bourses',
    },
    cta: {
      title: 'Cette université vous intéresse ?',
      text: 'Obtenez une lecture honnête de vos chances — gratuitement, sous un jour ouvré.',
      button: 'Ouvrir votre dossier',
    },
  },

  ar: {
    metaTitleTemplate: '{name}: القبول والرسوم',
    crumb: 'الجامعات',
    schemaStudyAtTemplate: 'الدراسة في {name}',
    headings: {
      why: 'لماذا يختار الطلاب هذه الجامعة',
      programmes: 'البرامج التي يدرسها الطلاب الدوليون',
      faqTemplate: 'أسئلة عن {name}',
    },
    costs: {
      title: 'نظرة سريعة على التكاليف',
      tuition: 'الرسوم الدراسية',
      dormitory: 'السكن الجامعي',
      living: 'المعيشة',
      estimateCta: 'احسب التكلفة الكاملة',
      printSheet: 'طباعة / حفظ ورقة الرسوم',
    },
    facts: {
      title: 'حقائق سريعة',
      intakes: 'مواعيد القبول',
      taughtIn: 'لغة التدريس',
      hsk: 'متطلب HSK',
      scholarships: 'المنح الدراسية',
    },
    cta: {
      title: 'تريد الالتحاق بهذه الجامعة؟',
      text: 'احصل على قراءة صادقة لفرصك — مجانًا، خلال يوم عمل واحد.',
      button: 'ابدأ ملفك',
    },
  },

  es: {
    metaTitleTemplate: '{name}: admisión y costes',
    crumb: 'Universidades',
    schemaStudyAtTemplate: 'Estudiar en {name}',
    headings: {
      why: 'Por qué la eligen los estudiantes',
      programmes: 'Programas que cursan los estudiantes internacionales',
      faqTemplate: 'Preguntas sobre {name}',
    },
    costs: {
      title: 'Costes de un vistazo',
      tuition: 'Matrícula',
      dormitory: 'Residencia',
      living: 'Vida',
      estimateCta: 'Calcular el coste completo',
      printSheet: 'Imprimir / Guardar hoja de costes',
    },
    facts: {
      title: 'Datos clave',
      intakes: 'Convocatorias',
      taughtIn: 'Idioma',
      hsk: 'HSK',
      scholarships: 'Becas',
    },
    cta: {
      title: '¿Quieres esta universidad?',
      text: 'Obtén una lectura honesta de tus posibilidades — gratis, en un día hábil.',
      button: 'Inicia tu expediente',
    },
  },

  de: {
    metaTitleTemplate: '{name}: Zulassung & Kosten',
    crumb: 'Universitäten',
    schemaStudyAtTemplate: 'Studieren an {name}',
    headings: {
      why: 'Warum Studierende sie wählen',
      programmes: 'Studiengänge für internationale Studierende',
      faqTemplate: 'Gefragt zu {name}',
    },
    costs: {
      title: 'Kosten auf einen Blick',
      tuition: 'Studiengebühren',
      dormitory: 'Wohnheim',
      living: 'Lebenshaltung',
      estimateCta: 'Vollständige Kostenschätzung starten',
      printSheet: 'Gebührenblatt drucken / speichern',
    },
    facts: {
      title: 'Kurzinfos',
      intakes: 'Studienbeginn',
      taughtIn: 'Unterrichtssprache',
      hsk: 'HSK',
      scholarships: 'Stipendien',
    },
    cta: {
      title: 'Diese Universität im Blick?',
      text: 'Erhalten Sie eine ehrliche Einschätzung Ihrer Chancen — kostenlos, innerhalb eines Werktags.',
      button: 'Akte eröffnen',
    },
  },

  ja: {
    metaTitleTemplate: '{name}：入学と費用',
    crumb: '大学',
    schemaStudyAtTemplate: '{name} で学ぶ',
    headings: {
      why: '学生たちが選ぶ理由',
      programmes: '外国人学生が履修するプログラム',
      faqTemplate: '{name} についてよくある質問',
    },
    costs: {
      title: '費用の概要',
      tuition: '学費',
      dormitory: '寮',
      living: '生活費',
      estimateCta: '費用を詳しく試算する',
      printSheet: '学費シートを印刷 / 保存',
    },
    facts: {
      title: '要点',
      intakes: '入学時期',
      taughtIn: '使用言語',
      hsk: 'HSK 要件',
      scholarships: '奨学金',
    },
    cta: {
      title: 'この大学を考えていますか？',
      text: 'あなたの合格可能性を率直に評価します — 無料、1 営業日以内。',
      button: '書類づくりを始める',
    },
  },

  pt: {
    metaTitleTemplate: '{name}: admissão e custos',
    crumb: 'Universidades',
    schemaStudyAtTemplate: 'Estudar na {name}',
    headings: {
      why: 'Por que os estudantes a escolhem',
      programmes: 'Programas que os estudantes internacionais cursam',
      faqTemplate: 'Perguntas sobre {name}',
    },
    costs: {
      title: 'Custos de relance',
      tuition: 'Mensalidade',
      dormitory: 'Residência',
      living: 'Custo de vida',
      estimateCta: 'Calcular o custo completo',
      printSheet: 'Imprimir / Salvar folha de taxas',
    },
    facts: {
      title: 'Resumo rápido',
      intakes: 'Entradas',
      taughtIn: 'Idioma',
      hsk: 'HSK',
      scholarships: 'Bolsas',
    },
    cta: {
      title: 'Quer esta universidade?',
      text: 'Receba uma leitura honesta das suas chances — grátis, em um dia útil.',
      button: 'Iniciar seu dossiê',
    },
  },

  hi: {
    metaTitleTemplate: '{name}: प्रवेश और लागत',
    crumb: 'विश्वविद्यालय',
    schemaStudyAtTemplate: '{name} में पढ़ाई',
    headings: {
      why: 'विद्यार्थी इसे क्यों चुनते हैं',
      programmes: 'अंतरराष्ट्रीय विद्यार्थी जो प्रोग्राम करते हैं',
      faqTemplate: '{name} से जुड़े प्रश्न',
    },
    costs: {
      title: 'लागत एक नज़र में',
      tuition: 'ट्यूशन',
      dormitory: 'छात्रावास',
      living: 'रहन-सहन',
      estimateCta: 'पूरी लागत का अनुमान लगाएँ',
      printSheet: 'शुल्क पत्र प्रिंट / सहेजें',
    },
    facts: {
      title: 'त्वरित जानकारी',
      intakes: 'प्रवेश सत्र',
      taughtIn: 'शिक्षण भाषा',
      hsk: 'HSK',
      scholarships: 'छात्रवृत्ति',
    },
    cta: {
      title: 'यह विश्वविद्यालय चाहिए?',
      text: 'अपनी संभावनाओं का ईमानदार आकलन पाएँ — मुफ़्त, एक व्यावसायिक दिन में।',
      button: 'अपनी फ़ाइल शुरू करें',
    },
  },
};

/* Profile-template copy for the new-site detail design (see
   universities-index.ts for the rationale). */
export interface UniversityDetailProfileStrings {
  lastUpdated: string;
  tocLabel: string;
  relatedHeading: string;
  shortlistPrefix: string;
  inlineHeading: string;
  inlineBody: string;
  bottomHeading: string;
  bottomBody: string;
  waStudyDesk: string;
  callPrompt: string;
  stickyWhatsapp: string;
  stickyCall: string;
  serviceName: string;
  serviceDescription: string;
}

export const UNIVERSITY_DETAIL_PROFILE: Record<Locale, UniversityDetailProfileStrings> = {
  en: {
    lastUpdated: 'Last updated',
    tocLabel: 'On this page',
    relatedHeading: 'Related next steps',
    shortlistPrefix: 'This route is usually shortlisted for ',
    inlineHeading: 'Want an honest shortlist for {name}?',
    inlineBody:
      'Message the study desk with your programme, budget, and intake target. You get a realistic route, not a guaranteed-admission claim.',
    bottomHeading: 'Ready to move from profile reading to application planning?',
    bottomBody:
      'Send your target university and intended intake. We will map admission checks, scholarship path options, and visa document timing.',
    waStudyDesk: 'WhatsApp the Study Desk',
    callPrompt: 'Need to call instead?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Call',
    serviceName: 'Study in China support for {name}',
    serviceDescription: 'Admissions and scholarship guidance for international students considering {name}.',
  },
  zh: {
    lastUpdated: '最后更新',
    tocLabel: '本页内容',
    relatedHeading: '相关下一步',
    shortlistPrefix: '这条路径通常适合 ',
    inlineHeading: '想要一份关于 {name} 的诚实候选名单？',
    inlineBody: '把专业、预算和目标入学季发给学习顾问。你会得到切实可行的路径，而不是保证录取的承诺。',
    bottomHeading: '准备好从阅读资料进入申请规划了吗？',
    bottomBody: '发送目标大学和意向入学季。我们会梳理录取核查、奖学金路径选项和签证材料时间线。',
    waStudyDesk: '通过 WhatsApp 联系学习顾问',
    callPrompt: '需要打电话？',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: '电话',
    serviceName: '{name} 的中国留学支持',
    serviceDescription: '为考虑 {name} 的国际学生提供录取与奖学金指导。',
  },
  fr: {
    lastUpdated: 'Dernière mise à jour',
    tocLabel: 'Sur cette page',
    relatedHeading: 'Étapes suivantes',
    shortlistPrefix: 'Ce parcours est généralement présélectionné pour ',
    inlineHeading: 'Vous voulez une sélection honnête pour {name} ?',
    inlineBody:
      'Envoyez votre programme, budget et rentrée cible au desk études. Vous obtenez un parcours réaliste, pas une promesse d’admission.',
    bottomHeading: 'Prêt à passer de la lecture du profil à la préparation de la candidature ?',
    bottomBody:
      'Envoyez l’université visée et la rentrée prévue. Nous cartographierons les vérifications d’admission, les options de bourse et le calendrier des documents de visa.',
    waStudyDesk: 'WhatsApp du desk études',
    callPrompt: 'Besoin d’appeler plutôt ?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Appeler',
    serviceName: 'Accompagnement études en Chine pour {name}',
    serviceDescription: 'Conseils d’admission et de bourse pour les étudiants internationaux qui envisagent {name}.',
  },
  ar: {
    lastUpdated: 'آخر تحديث',
    tocLabel: 'في هذه الصفحة',
    relatedHeading: 'الخطوات التالية ذات الصلة',
    shortlistPrefix: 'غالبًا ما يُدرج هذا المسار لـ ',
    inlineHeading: 'تريد قائمة مختصرة صادقة لـ {name}؟',
    inlineBody:
      'أرسل برنامجك وميزانيتك وموعد القبول المستهدف إلى مكتب الدراسة. ستحصل على مسار واقعي، لا وعد بقبول مضمون.',
    bottomHeading: 'جاهز للانتقال من قراءة الملف إلى تخطيط التقديم؟',
    bottomBody:
      'أرسل الجامعة المستهدفة والقبول المقصود. سنرسم فحوصات القبول وخيارات مسار المنحة وتوقيت مستندات التأشيرة.',
    waStudyDesk: 'واتساب مكتب الدراسة',
    callPrompt: 'تحتاج إلى الاتصال بدلًا من ذلك؟',
    stickyWhatsapp: 'واتساب',
    stickyCall: 'اتصال',
    serviceName: 'دعم الدراسة في الصين لـ {name}',
    serviceDescription: 'إرشاد القبول والمنح للطلاب الدوليين الذين يفكرون في {name}.',
  },
  es: {
    lastUpdated: 'Última actualización',
    tocLabel: 'En esta página',
    relatedHeading: 'Siguientes pasos',
    shortlistPrefix: 'Esta ruta suele preseleccionarse para ',
    inlineHeading: '¿Quieres una preselección honesta para {name}?',
    inlineBody:
      'Envía tu programa, presupuesto y convocatoria objetivo al equipo de estudios. Recibirás una ruta realista, no una promesa de admisión.',
    bottomHeading: '¿Listo para pasar de leer el perfil a planificar la solicitud?',
    bottomBody:
      'Envía la universidad objetivo y la convocatoria prevista. Trazaremos las comprobaciones de admisión, las opciones de beca y los plazos de los documentos de visado.',
    waStudyDesk: 'WhatsApp del equipo de estudios',
    callPrompt: '¿Prefieres llamar?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Llamar',
    serviceName: 'Apoyo para estudiar en China en {name}',
    serviceDescription: 'Orientación sobre admisión y becas para estudiantes internacionales que consideran {name}.',
  },
  de: {
    lastUpdated: 'Zuletzt aktualisiert',
    tocLabel: 'Auf dieser Seite',
    relatedHeading: 'Nächste Schritte',
    shortlistPrefix: 'Diese Route wird häufig vorgemerkt für ',
    inlineHeading: 'Möchten Sie eine ehrliche Auswahl für {name}?',
    inlineBody:
      'Senden Sie Programm, Budget und Zielsemester an das Studien-Desk. Sie erhalten eine realistische Route, kein Garantie-Zulassungsversprechen.',
    bottomHeading: 'Bereit, vom Profil-Lesen zur Bewerbungsplanung zu wechseln?',
    bottomBody:
      'Senden Sie die Zieluniversität und das geplante Semester. Wir skizzieren Zulassungsprüfungen, Stipendienoptionen und den Zeitplan der Visadokumente.',
    waStudyDesk: 'WhatsApp an das Studien-Desk',
    callPrompt: 'Lieber anrufen?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Anrufen',
    serviceName: 'Studienunterstützung in China für {name}',
    serviceDescription: 'Beratung zu Zulassung und Stipendien für internationale Studierende, die {name} erwägen.',
  },
  ja: {
    lastUpdated: '最終更新',
    tocLabel: 'このページの内容',
    relatedHeading: '関連する次のステップ',
    shortlistPrefix: 'このルートは通常、次の目的で候補に挙がります：',
    inlineHeading: '{name} の正直な候補リストが欲しいですか？',
    inlineBody:
      'プログラム・予算・目標入学時期を学習デスクにお送りください。保証ではなく、現実的なルートをご提案します。',
    bottomHeading: 'プロフィールを読む段階から出願計画へ進みますか？',
    bottomBody:
      '目標大学と希望入学時期をお送りください。出願要件の確認、奨学金ルートの選択肢、ビザ書類の時期を整理します。',
    waStudyDesk: '学習デスクに WhatsApp',
    callPrompt: '電話が必要ですか？',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: '電話',
    serviceName: '{name} の中国留学サポート',
    serviceDescription: '{name} を検討する留学生向けの入学・奨学金ガイダンス。',
  },
  pt: {
    lastUpdated: 'Última atualização',
    tocLabel: 'Nesta página',
    relatedHeading: 'Próximos passos',
    shortlistPrefix: 'Esta rota costuma ser pré-selecionada para ',
    inlineHeading: 'Quer uma pré-seleção honesta para {name}?',
    inlineBody:
      'Envie seu programa, orçamento e ingresso desejado ao desk de estudos. Você recebe uma rota realista, não uma promessa de admissão.',
    bottomHeading: 'Pronto para passar da leitura do perfil ao planejamento da candidatura?',
    bottomBody:
      'Envie a universidade-alvo e o ingresso pretendido. Vamos mapear verificações de admissão, opções de bolsa e o calendário dos documentos de visto.',
    waStudyDesk: 'WhatsApp para o desk de estudos',
    callPrompt: 'Prefere ligar?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Ligar',
    serviceName: 'Apoio para estudar na China em {name}',
    serviceDescription: 'Orientação de admissão e bolsas para estudantes internacionais que consideram {name}.',
  },
  hi: {
    lastUpdated: 'अंतिम अद्यतन',
    tocLabel: 'इस पेज पर',
    relatedHeading: 'संबंधित अगले कदम',
    shortlistPrefix: 'यह मार्ग आमतौर पर इसके लिए शॉर्टलिस्ट होता है: ',
    inlineHeading: '{name} के लिए एक ईमानदार शॉर्टलिस्ट चाहिए?',
    inlineBody:
      'अपना कार्यक्रम, बजट और लक्षित प्रवेश स्टडी डेस्क को भेजें। आपको वास्तविक मार्ग मिलेगा, गारंटीशुदा प्रवेश का दावा नहीं।',
    bottomHeading: 'प्रोफ़ाइल पढ़ने से आवेदन योजना की ओर बढ़ने के लिए तैयार हैं?',
    bottomBody:
      'अपना लक्ष्य विश्वविद्यालय और इच्छित प्रवेश भेजें। हम प्रवेश जाँच, छात्रवृत्ति विकल्प और वीज़ा दस्तावेज़ समय-रेखा तैयार करेंगे।',
    waStudyDesk: 'स्टडी डेस्क को WhatsApp करें',
    callPrompt: 'इसके बजाय कॉल करना है?',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'कॉल',
    serviceName: '{name} के लिए चीन में अध्ययन सहायता',
    serviceDescription: '{name} पर विचार करने वाले अंतरराष्ट्रीय छात्रों के लिए प्रवेश और छात्रवृत्ति मार्गदर्शन।',
  },
};

/* Generic, localized section labels used on non-English locale pages, where
   the English-only profile content from the base entry is not rendered. */
export interface UniversityDetailLabelStrings {
  positioning: string;
  programmes: string;
  costs: string;
  scholarships: string;
  intakes: string;
  city: string;
  cityContext: string;
}

export const UNIVERSITY_DETAIL_LABELS: Record<Locale, UniversityDetailLabelStrings> = {
  en: { positioning: 'Positioning and fit', programmes: 'Programmes', costs: 'Estimated costs', scholarships: 'Scholarships', intakes: 'Intakes and admission', city: 'City context', cityContext: 'Read the {city} city guide for transport, cost rhythm, and daily-life context.' },
  zh: { positioning: '定位与匹配', programmes: '专业', costs: '费用估算', scholarships: '奖学金', intakes: '入学与录取', city: '城市背景', cityContext: '阅读 {city} 城市指南，了解交通、生活成本节奏和日常生活背景。' },
  fr: { positioning: 'Positionnement et adéquation', programmes: 'Programmes', costs: 'Coûts estimés', scholarships: 'Bourses', intakes: 'Admissions et rentrées', city: 'Contexte urbain', cityContext: 'Consultez le guide de la ville de {city} pour les transports, le rythme des coûts et la vie quotidienne.' },
  ar: { positioning: 'التموقع والملاءمة', programmes: 'البرامج', costs: 'التكاليف التقديرية', scholarships: 'المنح', intakes: 'القبول ومواعيد الالتحاق', city: 'سياق المدينة', cityContext: 'اقرأ دليل مدينة {city} للنقل وإيقاع التكاليف والحياة اليومية.' },
  es: { positioning: 'Posicionamiento y ajuste', programmes: 'Programas', costs: 'Costes estimados', scholarships: 'Becas', intakes: 'Admisión y convocatorias', city: 'Contexto de la ciudad', cityContext: 'Consulta la guía de la ciudad de {city} para transporte, ritmo de costes y vida diaria.' },
  de: { positioning: 'Positionierung und Passung', programmes: 'Programme', costs: 'Geschätzte Kosten', scholarships: 'Stipendien', intakes: 'Zulassung und Semester', city: 'Stadtkontext', cityContext: 'Lesen Sie den Stadtführer {city} für Verkehr, Kostenrhythmus und Alltag.' },
  ja: { positioning: '位置づけと適合', programmes: 'プログラム', costs: '費用の目安', scholarships: '奨学金', intakes: '入学と出願時期', city: '都市の状況', cityContext: '交通・費用のリズム・暮らしについては {city} 都市ガイドをご覧ください。' },
  pt: { positioning: 'Posicionamento e adequação', programmes: 'Programas', costs: 'Custos estimados', scholarships: 'Bolsas', intakes: 'Admissão e ingressos', city: 'Contexto da cidade', cityContext: 'Leia o guia da cidade de {city} para transporte, ritmo de custos e vida diária.' },
  hi: { positioning: 'स्थिति और उपयुक्तता', programmes: 'कार्यक्रम', costs: 'अनुमानित लागत', scholarships: 'छात्रवृत्तियाँ', intakes: 'प्रवेश और सत्र', city: 'शहर का संदर्भ', cityContext: 'परिवहन, लागत की लय और दैनिक जीवन के लिए {city} शहर गाइड पढ़ें।' },
};
