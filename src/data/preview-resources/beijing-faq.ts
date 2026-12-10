import type { Locale } from '../../lib/i18n';

type Faq = { question: string; answer: string };
/** Localized from the three public preview questions. All non-English preview
 * variants fell back to the English FAQ on this new guide. */
const pairs: Record<Exclude<Locale, 'en'>, [string, string][]> = {
  ar: [
    ['كم يومًا أحتاج لزيارة أبرز المواقع التاريخية في بكين؟', 'يكفي يومان إلى ثلاثة أيام لزيارة المدينة المحرّمة، وموتيانيو، ومعبد السماء، والقصر الصيفي، ومنطقة 798 بوتيرة مريحة.'],
    ['هل يمكن دمج مسار بكين في رحلة أطول إلى الصين؟', 'نعم. من المسارات الشائعة للزيارة الأولى مواصلة الرحلة بالقطار السريع إلى شيآن ثم شنغهاي، على مدى نحو 10 إلى 12 يومًا.'],
    ['هل يجب حجز تذاكر هذه المواقع مسبقًا؟', 'تحتاج المدينة المحرّمة إلى حجز مسبق، ولا سيما خلال أسابيع العطلات. احجز عبر الإنترنت عند طرح التذاكر. وتصبح زيارة موتيانيو والقصر الصيفي أسهل إذا رتبت المواصلات في اليوم السابق أيضًا.'],
  ],
  de: [
    ['Wie viele Tage sollte ich für die wichtigsten historischen Orte Pekings einplanen?', 'Zwei bis drei Tage reichen für die Verbotene Stadt, Mutianyu, den Himmelstempel, den Sommerpalast und das Kunstviertel 798 in einem angenehmen Tempo.'],
    ['Lässt sich diese Peking-Route in eine längere China-Reise einbauen?', 'Ja. Eine typische erste Reise führt mit dem Schnellzug weiter nach Xi’an und anschließend nach Shanghai und dauert insgesamt etwa 10 bis 12 Tage.'],
    ['Muss ich die Eintrittskarten im Voraus buchen?', 'Für die Verbotene Stadt ist das besonders in Ferienwochen nötig. Buchen Sie online, sobald die Karten freigeschaltet werden. Mutianyu und der Sommerpalast sind leichter zu besuchen, wenn Sie auch die Anfahrt am Vortag planen.'],
  ],
  es: [
    ['¿Cuántos días conviene reservar para los principales sitios históricos de Pekín?', 'Entre dos y tres días bastan para visitar la Ciudad Prohibida, Mutianyu, el Templo del Cielo, el Palacio de Verano y el distrito 798 a un ritmo cómodo.'],
    ['¿Se puede incluir esta ruta por Pekín en un viaje más largo por China?', 'Sí. Un primer itinerario habitual continúa en tren de alta velocidad hacia Xi’an y después hacia Shanghái, con una duración total aproximada de 10 a 12 días.'],
    ['¿Es necesario reservar las entradas con antelación?', 'Para la Ciudad Prohibida sí, especialmente en semanas festivas. Reserva por internet cuando se pongan a la venta las entradas. Mutianyu y el Palacio de Verano son más fáciles de visitar si también organizas el traslado el día anterior.'],
  ],
  fr: [
    ['Combien de jours prévoir pour les principaux sites historiques de Pékin ?', 'Deux à trois jours permettent de visiter la Cité interdite, Mutianyu, le temple du Ciel, le Palais d’Été et le quartier 798 à un rythme agréable.'],
    ['Cet itinéraire à Pékin peut-il s’inscrire dans un voyage plus long en Chine ?', 'Oui. Pour un premier voyage, on poursuit souvent en train à grande vitesse vers Xi’an, puis Shanghai, sur environ 10 à 12 jours au total.'],
    ['Faut-il réserver les billets à l’avance ?', 'Oui pour la Cité interdite, surtout pendant les semaines de vacances. Réservez en ligne dès l’ouverture de la vente. Mutianyu et le Palais d’Été sont plus faciles à visiter si vous prévoyez également le trajet la veille.'],
  ],
  hi: [
    ['बीजिंग के मुख्य ऐतिहासिक स्थलों के लिए कितने दिन रखें?', 'आराम से घूमने के लिए फ़ॉरबिडन सिटी, मुतियान्यू, टेंपल ऑफ़ हेवन, समर पैलेस और 798 कला क्षेत्र के लिए दो से तीन दिन रखें।'],
    ['क्या बीजिंग का यह मार्ग चीन की लंबी यात्रा में शामिल हो सकता है?', 'हाँ। पहली यात्रा का एक आम कार्यक्रम बीजिंग से तेज़ रफ़्तार ट्रेन से शीआन और फिर शंघाई जाता है। पूरी यात्रा में लगभग 10 से 12 दिन लगते हैं।'],
    ['क्या इन स्थलों के टिकट पहले से लेने पड़ते हैं?', 'फ़ॉरबिडन सिटी के लिए पहले से टिकट लें, ख़ासकर छुट्टियों के हफ़्तों में। बिक्री शुरू होते ही ऑनलाइन बुक करें। मुतियान्यू और समर पैलेस तक आने-जाने की व्यवस्था भी एक दिन पहले कर लें, ताकि यात्रा आसान रहे।'],
  ],
  ja: [
    ['北京の主要な史跡を巡るには何日必要ですか？', '故宮、慕田峪、天壇、頤和園、798芸術区を無理なく巡るには、2～3日が目安です。'],
    ['この北京のコースは、中国を周遊する旅に組み込めますか？', 'はい。初めての旅行では、北京から高速鉄道で西安へ行き、その後上海へ向かう10～12日ほどのコースが一般的です。'],
    ['チケットは事前に予約する必要がありますか？', '故宮は、特に連休の時期には事前予約が必要です。チケットの販売開始後にオンラインで予約してください。慕田峪と頤和園も、前日に移動手段を手配しておくとスムーズです。'],
  ],
  pt: [
    ['Quantos dias devo reservar para os principais locais históricos de Pequim?', 'Dois a três dias permitem visitar a Cidade Proibida, Mutianyu, o Templo do Céu, o Palácio de Verão e o distrito 798 num ritmo confortável.'],
    ['Este roteiro de Pequim pode fazer parte de uma viagem mais longa pela China?', 'Sim. Um roteiro comum para a primeira visita segue de trem de alta velocidade para Xi’an e depois para Xangai, em cerca de 10 a 12 dias no total.'],
    ['É necessário reservar ingressos com antecedência?', 'Na Cidade Proibida, sim, principalmente em semanas de feriado. Reserve pela internet assim que os ingressos forem liberados. Para Mutianyu e o Palácio de Verão, organize também o deslocamento no dia anterior para facilitar a visita.'],
  ],
  zh: [
    ['参观北京主要历史景点需要安排几天？', '安排两到三天，就可以较从容地参观故宫、慕田峪长城、天坛、颐和园和798艺术区。'],
    ['可以把这条北京路线放进更长的中国行程吗？', '可以。常见的首次行程是从北京乘高铁前往西安，再到上海，全程约10至12天。'],
    ['这些景点需要提前订票吗？', '故宫需要提前订票，节假日期间尤其如此。门票放出后可在网上预约。游览慕田峪和颐和园，最好也提前一天安排交通。'],
  ],
};
export function beijingFaq(locale: Exclude<Locale, 'en'>): Faq[] {
  return pairs[locale].map(([question, answer]) => ({ question, answer }));
}
