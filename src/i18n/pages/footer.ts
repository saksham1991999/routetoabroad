/** Visible localized footer labels for the approved design. */
import type { Locale } from '../../lib/i18n';
import type { FOOTER_EXPLORE_PATHS, FOOTER_LEGAL_PATHS } from '../../lib/contact-links';

type LabelsFor<T extends readonly string[]> = { [Index in keyof T]: string };

export const FOOTER = {
  "en": {
    "tagline": "Your route to China.",
    "pillars": "Education · Travel · Trade",
    "headings": [
      "Contact",
      "Offices",
      "Explore"
    ],
    "regions": [
      "China",
      "India"
    ],
    "call": "Call",
    "copy": "Copy email",
    "socialLabels": [
      "RouteToAbroad on Facebook (opens in a new tab)",
      "RouteToAbroad on Instagram (opens in a new tab)"
    ],
    "nav": [
      "Study in China",
      "China Travel",
      "China Sourcing",
      "Universities",
      "Cities",
      "Guides",
      "Compare",
      "Glossary",
      "Tools",
      "About",
      "Contact",
      "For agents",
      "FAQ"
    ],
    "legal": [
      "Privacy",
      "Terms"
    ]
  },
  "zh": {
    "tagline": "您的中国之路。",
    "pillars": "教育 · 旅行 · 贸易",
    "headings": [
      "联系方式",
      "办公地点",
      "站点导航"
    ],
    "regions": [
      "中国",
      "印度"
    ],
    "call": "致电",
    "copy": "复制邮箱",
    "socialLabels": [
      "RouteToAbroad 的 Facebook（在新标签页打开）",
      "RouteToAbroad 的 Instagram（在新标签页打开）"
    ],
    "nav": [
      "来华留学",
      "中国旅行",
      "中国采购",
      "高校",
      "城市",
      "指南",
      "对比",
      "术语表",
      "工具",
      "关于我们",
      "联系我们",
      "机构合作",
      "常见问题"
    ],
    "legal": [
      "隐私政策",
      "服务条款"
    ]
  },
  "fr": {
    "tagline": "Votre route vers la Chine.",
    "pillars": "Éducation · Voyage · Commerce",
    "headings": [
      "Nous joindre",
      "Nos bureaux",
      "À découvrir"
    ],
    "regions": [
      "Chine",
      "Inde"
    ],
    "call": "Appeler",
    "copy": "Copier l’adresse e-mail",
    "socialLabels": [
      "RouteToAbroad sur Facebook (s’ouvre dans un nouvel onglet)",
      "RouteToAbroad sur Instagram (s’ouvre dans un nouvel onglet)"
    ],
    "nav": [
      "Étudier en Chine",
      "Voyager en Chine",
      "Sourcing en Chine",
      "Universités",
      "Villes",
      "Guides pratiques",
      "Comparatifs",
      "Glossaire",
      "Outils",
      "À propos",
      "Contact",
      "Pour les agents",
      "Questions fréquentes"
    ],
    "legal": [
      "Confidentialité",
      "Conditions"
    ]
  },
  "ar": {
    "tagline": "طريقك إلى الصين.",
    "pillars": "التعليم · السفر · التجارة",
    "headings": [
      "التواصل",
      "المكاتب",
      "استكشف الموقع"
    ],
    "regions": [
      "الصين",
      "الهند"
    ],
    "call": "اتصل بنا",
    "copy": "نسخ البريد الإلكتروني",
    "socialLabels": [
      "Route to Abroad على فيسبوك (يفتح في تبويب جديد)",
      "Route to Abroad على إنستغرام (يفتح في تبويب جديد)"
    ],
    "nav": [
      "الدراسة في الصين",
      "السفر إلى الصين",
      "التوريد من الصين",
      "الجامعات",
      "المدن",
      "الأدلة",
      "المقارنات",
      "المصطلحات",
      "الأدوات",
      "من نحن",
      "تواصل معنا",
      "للوكلاء",
      "الأسئلة الشائعة"
    ],
    "legal": [
      "الخصوصية",
      "الشروط"
    ]
  },
  "es": {
    "tagline": "Su ruta a China.",
    "pillars": "Educación · Viajes · Comercio",
    "headings": [
      "Contacto",
      "Oficinas",
      "Explorar el sitio"
    ],
    "regions": [
      "China",
      "India"
    ],
    "call": "Llamar",
    "copy": "Copiar correo electrónico",
    "socialLabels": [
      "RouteToAbroad en Facebook (se abre en una pestaña nueva)",
      "RouteToAbroad en Instagram (se abre en una pestaña nueva)"
    ],
    "nav": [
      "Estudiar en China",
      "Viajar a China",
      "Importar de China",
      "Universidades",
      "Ciudades",
      "Guías",
      "Comparativas",
      "Glosario",
      "Herramientas",
      "Quiénes somos",
      "Contacto",
      "Para agentes",
      "Preguntas frecuentes"
    ],
    "legal": [
      "Privacidad",
      "Condiciones"
    ]
  },
  "de": {
    "tagline": "Ihr Weg nach China.",
    "pillars": "Studium · Reisen · Handel",
    "headings": [
      "Kontakt",
      "Standorte",
      "Themen entdecken"
    ],
    "regions": [
      "China",
      "Indien"
    ],
    "call": "Anrufen",
    "copy": "E-Mail-Adresse kopieren",
    "socialLabels": [
      "RouteToAbroad auf Facebook (öffnet in neuem Tab)",
      "RouteToAbroad auf Instagram (öffnet in neuem Tab)"
    ],
    "nav": [
      "Studium in China",
      "China-Reisen",
      "Beschaffung in China",
      "Hochschulen",
      "Städte",
      "Ratgeber",
      "Vergleiche",
      "Glossar",
      "Planungshilfen",
      "Über uns",
      "Kontakt",
      "Für Vermittler",
      "Häufige Fragen"
    ],
    "legal": [
      "Datenschutz",
      "Nutzungsbedingungen"
    ]
  },
  "ja": {
    "tagline": "中国へのルート。",
    "pillars": "留学 · 旅行 · 貿易",
    "headings": [
      "連絡先",
      "オフィス",
      "見る"
    ],
    "regions": [
      "中国",
      "インド"
    ],
    "call": "電話",
    "copy": "メールをコピー",
    "socialLabels": [
      "RouteToAbroad の Facebook（新しいタブで開きます）",
      "RouteToAbroad の Instagram（新しいタブで開きます）"
    ],
    "nav": [
      "中国留学",
      "中国旅行",
      "中国調達",
      "大学",
      "都市",
      "ガイド",
      "比較",
      "用語集",
      "ツール",
      "会社情報",
      "お問い合わせ",
      "代理店の方へ",
      "よくある質問"
    ],
    "legal": [
      "プライバシー",
      "利用規約"
    ]
  },
  "pt": {
    "tagline": "A sua rota para a China.",
    "pillars": "Educação · Viagens · Comércio",
    "headings": [
      "Contato",
      "Escritórios",
      "Explorar"
    ],
    "regions": [
      "China",
      "Índia"
    ],
    "call": "Ligar",
    "copy": "Copiar e-mail",
    "socialLabels": [
      "RouteToAbroad no Facebook (abre em nova aba)",
      "RouteToAbroad no Instagram (abre em nova aba)"
    ],
    "nav": [
      "Estudar na China",
      "Viagens à China",
      "Sourcing na China",
      "Universidades",
      "Cidades",
      "Guias",
      "Comparar",
      "Glossário",
      "Ferramentas",
      "Sobre",
      "Contato",
      "Para agentes",
      "Dúvidas"
    ],
    "legal": [
      "Privacidade",
      "Termos"
    ]
  },
  "hi": {
    "tagline": "चीन तक आपका रास्ता।",
    "pillars": "शिक्षा · यात्रा · व्यापार",
    "headings": [
      "संपर्क",
      "ऑफ़िस",
      "देखें"
    ],
    "regions": [
      "चीन",
      "भारत"
    ],
    "call": "कॉल",
    "copy": "ईमेल कॉपी करें",
    "socialLabels": [
      "Facebook पर RouteToAbroad (नए टैब में खुलता है)",
      "Instagram पर RouteToAbroad (नए टैब में खुलता है)"
    ],
    "nav": [
      "चीन में पढ़ाई",
      "चीन यात्रा",
      "चीन सोर्सिंग",
      "विश्वविद्यालय",
      "शहर",
      "गाइड",
      "तुलना",
      "शब्दावली",
      "टूल्स",
      "हमारे बारे में",
      "संपर्क",
      "एजेंटों के लिए",
      "प्रश्न"
    ],
    "legal": [
      "गोपनीयता",
      "शर्तें"
    ]
  }
} satisfies Record<Locale, { tagline: string; pillars: string; headings: string[]; regions: string[]; call: string; copy: string; socialLabels: string[]; nav: LabelsFor<typeof FOOTER_EXPLORE_PATHS>; legal: LabelsFor<typeof FOOTER_LEGAL_PATHS> }>;
