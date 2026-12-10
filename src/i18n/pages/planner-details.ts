import type { Locale } from '../../lib/i18n';
import { CLAIMS } from '../../lib/site';
import type { PlannerStrings } from './home';

/** Locale-specific options, result details and hand-off wording for the planner. */
export interface PlannerDetails {
  cities: [string, string, string, string];
  tripTypes: string[];
  tripHints: string[];
  tradeCategories: string[];
  quantityHints: string[];
  invalidReach: string;
  programmeDescriptions: string[];
  tripDescriptions: string[];
  travelTitles: string[];
  message: [[string, string, string], string, string];
  copy: Partial<PlannerStrings>;
  study: ResultDetails;
  travel: ResultDetails;
  trade: ResultDetails;
  form?: { title: string; name: string; reach: string; privacy: string; attached: string; send: string; cancel: string };
}

interface ResultDetails {
  metrics: [string, string][];
  stepsTitle?: string;
  steps?: string[];
  listTitle?: string;
  list?: string[];
  note?: string;
}

export const PLANNER_DETAILS: Record<Locale, PlannerDetails> = {
  en: {
    cities: ["Beijing", "Shanghai", "Hangzhou", "Chongqing"],
    tripTypes: ["Educational tour", "Business delegation", "Private or group trip"],
    tripHints: ["Schools and universities", "Factories, suppliers, Canton Fair", "Families, friends, companies"],
    tradeCategories: [
      "Electronics",
      "Machinery and parts",
      "Textiles and apparel",
      "Furniture and home goods",
      "Building materials",
      "Something else"
    ],
    quantityHints: ["Test before you order", "LCL sea or air freight", "FCL", "Regular orders"],
    invalidReach: "Please enter a valid email address or phone number.",
    programmeDescriptions: [
      "",
      "Computer science, AI, robotics, civil, mechanical and electrical engineering.",
      "Explore English-taught business and finance programmes, including BBA and MBA options.",
      "Economics, international business, design and more.",
      "Research placements, supervisor matching and scholarship-funded study.",
      "HSK 1–6 pathway programmes, with exam registration handled."
    ],
    tripDescriptions: [
      "School and university group tours, campus visits and cultural programmes.",
      "Factory visits, supplier meetings and Canton Fair itineraries, with interpreters.",
      "Families, corporate groups and custom trips across China."
    ],
    travelTitles: [
      "Educational tours to China, from {origin}",
      "Business delegations to China, from {origin}",
      "Private & group travel to China, from {origin}"
    ],
    message: [
      ["Hello RouteToAbroad, Education desk.", "Hello RouteToAbroad, Travel desk.", "Hello RouteToAbroad, Trade desk."],
      "My plan from routetoabroad.com:",
      "Please tell me the next step."
    ],
    copy: {
      programmeQ: "Which programme are you looking at?",
      intakeQ: "When would you like to start?",
      unsure: "Not sure yet",
      intakeNext: "Next intake",
      tripTypeQ: "What kind of trip is it?",
      monthQ: "Which month are you thinking of?",
      sizeQ: "How many people are travelling?",
      sizes: ["1 or 2", "3 to 9", "10 to 29", "30 or more"],
      productQ: "What do you want to source?",
      destQ: "Where should the goods go?",
      destSame: "Same as before",
      destOther: "Another country",
      qtyQ: "Roughly how much?",
      qtyLabels: ["Samples first", "Part of a container", "One full container", "Several containers"],
      purposeStudy: "Study",
      purposeTravel: "Travel",
      purposeTrade: "Source products",
      fromLabel: "From",
      interestLabel: "Interested in",
      programmeLabel: "Programme",
      intakeLabel: "Intake",
      tripLabel: "Trip",
      monthLabel: "Month",
      peopleLabel: "People",
      productLabel: "Product",
      destLabel: "Deliver to",
      qtyLabel: "Quantity",
      studyTitle: "{programme}, from {origin}",
      tradeTitle: "{product} from China to {dest}",
      ourStudents: "Our students study in Beijing · Shanghai · Hangzhou · and more",
      honestStudy: "This is a potential fit, not an offer. An advisor checks your marks, budget and goals on a free call. No guaranteed admissions.",
      honestTravel: "This is a starting point. An advisor replies with a few questions and a first plan for your dates and group.",
      honestTrade: "This is a starting point. An advisor asks about specs, target price and timing. On-site audits come before any commitment."
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "student visa success rate"],
        [CLAIMS.partnerUniversities, "partner universities across China"]
      ],
      stepsTitle: "Your five stops",
      listTitle: "What we handle for you",
      list: [
        "University matching and applications",
        "Chinese Government (CSC) and university scholarships",
        "Document preparation, translation and attestation",
        "Admission letter and applicable student visa paperwork",
        "Airport pickup, accommodation and residence permit",
        "Support after arrival on campus"
      ]
    },
    travel: {
      metrics: [
        ["24/7", "One WhatsApp desk for the whole trip."]
      ],
      listTitle: "Included in every trip",
      list: [
        "Visa & logistics: Visa files, flights, high-speed rail, hotels and local transport.",
        "Food handled: Vegetarian and halal dining arranged in advance.",
        "24/7 support: One WhatsApp desk for the whole trip."
      ]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "vetted factories in our sourcing network"]
      ],
      stepsTitle: "How your order moves",
      steps: ["Product sourcing", "Factory audits", "Quality control", "Customs & compliance", "Logistics"],
      note: "Success-fee model: we are paid when your goods ship."
    },
    form: {
      title: "We'll get back to you",
      name: "Your name",
      reach: "Email or phone",
      privacy: "Whichever you prefer. We only use it to reply.",
      attached: "Your answers are attached.",
      send: "Send",
      cancel: "Cancel"
    }
  },
  zh: {
    cities: ["北京", "上海", "杭州", "重庆"],
    tripTypes: ["研学考察", "商务代表团", "私人或团体旅行"],
    tripHints: ["中小学及高校团组", "参观工厂、会见供应商、逛广交会", "家庭、朋友或企业团组"],
    tradeCategories: ["电子产品", "机械设备及零部件", "纺织品及服装", "家具及家居用品", "建筑材料", "其他产品"],
    quantityHints: ["测试合格后再下单", "海运拼箱或空运", "海运整箱", "长期或定期采购"],
    invalidReach: "请输入有效的电子邮箱地址或电话号码。",
    programmeDescriptions: ["", "", "", "", "", ""],
    tripDescriptions: ["", "", "家庭、企业团组及中国各地定制行程。"],
    travelTitles: ["", "", "{origin}出发：私人或团体旅行来华行程"],
    message: [
      ["Route to Abroad 留学服务台，您好！", "Route to Abroad 旅行服务台，您好！", "Route to Abroad 贸易服务台，您好！"],
      "这是我在 routetoabroad.com 填写的方案：",
      "请问下一步该怎么做？"
    ],
    copy: {
      programmeQ: "您想申请哪类项目？",
      intakeQ: "您打算什么时候入学？",
      unsure: "还没定",
      intakeNext: "下一入学批次",
      tripTypeQ: "您想安排哪类行程？",
      monthQ: "您打算几月出行？",
      sizeQ: "一共有多少人出行？",
      sizes: ["1–2 人", "3–9 人", "10–29 人", "30 人及以上"],
      productQ: "您想采购什么产品？",
      destQ: "货物要运到哪个国家？",
      destSame: "与之前所选国家相同",
      destOther: "其他国家",
      qtyQ: "预计采购量有多大？",
      qtyLabels: ["先拿样品", "不足一柜", "一个整柜", "多个整柜"],
      purposeStudy: "留学",
      purposeTravel: "旅行",
      purposeTrade: "采购",
      fromLabel: "出发地",
      interestLabel: "咨询事项",
      programmeLabel: "申请项目",
      intakeLabel: "入学批次",
      tripLabel: "行程类型",
      monthLabel: "出行月份",
      peopleLabel: "出行人数",
      productLabel: "产品",
      destLabel: "收货地",
      qtyLabel: "采购量",
      studyTitle: "{origin}出发：申请{programme}",
      tradeTitle: "从中国采购{product}，运往{dest}",
      ourStudents: "我们的学生就读于 北京 · 上海 · 杭州 · 等地",
      honestStudy: "这是初步建议，不代表录取。顾问会在免费通话中了解您的成绩、预算和目标。我们不承诺保录取。",
      honestTravel: "这是一份初步方案。顾问会先确认出行日期和团组需求，再给出行程建议。",
      honestTrade: "这是一份初步方案。顾问会确认产品规格、目标价格和交付时间；在作出采购承诺前先实地验厂。"
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "学生签证通过率"],
        [CLAIMS.partnerUniversities, "中国合作院校"]
      ],
      stepsTitle: "留学申请五步",
      listTitle: "我们可以为您办理",
      list: ["院校匹配与申请", "中国政府奖学金（CSC）及高校奖学金", "文件准备、翻译与认证", "录取通知书和适用的学生签证材料", "接机、住宿与居留许可办理", "抵达后的校园支持"]
    },
    travel: {
      metrics: [
        ["24/7", "一个 WhatsApp 服务台，覆盖全程。"]
      ],
      listTitle: "每趟行程均包含",
      list: ["签证与后勤: 签证材料、机票、高铁、酒店及当地交通。", "餐饮安排: 提前安排素食和清真餐饮。", "全天候支持: 一个 WhatsApp 服务台，覆盖全程。"]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "家审核合格的采购网络工厂"]
      ],
      stepsTitle: "订单如何交付",
      steps: ["产品采购", "工厂审核", "质量控制", "报关与合规", "物流"],
      note: "发运后收费模式：货物发运后才收取服务费。"
    },
    form: {
      title: "留下联系方式，我们来联系您",
      name: "您的姓名",
      reach: "电子邮箱或电话",
      privacy: "任选一种，仅用于回复您的咨询。",
      attached: "您选填的内容已随表单附上。",
      send: "发送",
      cancel: "取消"
    }
  },
  fr: {
    cities: ["Pékin", "Shanghai", "Hangzhou", "Chongqing"],
    tripTypes: ["Séjour éducatif", "Délégation d’affaires", "Voyage privé ou en groupe"],
    tripHints: ["Écoles et universités", "Usines, fournisseurs, Foire de Canton", "Familles, amis, entreprises"],
    tradeCategories: [
      "Électronique",
      "Machines et pièces détachées",
      "Textile et habillement",
      "Mobilier et articles pour la maison",
      "Matériaux de construction",
      "Autres produits"
    ],
    quantityHints: ["Tester avant de commander", "Fret maritime LCL ou fret aérien", "FCL", "Commandes régulières"],
    invalidReach: "Saisissez une adresse e-mail ou un numéro de téléphone valide.",
    programmeDescriptions: [
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    tripDescriptions: ["", "", "Familles, groupes d’entreprise et voyages sur mesure partout en Chine."],
    travelTitles: ["", "", "Voyages privés, groupes en Chine · Départ : {origin}"],
    message: [
      [
        "Bonjour Route to Abroad, voici ma demande pour votre équipe (Pôle éducation).",
        "Bonjour Route to Abroad, voici ma demande pour votre équipe (Pôle voyage).",
        "Bonjour Route to Abroad, voici ma demande pour votre équipe (Pôle commerce)."
      ],
      "Voici mon projet préparé sur routetoabroad.com :",
      "Pouvez-vous m’indiquer la prochaine étape ?"
    ],
    copy: {
      programmeQ: "Quel cursus vous intéresse ?",
      intakeQ: "À quelle rentrée souhaitez-vous commencer ?",
      unsure: "À déterminer",
      intakeNext: "Prochaine rentrée",
      tripTypeQ: "Quel type de voyage prévoyez-vous ?",
      monthQ: "Quel mois envisagez-vous ?",
      sizeQ: "Combien de personnes voyagent ?",
      sizes: ["1 ou 2", "3 à 9", "10 à 29", "30 ou plus"],
      productQ: "Quels produits souhaitez-vous acheter ?",
      destQ: "Dans quel pays livrer les marchandises ?",
      destSame: "Même pays",
      destOther: "Un autre pays",
      qtyQ: "Quel volume prévoyez-vous ?",
      qtyLabels: ["Des échantillons", "Un conteneur partagé", "Un conteneur complet", "Plusieurs conteneurs"],
      purposeStudy: "Études",
      purposeTravel: "Voyage",
      purposeTrade: "Sourcing",
      fromLabel: "Pays de départ",
      interestLabel: "Projet",
      programmeLabel: "Cursus",
      intakeLabel: "Rentrée",
      tripLabel: "Voyage",
      monthLabel: "Mois",
      peopleLabel: "Participants",
      productLabel: "Produit",
      destLabel: "Pays de livraison",
      qtyLabel: "Quantité",
      studyTitle: "{programme} · Départ : {origin}",
      tradeTitle: "{product} · Chine → {dest}",
      ourStudents: "Les villes où étudient nos étudiants Pékin · Shanghai · Hangzhou · et d’autres",
      honestStudy: "Ce parcours est une piste, pas une offre d’admission. Un conseiller fait le point gratuitement avec vous sur vos notes, votre budget et vos objectifs. Aucune admission n’est garantie.",
      honestTravel: "Un conseiller vous posera quelques questions avant de vous proposer un premier itinéraire adapté à vos dates et à votre groupe.",
      honestTrade: "Un conseiller précisera avec vous le cahier des charges, le prix cible et les délais. Les usines sont auditées sur place avant tout engagement."
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "de visas étudiants obtenus"],
        [CLAIMS.partnerUniversities, "universités partenaires en Chine"]
      ],
      stepsTitle: "Votre parcours en cinq étapes",
      listTitle: "Ce que nous prenons en charge",
      list: [
        "Choix des universités et candidatures",
        "Bourses du gouvernement chinois (CSC) et des universités",
        "Préparation, traduction et légalisation des documents",
        "Lettre d’admission et pièces requises pour le visa étudiant",
        "Accueil à l’aéroport, logement et titre de séjour",
        "Suivi après l’arrivée sur le campus"
      ]
    },
    travel: {
      metrics: [
        ["24/7", "Un seul contact WhatsApp pour tout le voyage."]
      ],
      listTitle: "Inclus dans chaque voyage",
      list: [
        "Visa et logistique: Dossiers de visa, vols, trains à grande vitesse, hôtels, transports locaux.",
        "Repas gérés: Repas végétariens et halal réservés à l’avance.",
        "Assistance 24 h/24: Un seul contact WhatsApp, tout le voyage."
      ]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "usines vérifiées dans notre réseau d’approvisionnement"]
      ],
      stepsTitle: "Les étapes de votre commande",
      steps: ["Sourcing produits", "Audits d’usine", "Contrôle qualité", "Douane et conformité", "Logistique"],
      note: "Honoraires au succès : nous sommes rémunérés à l’expédition de vos marchandises."
    },
    form: {
      title: "Nous vous recontactons",
      name: "Votre nom",
      reach: "E-mail ou téléphone",
      privacy: "À votre choix. Ces coordonnées serviront uniquement à vous répondre.",
      attached: "Vos réponses sont jointes.",
      send: "Envoyer",
      cancel: "Annuler"
    }
  },
  ar: {
    cities: ["بكين", "شنغهاي", "هانغتشو", "تشونغتشينغ"],
    tripTypes: ["جولة تعليمية", "وفد أعمال", "رحلة خاصة أو جماعية"],
    tripHints: ["للمدارس والجامعات", "المصانع والموردون ومعرض كانتون", "للعائلات والأصدقاء والشركات"],
    tradeCategories: ["إلكترونيات", "آلات وقطع غيار", "منسوجات وملابس", "أثاث ومستلزمات منزلية", "مواد بناء", "منتجات أخرى"],
    quantityHints: ["جرّب المنتج قبل الطلب", "شحن بحري مجمّع (LCL) أو شحن جوي", "FCL", "طلبيات منتظمة"],
    invalidReach: "أدخل عنوان بريد إلكتروني أو رقم هاتف صالحًا.",
    programmeDescriptions: [
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    tripDescriptions: ["", "", "رحلات حسب الطلب للعائلات ومجموعات الشركات في أنحاء الصين."],
    travelTitles: ["", "", "السفر الخاص والجماعي إلى الصين من {origin}"],
    message: [
      [
        "مرحبًا بفريق RouteToAbroad، قسم التعليم.",
        "مرحبًا بفريق RouteToAbroad، قسم السفر.",
        "مرحبًا بفريق RouteToAbroad، قسم التجارة."
      ],
      "هذه خطتي من routetoabroad.com:",
      "ما الخطوة التالية؟ شكرًا لكم."
    ],
    copy: {
      programmeQ: "ما البرنامج الذي تفكر فيه؟",
      intakeQ: "متى ترغب في بدء الدراسة؟",
      unsure: "لم أحدد بعد",
      intakeNext: "أقرب دفعة قبول",
      tripTypeQ: "ما نوع الرحلة؟",
      monthQ: "في أي شهر تنوي السفر؟",
      sizeQ: "كم عدد المسافرين؟",
      sizes: ["1 أو 2", "من 3 إلى 9", "من 10 إلى 29", "30 أو أكثر"],
      productQ: "ما المنتجات التي ترغب في توريدها؟",
      destQ: "إلى أي بلد تريد الشحن؟",
      destSame: "البلد نفسه",
      destOther: "بلد آخر",
      qtyQ: "ما الكمية التقريبية؟",
      qtyLabels: ["عينات أولًا", "جزء من حاوية", "حاوية كاملة", "عدة حاويات"],
      purposeStudy: "الدراسة",
      purposeTravel: "السفر",
      purposeTrade: "توريد المنتجات",
      fromLabel: "بلد الانطلاق",
      interestLabel: "الهدف",
      programmeLabel: "البرنامج",
      intakeLabel: "دفعة القبول",
      tripLabel: "نوع الرحلة",
      monthLabel: "الشهر",
      peopleLabel: "عدد المسافرين",
      productLabel: "المنتج",
      destLabel: "بلد التسليم",
      qtyLabel: "الكمية",
      studyTitle: "{programme} للمتقدمين من {origin}",
      tradeTitle: "{product} من الصين إلى {dest}",
      ourStudents: "يدرس طلابنا في بكين · شنغهاي · هانغتشو · وغيرها",
      honestStudy: "هذا مسار محتمل وليس عرض قبول. يراجع مستشار درجاتك وميزانيتك وأهدافك في مكالمة مجانية. القبول غير مضمون.",
      honestTravel: "هذه بداية التخطيط. يتواصل معك مستشار ببعض الأسئلة وخطة أولية تناسب مواعيدك ومجموعتك.",
      honestTrade: "هذه بداية التخطيط. يسألك مستشار عن المواصفات والسعر المستهدف والموعد. ندقّق المصانع ميدانيًا قبل أي التزام."
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "نسبة نجاح تأشيرات الطلاب"],
        [CLAIMS.partnerUniversities, "جامعة شريكة في أنحاء الصين"]
      ],
      stepsTitle: "مسارك في 5 خطوات",
      listTitle: "ما نتولاه عنك",
      list: [
        "اختيار الجامعة المناسبة والتقديم",
        "منح الحكومة الصينية (CSC) ومنح الجامعات",
        "إعداد المستندات وترجمتها وتصديقها",
        "خطاب القبول ومستندات تأشيرة الطالب المطلوبة",
        "الاستقبال في المطار والسكن وتصريح الإقامة",
        "دعم بعد الوصول إلى الحرم الجامعي"
      ]
    },
    travel: {
      metrics: [
        ["24/7", "مكتب واتساب واحد طوال الرحلة."]
      ],
      listTitle: "ما تشمله كل رحلة",
      list: [
        "التأشيرات والتنقل: ملفات التأشيرة والطيران والقطارات السريعة والفنادق والتنقل المحلي.",
        "ترتيب الوجبات: وجبات نباتية وحلال تُرتّب مسبقًا.",
        "دعم 24/7: مكتب واتساب واحد طوال الرحلة."
      ]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "مصنع خضع للتدقيق ضمن شبكة التوريد لدينا"]
      ],
      stepsTitle: "كيف تصل طلبيتك إليك؟",
      steps: ["توريد المنتجات", "تدقيق المصانع", "مراقبة الجودة", "الجمارك والامتثال", "اللوجستيات"],
      note: "نموذج الأتعاب عند النجاح: نتقاضى أتعابنا عند شحن بضائعكم."
    },
    form: {
      title: "كيف نتواصل معك؟",
      name: "اسمك",
      reach: "البريد الإلكتروني أو رقم الهاتف",
      privacy: "اختر الطريقة التي تناسبك. نستخدم هذه البيانات للرد عليك فقط.",
      attached: "يتضمن الطلب إجاباتك.",
      send: "إرسال",
      cancel: "إلغاء"
    }
  },
  es: {
    cities: ["Pekín", "Shanghái", "Hangzhou", "Chongqing"],
    tripTypes: ["Viaje educativo", "Delegación empresarial", "Viaje privado o en grupo"],
    tripHints: ["Escuelas y universidades", "Fábricas, proveedores y Feria de Cantón", "Familias, amigos y empresas"],
    tradeCategories: [
      "Productos electrónicos",
      "Maquinaria y repuestos",
      "Textiles y ropa",
      "Muebles y artículos para el hogar",
      "Materiales de construcción",
      "Otros productos"
    ],
    quantityHints: ["Evalúe el producto antes de pedirlo", "Carga marítima LCL o envío aéreo", "FCL", "Pedidos periódicos"],
    invalidReach: "Introduzca una dirección de correo electrónico o un número de teléfono válido.",
    programmeDescriptions: [
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    tripDescriptions: ["", "", "Viajes a medida por China para familias, empresas y otros grupos."],
    travelTitles: ["", "", "Viajes privados y en grupo a China desde {origin}"],
    message: [
      [
        "Hola, equipo de Route to Abroad (Equipo de educación).",
        "Hola, equipo de Route to Abroad (Equipo de viajes).",
        "Hola, equipo de Route to Abroad (Equipo de comercio)."
      ],
      "Este es mi plan de routetoabroad.com:",
      "¿Podrían indicarme el siguiente paso?"
    ],
    copy: {
      programmeQ: "¿Qué programa le interesa?",
      intakeQ: "¿Cuándo quiere empezar?",
      unsure: "Aún no lo sé",
      intakeNext: "Próxima convocatoria",
      tripTypeQ: "¿Qué tipo de viaje busca?",
      monthQ: "¿En qué mes tiene pensado viajar?",
      sizeQ: "¿Cuántas personas viajan?",
      sizes: ["1 o 2", "De 3 a 9", "De 10 a 29", "30 o más"],
      productQ: "¿Qué quiere importar?",
      destQ: "¿A qué país quiere enviar la mercancía?",
      destSame: "Al país anterior",
      destOther: "A otro país",
      qtyQ: "¿Qué volumen aproximado necesita?",
      qtyLabels: ["Primero, muestras", "Parte de un contenedor", "Un contenedor completo", "Varios contenedores"],
      purposeStudy: "Estudiar",
      purposeTravel: "Viajar",
      purposeTrade: "Importar",
      fromLabel: "País de origen",
      interestLabel: "Me interesa",
      programmeLabel: "Programa",
      intakeLabel: "Convocatoria",
      tripLabel: "Tipo de viaje",
      monthLabel: "Mes",
      peopleLabel: "Personas",
      productLabel: "Producto",
      destLabel: "Destino de entrega",
      qtyLabel: "Cantidad",
      studyTitle: "{programme} desde {origin}",
      tradeTitle: "{product} de China a {dest}",
      ourStudents: "Dónde estudian nuestros alumnos Pekín · Shanghái · Hangzhou · y otras ciudades",
      honestStudy: "Este plan indica opciones, no una oferta de admisión. En una llamada gratuita, un asesor revisará sus calificaciones, presupuesto y objetivos. No garantizamos la admisión.",
      honestTravel: "Este plan es una primera propuesta. Un asesor le hará unas preguntas y preparará un itinerario para sus fechas y su grupo.",
      honestTrade: "Este es el punto de partida. Un asesor le preguntará por las especificaciones, el precio objetivo y los plazos. Auditamos la fábrica en persona antes de asumir cualquier compromiso."
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "de éxito en solicitudes de visados de estudiante"],
        [CLAIMS.partnerUniversities, "universidades asociadas en China"]
      ],
      stepsTitle: "Las cinco etapas",
      listTitle: "De qué nos encargamos",
      list: [
        "Selección de universidades y solicitudes de admisión",
        "Becas del Gobierno chino (CSC) y de las universidades",
        "Preparación, traducción y certificación de documentos",
        "Carta de admisión y documentación aplicable al visado de estudiante",
        "Traslado desde el aeropuerto, alojamiento y permiso de residencia",
        "Asistencia en el campus después de la llegada"
      ]
    },
    travel: {
      metrics: [
        ["24/7", "Un único canal de atención por WhatsApp durante todo el viaje."]
      ],
      listTitle: "Qué incluye cada viaje",
      list: [
        "Visado y logística: Solicitudes de visado, vuelos, trenes de alta velocidad, hoteles y transporte local.",
        "Comidas según sus necesidades: Organizamos con antelación comidas vegetarianas y halal.",
        "Atención las 24 horas: Un único canal de atención por WhatsApp durante todo el viaje."
      ]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "fábricas verificadas en nuestra red de proveedores"]
      ],
      stepsTitle: "El recorrido de su pedido",
      steps: ["Búsqueda de proveedores", "Auditorías de fábrica", "Control de calidad", "Aduanas y cumplimiento", "Logística"],
      note: "Honorarios por éxito: cobramos cuando se envía su mercancía."
    },
    form: {
      title: "Le responderemos",
      name: "Su nombre",
      reach: "Correo electrónico o teléfono",
      privacy: "Elija el medio que prefiera. Solo lo usaremos para responderle.",
      attached: "Sus respuestas se adjuntan al mensaje.",
      send: "Enviar",
      cancel: "Cancelar"
    }
  },
  de: {
    cities: ["Peking", "Shanghai", "Hangzhou", "Chongqing"],
    tripTypes: ["Bildungsreise", "Geschäftsdelegation", "Privat- oder Gruppenreise"],
    tripHints: ["Schulen und Hochschulen", "Werksbesuche, Lieferanten, Canton Fair", "Familien, Freunde, Unternehmen"],
    tradeCategories: [
      "Elektronik",
      "Maschinen und Teile",
      "Textilien und Bekleidung",
      "Möbel und Haushaltswaren",
      "Baustoffe",
      "Sonstige Produkte"
    ],
    quantityHints: ["Vor der Bestellung prüfen", "Seefracht (LCL) oder Luftfracht", "FCL", "Regelmäßige Bestellungen"],
    invalidReach: "Geben Sie eine gültige E-Mail-Adresse oder Telefonnummer ein.",
    programmeDescriptions: [
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    tripDescriptions: ["", "", "Maßgeschneiderte Reisen durch China für Familien und Unternehmensgruppen."],
    travelTitles: ["", "", "Privat- und Gruppenreisen nach China · Abreise: {origin}"],
    message: [
      [
        "Guten Tag, Route to Abroad. Meine Anfrage richtet sich an: Studienberatung.",
        "Guten Tag, Route to Abroad. Meine Anfrage richtet sich an: Reiseberatung.",
        "Guten Tag, Route to Abroad. Meine Anfrage richtet sich an: Handelsberatung."
      ],
      "Mein Plan von routetoabroad.com:",
      "Was empfehlen Sie als nächsten Schritt?"
    ],
    copy: {
      programmeQ: "Welcher Studiengang interessiert Sie?",
      intakeQ: "Wann möchten Sie mit dem Studium beginnen?",
      unsure: "Noch offen",
      intakeNext: "Nächster Studienstart",
      tripTypeQ: "Welche Art von Reise planen Sie?",
      monthQ: "In welchem Monat möchten Sie reisen?",
      sizeQ: "Wie viele Personen reisen mit?",
      sizes: ["1 oder 2", "3 bis 9", "10 bis 29", "30 oder mehr"],
      productQ: "Was möchten Sie beschaffen?",
      destQ: "Wohin soll die Ware geliefert werden?",
      destSame: "Dasselbe Land wie zuvor",
      destOther: "Anderes Land",
      qtyQ: "Mit welcher Menge rechnen Sie?",
      qtyLabels: ["Zunächst Muster", "Teilladung", "Ein ganzer Container", "Mehrere Container"],
      purposeStudy: "Studium",
      purposeTravel: "Reise",
      purposeTrade: "Beschaffung",
      fromLabel: "Ausgangsland",
      interestLabel: "Interesse",
      programmeLabel: "Studiengang",
      intakeLabel: "Studienstart",
      tripLabel: "Reiseart",
      monthLabel: "Monat",
      peopleLabel: "Personenzahl",
      productLabel: "Produkt",
      destLabel: "Lieferland",
      qtyLabel: "Menge",
      studyTitle: "{programme} in China · Ausgangsland: {origin}",
      tradeTitle: "{product} aus China · Lieferland: {dest}",
      ourStudents: "Hier studieren die von uns vermittelten Studierenden Peking · Shanghai · Hangzhou · weitere Städte",
      honestStudy: "Das ist eine erste Einschätzung, kein Zulassungsangebot. In einem kostenlosen Gespräch prüfen wir Ihre Noten, Ihr Budget und Ihre Ziele. Eine Zulassung können wir nicht garantieren.",
      honestTravel: "Das ist ein erster Entwurf. Unser Team meldet sich mit Rückfragen und einem Vorschlag für Ihre Reisedaten und Ihre Gruppe.",
      honestTrade: "Das ist eine erste Orientierung. Wir fragen nach Produktspezifikationen, Zielpreis und Zeitrahmen. Eine Prüfung vor Ort erfolgt, bevor Sie sich verpflichten."
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "Erfolgsquote bei Studierendenvisa"],
        [CLAIMS.partnerUniversities, "Partnerhochschulen in ganz China"]
      ],
      stepsTitle: "In fünf Schritten zum Studium",
      listTitle: "Das übernehmen wir für Sie",
      list: [
        "Hochschulauswahl und Bewerbung",
        "Chinesisches Regierungsstipendium (CSC) und Hochschulstipendien",
        "Unterlagen zusammenstellen, übersetzen und beglaubigen lassen",
        "Zulassungsbescheid und erforderliche Unterlagen für das Studierendenvisum",
        "Flughafenabholung, Unterkunft und Aufenthaltserlaubnis",
        "Betreuung nach der Ankunft auf dem Campus"
      ]
    },
    travel: {
      metrics: [
        ["24/7", "Eine WhatsApp-Anlaufstelle für die gesamte Reise."]
      ],
      listTitle: "Bei jeder Reise dabei",
      list: [
        "Visum und Reiseorganisation: Visumunterlagen, Flüge, Schnellzüge, Hotels und Transport vor Ort.",
        "Verpflegung nach Wunsch: Vegetarische und Halal-Verpflegung organisieren wir im Voraus.",
        "Rund um die Uhr erreichbar: Eine WhatsApp-Anlaufstelle für die gesamte Reise."
      ]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "geprüfte Fabriken in unserem Beschaffungsnetz"]
      ],
      stepsTitle: "So läuft Ihre Bestellung ab",
      steps: ["Warenbeschaffung", "Werksprüfungen", "Qualitätskontrolle", "Zoll und Vorschriften", "Logistik"],
      note: "Das Erfolgshonorar wird fällig, sobald Ihre Ware versandt wird."
    },
    form: {
      title: "Wir melden uns bei Ihnen",
      name: "Ihr Name",
      reach: "E-Mail oder Telefonnummer",
      privacy: "Sie entscheiden, wie wir Sie erreichen. Wir verwenden Ihre Angaben nur für die Antwort.",
      attached: "Ihre Angaben werden mitgesendet.",
      send: "Senden",
      cancel: "Abbrechen"
    }
  },
  ja: {
    cities: ["北京", "上海", "杭州", "重慶"],
    tripTypes: ["教育ツアー", "ビジネス視察団", "個人またはグループ"],
    tripHints: ["学校・大学の団体", "工場、サプライヤー、広州交易会", "家族、友人、企業"],
    tradeCategories: ["電子機器", "機械と部品", "繊維とアパレル", "家具と家庭用品", "建材", "その他"],
    quantityHints: ["発注前に確認", "LCLの海上、または航空", "FCL（貸切）", "継続発注"],
    invalidReach: "有効なメールアドレスまたは電話番号を入力してください。",
    programmeDescriptions: ["", "", "", "", "", ""],
    tripDescriptions: ["", "", "家族、企業グループ、中国各地のオーダーメイド。"],
    travelTitles: ["", "", "個人とグループ、{origin}から中国へ"],
    message: [
      ["こんにちは、RouteToAbroadの留学デスクです。", "こんにちは、RouteToAbroadの旅行デスクです。", "こんにちは、RouteToAbroadの貿易デスクです。"],
      "routetoabroad.comで作った計画です。",
      "次のステップを教えてください。"
    ],
    copy: {
      programmeQ: "どのプログラムを見ていますか？",
      intakeQ: "いつ始めたいですか？",
      unsure: "まだ決めていない",
      intakeNext: "次の入学期",
      tripTypeQ: "どんな旅行ですか？",
      monthQ: "何月を考えていますか？",
      sizeQ: "何名で旅行しますか？",
      sizes: ["1〜2名", "3〜9名", "10〜29名", "30名以上"],
      productQ: "何を調達しますか？",
      destQ: "貨物の届け先はどこですか？",
      destSame: "先ほどの国と同じ",
      destOther: "別の国",
      qtyQ: "おおよその量は？",
      qtyLabels: ["まずサンプル", "コンテナの一部", "コンテナ1本", "コンテナ複数"],
      purposeStudy: "留学",
      purposeTravel: "旅行",
      purposeTrade: "調達",
      fromLabel: "出発地",
      interestLabel: "関心",
      programmeLabel: "プログラム",
      intakeLabel: "入学期",
      tripLabel: "旅行",
      monthLabel: "月",
      peopleLabel: "人数",
      productLabel: "製品",
      destLabel: "納品先",
      qtyLabel: "数量",
      studyTitle: "{programme}、{origin}から",
      tradeTitle: "{product}を中国から{dest}へ",
      ourStudents: "学生の主な留学先 北京 · 上海 · 杭州 · ほか",
      honestStudy: "これは適合の見込みであり、合格通知ではありません。アドバイザーが成績、予算、目標を無料の通話で確認します。入学は保証しません。",
      honestTravel: "これは出発点です。アドバイザーが日程と人数を伺い、最初の計画をお返しします。",
      honestTrade: "これは出発点です。アドバイザーが仕様、目標価格、時期を伺います。約束の前に、現地での工場監査を行います。"
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "学生ビザの成功率"],
        [CLAIMS.partnerUniversities, "中国各地の提携大学"]
      ],
      stepsTitle: "5つのステップ",
      listTitle: "当社が担当すること",
      list: ["大学の選定と出願", "中国政府奨学金（CSC）と大学奨学金", "書類の準備、翻訳、認証", "入学許可書と必要な学生ビザ書類", "空港出迎え、住居、居留許可", "キャンパス到着後のサポート"]
    },
    travel: {
      metrics: [
        ["24/7", "旅行全体で、一つのWhatsAppデスク。"]
      ],
      listTitle: "すべての旅行に含まれるもの",
      list: ["ビザと移動: ビザ書類、航空便、高速鉄道、ホテル、現地交通。", "食事: ベジタリアンとハラールを、事前に手配します。", "24時間対応: 旅行全体で、一つのWhatsAppデスク。"]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "調達ネットワークの審査済み工場"]
      ],
      stepsTitle: "注文の流れ",
      steps: ["製品の調達", "工場監査", "品質検査", "通関とコンプライアンス", "物流"],
      note: "成功報酬：商品が出荷されたときに報酬をいただきます。"
    },
    form: {
      title: "折り返しご連絡します",
      name: "お名前",
      reach: "メールまたは電話",
      privacy: "ご都合のよい方で。返信にだけ使います。",
      attached: "回答は添付されています。",
      send: "送信",
      cancel: "キャンセル"
    }
  },
  pt: {
    cities: ["Pequim", "Xangai", "Hangzhou", "Chongqing"],
    tripTypes: ["Tour educacional", "Delegação de negócios", "Viagem particular ou em grupo"],
    tripHints: ["Escolas e universidades", "Fábricas, fornecedores, Feira de Cantão", "Famílias, amigos, empresas"],
    tradeCategories: ["Eletrônicos", "Máquinas e peças", "Têxteis e vestuário", "Móveis e casa", "Materiais de construção", "Outra coisa"],
    quantityHints: ["Teste antes de pedir", "Marítimo LCL ou frete aéreo", "FCL", "Pedidos recorrentes"],
    invalidReach: "Informe um endereço de e-mail ou número de telefone válido.",
    programmeDescriptions: [
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    tripDescriptions: ["", "", "Famílias, grupos corporativos e viagens sob medida pela China."],
    travelTitles: ["", "", "Viagem particular e em grupo à China, de {origin}"],
    message: [
      [
        "Olá, RouteToAbroad, Mesa de estudos.",
        "Olá, RouteToAbroad, Mesa de viagens.",
        "Olá, RouteToAbroad, Mesa de comércio."
      ],
      "Meu plano no routetoabroad.com:",
      "Me diga qual é o próximo passo."
    ],
    copy: {
      programmeQ: "Qual programa você está olhando?",
      intakeQ: "Quando você quer começar?",
      unsure: "Ainda não sei",
      intakeNext: "Próximo ingresso",
      tripTypeQ: "Que tipo de viagem é?",
      monthQ: "Em que mês você está pensando?",
      sizeQ: "Quantas pessoas viajam?",
      sizes: ["1 ou 2", "3 a 9", "10 a 29", "30 ou mais"],
      productQ: "O que você quer comprar?",
      destQ: "Para onde a mercadoria deve ir?",
      destSame: "O mesmo de antes",
      destOther: "Outro país",
      qtyQ: "Mais ou menos quanto?",
      qtyLabels: ["Amostras primeiro", "Parte de um contêiner", "Um contêiner cheio", "Vários contêineres"],
      purposeStudy: "Estudar",
      purposeTravel: "Viajar",
      purposeTrade: "Sourcing",
      fromLabel: "De",
      interestLabel: "Interesse",
      programmeLabel: "Programa",
      intakeLabel: "Ingresso",
      tripLabel: "Viagem",
      monthLabel: "Mês",
      peopleLabel: "Pessoas",
      productLabel: "Produto",
      destLabel: "Entregar em",
      qtyLabel: "Quantidade",
      studyTitle: "{programme}, de {origin}",
      tradeTitle: "{product} da China para {dest}",
      ourStudents: "Nossos estudantes estudam em Pequim · Xangai · Hangzhou · e outras",
      honestStudy: "Isto é um encaixe possível, não uma oferta. Um consultor confere notas, orçamento e objetivo numa conversa gratuita. Não há admissão garantida.",
      honestTravel: "Isto é um ponto de partida. Um consultor responde com algumas perguntas e um primeiro plano para as suas datas e o seu grupo.",
      honestTrade: "Isto é um ponto de partida. Um consultor pergunta especificação, preço-alvo e prazo. A auditoria no local vem antes de qualquer compromisso."
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "de sucesso em vistos de estudante"],
        [CLAIMS.partnerUniversities, "universidades parceiras na China"]
      ],
      stepsTitle: "As suas cinco paradas",
      listTitle: "O que conduzimos para você",
      list: [
        "Escolha de universidade e candidatura",
        "Bolsa do governo chinês (CSC) e bolsa da universidade",
        "Preparação, tradução e autenticação de documentos",
        "Carta de admissão e documentação aplicável ao visto de estudante",
        "Recepção no aeroporto, moradia e permissão de residência",
        "Apoio depois da chegada ao campus"
      ]
    },
    travel: {
      metrics: [
        ["24/7", "Uma mesa no WhatsApp para a viagem inteira."]
      ],
      listTitle: "Incluído em toda viagem",
      list: [
        "Visto e logística: Dossiê de visto, voo, trem de alta velocidade, hotel e transporte local.",
        "Comida resolvida: Refeição vegetariana e halal combinada antes.",
        "Apoio 24 horas: Uma mesa no WhatsApp para a viagem inteira."
      ]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "fábricas verificadas na nossa rede de sourcing"]
      ],
      stepsTitle: "Como o pedido se move",
      steps: ["Sourcing de produto", "Auditoria de fábrica", "Controle de qualidade", "Alfândega e conformidade", "Logística"],
      note: "Taxa de sucesso: recebemos quando a mercadoria embarca."
    },
    form: {
      title: "Vamos retornar o contato",
      name: "Seu nome",
      reach: "E-mail ou telefone",
      privacy: "O que for mais fácil. Usamos só para responder.",
      attached: "As suas respostas vão junto.",
      send: "Enviar",
      cancel: "Cancelar"
    }
  },
  hi: {
    cities: ["बीजिंग", "शंघाई", "हांगझोउ", "चोंगकिंग"],
    tripTypes: ["शैक्षिक टूर", "बिज़नेस डेलिगेशन", "निजी या ग्रुप यात्रा"],
    tripHints: ["स्कूल और विश्वविद्यालय", "फ़ैक्टरी, सप्लायर, कैंटन फेयर", "परिवार, दोस्त, कंपनियाँ"],
    tradeCategories: ["इलेक्ट्रॉनिक्स", "मशीनरी और पार्ट्स", "टेक्सटाइल और कपड़े", "फ़र्नीचर और होम गुड्स", "बिल्डिंग मटीरियल", "कुछ और"],
    quantityHints: ["ऑर्डर से पहले जाँचें", "LCL सी या एयर फ्रेट", "FCL", "नियमित ऑर्डर"],
    invalidReach: "कृपया मान्य ईमेल पता या फ़ोन नंबर दर्ज करें।",
    programmeDescriptions: [
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    tripDescriptions: ["", "", "परिवार, कॉर्पोरेट ग्रुप और चीन भर की कस्टम यात्राएँ।"],
    travelTitles: ["", "", "निजी और ग्रुप यात्रा, चीन, {origin} से"],
    message: [
      ["नमस्ते RouteToAbroad, एजुकेशन डेस्क।", "नमस्ते RouteToAbroad, ट्रैवल डेस्क।", "नमस्ते RouteToAbroad, ट्रेड डेस्क।"],
      "routetoabroad.com से मेरी योजना:",
      "अगला कदम बताएँ।"
    ],
    copy: {
      programmeQ: "कौन सा प्रोग्राम देख रहे हैं?",
      intakeQ: "कब शुरू करना है?",
      unsure: "अभी पक्का नहीं",
      intakeNext: "अगला इंटेक",
      tripTypeQ: "किस तरह की यात्रा है?",
      monthQ: "किस महीने का सोच रहे हैं?",
      sizeQ: "कितने लोग जा रहे हैं?",
      sizes: ["1 या 2", "3 से 9", "10 से 29", "30 या अधिक"],
      productQ: "क्या सोर्स करना है?",
      destQ: "माल कहाँ जाना चाहिए?",
      destSame: "पहले जैसा",
      destOther: "दूसरा देश",
      qtyQ: "लगभग कितना?",
      qtyLabels: ["पहले सैंपल", "कंटेनर का हिस्सा", "एक पूरा कंटेनर", "कई कंटेनर"],
      purposeStudy: "पढ़ाई",
      purposeTravel: "यात्रा",
      purposeTrade: "सामान सोर्स करें",
      fromLabel: "कहाँ से",
      interestLabel: "रुचि",
      programmeLabel: "प्रोग्राम",
      intakeLabel: "इंटेक",
      tripLabel: "यात्रा",
      monthLabel: "महीना",
      peopleLabel: "लोग",
      productLabel: "प्रोडक्ट",
      destLabel: "डिलीवरी",
      qtyLabel: "मात्रा",
      studyTitle: "{programme}, {origin} से",
      tradeTitle: "{product}, चीन से {dest} तक",
      ourStudents: "हमारे छात्र यहाँ पढ़ते हैं बीजिंग · शंघाई · हांगझोउ · और अन्य",
      honestStudy: "यह संभावित फ़िट है, ऑफ़र नहीं। सलाहकार मुफ़्त कॉल पर अंक, बजट और लक्ष्य देखता है। एडमिशन की गारंटी नहीं।",
      honestTravel: "यह शुरुआती रूपरेखा है। सलाहकार आपकी तारीखों और ग्रुप के लिए कुछ सवाल और पहला प्लान भेजेगा।",
      honestTrade: "यह शुरुआती रूपरेखा है। सलाहकार स्पेसिफ़िकेशन, टारगेट प्राइस और समय पूछेगा। किसी भी कमिटमेंट से पहले ऑन-साइट ऑडिट।"
    },
    study: {
      metrics: [
        [CLAIMS.visaSuccessRate, "स्टूडेंट वीज़ा सफलता दर"],
        [CLAIMS.partnerUniversities, "चीन भर में पार्टनर विश्वविद्यालय"]
      ],
      stepsTitle: "आपके पाँच पड़ाव",
      listTitle: "हम आपके लिए क्या संभालते हैं",
      list: [
        "विश्वविद्यालय मैचिंग और आवेदन",
        "चीनी सरकार (CSC) और विश्वविद्यालय छात्रवृत्ति",
        "दस्तावेज़ तैयारी, अनुवाद और अटेस्टेशन",
        "प्रवेश पत्र और लागू छात्र वीज़ा दस्तावेज़",
        "एयरपोर्ट पिकअप, आवास और रेज़िडेंस परमिट",
        "कैंपस पहुँचने के बाद सपोर्ट"
      ]
    },
    travel: {
      metrics: [
        ["24/7", "पूरी यात्रा के लिए एक WhatsApp डेस्क।"]
      ],
      listTitle: "हर यात्रा में शामिल",
      list: [
        "वीज़ा और लॉजिस्टिक्स: वीज़ा फ़ाइल, फ़्लाइट, हाई-स्पीड रेल, होटल और लोकल ट्रांसपोर्ट।",
        "खाना संभला हुआ: शाकाहारी और हलाल भोजन पहले से तय।",
        "24/7 सपोर्ट: पूरी यात्रा के लिए एक WhatsApp डेस्क।"
      ]
    },
    trade: {
      metrics: [
        [CLAIMS.vettedFactories, "सोर्सिंग नेटवर्क में जाँची हुई फ़ैक्टरियाँ"]
      ],
      stepsTitle: "आपका ऑर्डर कैसे आगे बढ़ता है",
      steps: ["प्रोडक्ट सोर्सिंग", "फ़ैक्टरी ऑडिट", "क्वालिटी कंट्रोल", "कस्टम्स और अनुपालन", "लॉजिस्टिक्स"],
      note: "सक्सेस फीस मॉडल: माल शिप होने पर भुगतान।"
    },
    form: {
      title: "हम जवाब देंगे",
      name: "आपका नाम",
      reach: "ईमेल या फ़ोन",
      privacy: "जो आसान हो। हम सिर्फ़ जवाब देने के लिए इस्तेमाल करते हैं।",
      attached: "आपके जवाब साथ लगे हैं।",
      send: "भेजें",
      cancel: "रद्द करें"
    }
  }
};
