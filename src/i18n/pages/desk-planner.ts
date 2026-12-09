/**
 * Shared planner copy for the three desk pages (/study-in-china,
 * /china-travel, /china-sourcing). The planner is the hero card on each desk:
 * step 1 asks for the visitor's starting country, then hands off to the
 * desk's enquiry form. Country names stay in English (proper nouns, matching
 * the reference site's planner list).
 */
import type { Locale } from '../../lib/i18n';

export interface PlannerStrings {
  label: string;
  progressLabel: string;
  step: (n: number, total: number) => string;
  question: string;
  looksLike: string;
  confirm: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchHelp: string;
  noResults: string;
  cta: string;
}

export const PLANNER_COUNTRIES = [
  'United States',
  'India',
  'Pakistan',
  'Bangladesh',
  'Nepal',
  'Nigeria',
  'Kenya',
  'United Arab Emirates',
] as const;

export const PLANNER: Record<Locale, PlannerStrings> = {
  en: {
    label: 'Route planner',
    progressLabel: 'Progress',
    step: (n, total) => `Step ${n} of ${total}`,
    question: 'Where are you starting from?',
    looksLike: 'Looks like',
    confirm: 'Tap to confirm, or pick another.',
    searchLabel: 'Search for your country',
    searchPlaceholder: 'Type a country',
    searchHelp: 'Results appear below as you type.',
    noResults: 'No matches. We work with clients from every country.',
    cta: 'Continue',
  },
  zh: {
    label: '路线规划',
    progressLabel: '进度',
    step: (n, total) => `第 ${n} 步，共 ${total} 步`,
    question: '你从哪里出发？',
    looksLike: '看起来是',
    confirm: '点此确认，或另选。',
    searchLabel: '搜索你的国家',
    searchPlaceholder: '输入国家',
    searchHelp: '输入时下方会显示结果。',
    noResults: '没有匹配。我们服务所有国家的客户。',
    cta: '继续',
  },
  fr: {
    label: "Planificateur d'itinéraire",
    progressLabel: 'Progression',
    step: (n, total) => `Étape ${n} sur ${total}`,
    question: "D'où partez-vous ?",
    looksLike: 'On dirait',
    confirm: '. Touchez pour confirmer, ou choisissez un autre pays.',
    searchLabel: 'Rechercher votre pays',
    searchPlaceholder: 'Saisir un pays',
    searchHelp: "Les résultats s'affichent au fur et à mesure.",
    noResults: 'Aucun résultat. Nous accompagnons tous les pays.',
    cta: 'Continuer',
  },
  ar: {
    label: 'مخطط المسار',
    progressLabel: 'التقدم',
    step: (n, total) => `الخطوة ${n} من ${total}`,
    question: 'من أين تبدأ؟',
    looksLike: 'يبدو أنك من',
    confirm: '. اضغط للتأكيد، أو اختر دولة أخرى.',
    searchLabel: 'ابحث عن دولتك',
    searchPlaceholder: 'اكتب دولة',
    searchHelp: 'تظهر النتائج أدناه أثناء الكتابة.',
    noResults: 'لا توجد نتائج مطابقة. نخدم جميع الدول.',
    cta: 'متابعة',
  },
  es: {
    label: 'Planificador de ruta',
    progressLabel: 'Progreso',
    step: (n, total) => `Paso ${n} de ${total}`,
    question: '¿Desde dónde empiezas?',
    looksLike: 'Parece que estás en',
    confirm: '. Toca para confirmar o elige otro.',
    searchLabel: 'Busca tu país',
    searchPlaceholder: 'Escribe un país',
    searchHelp: 'Los resultados aparecen mientras escribes.',
    noResults: 'Sin coincidencias. Trabajamos con todos los países.',
    cta: 'Continuar',
  },
  de: {
    label: 'Routenplaner',
    progressLabel: 'Fortschritt',
    step: (n, total) => `Schritt ${n} von ${total}`,
    question: 'Wo startest du?',
    looksLike: 'Sieht aus wie',
    confirm: '. Tippe zum Bestätigen oder wähle ein anderes Land.',
    searchLabel: 'Land suchen',
    searchPlaceholder: 'Land eingeben',
    searchHelp: 'Ergebnisse erscheinen beim Tippen unten.',
    noResults: 'Keine Treffer. Wir arbeiten mit allen Ländern.',
    cta: 'Weiter',
  },
  ja: {
    label: 'ルートプランナー',
    progressLabel: '進捗',
    step: (n, total) => `ステップ ${n} / ${total}`,
    question: '出発地はどこですか？',
    looksLike: 'おそらく',
    confirm: '。タップで確定、または別の国を選択。',
    searchLabel: '国を検索',
    searchPlaceholder: '国名を入力',
    searchHelp: '入力すると結果が下に表示されます。',
    noResults: '一致なし。すべての国に対応しています。',
    cta: '次へ',
  },
  pt: {
    label: 'Planejador de rota',
    progressLabel: 'Progresso',
    step: (n, total) => `Etapa ${n} de ${total}`,
    question: 'De onde você está partindo?',
    looksLike: 'Parece que você está em',
    confirm: '. Toque para confirmar ou escolha outro.',
    searchLabel: 'Busque seu país',
    searchPlaceholder: 'Digite um país',
    searchHelp: 'Os resultados aparecem enquanto você digita.',
    noResults: 'Sem correspondências. Atendemos todos os países.',
    cta: 'Continuar',
  },
  hi: {
    label: 'रूट प्लानर',
    progressLabel: 'प्रगति',
    step: (n, total) => `चरण ${n} में से ${total}`,
    question: 'आप कहाँ से शुरू कर रहे हैं?',
    looksLike: 'ऐसा लगता है आप',
    confirm: '। पुष्टि के लिए टैप करें, या दूसरा देश चुनें।',
    searchLabel: 'अपना देश खोजें',
    searchPlaceholder: 'देश टाइप करें',
    searchHelp: 'टाइप करते ही परिणाम नीचे दिखेंगे।',
    noResults: 'कोई मेल नहीं। हम सभी देशों के साथ काम करते हैं।',
    cta: 'जारी रखें',
  },
};
