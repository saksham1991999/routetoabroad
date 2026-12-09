/**
 * Contact page copy — every user-visible string on the shared ContactPage
 * component, keyed by locale. English is the source of truth; zh/fr/ar/es
 * are machine-assisted translations that follow the terminology already
 * established in src/i18n/ui.ts and still need native-speaker review.
 *
 * Facts (addresses, phone, email, hours) are never inlined here — the
 * component reads them from src/lib/site.ts. Strings that carry a phone
 * number use a `{phone}` placeholder the component replaces with
 * SITE.phoneIndia, so the digits stay a single source of truth.
 *
 * Form copy (labels, placeholders, status strings) is owned by
 * ContactForm.astro via ui.formFields / ui.forms.contact — not here.
 *
 * `npm run check` enforces key parity: every locale must implement the full
 * ContactStrings interface, so a key added to `en` breaks the build until
 * all four translations carry it too.
 */
import type { Locale } from '../../lib/i18n';

export interface ContactStrings {
  /** <title> and meta description (must stay unique per locale — validator). */
  meta: {
    title: string;
    /** Carries a {phone} placeholder replaced with SITE.phoneIndia. */
    description: string;
  };
  /** Breadcrumb label for /contact. */
  crumb: string;
  hero: {
    eyebrow: string;
    title: string;
    lede: string;
  };
  /** Eyebrow labels of the two office cards (addresses come from SITE). */
  delhiDesk: string;
  chinaDesk: string;
  registeredOffice: string;
  /** Country name in the China office address line. */
  chinaLabel: string;
  /** "Faster than forms" card. The WhatsApp/call hrefs stay in the component. */
  direct: {
    title: string;
    whatsapp: string;
    /** Carries a {phone} placeholder replaced with SITE.phoneIndia. */
    call: string;
  };
}

export const CONTACT: Record<Locale, ContactStrings> = {
  en: {
    meta: {
      title: 'Contact Route to Abroad | WhatsApp, Call, Email',
      description:
        'Contact Route to Abroad by WhatsApp, phone, or email. Send one short desk-specific enquiry and our team replies within one working day. WhatsApp {phone}.',
    },
    crumb: 'Contact',
    hero: {
      eyebrow: 'Contact',
      title: "Let's build your future, together.",
      lede: 'Pick a desk, send a message, or just call. Someone accountable replies within one working day.',
    },
    delhiDesk: 'Chongqing · China office',
    chinaDesk: 'Our team · China',
    registeredOffice: 'Registered Office · USA',
    chinaLabel: 'China',
    direct: {
      title: 'Faster than forms',
      whatsapp: 'WhatsApp an advisor',
      call: 'Call {phone}',
    },
  },

  zh: {
    meta: {
      title: '联系 Route to Abroad | WhatsApp、电话、电子邮件',
      description:
        '通过 WhatsApp、电话或电子邮件联系 Route to Abroad。发送一条简短的业务咨询，我们的团队将在一个工作日内回复。WhatsApp {phone}。',
    },
    crumb: '联系我们',
    hero: {
      eyebrow: '联系我们',
      title: '让我们一起构建你的未来。',
      lede: '选择一个办事处，发一条消息，或者直接打电话。有负责人在一个工作日内回复。',
    },
    delhiDesk: '重庆 · 中国办公室',
    chinaDesk: '我们的团队 · 中国',
    registeredOffice: '注册办公室 · 美国',
    chinaLabel: '中国',
    direct: {
      title: '比表单更快',
      whatsapp: 'WhatsApp 咨询顾问',
      call: '拨打 {phone}',
    },
  },

  fr: {
    meta: {
      title: 'Contactez Route to Abroad | WhatsApp, téléphone, e-mail',
      description:
        'Contactez Route to Abroad par WhatsApp, téléphone ou e-mail. Envoyez une courte demande pour votre pôle et notre équipe répond sous un jour ouvré. WhatsApp {phone}.',
    },
    crumb: 'Contact',
    hero: {
      eyebrow: 'Contact',
      title: 'Construisons votre avenir, ensemble.',
      lede: 'Choisissez un bureau, envoyez un message ou appelez simplement. Quelqu’un de responsable répond sous un jour ouvré.',
    },
    delhiDesk: 'Chongqing · Bureau Chine',
    chinaDesk: 'Notre équipe · Chine',
    registeredOffice: 'Siège enregistré · États-Unis',
    chinaLabel: 'Chine',
    direct: {
      title: 'Plus rapide qu’un formulaire',
      whatsapp: 'WhatsApp un conseiller',
      call: 'Appeler {phone}',
    },
  },

  ar: {
    meta: {
      title: 'تواصل مع Route to Abroad | واتساب، هاتف، بريد إلكتروني',
      description:
        'تواصل مع Route to Abroad عبر واتساب أو الهاتف أو البريد الإلكتروني. أرسل استفسارًا قصيرًا عن القسم الذي يهمك وسيرد فريقنا خلال يوم عمل واحد. واتساب {phone}.',
    },
    crumb: 'تواصل معنا',
    hero: {
      eyebrow: 'تواصل معنا',
      title: 'لنبنِ مستقبلك معًا.',
      lede: 'اختر مكتبًا، أو أرسل رسالة، أو اتصل مباشرة. يرد شخص مسؤول خلال يوم عمل واحد.',
    },
    delhiDesk: 'تشونغتشينغ · مكتب الصين',
    chinaDesk: 'فريقنا · الصين',
    registeredOffice: 'المكتب المسجل · الولايات المتحدة',
    chinaLabel: 'الصين',
    direct: {
      title: 'أسرع من النماذج',
      whatsapp: 'تواصل عبر واتساب',
      call: 'اتصل بـ {phone}',
    },
  },

  es: {
    meta: {
      title: 'Contacto con Route to Abroad | WhatsApp, teléfono, email',
      description:
        'Contacte con Route to Abroad por WhatsApp, teléfono o email. Envíe una consulta breve para su área y nuestro equipo responde en un día hábil. WhatsApp {phone}.',
    },
    crumb: 'Contacto',
    hero: {
      eyebrow: 'Contacto',
      title: 'Construyamos su futuro, juntos.',
      lede: 'Elija una mesa, envíe un mensaje o simplemente llame. Alguien responsable responde dentro de un día hábil.',
    },
    delhiDesk: 'Chongqing · Oficina de China',
    chinaDesk: 'Nuestro equipo · China',
    registeredOffice: 'Oficina registrada · EE. UU.',
    chinaLabel: 'China',
    direct: {
      title: 'Más rápido que un formulario',
      whatsapp: 'WhatsApp a un asesor',
      call: 'Llame al {phone}',
    },
  },

  de: {
    meta: {
      title: 'Kontakt Route to Abroad | WhatsApp, Telefon, E-Mail',
      description:
        'Kontaktieren Sie Route to Abroad per WhatsApp, Telefon oder E-Mail. Senden Sie eine kurze Anfrage zu Ihrem Bereich und unser Team antwortet innerhalb eines Werktags. WhatsApp {phone}.',
    },
    crumb: 'Kontakt',
    hero: {
      eyebrow: 'Kontakt',
      title: 'Bauen wir Ihre Zukunft gemeinsam auf.',
      lede: 'Wählen Sie einen Desk, senden Sie eine Nachricht oder rufen Sie einfach an. Eine verantwortliche Person antwortet innerhalb eines Werktags.',
    },
    delhiDesk: 'Chongqing · China-Büro',
    chinaDesk: 'Unser Team · China',
    registeredOffice: 'Registrierter Sitz · USA',
    chinaLabel: 'China',
    direct: {
      title: 'Schneller als Formulare',
      whatsapp: 'Einen Berater per WhatsApp schreiben',
      call: '{phone} anrufen',
    },
  },

  ja: {
    meta: {
      title: 'Route to Abroad へのお問い合わせ | WhatsApp・電話・メール',
      description:
        'WhatsApp、電話、メールで Route to Abroad にご連絡ください。ご希望のデスクに短いお問い合わせをお送りいただければ、1 営業日以内に回答します。WhatsApp {phone}。',
    },
    crumb: 'お問い合わせ',
    hero: {
      eyebrow: 'お問い合わせ',
      title: '一緒に、あなたの未来をつくりましょう。',
      lede: 'デスクを選んでメッセージを送る、またはお電話を。責任を持つ担当者が 1 営業日以内に返信します。',
    },
    delhiDesk: '重慶 · 中国オフィス',
    chinaDesk: '私たちのチーム · 中国',
    registeredOffice: '登記オフィス · 米国',
    chinaLabel: '中国',
    direct: {
      title: 'フォームより早く',
      whatsapp: 'アドバイザーに WhatsApp する',
      call: '{phone} に電話する',
    },
  },

  pt: {
    meta: {
      title: 'Contato com a Route to Abroad | WhatsApp, telefone, e-mail',
      description:
        'Fale com a Route to Abroad por WhatsApp, telefone ou e-mail. Envie uma consulta curta para a sua área e a nossa equipe responde em um dia útil. WhatsApp {phone}.',
    },
    crumb: 'Contato',
    hero: {
      eyebrow: 'Contato',
      title: 'Vamos construir o seu futuro, juntos.',
      lede: 'Escolha uma mesa, envie uma mensagem ou simplesmente ligue. Alguém responsável responde em um dia útil.',
    },
    delhiDesk: 'Chongqing · Escritório da China',
    chinaDesk: 'Nossa equipe · China',
    registeredOffice: 'Escritório registrado · EUA',
    chinaLabel: 'China',
    direct: {
      title: 'Mais rápido que formulários',
      whatsapp: 'WhatsApp com um orientador',
      call: 'Ligue para {phone}',
    },
  },

  hi: {
    meta: {
      title: 'Route to Abroad से संपर्क करें | WhatsApp, फ़ोन, ईमेल',
      description:
        'WhatsApp, फ़ोन या ईमेल से Route to Abroad से संपर्क करें। अपने विभाग के लिए एक छोटी पूछताछ भेजें और हमारी टीम एक व्यावसायिक दिन में उत्तर देगी। WhatsApp {phone}।',
    },
    crumb: 'संपर्क',
    hero: {
      eyebrow: 'संपर्क',
      title: 'आइए, मिलकर आपका भविष्य बनाएँ।',
      lede: 'कोई डेस्क चुनें, संदेश भेजें, या सीधे कॉल करें। ज़िम्मेदार कोई व्यक्ति एक व्यावसायिक दिन में जवाब देता है।',
    },
    delhiDesk: 'चोंगछिंग · चीन कार्यालय',
    chinaDesk: 'हमारी टीम · चीन',
    registeredOffice: 'पंजीकृत कार्यालय · अमेरिका',
    chinaLabel: 'चीन',
    direct: {
      title: 'फ़ॉर्म से तेज़',
      whatsapp: 'सलाहकार को WhatsApp करें',
      call: '{phone} पर कॉल करें',
    },
  },
};
