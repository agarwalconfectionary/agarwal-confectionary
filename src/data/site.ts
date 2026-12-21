export const BUSINESS_INFO = {
  name: 'Agarwal Confectionary',
  nameHi: 'अग्रवाल कन्फेक्शनरी',
  address: 'Road Number 9, Sikar Road, Jaipur',
  addressHi: 'रोड नंबर 9, सीकर रोड, जयपुर',
  phones: ['9119298120', '7737444495'],
  primaryPhone: '9119298120',
  gstin: '08BHBPA8096H2Z8',
  instagramHandle: '@agarwal.confectionary',
  instagramUrl: 'https://www.instagram.com/agarwal.confectionary/',
  mapsQueryUrl: 'https://maps.app.goo.gl/ev9ix8wkpYz3fyENA',
  hoursEn: 'Mon – Sat: 12:00 PM – 8:00 PM',
  hoursHi: 'सोमवार – शनिवार: दोपहर 12:00 – रात 8:00',
  priceDisclaimerEn:
    'Note: Prices are subject to change without prior notice. Please confirm the latest rates before placing your order.',
  priceDisclaimerHi:
    'नोट: कीमतें बिना पूर्व सूचना के बदल सकती हैं। कृपया ऑर्डर देने से पहले नवीनतम दरें कन्फर्म कर लें।',
  imageDisclaimerEn:
    'Images shown are for representation purposes only. Actual product packaging and design may vary.',
  imageDisclaimerHi:
    'दिखाई गई इमेज केवल प्रतिनिधित्व (representation) के लिए हैं। वास्तविक उत्पाद और पैकेजिंग अलग हो सकते हैं।',
};

export function getGeneralWhatsAppUrl(lang: 'en' | 'hi'): string {
  const text =
    lang === 'hi'
      ? 'नमस्ते अग्रवाल कन्फेक्शनरी, कृपया आज की होलसेल रेट लिस्ट और उपलब्धता की जानकारी दें।'
      : 'Hello Agarwal Confectionary, please share today’s wholesale rate list and availability.';
  return `https://wa.me/91${BUSINESS_INFO.primaryPhone}?text=${encodeURIComponent(text)}`;
}
