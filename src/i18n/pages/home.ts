/**
 * Homepage copy for the rebuilt home page (route-planner hero, proof stats,
 * the three desks, the five-stop journey, trust/registration, FAQ and CTA).
 *
 * English is the source of truth. zh/fr/ar/es/de/ja/pt/hi are machine-assisted
 * translations that follow the terminology in src/i18n/ui.ts and still need
 * native-speaker review (the repo's known i18n gap). `npm run check` enforces
 * key parity: every locale must implement the full HomeStrings interface.
 */
import type { Locale } from '../../lib/i18n';

/** One route-planner wizard, shared by the home page. */
export interface PlannerStrings {
  label: string;
  /** Accessible name of the progress bar. */
  progressLabel: string;
  /** "Step {n} of {total}" */
  stepOf: string;
  back: string;
  change: string;
  originQ: string;
  originGuess: string;
  originConfirm: string;
  originTap: string;
  originSearch: string;
  originPlaceholder: string;
  originNoMatch: string;
  originResults: string;
  purposeQ: string;
  purposeStudy: string;
  purposeStudySub: string;
  purposeTravel: string;
  purposeTravelSub: string;
  purposeTrade: string;
  purposeTradeSub: string;
  programmeQ: string;
  intakeQ: string;
  intakeNext: string;
  unsure: string;
  tripTypeQ: string;
  monthQ: string;
  sizeQ: string;
  sizes: [string, string, string, string];
  productQ: string;
  destQ: string;
  destSame: string;
  destOther: string;
  qtyQ: string;
  qtyLabels: [string, string, string, string];
  fromLabel: string;
  interestLabel: string;
  programmeLabel: string;
  intakeLabel: string;
  tripLabel: string;
  monthLabel: string;
  peopleLabel: string;
  productLabel: string;
  destLabel: string;
  qtyLabel: string;
  /** Appended to each answer chip, e.g. ", change". */
  changeSuffix: string;
  resultKicker: string;
  /** "{programme}, from {origin}" */
  studyTitle: string;
  /** "{trip} to China, from {origin}" */
  travelTitle: string;
  /** "{product} from China to {dest}" */
  tradeTitle: string;
  ourStudents: string;
  honestStudy: string;
  honestTravel: string;
  honestTrade: string;
  waCta: string;
  waReady: string;
  waHint: string;
  call: string;
  email: string;
  reply: string;
}

export interface HomeStrings {
  meta: { title: string; description: string };
  hero: { h1: string; sub: string };
  stats: { title: string; note: string; labels: [string, string, string | null, string, string] };
  desks: {
    title: string;
    lede: string;
    eduLabel: string;
    eduTag: string;
    eduTitle: string;
    eduBody: string;
    travelLabel: string;
    travelTitle: string;
    travelBody: string;
    tradeLabel: string;
    tradeTitle: string;
    tradeBody: string;
    whatsapp: [string, string, string];
    prefill: [string, string, string, string];
    alts: [string, string, string];
    programmes: [string, string, string, string, string, string];
    studyCta: string;
  };
  journey: {
    title: string;
    note: string;
    steps: { title: string; body: string }[];
  };
  trust: {
    title: string;
    lede: string;
    rules: { title: string; body: string }[];
    leadership: string;
    quote: string;
    registered: string;
    registeredBody: string;
    usLabel: string;
    cnLabel: string;
    founderRole: string;
    founderBio: string;
    verifyUS: string;
    verifyCN: string;
  };
  faq: { title: string };
  cta: { title: string; lede: string; plan: string; whatsapp: string };
  planner: PlannerStrings;
}

const en: HomeStrings = {
  meta: {
    title: "Route to Abroad: Study, Travel, and Trade in China",
    description: "Study in China, travel in China or source products from China with one accountable team. Plan your route in under a minute and talk to an advisor on WhatsApp."
  },
  hero: {
    h1: "Your route to China.",
    sub: "Study, travel or source products. Four quick taps show your route, then send it to an advisor."
  },
  stats: {
    title: "Ten years and more, in numbers.",
    note: "Figures are RouteToAbroad's own records.",
    labels: [
      "years of experience connecting the world with China",
      "partner universities across China",
      "students placed at universities abroad",
      "student visa success rate",
      "vetted factories in our trade network"
    ]
  },
  desks: {
    title: "Three desks, one team.",
    lede: "Route to Abroad connects students, travellers and businesses around the world with China.",
    eduLabel: "Education desk",
    eduTag: "Our lead desk",
    eduTitle: "From first message to campus gate.",
    eduBody: "Our lead desk places international students at English-taught programmes in recognised Chinese universities, with scholarships, visas and arrival handled end to end.",
    travelLabel: "Travel desk",
    travelTitle: "China, planned by people who live there.",
    travelBody: "Private journeys, educational group tours and business delegations, with bilingual guides and a 24/7 desk.",
    tradeLabel: "Trade desk",
    tradeTitle: "Sourcing, quality and shipping from China.",
    tradeBody: "Our trade desk finds, audits and manages suppliers in China, then moves goods to your warehouse, wherever it is.",
    whatsapp: [
      "WhatsApp this desk",
      "WhatsApp this desk",
      "WhatsApp this desk"
    ],
    prefill: [
      "Hello RouteToAbroad, Education desk. I'd like to talk about studying in China.",
      "Hello RouteToAbroad, Travel desk. I'd like to plan a trip to China.",
      "Hello RouteToAbroad, Trade desk. I'd like to source products from China.",
      "Hello RouteToAbroad, I have a question about China."
    ],
    alts: [
      "Line drawing of a Chinese university campus with a clock tower",
      "The Great Wall at sunrise, winding over green hills",
      "Container port in China at dawn with cranes and stacked containers"
    ],
    programmes: [
      "Medicine (MBBS)",
      "Engineering & Technology",
      "Business & Management",
      "Bachelor's degrees",
      "Master's & PhD",
      "Chinese language"
    ],
    studyCta: "Study in China"
  },
  journey: {
    title: "Five stops, one team the whole way.",
    note: "And after arrival: a named contact who answers when a student or parent calls.",
    steps: [
      {
        title: "Consultation",
        body: "A free call on marks, budget and goals, with an honest answer, including when a route is not right."
      },
      {
        title: "University matching",
        body: "A shortlist of recognised universities, with fee tables and scholarship options for each programme."
      },
      {
        title: "Application",
        body: "Applications and scholarship files prepared, translated, attested and submitted on time."
      },
      {
        title: "Admission & visa",
        body: "We help track your admission letter and prepare the applicable visa paperwork, including appointments and interviews as needed."
      },
      {
        title: "Arrival",
        body: "Airport pickup, dormitory registration, residence permit, SIM card and bank account."
      }
    ]
  },
  trust: {
    title: "Three rules we don't break.",
    lede: "The routes into China have never been busier, and they have never had more middlemen. Students were sold universities nobody had visited. Importers paid deposits to factories nobody had audited. We built RouteToAbroad to be the opposite: one accountable team that knows the ground.",
    rules: [
      {
        title: "Relationships over transactions",
        body: "We work for the next decade, not the next invoice."
      },
      {
        title: "Both ends of the route",
        body: "We answer to the people we serve, and to the universities and factories we work with."
      },
      {
        title: "No shortcuts",
        body: "No guaranteed admissions, no fake scholarship letters, no altered documents."
      }
    ],
    leadership: "Leadership",
    founderRole: "Founder & CEO",
    founderBio: "Minhaj Al Shukoor leads Route to Abroad's direction, partnerships, and accountable delivery across the three desks.",
    quote: "A student today is a trade partner tomorrow.",
    registered: "Business registries",
    registeredBody: "Check official business registration records in the United States and China.",
    usLabel: "United States",
    cnLabel: "China",
    verifyUS: "Verify at wyobiz.wyo.gov",
    verifyCN: "Verify at gsxt.gov.cn"
  },
  faq: {
    title: "Questions people ask first"
  },
  cta: {
    title: "Let's build the route together.",
    lede: "Tell us where you're starting from. An advisor replies within one working day.",
    plan: "Plan my route",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'Route planner',
    progressLabel: 'Progress',
    stepOf: 'Step {n} of {total}',
    back: 'Back',
    change: 'Change answers',
    originQ: "Where are you starting from?",
    originGuess: 'Looks like',
    originConfirm: 'Tap to confirm, or pick another.',
    originTap: "Tap your country, or search below.",
    originSearch: "Search for your country",
    originPlaceholder: 'Type a country',
    originNoMatch: 'No match. Try another spelling, or pick the closest country.',
    originResults: "Results appear below as you type.",
    purposeQ: 'What brings you to China?',
    purposeStudy: 'Study',
    purposeStudySub: 'Degrees, scholarships, language',
    purposeTravel: 'Travel',
    purposeTravelSub: 'Tours, delegations, private trips',
    purposeTrade: 'Source products',
    purposeTradeSub: 'Suppliers, quality, shipping',
    programmeQ: 'Which programme are you looking at?',
    intakeQ: 'When would you like to start?',
    intakeNext: 'Next intake',
    unsure: 'Not sure yet',
    tripTypeQ: 'What kind of trip is it?',
    monthQ: 'Which month are you thinking of?',
    sizeQ: 'How many people are travelling?',
    sizes: ['1 or 2', '3 to 9', '10 to 29', '30 or more'],
    productQ: 'What do you want to source?',
    destQ: 'Where should the goods go?',
    destSame: 'Same as before',
    destOther: 'Another country',
    qtyQ: 'Roughly how much?',
    qtyLabels: ['Samples first', 'Part of a container', 'One full container', 'Several containers'],
    fromLabel: 'From',
    interestLabel: 'Interested in',
    programmeLabel: 'Programme',
    intakeLabel: 'Intake',
    tripLabel: 'Trip',
    monthLabel: 'Month',
    peopleLabel: 'People',
    productLabel: 'Product',
    destLabel: 'Deliver to',
    qtyLabel: 'Quantity',
    changeSuffix: ', change',
    resultKicker: 'Your route',
    studyTitle: '{programme}, from {origin}',
    travelTitle: '{trip} to China, from {origin}',
    tradeTitle: '{product} from China to {dest}',
    ourStudents: 'Our students study in Beijing · Shanghai · Hangzhou · and more',
    honestStudy: 'This is a potential fit, not an offer. An advisor checks your marks, budget and goals on a free call. No guaranteed admissions.',
    honestTravel: 'This is a starting point. An advisor replies with a few questions and a first plan for your dates and group.',
    honestTrade: 'This is a starting point. An advisor asks about specs, target price and timing. On-site audits come before any commitment.',
    waCta: 'Send my plan on WhatsApp',
    waReady: 'Message ready',
    waHint: 'Opens WhatsApp with your answers filled in. You can edit before sending.',
    call: 'Call',
    email: 'Email me instead',
    reply: 'We reply within one working day.',
  },
};

const zh: HomeStrings = {
  meta: {
    title: "来华留学、中国旅行与采购服务 | Route to Abroad",
    description: "从来华留学申请、奖学金和学生签证，到中国研学、商务考察及工厂采购，均由同一支团队对接。用在线规划工具选定目的和时间，再把方案发给顾问；我们将在一个工作日内回复。"
  },
  hero: {
    h1: "您的中国之路。",
    sub: "留学、旅行还是采购？点选四步，查看适合您的方案，再发给顾问。"
  },
  stats: {
    title: "十余年，用数字说话。",
    note: "数据来自 Route to Abroad 自有记录。",
    labels: [
      "年来，持续连接世界与中国",
      "中国合作院校",
      "名学生已安排入读海外院校",
      "学生签证通过率",
      "家贸易网络内审核合格的工厂"
    ]
  },
  desks: {
    title: "三大业务，同一支团队。",
    lede: "Route to Abroad 帮助世界各地的学生、旅行者和企业了解并对接中国。",
    eduLabel: "留学服务台",
    eduTag: "核心业务",
    eduTitle: "从第一条咨询，到校门口。",
    eduBody: "我们的核心部门为国际学生安排中国认可院校的英语授课项目，并全程办理奖学金、签证和抵达事宜。",
    travelLabel: "旅行服务台",
    travelTitle: "中国之行，由本地团队安排。",
    travelBody: "私人行程、研学团组和商务代表团，配备双语导游和全天候服务台。",
    tradeLabel: "贸易服务台",
    tradeTitle: "中国采购、质检与运输。",
    tradeBody: "我们的贸易部门负责寻找、审核和管理中国供应商，并将货物运至您的仓库，无论位于何处。",
    whatsapp: [
      "通过 WhatsApp 咨询",
      "通过 WhatsApp 咨询",
      "通过 WhatsApp 咨询"
    ],
    prefill: [
      "Route to Abroad 留学服务台，您好！我想咨询来华留学。",
      "Route to Abroad 旅行服务台，您好！我想规划一次中国旅行。",
      "Route to Abroad 贸易服务台，您好！我想从中国采购商品。",
      "Route to Abroad 您好！我有一个和中国相关的问题想咨询。"
    ],
    alts: [
      "线描插图：中国高校校园与钟楼",
      "日出时分，长城沿青翠的山脊蜿蜒",
      "晨曦中的中国集装箱港口，吊机旁堆放着成排集装箱"
    ],
    programmes: [
      "临床医学（MBBS）",
      "工程与技术",
      "商科与管理",
      "本科学位",
      "硕士与博士",
      "汉语学习"
    ],
    studyCta: "来华留学"
  },
  journey: {
    title: "五个环节，同一支团队全程陪伴。",
    note: "抵达之后，仍有专人联系：学生或家长来电，必有回应。",
    steps: [
      {
        title: "咨询",
        body: "免费沟通成绩、预算和目标，坦诚作答，包括某条路径并不适合的情形。"
      },
      {
        title: "院校匹配",
        body: "提供认可院校的择校清单，并附各项目的费用表和奖学金方案。"
      },
      {
        title: "申请",
        body: "申请及奖学金材料的准备、翻译、认证，并按时提交。"
      },
      {
        title: "录取与签证",
        body: "协助跟进录取通知书并准备适用的签证材料，视需要提供预约和面谈方面的协助。"
      },
      {
        title: "抵达",
        body: "接机、宿舍登记、居留许可、手机卡及银行开户。"
      }
    ]
  },
  trust: {
    title: "我们坚守的三条原则。",
    lede: "前往中国的通道从未如此繁忙，中间商也从未如此之多：学生被推荐了无人实地考察过的大学，进口商向无人审核过的工厂支付了定金。我们创立 RouteToAbroad，正是要做到相反：由一支熟悉当地的团队负责到底。",
    rules: [
      {
        title: "重关系，不重交易",
        body: "我们着眼未来十年，而非下一张发票。"
      },
      {
        title: "对路线两端负责",
        body: "我们对所服务的人负责，也对合作的高校和工厂负责。"
      },
      {
        title: "绝不走捷径",
        body: "不承诺保录取，不伪造奖学金信函，不篡改文件。"
      }
    ],
    leadership: "领导层",
    founderRole: "创始人兼首席执行官",
    founderBio: "Minhaj Al Shukoor负责 Route to Abroad 的发展方向与合作，并统筹三大服务台的交付。",
    quote: "今天的留学生，明天的贸易伙伴。",
    registered: "企业登记查询",
    registeredBody: "可通过美国和中国的官方登记系统查询企业登记信息。",
    usLabel: "美国",
    cnLabel: "中国",
    verifyUS: "查验平台： wyobiz.wyo.gov",
    verifyCN: "查验平台： gsxt.gov.cn"
  },
  faq: {
    title: "咨询前常见的问题"
  },
  cta: {
    title: "携手共建通往中国的路。",
    lede: "告诉我们您的出发地，顾问将在一个工作日内回复。",
    plan: "开始规划",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: '路线规划器',
    progressLabel: '进度',
    stepOf: '第 {n} 步，共 {total} 步',
    back: '返回',
    change: '修改答案',
    originQ: "您从哪个国家出发？",
    originGuess: '看起来是',
    originConfirm: '点击确认，或选择其他国家。',
    originTap: "请选择国家，也可以在下方搜索。",
    originSearch: "搜索国家",
    originPlaceholder: '输入国家名称',
    originNoMatch: '没有匹配。换个拼写，或选择最接近的国家。',
    originResults: "输入后，下方会显示匹配结果。",
    purposeQ: '你来中国做什么？',
    purposeStudy: '留学',
    purposeStudySub: '学位、奖学金、语言',
    purposeTravel: '旅行',
    purposeTravelSub: '团队游、考察团、私人行程',
    purposeTrade: '采购产品',
    purposeTradeSub: '供应商、质量、物流',
    programmeQ: '你想读哪个项目？',
    intakeQ: '你想什么时候入学？',
    intakeNext: '最近入学季',
    unsure: '还不确定',
    tripTypeQ: '这是哪种行程？',
    monthQ: '你计划哪个月份？',
    sizeQ: '同行几人？',
    sizes: ['1–2 人', '3–9 人', '10–29 人', '30 人以上'],
    productQ: '你想采购什么？',
    destQ: '货物发往哪里？',
    destSame: '与之前相同',
    destOther: '另一个国家',
    qtyQ: '大致规模？',
    qtyLabels: ['先寄样品', '拼箱', '整柜', '多个货柜'],
    fromLabel: '出发地',
    interestLabel: '意向',
    programmeLabel: '项目',
    intakeLabel: '入学季',
    tripLabel: '行程',
    monthLabel: '月份',
    peopleLabel: '人数',
    productLabel: '产品',
    destLabel: '收货地',
    qtyLabel: '数量',
    changeSuffix: '，修改',
    resultKicker: '你的路线',
    studyTitle: '{programme}，来自 {origin}',
    travelTitle: '{trip}，从 {origin} 到中国',
    tradeTitle: '{product}，从中国运往 {dest}',
    ourStudents: '我们的学生在 北京 · 上海 · 杭州 等地就读',
    honestStudy: '这是一个可能的方向，并非录取。顾问会在免费通话中评估你的成绩、预算和目标。不保证录取。',
    honestTravel: '这是一个起点。顾问会回复几个问题，并根据你的日期和团队给出初步方案。',
    honestTrade: '这是一个起点。顾问会询问规格、目标价格和时间。任何承诺之前都会先实地验厂。',
    waCta: '通过 WhatsApp 发送我的方案',
    waReady: '消息已就绪',
    waHint: '打开 WhatsApp 并填入你的答案。发送前可以修改。',
    call: '电话',
    email: '改发邮件',
    reply: '我们在一个工作日内回复。',
  },
};

const fr: HomeStrings = {
  meta: {
    title: "Études, voyages et sourcing en Chine | Route to Abroad",
    description: "Vous partez étudier ou voyager en Chine, ou cherchez des fournisseurs chinois ? Préparez votre projet et échangez avec notre équipe sur WhatsApp."
  },
  hero: {
    h1: "Votre route vers la Chine.",
    sub: "Études, voyage ou sourcing : indiquez votre projet en quatre réponses, puis transmettez-le à un conseiller."
  },
  stats: {
    title: "Plus de dix ans de travail en chiffres.",
    note: "Chiffres issus des registres de Route to Abroad.",
    labels: [
      "ans d’expérience à relier le monde à la Chine",
      "universités partenaires en Chine",
      "étudiants placés dans des universités étrangères",
      "de visas étudiants obtenus",
      "usines sélectionnées dans notre réseau commercial"
    ]
  },
  desks: {
    title: "Trois pôles, une seule équipe.",
    lede: "Route to Abroad accompagne les étudiants, les voyageurs et les entreprises du monde entier dans leurs projets en Chine.",
    eduLabel: "Pôle éducation",
    eduTag: "Notre pôle principal",
    eduTitle: "Du premier message au portail du campus.",
    eduBody: "Notre pôle principal place des étudiants internationaux dans des cursus en anglais d’universités chinoises reconnues, bourses, visa et arrivée pris en charge de bout en bout.",
    travelLabel: "Pôle voyage",
    travelTitle: "La Chine, organisée par ceux qui y vivent.",
    travelBody: "Voyages privés, séjours éducatifs et délégations d’affaires, avec guides bilingues et assistance 24 h/24.",
    tradeLabel: "Pôle commerce",
    tradeTitle: "Sourcing, qualité et transport depuis la Chine.",
    tradeBody: "Notre pôle commerce trouve, audite et suit les fournisseurs en Chine, puis livre les marchandises à votre entrepôt, où qu’il se trouve.",
    whatsapp: [
      "Écrire au pôle éducation",
      "Écrire au pôle voyage",
      "Écrire au pôle commerce"
    ],
    prefill: [
      "Bonjour Route to Abroad, j’aimerais échanger avec le pôle éducation sur mon projet d’études en Chine.",
      "Bonjour Route to Abroad, j’aimerais organiser un voyage en Chine avec le pôle voyage.",
      "Bonjour Route to Abroad, j’aimerais échanger avec le pôle commerce sur un projet de sourcing en Chine.",
      "Bonjour Route to Abroad, j’ai une question au sujet de la Chine."
    ],
    alts: [
      "Dessin d’un campus universitaire chinois avec une tour horloge",
      "La Grande Muraille serpente sur les collines au lever du soleil",
      "Grues et conteneurs dans un port chinois à l’aube"
    ],
    programmes: [
      "MBBS (médecine)",
      "Ingénierie et technologie",
      "Commerce et gestion",
      "Licences",
      "Master et doctorat",
      "Langue chinoise"
    ],
    studyCta: "Étudier en Chine"
  },
  journey: {
    title: "Cinq étapes, une équipe jusqu’au bout.",
    note: "Après l’arrivée : un interlocuteur identifié qui répond quand un étudiant ou un parent appelle.",
    steps: [
      {
        title: "Consultation",
        body: "Appel gratuit sur notes, budget et objectifs, avec une réponse honnête, même quand une voie ne convient pas."
      },
      {
        title: "Choix des universités",
        body: "Une présélection d’universités reconnues, avec frais et bourses pour chaque cursus."
      },
      {
        title: "Candidature",
        body: "Dossiers de candidature et de bourse préparés, traduits, légalisés et déposés dans les délais."
      },
      {
        title: "Admission et visa",
        body: "Suivi de la lettre d’admission et préparation des pièces de visa applicables, avec aide pour les rendez-vous et les entretiens si nécessaire."
      },
      {
        title: "Arrivée",
        body: "Accueil à l’aéroport, inscription en résidence, titre de séjour, carte SIM et compte bancaire."
      }
    ]
  },
  trust: {
    title: "Trois règles inviolables.",
    lede: "Les routes vers la Chine n’ont jamais été aussi fréquentées, ni aussi encombrées d’intermédiaires. On vendait aux étudiants des universités que personne n’avait visitées, et des importateurs versaient des acomptes à des usines jamais auditées. Route to Abroad est né pour faire l’inverse : une seule équipe responsable, qui connaît le terrain.",
    rules: [
      {
        title: "Relations avant transactions",
        body: "Nous visons la décennie, pas la prochaine facture."
      },
      {
        title: "Les deux bouts de la route",
        body: "Nous répondons aux personnes que nous servons, ainsi qu’aux universités et aux usines avec lesquelles nous travaillons."
      },
      {
        title: "Aucun raccourci",
        body: "Aucune admission garantie, aucune fausse lettre de bourse, aucun document modifié."
      }
    ],
    leadership: "Direction",
    founderRole: "Fondateur, PDG",
    founderBio: "Minhaj Al Shukoor dirige l’orientation de Route to Abroad, ses partenariats et la tenue des engagements des trois pôles.",
    quote: "Étudiant aujourd’hui, partenaire demain.",
    registered: "Registres des entreprises",
    registeredBody: "Consultez les registres officiels des entreprises aux États-Unis et en Chine.",
    usLabel: "États-Unis",
    cnLabel: "Chine",
    verifyUS: "Vérifier sur wyobiz.wyo.gov",
    verifyCN: "Vérifier sur gsxt.gov.cn"
  },
  faq: {
    title: "Les premières questions que vous nous posez"
  },
  cta: {
    title: "Construisons la route ensemble.",
    lede: "Indiquez votre pays de départ. Un conseiller vous répond sous un jour ouvré.",
    plan: "Préparer mon projet",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'Planificateur de route',
    progressLabel: 'Progression',
    stepOf: 'Étape {n} sur {total}',
    back: 'Retour',
    change: 'Modifier les réponses',
    originQ: "De quel pays partez-vous ?",
    originGuess: 'On dirait',
    originConfirm: 'Appuyez pour confirmer, ou choisissez un autre pays.',
    originTap: "Sélectionnez votre pays ou recherchez-le ci-dessous.",
    originSearch: "Rechercher votre pays",
    originPlaceholder: 'Tapez un pays',
    originNoMatch: 'Aucun résultat. Essayez une autre orthographe, ou le pays le plus proche.',
    originResults: "Les résultats s’affichent au fil de votre saisie.",
    purposeQ: 'Qu’est-ce qui vous amène en Chine ?',
    purposeStudy: 'Étudier',
    purposeStudySub: 'Diplômes, bourses, langue',
    purposeTravel: 'Voyager',
    purposeTravelSub: 'Circuits, délégations, voyages privés',
    purposeTrade: 'Sourcer des produits',
    purposeTradeSub: 'Fournisseurs, qualité, fret',
    programmeQ: 'Quel programme vous intéresse ?',
    intakeQ: 'Quand souhaitez-vous commencer ?',
    intakeNext: 'Prochaine rentrée',
    unsure: 'Pas encore sûr',
    tripTypeQ: 'Quel type de voyage ?',
    monthQ: 'À quel mois pensez-vous ?',
    sizeQ: 'Combien de personnes voyagent ?',
    sizes: ['1 ou 2', '3 à 9', '10 à 29', '30 ou plus'],
    productQ: 'Que voulez-vous sourcer ?',
    destQ: 'Où doivent aller les marchandises ?',
    destSame: 'Comme avant',
    destOther: 'Un autre pays',
    qtyQ: 'Environ quelle quantité ?',
    qtyLabels: ['Échantillons d’abord', 'Part de conteneur', 'Un conteneur complet', 'Plusieurs conteneurs'],
    fromLabel: 'De',
    interestLabel: 'Intérêt',
    programmeLabel: 'Programme',
    intakeLabel: 'Rentrée',
    tripLabel: 'Voyage',
    monthLabel: 'Mois',
    peopleLabel: 'Personnes',
    productLabel: 'Produit',
    destLabel: 'Livrer à',
    qtyLabel: 'Quantité',
    changeSuffix: ', modifier',
    resultKicker: 'Votre route',
    studyTitle: '{programme}, depuis {origin}',
    travelTitle: '{trip} en Chine, depuis {origin}',
    tradeTitle: '{product} de Chine vers {dest}',
    ourStudents: 'Nos étudiants étudient à Pékin · Shanghai · Hangzhou · et ailleurs',
    honestStudy: 'C’est une piste, pas une offre. Un conseiller vérifie vos notes, votre budget et vos objectifs lors d’un appel gratuit. Aucune admission garantie.',
    honestTravel: 'C’est un point de départ. Un conseiller répond avec quelques questions et un premier plan pour vos dates et votre groupe.',
    honestTrade: 'C’est un point de départ. Un conseiller demande les spécifications, le prix cible et le calendrier. Les audits sur site précèdent tout engagement.',
    waCta: 'Envoyer mon plan sur WhatsApp',
    waReady: 'Message prêt',
    waHint: 'Ouvre WhatsApp avec vos réponses remplies. Vous pouvez modifier avant d’envoyer.',
    call: 'Appeler',
    email: 'M’écrire plutôt',
    reply: 'Nous répondons sous un jour ouvré.',
  },
};

const ar: HomeStrings = {
  meta: {
    title: "الدراسة والسفر والتوريد من الصين | Route to Abroad",
    description: "خطّط للدراسة أو السفر إلى الصين أو توريد المنتجات منها مع فريق واحد. حدّد وجهتك واحتياجاتك في أقل من دقيقة وتواصل مع مستشار عبر واتساب."
  },
  hero: {
    h1: "طريقك إلى الصين.",
    sub: "للدراسة أو السفر أو التوريد: أجب عن 4 أسئلة سريعة لتحديد مسارك وإرساله إلى مستشار."
  },
  stats: {
    title: "أكثر من 10 سنوات بالأرقام.",
    note: "الأرقام من سجلات RouteToAbroad الخاصة.",
    labels: [
      "أعوام من الخبرة في ربط العالم بالصين",
      "جامعة شريكة في أنحاء الصين",
      "طالب التحقوا بجامعات في الخارج",
      "نسبة نجاح تأشيرات الطلاب",
      "مصنع خضع للتدقيق ضمن شبكتنا التجارية"
    ]
  },
  desks: {
    title: "3 أقسام، وفريق واحد.",
    lede: "تساعد Route to Abroad الطلاب والمسافرين والشركات من أنحاء العالم في مشاريعهم في الصين.",
    eduLabel: "قسم التعليم",
    eduTag: "قسمنا الرئيسي",
    eduTitle: "من أول رسالة إلى بوابة الحرم الجامعي.",
    eduBody: "يساعد قسم التعليم الطلاب الدوليين في الالتحاق ببرامج تُدرّس بالإنجليزية في جامعات صينية معترف بها، ويتولى متابعة المنح والتأشيرات والوصول.",
    travelLabel: "قسم السفر",
    travelTitle: "الصين، بتخطيط من يعيشون هناك.",
    travelBody: "رحلات خاصة وجولات تعليمية جماعية ووفود أعمال، مع مرشدين ثنائيي اللغة ومكتب واتساب متاح على مدار الساعة (24/7).",
    tradeLabel: "قسم التجارة",
    tradeTitle: "التوريد والجودة والشحن من الصين.",
    tradeBody: "يتولّى قسم التجارة البحث عن الموردين في الصين وتدقيق المصانع ومتابعة الطلبيات، ثم نقل البضائع إلى مستودعكم أينما كان.",
    whatsapp: [
      "راسل قسم التعليم عبر واتساب",
      "راسل قسم السفر عبر واتساب",
      "راسل قسم التجارة عبر واتساب"
    ],
    prefill: [
      "مرحبًا بفريق قسم التعليم في RouteToAbroad، أود الاستفسار عن الدراسة في الصين.",
      "مرحبًا بفريق قسم السفر في RouteToAbroad، أود التخطيط لرحلة إلى الصين.",
      "مرحبًا بفريق قسم التجارة في RouteToAbroad، أرغب في توريد منتجات من الصين.",
      "مرحبًا بفريق RouteToAbroad، لدي استفسار عن الصين."
    ],
    alts: [
      "رسم خطّي لحرم جامعة صينية يتوسطه برج ساعة",
      "سور الصين العظيم عند الشروق، ممتدًا عبر تلال خضراء",
      "ميناء حاويات في الصين عند الفجر، وفيه رافعات وحاويات مكدّسة"
    ],
    programmes: [
      "الطب (MBBS)",
      "الهندسة والتقنية",
      "الأعمال والإدارة",
      "البكالوريوس",
      "الماجستير والدكتوراه",
      "اللغة الصينية"
    ],
    studyCta: "الدراسة في الصين"
  },
  journey: {
    title: "خمس محطات، وفريق واحد طوال الطريق.",
    note: "وبعد الوصول: شخص محدد بالاسم يرد حين يتصل الطالب أو ولي أمره.",
    steps: [
      {
        title: "الاستشارة",
        body: "مكالمة مجانية حول الدرجات والميزانية والأهداف، بإجابة صادقة حتى حين لا يكون المسار مناسبًا."
      },
      {
        title: "اختيار الجامعة",
        body: "قائمة مختصرة بجامعات معترف بها، مع جداول الرسوم وخيارات المنح لكل برنامج."
      },
      {
        title: "التقديم",
        body: "إعداد طلبات الالتحاق وملفات المنح وترجمتها وتصديقها وتقديمها في موعدها."
      },
      {
        title: "القبول والتأشيرة",
        body: "نساعدك في متابعة خطاب القبول وإعداد مستندات التأشيرة المناسبة، وترتيب المواعيد والتحضير للمقابلات عند الحاجة."
      },
      {
        title: "الوصول",
        body: "الاستقبال في المطار، وتسجيل السكن، وتصريح الإقامة، وشريحة الهاتف، والحساب المصرفي."
      }
    ]
  },
  trust: {
    title: "ثلاث قواعد لا نخالفها.",
    lede: "مع تزايد الطلب على الصين، كثر الوسطاء. وُجّه طلاب إلى جامعات لم يزرها أحد، ودفع مستوردون مقدمات لمصانع لم يدققها أحد. أسسنا RouteToAbroad ليكون لكم فريق واحد مسؤول يعرف الواقع على الأرض.",
    rules: [
      {
        title: "العلاقات قبل الصفقات",
        body: "نعمل من أجل العقد القادم، لا الفاتورة القادمة."
      },
      {
        title: "طرفا الطريق معًا",
        body: "نحن مسؤولون أمام من نخدمهم، وأمام الجامعات والمصانع التي نعمل معها."
      },
      {
        title: "لا طرق مختصرة",
        body: "لا قبول مضمون، ولا خطابات منح مزيفة، ولا مستندات معدّلة."
      }
    ],
    leadership: "القيادة",
    founderRole: "المؤسس والرئيس التنفيذي",
    founderBio: "Minhaj Al Shukoor يقود توجه Route to Abroad وشراكاتها، ويضمن تنفيذ العمل بمسؤولية عبر الأقسام الثلاثة.",
    quote: "طالب اليوم شريك تجاري في الغد.",
    registered: "سجلات الأعمال",
    registeredBody: "يمكنك الرجوع إلى سجلات الأعمال الرسمية في الولايات المتحدة والصين.",
    usLabel: "الولايات المتحدة",
    cnLabel: "الصين",
    verifyUS: "تحقّق عبر wyobiz.wyo.gov",
    verifyCN: "تحقّق عبر gsxt.gov.cn"
  },
  faq: {
    title: "أول ما يسألنا عنه عملاؤنا"
  },
  cta: {
    title: "لنبنِ الطريق معًا.",
    lede: "أخبرنا من أين تبدأ. يرد عليك مستشار خلال يوم عمل واحد.",
    plan: "خطّط لمسارك",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'مخطط المسار',
    progressLabel: 'التقدم',
    stepOf: 'الخطوة {n} من {total}',
    back: 'رجوع',
    change: 'تغيير الإجابات',
    originQ: "من أي بلد تبدأ؟",
    originGuess: 'يبدو أنه',
    originConfirm: 'اضغط للتأكيد، أو اختر بلدًا آخر.',
    originTap: "اختر بلدك أو ابحث عنه أدناه.",
    originSearch: "ابحث عن بلدك",
    originPlaceholder: 'اكتب اسم بلد',
    originNoMatch: 'لا نتيجة. جرّب تهجئة أخرى، أو اختر أقرب بلد.',
    originResults: "تظهر النتائج أدناه أثناء الكتابة.",
    purposeQ: 'ما الذي يأتي بك إلى الصين؟',
    purposeStudy: 'الدراسة',
    purposeStudySub: 'شهادات، منح، لغة',
    purposeTravel: 'السفر',
    purposeTravelSub: 'جولات، وفود، رحلات خاصة',
    purposeTrade: 'استيراد منتجات',
    purposeTradeSub: 'موردون، جودة، شحن',
    programmeQ: 'أي برنامج تنظر إليه؟',
    intakeQ: 'متى تريد البدء؟',
    intakeNext: 'أقرب دفعة',
    unsure: 'لست متأكدًا بعد',
    tripTypeQ: 'ما نوع الرحلة؟',
    monthQ: 'أي شهر تفكر فيه؟',
    sizeQ: 'كم عدد المسافرين؟',
    sizes: ['1 أو 2', '3 إلى 9', '10 إلى 29', '30 أو أكثر'],
    productQ: 'ماذا تريد أن تستورد؟',
    destQ: 'إلى أين تذهب البضائع؟',
    destSame: 'كما سبق',
    destOther: 'بلد آخر',
    qtyQ: 'ما الكمية تقريبًا؟',
    qtyLabels: ['عينات أولًا', 'جزء من حاوية', 'حاوية كاملة', 'عدة حاويات'],
    fromLabel: 'من',
    interestLabel: 'الاهتمام',
    programmeLabel: 'البرنامج',
    intakeLabel: 'الدفعة',
    tripLabel: 'الرحلة',
    monthLabel: 'الشهر',
    peopleLabel: 'الأشخاص',
    productLabel: 'المنتج',
    destLabel: 'التوصيل إلى',
    qtyLabel: 'الكمية',
    changeSuffix: '، تغيير',
    resultKicker: 'مسارك',
    studyTitle: '{programme}، من {origin}',
    travelTitle: '{trip} إلى الصين، من {origin}',
    tradeTitle: '{product} من الصين إلى {dest}',
    ourStudents: 'طلابنا يدرسون في بكين · شنغهاي · هانغتشو · وغيرها',
    honestStudy: 'هذا احتمال مناسب، وليس عرضًا. يتحقق المستشار من درجاتك وميزانيتك وأهدافك في مكالمة مجانية. لا قبول مضمون.',
    honestTravel: 'هذه نقطة بداية. يرد المستشار ببضعة أسئلة وخطة أولى لتواريخك ومجموعتك.',
    honestTrade: 'هذه نقطة بداية. يسأل المستشار عن المواصفات والسعر المستهدف والتوقيت. التدقيق الميداني يسبق أي التزام.',
    waCta: 'أرسل خطتي عبر واتساب',
    waReady: 'الرسالة جاهزة',
    waHint: 'يفتح واتساب بإجاباتك معبأة. يمكنك التعديل قبل الإرسال.',
    call: 'اتصال',
    email: 'أرسل لي بريدًا بدلًا من ذلك',
    reply: 'نجيب خلال يوم عمل واحد.',
  },
};

const es: HomeStrings = {
  meta: {
    title: "China: estudios, viajes e importación | Route to Abroad",
    description: "Estudie en China, organice un viaje o encuentre proveedores chinos con un solo equipo. Prepare su plan en menos de un minuto y consulte por WhatsApp."
  },
  hero: {
    h1: "Su ruta a China.",
    sub: "¿Quiere estudiar, viajar o importar? Responda cuatro preguntas rápidas para preparar un plan y enviárselo a un asesor."
  },
  stats: {
    title: "Más de diez años de trabajo, en cifras.",
    note: "Cifras de los registros internos de Route to Abroad.",
    labels: [
      "años conectando al mundo con China",
      "universidades asociadas en China",
      "estudiantes que ayudamos a ingresar en universidades en el extranjero",
      "de éxito en solicitudes de visados de estudiante",
      "fábricas verificadas en nuestra red comercial"
    ]
  },
  desks: {
    title: "Tres áreas, un solo equipo.",
    lede: "Route to Abroad ayuda a estudiantes, viajeros y empresas de todo el mundo con sus proyectos en China.",
    eduLabel: "Equipo de educación",
    eduTag: "Nuestra área principal",
    eduTitle: "Del primer mensaje al primer día en el campus.",
    eduBody: "Ayudamos a estudiantes internacionales a ingresar en programas en inglés de universidades reconocidas en China. Gestionamos las solicitudes, las becas, el visado y la llegada.",
    travelLabel: "Equipo de viajes",
    travelTitle: "Viajes a China organizados por quienes viven allí.",
    travelBody: "Viajes privados, grupos educativos y delegaciones empresariales, con guías bilingües y atención las 24 horas.",
    tradeLabel: "Equipo de comercio",
    tradeTitle: "Proveedores, control de calidad y envíos desde China.",
    tradeBody: "El equipo de comercio busca, audita y gestiona proveedores en China y coordina el envío de la mercancía hasta su almacén, esté donde esté.",
    whatsapp: [
      "Consultar por WhatsApp",
      "Consultar por WhatsApp",
      "Consultar por WhatsApp"
    ],
    prefill: [
      "Hola, equipo de educación de Route to Abroad. Me gustaría recibir orientación para estudiar en China.",
      "Hola, equipo de viajes de Route to Abroad. Quisiera organizar un viaje a China.",
      "Hola, equipo de comercio de Route to Abroad. Quisiera importar productos de China.",
      "Hola, Route to Abroad. Tengo una consulta sobre China."
    ],
    alts: [
      "Ilustración de una universidad china con una torre del reloj",
      "La Gran Muralla serpentea entre colinas verdes al amanecer",
      "Puerto de China al amanecer con grúas y contenedores apilados"
    ],
    programmes: [
      "Medicina (MBBS)",
      "Ingeniería y tecnología",
      "Negocios y gestión",
      "Grados universitarios",
      "Maestrías y doctorados",
      "Idioma chino"
    ],
    studyCta: "Estudiar en China"
  },
  journey: {
    title: "Cinco etapas con el mismo equipo.",
    note: "Después de la llegada, el estudiante y su familia tienen una persona de contacto a la que pueden llamar.",
    steps: [
      {
        title: "Consulta inicial",
        body: "En una llamada gratuita revisamos sus calificaciones, presupuesto y objetivos. Si una opción no le conviene, se lo diremos."
      },
      {
        title: "Selección de universidades",
        body: "Una lista de universidades reconocidas, con costos y opciones de beca para cada programa."
      },
      {
        title: "Solicitud",
        body: "Preparamos, traducimos y certificamos los documentos de admisión y de becas para presentarlos a tiempo."
      },
      {
        title: "Admisión y visado",
        body: "Le ayudamos a seguir la carta de admisión y a preparar la documentación de visado aplicable, así como las citas y entrevistas cuando sean necesarias."
      },
      {
        title: "Llegada",
        body: "Traslado desde el aeropuerto, ingreso a la residencia, permiso de residencia, tarjeta SIM y cuenta bancaria."
      }
    ]
  },
  trust: {
    title: "Tres principios que no negociamos.",
    lede: "A medida que ha crecido el interés por China, también han aumentado los intermediarios. A algunos estudiantes les recomendaban universidades que nadie había visitado; otros importadores pagaban anticipos a fábricas sin auditar. Creamos Route to Abroad para trabajar de otra manera: un solo equipo, con presencia local y responsabilidad directa.",
    rules: [
      {
        title: "Relaciones antes que transacciones",
        body: "Trabajamos para mantener la relación durante años, no solo para emitir la próxima factura."
      },
      {
        title: "Responsabilidad en ambos extremos",
        body: "Respondemos ante nuestros clientes y ante las universidades y fábricas con las que trabajamos."
      },
      {
        title: "Sin atajos",
        body: "No garantizamos admisiones ni aceptamos cartas de beca falsas ni documentos alterados."
      }
    ],
    leadership: "Dirección",
    founderRole: "Fundador y director general",
    founderBio: "Minhaj Al Shukoor dirige la estrategia, las alianzas y el trabajo de los tres equipos de Route to Abroad.",
    quote: "Quien hoy estudia en China puede ser mañana un socio comercial.",
    registered: "Registros empresariales",
    registeredBody: "Consulte los registros empresariales oficiales de Estados Unidos y China.",
    usLabel: "Estados Unidos",
    cnLabel: "China",
    verifyUS: "Verificar en wyobiz.wyo.gov",
    verifyCN: "Verificar en gsxt.gov.cn"
  },
  faq: {
    title: "Lo primero que suelen preguntarnos"
  },
  cta: {
    title: "Planifiquemos juntos su ruta a China.",
    lede: "Cuéntenos desde dónde parte. Un asesor le responderá en un día hábil.",
    plan: "Crear mi plan",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'Planificador de ruta',
    progressLabel: 'Progreso',
    stepOf: 'Paso {n} de {total}',
    back: 'Atrás',
    change: 'Cambiar respuestas',
    originQ: "¿Desde qué país parte?",
    originGuess: 'Parece que',
    originConfirm: 'Toca para confirmar o elige otro país.',
    originTap: "Seleccione su país o búsquelo abajo.",
    originSearch: "Buscar un país",
    originPlaceholder: 'Escribe un país',
    originNoMatch: 'Sin resultados. Prueba otra ortografía o elige el país más cercano.',
    originResults: "Los resultados aparecen debajo mientras escribe.",
    purposeQ: '¿Qué te trae a China?',
    purposeStudy: 'Estudiar',
    purposeStudySub: 'Títulos, becas, idioma',
    purposeTravel: 'Viajar',
    purposeTravelSub: 'Tours, delegaciones, viajes privados',
    purposeTrade: 'Abastecer productos',
    purposeTradeSub: 'Proveedores, calidad, envío',
    programmeQ: '¿Qué programa te interesa?',
    intakeQ: '¿Cuándo te gustaría empezar?',
    intakeNext: 'Próxima admisión',
    unsure: 'Aún no lo sé',
    tripTypeQ: '¿Qué tipo de viaje es?',
    monthQ: '¿Qué mes estás pensando?',
    sizeQ: '¿Cuántas personas viajan?',
    sizes: ['1 o 2', '3 a 9', '10 a 29', '30 o más'],
    productQ: '¿Qué quieres abastecer?',
    destQ: '¿A dónde deben ir los productos?',
    destSame: 'Igual que antes',
    destOther: 'Otro país',
    qtyQ: '¿Aproximadamente cuánto?',
    qtyLabels: ['Primero muestras', 'Parte de un contenedor', 'Un contenedor completo', 'Varios contenedores'],
    fromLabel: 'Desde',
    interestLabel: 'Interés',
    programmeLabel: 'Programa',
    intakeLabel: 'Admisión',
    tripLabel: 'Viaje',
    monthLabel: 'Mes',
    peopleLabel: 'Personas',
    productLabel: 'Producto',
    destLabel: 'Entregar en',
    qtyLabel: 'Cantidad',
    changeSuffix: ', cambiar',
    resultKicker: 'Tu ruta',
    studyTitle: '{programme}, desde {origin}',
    travelTitle: '{trip} a China, desde {origin}',
    tradeTitle: '{product} de China a {dest}',
    ourStudents: 'Nuestros estudiantes estudian en Pekín · Shanghái · Hangzhou · y más',
    honestStudy: 'Es una posibilidad, no una oferta. Un asesor revisa tus notas, presupuesto y metas en una llamada gratuita. Sin admisiones garantizadas.',
    honestTravel: 'Es un punto de partida. Un asesor responde con algunas preguntas y un primer plan para tus fechas y grupo.',
    honestTrade: 'Es un punto de partida. Un asesor pregunta por especificaciones, precio objetivo y tiempos. Las auditorías en sitio preceden cualquier compromiso.',
    waCta: 'Enviar mi plan por WhatsApp',
    waReady: 'Mensaje listo',
    waHint: 'Abre WhatsApp con tus respuestas rellenadas. Puedes editarlas antes de enviar.',
    call: 'Llamar',
    email: 'Prefiero un correo',
    reply: 'Respondemos en un día hábil.',
  },
};

const de: HomeStrings = {
  meta: {
    title: "China: Studium, Reisen und Einkauf | Route to Abroad",
    description: "Planen Sie Ihr Studium, Ihre Reise oder Ihre Beschaffung in China. Unser Team zeigt Ihnen die nächsten Schritte und berät Sie per WhatsApp."
  },
  hero: {
    h1: "Ihr Weg nach China.",
    sub: "Ob Studium, Reise oder Beschaffung: Vier kurze Angaben genügen für einen ersten Plan, den Sie direkt an unser Beratungsteam senden können."
  },
  stats: {
    title: "Unsere Arbeit in Zahlen",
    note: "Die Angaben beruhen auf den eigenen Aufzeichnungen von Route to Abroad.",
    labels: [
      "Jahre Erfahrung mit Studium, Reisen und Handel rund um China",
      "Partnerhochschulen in ganz China",
      "Studierende an Hochschulen im Ausland vermittelt",
      "Erfolgsquote bei Studierendenvisa",
      "geprüfte Fabriken im Handelsnetzwerk"
    ]
  },
  desks: {
    title: "Drei Beratungsbereiche, ein Team.",
    lede: "Route to Abroad unterstützt Studierende, Reisende und Unternehmen weltweit bei ihren Vorhaben in China.",
    eduLabel: "Studienberatung",
    eduTag: "Unser Schwerpunkt",
    eduTitle: "Von der ersten Anfrage bis auf den Campus",
    eduBody: "Unsere Studienberatung vermittelt internationale Studierende in englischsprachige Studiengänge an anerkannten Hochschulen in China und begleitet sie beim Stipendium, beim Visum und bei der Ankunft.",
    travelLabel: "Reiseberatung",
    travelTitle: "China-Reisen, von Menschen vor Ort geplant",
    travelBody: "Privatreisen, Bildungsreisen für Gruppen und Geschäftsdelegationen mit zweisprachiger Reiseleitung und einer Anlaufstelle rund um die Uhr.",
    tradeLabel: "Handelsberatung",
    tradeTitle: "Beschaffung, Qualitätskontrolle und Versand aus China",
    tradeBody: "Unsere Handelsberatung findet, prüft und betreut Lieferanten in China und organisiert die Lieferung bis zu Ihrem Lager, unabhängig vom Zielland.",
    whatsapp: [
      "Per WhatsApp anfragen",
      "Per WhatsApp anfragen",
      "Per WhatsApp anfragen"
    ],
    prefill: [
      "Guten Tag, ich möchte mich zum Studium in China beraten lassen.",
      "Guten Tag, ich möchte eine Reise nach China planen.",
      "Guten Tag, ich möchte Produkte aus China beschaffen.",
      "Guten Tag, Route to Abroad. Ich habe eine Frage zu China."
    ],
    alts: [
      "Zeichnung eines chinesischen Universitätscampus mit Uhrturm",
      "Die Chinesische Mauer windet sich bei Sonnenaufgang über grüne Hügel",
      "Chinesischer Containerhafen mit Kränen und gestapelten Containern im Morgengrauen"
    ],
    programmes: [
      "Medizin (MBBS)",
      "Ingenieurwesen und Technik",
      "Wirtschaft und Management",
      "Bachelorstudiengänge",
      "Master und Promotion",
      "Chinesischkurse"
    ],
    studyCta: "Studium in China"
  },
  journey: {
    title: "Fünf Schritte, ein festes Team",
    note: "Auch nach der Ankunft bleibt eine feste Ansprechperson für Studierende und Eltern erreichbar.",
    steps: [
      {
        title: "Beratung",
        body: "In einem kostenlosen Gespräch klären wir Ihre Noten, Ihr Budget und Ihre Ziele. Wir sagen Ihnen auch offen, wenn das Vorhaben nicht zu Ihnen passt."
      },
      {
        title: "Hochschulauswahl",
        body: "Sie erhalten eine Auswahl anerkannter Hochschulen mit Gebührenübersichten und Stipendienoptionen für jeden Studiengang."
      },
      {
        title: "Bewerbung",
        body: "Wir bereiten Bewerbungs- und Stipendienunterlagen vor, lassen sie übersetzen und beglaubigen und reichen sie fristgerecht ein."
      },
      {
        title: "Zulassung und Visum",
        body: "Wir helfen beim Nachverfolgen des Zulassungsbescheids und bei den erforderlichen Visumunterlagen sowie bei Bedarf bei Terminen und Gesprächen."
      },
      {
        title: "Ankunft",
        body: "Wir organisieren die Flughafenabholung und helfen bei der Anmeldung im Wohnheim, der Aufenthaltserlaubnis, der SIM-Karte und dem Bankkonto."
      }
    ]
  },
  trust: {
    title: "Drei Grundsätze, an die wir uns halten",
    lede: "Mehr Menschen und Unternehmen haben mit China zu tun, und entsprechend viele Vermittler sind auf dem Markt. Studierenden wurden Hochschulen empfohlen, die niemand vor Ort besucht hatte. Importeure leisteten Anzahlungen an ungeprüfte Fabriken. Deshalb haben wir Route to Abroad gegründet: als verantwortliches Team, das die Verhältnisse vor Ort kennt.",
    rules: [
      {
        title: "Langfristig zusammenarbeiten",
        body: "Wir arbeiten für die nächsten zehn Jahre, nicht für die nächste Rechnung."
      },
      {
        title: "Verantwortung auf beiden Seiten",
        body: "Wir stehen gegenüber unseren Kunden ebenso für unsere Arbeit ein wie gegenüber den Hochschulen und Fabriken, mit denen wir zusammenarbeiten."
      },
      {
        title: "Keine Abkürzungen",
        body: "Keine Zulassungsgarantien, keine gefälschten Stipendienbescheide, keine veränderten Unterlagen."
      }
    ],
    leadership: "Unternehmensleitung",
    founderRole: "Gründer und Geschäftsführer",
    founderBio: "Minhaj Al Shukoor verantwortet die Ausrichtung von Route to Abroad, die Partnerschaften und die Umsetzung in den drei Beratungsbereichen.",
    quote: "Wer heute in China studiert, kann morgen Handelspartner sein.",
    registered: "Unternehmensregister",
    registeredBody: "Hier finden Sie die offiziellen Unternehmensregister der USA und Chinas.",
    usLabel: "Vereinigte Staaten",
    cnLabel: "China",
    verifyUS: "Prüfen unter wyobiz.wyo.gov",
    verifyCN: "Prüfen unter gsxt.gov.cn"
  },
  faq: {
    title: "Was Sie vorab wissen sollten"
  },
  cta: {
    title: "Planen wir gemeinsam Ihr Vorhaben in China.",
    lede: "Sagen Sie uns, von welchem Land aus Sie starten. Unser Beratungsteam antwortet innerhalb eines Werktags.",
    plan: "Jetzt planen",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'Routenplaner',
    progressLabel: 'Fortschritt',
    stepOf: 'Schritt {n} von {total}',
    back: 'Zurück',
    change: 'Antworten ändern',
    originQ: "Von welchem Land aus starten Sie?",
    originGuess: 'Sieht aus wie',
    originConfirm: 'Tippe zum Bestätigen oder wähle ein anderes Land.',
    originTap: "Wählen Sie Ihr Land oder nutzen Sie die Suche.",
    originSearch: "Land suchen",
    originPlaceholder: 'Land eingeben',
    originNoMatch: 'Kein Treffer. Versuche eine andere Schreibweise oder das nächstgelegene Land.',
    originResults: "Die Ergebnisse erscheinen während der Eingabe.",
    purposeQ: 'Was führt dich nach China?',
    purposeStudy: 'Studieren',
    purposeStudySub: 'Abschlüsse, Stipendien, Sprache',
    purposeTravel: 'Reisen',
    purposeTravelSub: 'Touren, Delegationen, Privatreisen',
    purposeTrade: 'Produkte beschaffen',
    purposeTradeSub: 'Lieferanten, Qualität, Versand',
    programmeQ: 'Welches Programm interessiert dich?',
    intakeQ: 'Wann möchtest du beginnen?',
    intakeNext: 'Nächster Jahrgang',
    unsure: 'Noch unsicher',
    tripTypeQ: 'Was für eine Reise ist es?',
    monthQ: 'An welchen Monat denkst du?',
    sizeQ: 'Wie viele Personen reisen?',
    sizes: ['1 oder 2', '3 bis 9', '10 bis 29', '30 oder mehr'],
    productQ: 'Was möchtest du beschaffen?',
    destQ: 'Wohin sollen die Waren?',
    destSame: 'Wie zuvor',
    destOther: 'Ein anderes Land',
    qtyQ: 'Ungefähr wie viel?',
    qtyLabels: ['Erst Muster', 'Teil eines Containers', 'Ein voller Container', 'Mehrere Container'],
    fromLabel: 'Von',
    interestLabel: 'Interesse',
    programmeLabel: 'Programm',
    intakeLabel: 'Jahrgang',
    tripLabel: 'Reise',
    monthLabel: 'Monat',
    peopleLabel: 'Personen',
    productLabel: 'Produkt',
    destLabel: 'Liefern nach',
    qtyLabel: 'Menge',
    changeSuffix: ', ändern',
    resultKicker: 'Deine Route',
    studyTitle: '{programme}, aus {origin}',
    travelTitle: '{trip} nach China, aus {origin}',
    tradeTitle: '{product} von China nach {dest}',
    ourStudents: 'Unsere Studierenden lernen in Peking · Shanghai · Hangzhou · und mehr',
    honestStudy: 'Das ist eine mögliche Passung, kein Angebot. Ein Berater prüft Noten, Budget und Ziele in einem kostenlosen Gespräch. Keine garantierte Zulassung.',
    honestTravel: 'Das ist ein Ausgangspunkt. Ein Berater antwortet mit ein paar Fragen und einem ersten Plan für deine Termine und Gruppe.',
    honestTrade: 'Das ist ein Ausgangspunkt. Ein Berater fragt nach Spezifikationen, Zielpreis und Zeitplan. Vor-Ort-Audits kommen vor jeder Zusage.',
    waCta: 'Meinen Plan per WhatsApp senden',
    waReady: 'Nachricht bereit',
    waHint: 'Öffnet WhatsApp mit deinen ausgefüllten Antworten. Du kannst vor dem Senden bearbeiten.',
    call: 'Anrufen',
    email: 'Lieber per E-Mail',
    reply: 'Wir antworten binnen eines Werktags.',
  },
};

const ja: HomeStrings = {
  meta: {
    title: "中国留学・旅行・調達｜Route to Abroad",
    description: "中国への留学、旅行、製品調達を、責任の所在が明確な一つのチームが担当します。1分でルートを作り、WhatsAppでアドバイザーに相談できます。"
  },
  hero: {
    h1: "中国へのルート。",
    sub: "留学、旅行、調達。4回タップするとルートが見え、そのままアドバイザーに送れます。"
  },
  stats: {
    title: "10年以上を、数字で。",
    note: "数値はRouteToAbroadの自社記録です。",
    labels: [
      "世界と中国をつないできた年数",
      "中国各地の提携大学",
      "海外の大学へ進んだ学生",
      "学生ビザの成功率",
      "貿易ネットワークの審査済み工場"
    ]
  },
  desks: {
    title: "3つのデスク、一つのチーム。",
    lede: "Route to Abroadは、世界各地の学生、旅行者、企業の中国での計画を支援します。",
    eduLabel: "留学デスク",
    eduTag: "主担当デスク",
    eduTitle: "最初のメッセージから、キャンパスの門まで。",
    eduBody: "主担当デスクは、認められた中国の大学の英語プログラムへ留学生を案内します。奨学金、ビザ、到着まで一気通貫です。",
    travelLabel: "旅行デスク",
    travelTitle: "現地にいる人が計画する中国。",
    travelBody: "個人旅行、教育団体ツアー、ビジネス視察団。バイリンガルガイドと、24時間対応のデスクがつきます。",
    tradeLabel: "貿易デスク",
    tradeTitle: "中国からの調達、品質、輸送。",
    tradeBody: "貿易デスクが中国のサプライヤーを探し、監査し、管理します。倉庫がどこでも、貨物を届けます。",
    whatsapp: [
      "このデスクにWhatsApp",
      "このデスクにWhatsApp",
      "このデスクにWhatsApp"
    ],
    prefill: [
      "こんにちは、RouteToAbroadの留学デスクです。中国留学について相談したいです。",
      "こんにちは、RouteToAbroadの旅行デスクです。中国旅行を計画したいです。",
      "こんにちは、RouteToAbroadの貿易デスクです。中国から製品を調達したいです。",
      "こんにちは、RouteToAbroadです。中国について質問があります。"
    ],
    alts: [
      "時計塔のある中国の大学キャンパスの線画",
      "緑の丘を縫う、日の出の万里の長城",
      "夜明けの中国のコンテナ港。クレーンと積まれたコンテナ"
    ],
    programmes: [
      "医学（MBBS）",
      "工学と技術",
      "ビジネスと経営",
      "学士",
      "修士と博士",
      "中国語"
    ],
    studyCta: "中国留学"
  },
  journey: {
    title: "5つのステップを、最後まで一つのチームで。",
    note: "到着後も、学生や保護者が電話したときに出る、名前の分かる担当がつきます。",
    steps: [
      {
        title: "相談",
        body: "成績、予算、目標についての無料通話。合わないルートも、そのまま伝えます。"
      },
      {
        title: "大学の選定",
        body: "認められた大学の候補。プログラムごとの費用表と奨学金の選択肢付きです。"
      },
      {
        title: "出願",
        body: "出願と奨学金の書類を整え、翻訳し、認証し、期限内に提出します。"
      },
      {
        title: "合格とビザ",
        body: "入学許可書の進捗確認、必要なビザ書類の準備、必要に応じた予約や面接の準備を支援します。"
      },
      {
        title: "到着",
        body: "空港出迎え、寮の登録、居留許可、SIM、銀行口座。"
      }
    ]
  },
  trust: {
    title: "崩さない3つのルール。",
    lede: "中国へ入る道は、これまで以上に混み、仲介も増えました。誰も訪れていない大学を売られた学生がいました。誰も監査していない工場に手付金を払った輸入者もいました。RouteToAbroadは、その逆です。現地を知る、責任の所在が一つのチームです。",
    rules: [
      {
        title: "取引より関係",
        body: "次の請求書ではなく、次の10年のために働きます。"
      },
      {
        title: "ルートの両端",
        body: "お客様と、仕事をする大学・工場の双方に責任を持ちます。"
      },
      {
        title: "近道はしない",
        body: "入学の保証、偽の奨学金通知、改ざんした書類はありません。"
      }
    ],
    leadership: "経営",
    founderRole: "創業者 兼 CEO",
    founderBio: "Minhaj Al Shukoorが、留学、旅行、貿易の三本柱における方針、提携、そして責任を持った実行を率いています。",
    quote: "今日の留学生が、明日の貿易相手になる。",
    registered: "企業登録情報",
    registeredBody: "米国と中国の公的な登録機関で企業情報をご確認ください。",
    usLabel: "米国",
    cnLabel: "中国",
    verifyUS: "確認先 wyobiz.wyo.gov",
    verifyCN: "確認先 gsxt.gov.cn"
  },
  faq: {
    title: "最初に聞かれる質問"
  },
  cta: {
    title: "一緒にルートを作りましょう。",
    lede: "出発地を教えてください。アドバイザーが1営業日以内に返信します。",
    plan: "ルートを計画する",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'ルートプランナー',
    progressLabel: '進捗',
    stepOf: 'ステップ {n} / {total}',
    back: '戻る',
    change: '回答を変更',
    originQ: "どこから出発しますか？",
    originGuess: 'どうやら',
    originConfirm: 'タップして確定するか、別の国を選んでください。',
    originTap: "国をタップするか、下の欄で検索してください。",
    originSearch: "国を検索",
    originPlaceholder: '国名を入力',
    originNoMatch: '一致しません。別のつづりか、最も近い国を選んでください。',
    originResults: "入力に合わせて、下に結果が出ます。",
    purposeQ: '中国で何をしますか？',
    purposeStudy: '留学',
    purposeStudySub: '学位・奨学金・語学',
    purposeTravel: '旅行',
    purposeTravelSub: 'ツアー・視察団・個人旅行',
    purposeTrade: '製品を調達',
    purposeTradeSub: 'サプライヤー・品質・輸送',
    programmeQ: 'どのプログラムを検討していますか？',
    intakeQ: 'いつ始めたいですか？',
    intakeNext: '次回入学',
    unsure: 'まだ未定',
    tripTypeQ: 'どんな旅行ですか？',
    monthQ: '何月を考えていますか？',
    sizeQ: '何名で旅行しますか？',
    sizes: ['1〜2名', '3〜9名', '10〜29名', '30名以上'],
    productQ: '何を調達しますか？',
    destQ: '商品はどこへ送りますか？',
    destSame: '前と同じ',
    destOther: '別の国',
    qtyQ: 'おおよその数量は？',
    qtyLabels: ['まずサンプル', 'コンテナの一部', 'コンテナ1本', '複数コンテナ'],
    fromLabel: '出発地',
    interestLabel: '関心',
    programmeLabel: 'プログラム',
    intakeLabel: '入学',
    tripLabel: '旅行',
    monthLabel: '月',
    peopleLabel: '人数',
    productLabel: '製品',
    destLabel: '配送先',
    qtyLabel: '数量',
    changeSuffix: '、変更',
    resultKicker: 'あなたのルート',
    studyTitle: '{programme}、{origin}から',
    travelTitle: '{origin}から中国への{trip}',
    tradeTitle: '{product}、中国から{dest}へ',
    ourStudents: '学生は 北京 · 上海 · 杭州 などで学んでいます',
    honestStudy: 'これは可能性であり、オファーではありません。無料通話で成績・予算・目標を確認します。合格保証はありません。',
    honestTravel: 'これは出発点です。アドバイザーがいくつか質問し、日程とグループに合わせた最初のプランを返します。',
    honestTrade: 'これは出発点です。仕様・目標価格・時期を確認します。現地監査は約束の前に行います。',
    waCta: 'WhatsAppでプランを送る',
    waReady: 'メッセージ準備完了',
    waHint: '回答を入れた状態でWhatsAppが開きます。送信前に編集できます。',
    call: '電話',
    email: 'メールで受け取る',
    reply: '1営業日以内に返信します。',
  },
};

const pt: HomeStrings = {
  meta: {
    title: "China: estudos, viagens e sourcing | Route to Abroad",
    description: "Estude na China, viaje ou faça sourcing com uma equipe responsável. Monte a rota em menos de um minuto e fale com um consultor no WhatsApp."
  },
  hero: {
    h1: "A sua rota para a China.",
    sub: "Estudar, viajar ou fazer sourcing. Quatro toques mostram a rota, e você envia para um consultor."
  },
  stats: {
    title: "Mais de dez anos, em números.",
    note: "Os números são dos registros da RouteToAbroad.",
    labels: [
      "anos de experiência ligando o mundo à China",
      "universidades parceiras na China",
      null,
      "de sucesso em vistos de estudante",
      "fábricas verificadas na rede de comércio"
    ]
  },
  desks: {
    title: "Três mesas, uma equipe.",
    lede: "A Route to Abroad ajuda estudantes, viajantes e empresas do mundo todo em seus projetos na China.",
    eduLabel: "Mesa de estudos",
    eduTag: "A nossa mesa principal",
    eduTitle: "Da primeira mensagem ao portão do campus.",
    eduBody: "A mesa principal coloca estudantes internacionais em programas em inglês, em universidades chinesas reconhecidas, com bolsa, visto e chegada conduzidos de ponta a ponta.",
    travelLabel: "Mesa de viagens",
    travelTitle: "A China, planejada por quem vive lá.",
    travelBody: "Viagens particulares, tours educacionais em grupo e delegações de negócios, com guia bilíngue e uma mesa 24 horas.",
    tradeLabel: "Mesa de comércio",
    tradeTitle: "Sourcing, qualidade e frete a partir da China.",
    tradeBody: "A mesa de comércio encontra, audita e gerencia fornecedores na China, e leva a mercadoria ao seu armazém, onde ele estiver.",
    whatsapp: [
      "WhatsApp desta mesa",
      "WhatsApp desta mesa",
      "WhatsApp desta mesa"
    ],
    prefill: [
      "Olá, RouteToAbroad, mesa de estudos. Quero falar sobre estudar na China.",
      "Olá, RouteToAbroad, mesa de viagens. Quero planejar uma viagem à China.",
      "Olá, RouteToAbroad, mesa de comércio. Quero fazer sourcing na China.",
      "Olá, RouteToAbroad, tenho uma pergunta sobre a China."
    ],
    alts: [
      "Desenho de um campus universitário chinês com torre do relógio",
      "A Grande Muralha ao amanhecer, sobre colinas verdes",
      "Porto de contêineres na China ao amanhecer, com guindastes e contêineres empilhados"
    ],
    programmes: [
      "Medicina (MBBS)",
      "Engenharia e tecnologia",
      "Negócios e gestão",
      "Graduação",
      "Mestrado e doutorado",
      "Língua chinesa"
    ],
    studyCta: "Estudar na China"
  },
  journey: {
    title: "Cinco paradas, uma equipe o caminho inteiro.",
    note: "E depois da chegada: um contato nomeado, que atende quando o estudante ou os pais ligam.",
    steps: [
      {
        title: "Consulta",
        body: "Uma conversa gratuita sobre notas, orçamento e objetivo, com resposta honesta, inclusive quando a rota não serve."
      },
      {
        title: "Escolha da universidade",
        body: "Uma lista curta de universidades reconhecidas, com tabela de taxas e opções de bolsa de cada programa."
      },
      {
        title: "Candidatura",
        body: "Candidatura e dossiê de bolsa preparados, traduzidos, autenticados e protocolados no prazo."
      },
      {
        title: "Admissão e visto",
        body: "Ajudamos a acompanhar a carta de admissão e a preparar os documentos de visto aplicáveis, incluindo agendamentos e entrevistas quando necessário."
      },
      {
        title: "Chegada",
        body: "Recepção no aeroporto, registro no dormitório, permissão de residência, chip e conta bancária."
      }
    ]
  },
  trust: {
    title: "Três regras que não quebramos.",
    lede: "Os caminhos até a China nunca estiveram tão movimentados, nem tão cheios de intermediários. Venderam a estudantes universidades que ninguém havia visitado. Importadores pagaram sinal a fábricas que ninguém havia auditado. Construímos a RouteToAbroad para ser o contrário: uma equipe responsável que conhece o terreno.",
    rules: [
      {
        title: "Relações acima de transações",
        body: "Trabalhamos para a próxima década, não para a próxima fatura."
      },
      {
        title: "Os dois lados da rota",
        body: "Respondemos a quem atendemos e às universidades e fábricas com quem trabalhamos."
      },
      {
        title: "Sem atalhos",
        body: "Sem admissão garantida, sem carta falsa de bolsa, sem documento alterado."
      }
    ],
    leadership: "Liderança",
    founderRole: "Fundador e CEO",
    founderBio: "Minhaj Al Shukoor conduz a direção, as parcerias e a entrega responsável da Route to Abroad nas três mesas.",
    quote: "O estudante de hoje é o parceiro comercial de amanhã.",
    registered: "Registros empresariais",
    registeredBody: "Consulte os registros empresariais oficiais dos Estados Unidos e da China.",
    usLabel: "Estados Unidos",
    cnLabel: "China",
    verifyUS: "Conferir em wyobiz.wyo.gov",
    verifyCN: "Conferir em gsxt.gov.cn"
  },
  faq: {
    title: "O que as pessoas perguntam primeiro"
  },
  cta: {
    title: "Vamos construir a rota juntos.",
    lede: "Diga de onde você parte. Um consultor responde em até um dia útil.",
    plan: "Planejar minha rota",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'Planificador de rota',
    progressLabel: 'Progresso',
    stepOf: 'Passo {n} de {total}',
    back: 'Voltar',
    change: 'Alterar respostas',
    originQ: "De onde você parte?",
    originGuess: 'Parece que',
    originConfirm: 'Toque para confirmar ou escolha outro país.',
    originTap: "Toque no seu país ou busque abaixo.",
    originSearch: "Buscar o seu país",
    originPlaceholder: 'Escreva um país',
    originNoMatch: 'Sem resultados. Tente outra grafia ou o país mais próximo.',
    originResults: "Os resultados aparecem abaixo conforme você digita.",
    purposeQ: 'O que o traz à China?',
    purposeStudy: 'Estudar',
    purposeStudySub: 'Diplomas, bolsas, língua',
    purposeTravel: 'Viajar',
    purposeTravelSub: 'Tours, delegações, viagens privadas',
    purposeTrade: 'Comprar produtos',
    purposeTradeSub: 'Fornecedores, qualidade, envio',
    programmeQ: 'Que programa procura?',
    intakeQ: 'Quando gostaria de começar?',
    intakeNext: 'Próxima entrada',
    unsure: 'Ainda não sei',
    tripTypeQ: 'Que tipo de viagem é?',
    monthQ: 'Em que mês pensa?',
    sizeQ: 'Quantas pessoas viajam?',
    sizes: ['1 ou 2', '3 a 9', '10 a 29', '30 ou mais'],
    productQ: 'O que quer comprar?',
    destQ: 'Para onde devem ir os produtos?',
    destSame: 'Igual a antes',
    destOther: 'Outro país',
    qtyQ: 'Aproximadamente quanto?',
    qtyLabels: ['Primeiro amostras', 'Parte de um contentor', 'Um contentor completo', 'Vários contentores'],
    fromLabel: 'De',
    interestLabel: 'Interesse',
    programmeLabel: 'Programa',
    intakeLabel: 'Entrada',
    tripLabel: 'Viagem',
    monthLabel: 'Mês',
    peopleLabel: 'Pessoas',
    productLabel: 'Produto',
    destLabel: 'Entregar em',
    qtyLabel: 'Quantidade',
    changeSuffix: ', alterar',
    resultKicker: 'A sua rota',
    studyTitle: '{programme}, de {origin}',
    travelTitle: '{trip} à China, de {origin}',
    tradeTitle: '{product} da China para {dest}',
    ourStudents: 'Os nossos estudantes estudam em Pequim · Xangai · Hangzhou · e mais',
    honestStudy: 'Isto é um encaixe possível, não uma oferta. Um consultor avalia notas, orçamento e objetivos numa chamada gratuita. Sem admissões garantidas.',
    honestTravel: 'Isto é um ponto de partida. Um consultor responde com algumas perguntas e um primeiro plano para as suas datas e grupo.',
    honestTrade: 'Isto é um ponto de partida. Um consultor pergunta sobre especificações, preço-alvo e prazos. As auditorias no local precedem qualquer compromisso.',
    waCta: 'Enviar o meu plano no WhatsApp',
    waReady: 'Mensagem pronta',
    waHint: 'Abre o WhatsApp com as suas respostas preenchidas. Pode editar antes de enviar.',
    call: 'Ligar',
    email: 'Prefiro e-mail',
    reply: 'Respondemos em um dia útil.',
  },
};

const hi: HomeStrings = {
  meta: {
    title: "Route to Abroad: चीन में पढ़ाई, यात्रा, व्यापार",
    description: "चीन में पढ़ाई, यात्रा या सोर्सिंग — एक ज़िम्मेदार टीम। एक मिनट में रास्ता देखें और WhatsApp पर सलाहकार से बात करें।"
  },
  hero: {
    h1: "चीन तक आपका रास्ता।",
    sub: "पढ़ाई, यात्रा या सोर्सिंग। चार टैप में रास्ता दिखेगा, फिर उसे सलाहकार को भेज दें।"
  },
  stats: {
    title: "दस साल और उससे आगे, आँकड़ों में।",
    note: "आँकड़े RouteToAbroad के अपने रिकॉर्ड हैं।",
    labels: [
      "दुनिया को चीन से जोड़ने का अनुभव",
      "चीन भर में पार्टनर विश्वविद्यालय",
      "विदेशी विश्वविद्यालयों में प्लेस हुए छात्र",
      "स्टूडेंट वीज़ा सफलता दर",
      "ट्रेड नेटवर्क में जाँची हुई फ़ैक्टरियाँ"
    ]
  },
  desks: {
    title: "तीन डेस्क, एक टीम।",
    lede: "Route to Abroad दुनिया भर के छात्रों, यात्रियों और व्यवसायों को चीन से जुड़ी उनकी योजनाओं में मदद करता है।",
    eduLabel: "एजुकेशन डेस्क",
    eduTag: "हमारा मुख्य डेस्क",
    eduTitle: "पहले मैसेज से कैंपस गेट तक।",
    eduBody: "हमारा मुख्य डेस्क अंतरराष्ट्रीय छात्रों को मान्यता-प्राप्त चीनी विश्वविद्यालयों के अंग्रेज़ी माध्यम प्रोग्राम में रखता है — छात्रवृत्ति, वीज़ा और आगमन शुरू से अंत तक।",
    travelLabel: "ट्रैवल डेस्क",
    travelTitle: "चीन, उन लोगों की योजना जो वहाँ रहते हैं।",
    travelBody: "निजी यात्रा, शैक्षिक ग्रुप टूर और बिज़नेस डेलिगेशन — द्विभाषी गाइड और 24/7 डेस्क के साथ।",
    tradeLabel: "ट्रेड डेस्क",
    tradeTitle: "चीन से सोर्सिंग, क्वालिटी और शिपिंग।",
    tradeBody: "हमारा ट्रेड डेस्क चीन में सप्लायर खोजता, ऑडिट करता और संभालता है, फिर माल आपके वेयरहाउस तक पहुँचाता है, वह जहाँ भी हो।",
    whatsapp: [
      "इस डेस्क को WhatsApp करें",
      "इस डेस्क को WhatsApp करें",
      "इस डेस्क को WhatsApp करें"
    ],
    prefill: [
      "नमस्ते RouteToAbroad, एजुकेशन डेस्क। चीन में पढ़ाई पर बात करनी है।",
      "नमस्ते RouteToAbroad, ट्रैवल डेस्क। चीन यात्रा प्लान करनी है।",
      "नमस्ते RouteToAbroad, ट्रेड डेस्क। चीन से सामान सोर्स करना है।",
      "नमस्ते RouteToAbroad, चीन को लेकर एक सवाल है।"
    ],
    alts: [
      "घड़ी की मीनार वाले चीनी विश्वविद्यालय कैंपस की रेखाचित्र",
      "सूर्योदय पर हरी पहाड़ियों पर घुमावदार ग्रेट वॉल",
      "भोर में चीन का कंटेनर पोर्ट, क्रेन और कंटेनर"
    ],
    programmes: [
      "मेडिसिन (MBBS)",
      "इंजीनियरिंग और टेक्नोलॉजी",
      "बिज़नेस और मैनेजमेंट",
      "बैचलर डिग्री",
      "मास्टर और PhD",
      "चीनी भाषा"
    ],
    studyCta: "चीन में पढ़ाई"
  },
  journey: {
    title: "पाँच पड़ाव, पूरी राह एक टीम।",
    note: "और आगमन के बाद: एक नाम वाला संपर्क, जब छात्र या माता-पिता कॉल करें।",
    steps: [
      {
        title: "परामर्श",
        body: "अंक, बजट और लक्ष्य पर मुफ़्त कॉल, ईमानदार जवाब के साथ — यह भी कि रास्ता सही नहीं है।"
      },
      {
        title: "विश्वविद्यालय मैचिंग",
        body: "मान्यता-प्राप्त विश्वविद्यालयों की शॉर्टलिस्ट, हर प्रोग्राम की फीस तालिका और छात्रवृत्ति विकल्पों के साथ।"
      },
      {
        title: "आवेदन",
        body: "आवेदन और छात्रवृत्ति फ़ाइलें तैयार, अनुवादित, अटेस्टेड और समय पर जमा।"
      },
      {
        title: "एडमिशन और वीज़ा",
        body: "हम प्रवेश पत्र की स्थिति पर नज़र रखने और लागू वीज़ा दस्तावेज़ तैयार करने में मदद करते हैं। ज़रूरत पड़ने पर अपॉइंटमेंट और इंटरव्यू की तैयारी में भी सहायता करते हैं।"
      },
      {
        title: "आगमन",
        body: "एयरपोर्ट पिकअप, डॉर्मिटरी रजिस्ट्रेशन, रेज़िडेंस परमिट, SIM और बैंक अकाउंट।"
      }
    ]
  },
  trust: {
    title: "तीन नियम जो हम नहीं तोड़ते।",
    lede: "चीन के रास्ते पहले कभी इतने व्यस्त नहीं थे, और बीच में इतने बिचौलिए भी नहीं थे। छात्रों को ऐसे विश्वविद्यालय बेचे गए जिन्हें किसी ने देखा नहीं था। इंपोर्टर ने ऐसी फ़ैक्टरियों को एडवांस दिया जिनका ऑडिट नहीं हुआ था। RouteToAbroad उसका उलटा है: एक जवाबदेह टीम जो ज़मीन जानती है।",
    rules: [
      {
        title: "संबंध, सौदों से ऊपर",
        body: "हम अगले दशक के लिए काम करते हैं, अगले बिल के लिए नहीं।"
      },
      {
        title: "रास्ते के दोनों सिरे",
        body: "हम उन लोगों के प्रति जवाबदेह हैं जिनकी सेवा करते हैं, और उन विश्वविद्यालयों व फ़ैक्टरियों के प्रति भी जिनके साथ काम करते हैं।"
      },
      {
        title: "कोई शॉर्टकट नहीं",
        body: "एडमिशन की कोई गारंटी नहीं, नकली छात्रवृत्ति पत्र नहीं, बदले हुए दस्तावेज़ नहीं।"
      }
    ],
    leadership: "लीडरशिप",
    founderRole: "संस्थापक और CEO",
    founderBio: "Minhaj Al Shukoor Route to Abroad की दिशा, पार्टनरशिप और तीनों डेस्क की जवाबदेह डिलीवरी देखते हैं।",
    quote: "आज का विद्यार्थी कल का व्यापारिक साझेदार है।",
    registered: "व्यवसाय पंजीकरण",
    registeredBody: "अमेरिका और चीन के आधिकारिक व्यवसाय रजिस्टर देखें।",
    usLabel: "संयुक्त राज्य",
    cnLabel: "चीन",
    verifyUS: "यहाँ जाँचें wyobiz.wyo.gov",
    verifyCN: "यहाँ जाँचें gsxt.gov.cn"
  },
  faq: {
    title: "जो सवाल पहले आते हैं"
  },
  cta: {
    title: "आइए रास्ता साथ बनाएँ।",
    lede: "बताएँ कहाँ से शुरू कर रहे हैं। सलाहकार एक कार्य दिवस में जवाब देता है।",
    plan: "मेरा रास्ता प्लान करें",
    whatsapp: "WhatsApp"
  },
  planner: {
    label: 'रूट प्लानर',
    progressLabel: 'प्रगति',
    stepOf: 'चरण {n} / {total}',
    back: 'वापस',
    change: 'उत्तर बदलें',
    originQ: "आप कहाँ से शुरू कर रहे हैं?",
    originGuess: 'लगता है',
    originConfirm: 'पुष्टि के लिए टैप करें, या दूसरा देश चुनें।',
    originTap: "अपना देश टैप करें, या नीचे खोजें।",
    originSearch: "अपना देश खोजें",
    originPlaceholder: 'देश का नाम लिखें',
    originNoMatch: 'कोई परिणाम नहीं। दूसरी वर्तनी या निकटतम देश चुनें।',
    originResults: "टाइप करते ही नतीजे नीचे आएँगे।",
    purposeQ: 'आप चीन क्यों आ रहे हैं?',
    purposeStudy: 'पढ़ाई',
    purposeStudySub: 'डिग्री, छात्रवृत्ति, भाषा',
    purposeTravel: 'यात्रा',
    purposeTravelSub: 'टूर, प्रतिनिधिमंडल, निजी यात्राएँ',
    purposeTrade: 'सामान मंगाना',
    purposeTradeSub: 'आपूर्तिकर्ता, गुणवत्ता, शिपिंग',
    programmeQ: 'आप कौन-सा कार्यक्रम देख रहे हैं?',
    intakeQ: 'आप कब शुरू करना चाहेंगे?',
    intakeNext: 'अगला सेशन',
    unsure: 'अभी तय नहीं',
    tripTypeQ: 'यह कैसी यात्रा है?',
    monthQ: 'आप किस महीने की सोच रहे हैं?',
    sizeQ: 'कितने लोग यात्रा कर रहे हैं?',
    sizes: ['1 या 2', '3 से 9', '10 से 29', '30 या अधिक'],
    productQ: 'आप क्या मंगाना चाहते हैं?',
    destQ: 'सामान कहाँ भेजना है?',
    destSame: 'पहले जैसा',
    destOther: 'दूसरा देश',
    qtyQ: 'लगभग कितना?',
    qtyLabels: ['पहले सैंपल', 'कंटेनर का हिस्सा', 'एक पूरा कंटेनर', 'कई कंटेनर'],
    fromLabel: 'से',
    interestLabel: 'रुचि',
    programmeLabel: 'कार्यक्रम',
    intakeLabel: 'सेशन',
    tripLabel: 'यात्रा',
    monthLabel: 'महीना',
    peopleLabel: 'लोग',
    productLabel: 'उत्पाद',
    destLabel: 'यहाँ पहुँचाएँ',
    qtyLabel: 'मात्रा',
    changeSuffix: ', बदलें',
    resultKicker: 'आपका रूट',
    studyTitle: '{programme}, {origin} से',
    travelTitle: '{origin} से चीन की {trip}',
    tradeTitle: '{product}, चीन से {dest} तक',
    ourStudents: 'हमारे छात्र बीजिंग · शंघाई · हांगझोउ · और अन्य शहरों में पढ़ते हैं',
    honestStudy: 'यह एक संभावित मेल है, प्रस्ताव नहीं। सलाहकार मुफ़्त कॉल पर आपके अंक, बजट और लक्ष्य देखते हैं। कोई गारंटीड प्रवेश नहीं।',
    honestTravel: 'यह एक शुरुआत है। सलाहकार कुछ सवालों और आपकी तारीख़ों व समूह के लिए पहली योजना के साथ जवाब देते हैं।',
    honestTrade: 'यह एक शुरुआत है। सलाहकार स्पेसिफिकेशन, लक्ष्य मूल्य और समय पूछते हैं। किसी भी प्रतिबद्धता से पहले साइट ऑडिट होता है।',
    waCta: 'WhatsApp पर मेरा प्लान भेजें',
    waReady: 'संदेश तैयार',
    waHint: 'आपके उत्तरों के साथ WhatsApp खुलेगा। भेजने से पहले बदल सकते हैं।',
    call: 'कॉल',
    email: 'ईमेल से भेजें',
    reply: 'हम एक कार्यदिवस में जवाब देते हैं।',
  },
};

export const HOME: Record<Locale, HomeStrings> = { en, zh, fr, ar, es, de, ja, pt, hi };
