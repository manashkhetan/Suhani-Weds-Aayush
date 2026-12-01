/**
 * Interface copy: every label, heading and sentence that is not a fact.
 * Keys are used in HTML as data-t="key" (text) or data-t-attr="attr:key" (attributes).
 * Facts are pulled in from site.js so names and dates are written only once.
 * Shape: { key: { en, hi } }. "{n}" is replaced at runtime.
 */
import { couple, wedding } from './site.js';

const both = (fn) => ({ en: fn('en'), hi: fn('hi') });

export const copy = {
  'meta.title': {
    en: 'Suhani & Aayush · Wedding Invitation · 12 December 2026',
    hi: 'सुहानी एवं आयुष · विवाह निमंत्रण · 12 दिसंबर 2026',
  },
  'skip': { en: 'Skip to the invitation', hi: 'सीधे निमंत्रण पर जाएँ' },

  /* Header */
  'nav.label': { en: 'Sections', hi: 'अनुभाग' },
  'nav.home': { en: 'Suhani & Aayush, back to the top', hi: 'सुहानी एवं आयुष, सबसे ऊपर जाएँ' },
  'nav.invitation': { en: 'Invitation', hi: 'निमंत्रण' },
  'nav.ceremonies': { en: 'Ceremonies', hi: 'रस्में' },
  'nav.family': { en: 'Family', hi: 'परिवार' },
  'nav.open': { en: 'Open menu', hi: 'मेनू खोलें' },
  'nav.close': { en: 'Close menu', hi: 'मेनू बंद करें' },
  'lang.other': { en: 'हिन्दी', hi: 'English' },
  'lang.label': { en: 'हिन्दी में पढ़ें · Read in Hindi', hi: 'Read in English · अंग्रेज़ी में पढ़ें' },

  /* Hero */
  'hero.heading': both((l) => `${couple.bride.name[l]} ${l === 'hi' ? 'एवं' : '&'} ${couple.groom.name[l]}`),
  'hero.emblemAlt': { en: 'Golden figure of Lord Ganesha', hi: 'भगवान श्री गणेश की स्वर्णिम प्रतिमा' },
  'hero.families': { en: 'The bride and the groom', hi: 'वधु एवं वर' },
  'hero.bride': { en: 'The bride', hi: 'वधु' },
  'hero.groom': { en: 'The groom', hi: 'वर' },
  'hero.brideName': couple.bride.name,
  'hero.groomName': couple.groom.name,
  'hero.brideParents': couple.bride.parents,
  'hero.brideGrandparents': couple.bride.grandparents,
  'hero.groomParents': couple.groom.parents,
  'hero.groomGrandparents': couple.groom.grandparents,
  'hero.date': wedding.date,
  'hero.venue': both((l) => `${wedding.venue[l]} · ${wedding.city[l]}`),
  'hero.cta': { en: 'Read the invitation', hi: 'निमंत्रण पढ़ें' },

  /* Invitation */
  'invite.kicker': { en: 'You are invited', hi: 'सादर आमंत्रण' },
  'invite.title': { en: 'Come and celebrate with us', hi: 'इस खुशी में शामिल होइए' },
  'invite.body': {
    en: 'Our families are coming together in Jhunjhunu for a week of prayers, music and old traditions, ending with the wedding of Suhani and Aayush. It would mean a great deal to have you there.',
    hi: 'प्रार्थना, संगीत और पुरानी परंपराओं से भरे एक सप्ताह के लिए हमारे परिवार झुंझुनू में एकत्र हो रहे हैं, जिसका समापन सुहानी और आयुष के विवाह से होगा। आपकी उपस्थिति हमारे लिए बहुत मायने रखेगी।',
  },
  'invite.blessing': {
    en: 'With the blessings of Lord Ganesha and our elders',
    hi: 'श्री गणेश जी एवं बड़ों के आशीर्वाद से',
  },
  'invite.toCeremonies': { en: 'See the ceremonies', hi: 'रस्में देखें' },

  /* Countdown */
  'count.title': { en: 'Until the wedding day', hi: 'विवाह दिवस में शेष' },
  'count.days': { en: 'Days', hi: 'दिन' },
  'count.hours': { en: 'Hours', hi: 'घंटे' },
  'count.minutes': { en: 'Minutes', hi: 'मिनट' },
  'count.seconds': { en: 'Seconds', hi: 'सेकंड' },
  'count.summary': { en: '{n} days to go', hi: 'अभी {n} दिन शेष' },
  'count.today': { en: 'The wedding is today. Thank you for being part of it.', hi: 'आज विवाह का दिन है। इसमें शामिल होने के लिए धन्यवाद।' },
  'count.after': { en: 'Suhani and Aayush are married. Thank you for your blessings.', hi: 'सुहानी और आयुष विवाह-बंधन में बंध गए हैं। आपके आशीर्वाद के लिए धन्यवाद।' },

  /* Ceremonies */
  'cer.kicker': { en: '6 to 12 December', hi: '6 से 12 दिसंबर' },
  'cer.title': { en: 'Nine ceremonies, five days', hi: 'नौ रस्में, पाँच दिन' },
  'cer.lead': {
    en: 'Each day has its own colour. Keep scrolling and every ceremony of the day slides past, one after another, before the next day begins.',
    hi: 'हर दिन का अपना रंग है। बस स्क्रॉल करते रहिए, अगले दिन से पहले उस दिन की हर रस्म एक-एक कर सामने आएगी।',
  },
  'cer.noscript': {
    en: 'The ceremony schedule needs JavaScript. In short: 6 December Ganesh Sthapana; 8 December Mangal Paath; 10 December Mehendi; 11 December Engagement and Sangeet; 12 December Mayra, Haldi, Baraat and the Wedding.',
    hi: 'रस्मों की सूची के लिए JavaScript आवश्यक है। संक्षेप में: 6 दिसंबर गणेश स्थापना; 8 दिसंबर मंगल पाठ; 10 दिसंबर मेहंदी; 11 दिसंबर सगाई व संगीत; 12 दिसंबर मायरा, हल्दी, बारात और विवाह।',
  },
  'rail.label': { en: 'Choose a day', hi: 'दिन चुनें' },
  'day.one': { en: '1 ceremony', hi: '1 रस्म' },
  'day.many': { en: '{n} ceremonies', hi: '{n} रस्में' },
  'day.region': { en: 'Ceremonies on {n}', hi: '{n} की रस्में' },
  'day.prev': { en: 'Previous ceremony', hi: 'पिछली रस्म' },
  'day.next': { en: 'Next ceremony', hi: 'अगली रस्म' },
  'day.position': { en: '{n}', hi: '{n}' },
  'when.today': { en: 'Today', hi: 'आज' },
  'when.tomorrow': { en: 'Tomorrow', hi: 'कल' },
  'when.inDays': { en: 'In {n} days', hi: '{n} दिन में' },
  'when.past': { en: 'Celebrated', hi: 'संपन्न' },
  'card.time': { en: 'Time', hi: 'समय' },
  'card.venue': { en: 'Venue', hi: 'स्थान' },
  'card.map': { en: 'Directions', hi: 'रास्ता देखें' },
  'card.mapHint': { en: 'to {n}, opens Google Maps', hi: '{n} तक, गूगल मैप्स में खुलेगा' },

  /* Family */
  'fam.kicker': { en: 'With love from', hi: 'स्नेह सहित' },
  'fam.title': { en: 'Our families', hi: 'हमारा परिवार' },
  'fam.lead': {
    en: 'For directions, timings or anything else, please call any of us.',
    hi: 'रास्ते, समय या किसी भी जानकारी के लिए हममें से किसी को भी फ़ोन करें।',
  },
  'fam.call': { en: 'Call {n}', hi: '{n} को फ़ोन करें' },
  'fam.noscript': {
    en: 'The family list needs JavaScript. For anything, call Sanjay Kumar Khetan on 9461248831.',
    hi: 'परिवार सूची के लिए JavaScript आवश्यक है। किसी भी जानकारी के लिए श्री संजय कुमार खेतान को 9461248831 पर फ़ोन करें।',
  },

  /* Footer */
  'foot.names': both((l) => `${couple.bride.fullName[l]} · ${couple.groom.fullName[l]}`),
  'foot.date': wedding.shortDate,
  'foot.city': wedding.city,
  'foot.top': { en: 'Back to the top', hi: 'सबसे ऊपर जाएँ' },
  'foot.settings': { en: 'Page settings', hi: 'पेज सेटिंग' },
  'motion.label': { en: 'Animations', hi: 'एनिमेशन' },

  /* Music */
  'music.play': { en: 'Play music', hi: 'संगीत चलाएँ' },
  'music.pause': { en: 'Pause music', hi: 'संगीत रोकें' },
};
