/**
 * Compare detail copy — the template chrome around the comparison entry on
 * the shared CompareDetailPage component, keyed by locale. English is the
 * source of truth; zh/fr/ar/es are machine-assisted translations that follow
 * the terminology already established in src/i18n/ui.ts and still need
 * native-speaker review.
 *
 * The comparison data itself (title, headline, answer, entities, rows,
 * verdict, body, FAQs) comes from the locale's own set in
 * src/data/comparisons.ts and is NOT duplicated here.
 *
 * `npm run check` enforces key parity: every locale must implement the full
 * CompareDetailStrings interface.
 */
import type { Locale } from '../../lib/i18n';

export interface CompareDetailStrings {
  crumb: string;
  eyebrow: {
    /** Section label before the updated date, e.g. "Comparison · updated …". */
    comparison: string;
    updated: string;
  };
  qaLabel: string;
  table: {
    factorHeader: string;
    /** Accessible name of the comparison table section. */
    aria: string;
  };
  verdict: {
    eyebrow: string;
    /** Accessible name of the verdict section. */
    aria: string;
  };
  faqs: {
    heading: string;
    /** Accessible name of the FAQ section. */
    aria: string;
  };
  related: {
    label: string;
    education: {
      fitCheck: string;
      roadmap: string;
    };
    trade: {
      sourcingGuide: string;
      tradeDesk: string;
    };
    tourism: {
      travelGuide: string;
      planTrip: string;
    };
  };
}

export const COMPARE_DETAIL: Record<Locale, CompareDetailStrings> = {
  en: {
    crumb: 'Compare',
    eyebrow: {
      comparison: 'Comparison',
      updated: 'updated',
    },
    qaLabel: 'Short answer',
    table: {
      factorHeader: 'Factor',
      aria: 'Comparison table',
    },
    verdict: {
      eyebrow: 'The verdict',
      aria: 'Verdict',
    },
    faqs: {
      heading: 'Comparison FAQs',
      aria: 'FAQs',
    },
    related: {
      label: 'Next steps',
      education: {
        fitCheck: 'Run the fit check',
        roadmap: 'Read the roadmap',
      },
      trade: {
        sourcingGuide: 'Read the sourcing guide',
        tradeDesk: 'Talk to the trade desk',
      },
      tourism: {
        travelGuide: 'Read the travel guide',
        planTrip: 'Plan a trip',
      },
    },
  },

  zh: {
    crumb: '对比',
    eyebrow: {
      comparison: '对比分析',
      updated: '更新于',
    },
    qaLabel: '简短回答',
    table: {
      factorHeader: '对比维度',
      aria: '对比表格',
    },
    verdict: {
      eyebrow: '最终结论',
      aria: '结论',
    },
    faqs: {
      heading: '对比相关常见问题',
      aria: '常见问题',
    },
    related: {
      label: '下一步',
      education: {
        fitCheck: '开始适配检查',
        roadmap: '阅读路线图',
      },
      trade: {
        sourcingGuide: '阅读采购指南',
        tradeDesk: '与贸易团队洽谈',
      },
      tourism: {
        travelGuide: '阅读旅行指南',
        planTrip: '规划行程',
      },
    },
  },

  fr: {
    crumb: 'Comparer',
    eyebrow: {
      comparison: 'Comparaison',
      updated: 'mis à jour le',
    },
    qaLabel: 'Réponse courte',
    table: {
      factorHeader: 'Critère',
      aria: 'Tableau comparatif',
    },
    verdict: {
      eyebrow: 'Le verdict',
      aria: 'Verdict',
    },
    faqs: {
      heading: 'FAQ de la comparaison',
      aria: 'FAQ',
    },
    related: {
      label: 'Prochaines étapes',
      education: {
        fitCheck: 'Faire le test de compatibilité',
        roadmap: 'Lire la feuille de route',
      },
      trade: {
        sourcingGuide: 'Lire le guide de sourcing',
        tradeDesk: 'Parler à la cellule commerce',
      },
      tourism: {
        travelGuide: 'Lire le guide de voyage',
        planTrip: 'Planifier un voyage',
      },
    },
  },

  ar: {
    crumb: 'قارن',
    eyebrow: {
      comparison: 'مقارنة',
      updated: 'حُدِّث في',
    },
    qaLabel: 'الإجابة المختصرة',
    table: {
      factorHeader: 'العامل',
      aria: 'جدول المقارنة',
    },
    verdict: {
      eyebrow: 'الحكم النهائي',
      aria: 'الحكم النهائي',
    },
    faqs: {
      heading: 'أسئلة شائعة عن المقارنة',
      aria: 'الأسئلة الشائعة',
    },
    related: {
      label: 'الخطوات التالية',
      education: {
        fitCheck: 'أجرِ فحص الملاءمة',
        roadmap: 'اقرأ خارطة الطريق',
      },
      trade: {
        sourcingGuide: 'اقرأ دليل التوريد',
        tradeDesk: 'تحدث مع فريق التجارة',
      },
      tourism: {
        travelGuide: 'اقرأ دليل السفر',
        planTrip: 'خطط لرحلتك',
      },
    },
  },

  es: {
    crumb: 'Comparar',
    eyebrow: {
      comparison: 'Comparación',
      updated: 'actualizado el',
    },
    qaLabel: 'Respuesta corta',
    table: {
      factorHeader: 'Factor',
      aria: 'Tabla comparativa',
    },
    verdict: {
      eyebrow: 'El veredicto',
      aria: 'Veredicto',
    },
    faqs: {
      heading: 'FAQ de la comparación',
      aria: 'Preguntas frecuentes',
    },
    related: {
      label: 'Próximos pasos',
      education: {
        fitCheck: 'Haz el check de compatibilidad',
        roadmap: 'Lee la hoja de ruta',
      },
      trade: {
        sourcingGuide: 'Lee la guía de sourcing',
        tradeDesk: 'Hablar con el equipo de comercio',
      },
      tourism: {
        travelGuide: 'Lee la guía de viaje',
        planTrip: 'Planificar un viaje',
      },
    },
  },

  de: {
    crumb: 'Vergleichen',
    eyebrow: {
      comparison: 'Vergleich',
      updated: 'aktualisiert',
    },
    qaLabel: 'Kurze Antwort',
    table: {
      factorHeader: 'Faktor',
      aria: 'Vergleichstabelle',
    },
    verdict: {
      eyebrow: 'Das Urteil',
      aria: 'Urteil',
    },
    faqs: {
      heading: 'Vergleich-FAQs',
      aria: 'FAQs',
    },
    related: {
      label: 'Nächste Schritte',
      education: {
        fitCheck: 'Eignungscheck durchführen',
        roadmap: 'Roadmap lesen',
      },
      trade: {
        sourcingGuide: 'Beschaffungsleitfaden lesen',
        tradeDesk: 'Mit dem Trade-Desk sprechen',
      },
      tourism: {
        travelGuide: 'Reiseführer lesen',
        planTrip: 'Reise planen',
      },
    },
  },

  ja: {
    crumb: '比較',
    eyebrow: {
      comparison: '比較',
      updated: '更新',
    },
    qaLabel: '簡単に言うと',
    table: {
      factorHeader: '項目',
      aria: '比較表',
    },
    verdict: {
      eyebrow: '結論',
      aria: '結論',
    },
    faqs: {
      heading: '比較に関する FAQ',
      aria: 'FAQ',
    },
    related: {
      label: '次のステップ',
      education: {
        fitCheck: 'マッチング診断をする',
        roadmap: 'ロードマップを読む',
      },
      trade: {
        sourcingGuide: '調達ガイドを読む',
        tradeDesk: '貿易デスクに相談する',
      },
      tourism: {
        travelGuide: '旅行ガイドを読む',
        planTrip: '旅行を計画する',
      },
    },
  },

  pt: {
    crumb: 'Comparar',
    eyebrow: {
      comparison: 'Comparação',
      updated: 'atualizado em',
    },
    qaLabel: 'Resposta curta',
    table: {
      factorHeader: 'Fator',
      aria: 'Tabela comparativa',
    },
    verdict: {
      eyebrow: 'O veredito',
      aria: 'Veredito',
    },
    faqs: {
      heading: 'FAQs da comparação',
      aria: 'FAQs',
    },
    related: {
      label: 'Próximos passos',
      education: {
        fitCheck: 'Fazer a avaliação de perfil',
        roadmap: 'Ler o roteiro',
      },
      trade: {
        sourcingGuide: 'Ler o guia de suprimentos',
        tradeDesk: 'Falar com a mesa de comércio',
      },
      tourism: {
        travelGuide: 'Ler o guia de viagem',
        planTrip: 'Planejar uma viagem',
      },
    },
  },

  hi: {
    crumb: 'तुलना',
    eyebrow: {
      comparison: 'तुलना',
      updated: 'अपडेट',
    },
    qaLabel: 'संक्षिप्त उत्तर',
    table: {
      factorHeader: 'पहलू',
      aria: 'तुलना तालिका',
    },
    verdict: {
      eyebrow: 'अंतिम निर्णय',
      aria: 'निर्णय',
    },
    faqs: {
      heading: 'तुलना से जुड़े सामान्य प्रश्न',
      aria: 'सामान्य प्रश्न',
    },
    related: {
      label: 'अगले क़दम',
      education: {
        fitCheck: 'फ़िट जाँच करें',
        roadmap: 'रोडमैप पढ़ें',
      },
      trade: {
        sourcingGuide: 'सोर्सिंग गाइड पढ़ें',
        tradeDesk: 'व्यापार डेस्क से बात करें',
      },
      tourism: {
        travelGuide: 'यात्रा गाइड पढ़ें',
        planTrip: 'यात्रा की योजना बनाएँ',
      },
    },
  },
};

/* Profile-template copy for the new-site detail design (see
   universities-index.ts for the rationale). */
export interface CompareDetailProfileStrings {
  lastUpdated: string;
  tocLabel: string;
  analysisHeading: string;
  relatedHeading: string;
  faqHeading: string;
  ctaHeading: string;
  ctaBody: string;
  waStudyDesk: string;
  stickyWhatsapp: string;
  stickyCall: string;
}

export const COMPARE_DETAIL_PROFILE: Record<Locale, CompareDetailProfileStrings> = {
  en: {
    lastUpdated: 'Last updated',
    tocLabel: 'On this page',
    analysisHeading: 'The trade-offs in detail',
    relatedHeading: 'Related next steps',
    faqHeading: 'Asked about {name}',
    ctaHeading: 'Need a route recommendation for your case?',
    ctaBody: 'Share your timeline and target. Route to Abroad will help you pick the practical route and next action.',
    waStudyDesk: 'WhatsApp the Study Desk',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Call',
  },
  zh: {
    lastUpdated: '最后更新',
    tocLabel: '本页内容',
    analysisHeading: '权衡详解',
    relatedHeading: '相关下一步',
    faqHeading: '关于 {name} 的常见问题',
    ctaHeading: '需要针对你的情况的路线建议？',
    ctaBody: '分享你的时间线和目标。Route to Abroad 会帮你选出切实可行的路线和下一步行动。',
    waStudyDesk: '通过 WhatsApp 联系学习顾问',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: '电话',
  },
  fr: {
    lastUpdated: 'Dernière mise à jour',
    tocLabel: 'Sur cette page',
    analysisHeading: 'Les compromis en détail',
    relatedHeading: 'Étapes suivantes',
    faqHeading: 'Questions sur {name}',
    ctaHeading: 'Besoin d’une recommandation de parcours pour votre cas ?',
    ctaBody:
      'Partagez votre calendrier et votre objectif. Route to Abroad vous aidera à choisir le parcours pratique et l’action suivante.',
    waStudyDesk: 'WhatsApp du desk études',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Appeler',
  },
  ar: {
    lastUpdated: 'آخر تحديث',
    tocLabel: 'في هذه الصفحة',
    analysisHeading: 'المقايضات بالتفصيل',
    relatedHeading: 'الخطوات التالية ذات الصلة',
    faqHeading: 'أسئلة عن {name}',
    ctaHeading: 'تحتاج توصية بمسار لحالتك؟',
    ctaBody: 'شارك جدولك الزمني وهدفك. سيساعدك Route to Abroad على اختيار المسار العملي والخطوة التالية.',
    waStudyDesk: 'واتساب مكتب الدراسة',
    stickyWhatsapp: 'واتساب',
    stickyCall: 'اتصال',
  },
  es: {
    lastUpdated: 'Última actualización',
    tocLabel: 'En esta página',
    analysisHeading: 'Los compromisos en detalle',
    relatedHeading: 'Siguientes pasos',
    faqHeading: 'Preguntas sobre {name}',
    ctaHeading: '¿Necesitas una recomendación de ruta para tu caso?',
    ctaBody:
      'Comparte tu calendario y objetivo. Route to Abroad te ayudará a elegir la ruta práctica y la siguiente acción.',
    waStudyDesk: 'WhatsApp del equipo de estudios',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Llamar',
  },
  de: {
    lastUpdated: 'Zuletzt aktualisiert',
    tocLabel: 'Auf dieser Seite',
    analysisHeading: 'Die Abwägungen im Detail',
    relatedHeading: 'Nächste Schritte',
    faqHeading: 'Fragen zu {name}',
    ctaHeading: 'Brauchen Sie eine Routenempfehlung für Ihren Fall?',
    ctaBody:
      'Teilen Sie Zeitplan und Ziel. Route to Abroad hilft Ihnen, die praktische Route und den nächsten Schritt zu wählen.',
    waStudyDesk: 'WhatsApp an das Studien-Desk',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Anrufen',
  },
  ja: {
    lastUpdated: '最終更新',
    tocLabel: 'このページの内容',
    analysisHeading: 'トレードオフの詳細',
    relatedHeading: '関連する次のステップ',
    faqHeading: '{name} についての質問',
    ctaHeading: 'あなたのケースに合うルート提案が必要ですか？',
    ctaBody:
      'スケジュールと目標を共有してください。Route to Abroad が実用的なルートと次の行動を選ぶお手伝いをします。',
    waStudyDesk: '学習デスクに WhatsApp',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: '電話',
  },
  pt: {
    lastUpdated: 'Última atualização',
    tocLabel: 'Nesta página',
    analysisHeading: 'Os trade-offs em detalhe',
    relatedHeading: 'Próximos passos',
    faqHeading: 'Perguntas sobre {name}',
    ctaHeading: 'Precisa de uma recomendação de rota para o seu caso?',
    ctaBody:
      'Compartilhe seu cronograma e objetivo. A Route to Abroad ajudará você a escolher a rota prática e a próxima ação.',
    waStudyDesk: 'WhatsApp para o desk de estudos',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'Ligar',
  },
  hi: {
    lastUpdated: 'अंतिम अद्यतन',
    tocLabel: 'इस पेज पर',
    analysisHeading: 'समझौतों का विस्तार',
    relatedHeading: 'संबंधित अगले कदम',
    faqHeading: '{name} के बारे में पूछे गए प्रश्न',
    ctaHeading: 'अपने मामले के लिए मार्ग की सिफ़ारिश चाहिए?',
    ctaBody:
      'अपनी समय-रेखा और लक्ष्य साझा करें। Route to Abroad व्यावहारिक मार्ग और अगला कदम चुनने में मदद करेगा।',
    waStudyDesk: 'स्टडी डेस्क को WhatsApp करें',
    stickyWhatsapp: 'WhatsApp',
    stickyCall: 'कॉल',
  },
};
