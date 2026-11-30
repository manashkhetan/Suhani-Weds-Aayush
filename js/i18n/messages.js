/**
 * Message catalogue for the v1 page: interface copy plus keys derived from the shared content,
 * so names, dates and lineage are written once (in /content) and reused here.
 * Shape: { 'key': { en: '…', hi: '…' } }
 */
import { couple, wedding } from '../../content/site.js';
import { family } from '../../content/family.js';

const join = (a, b, sep) => ({ en: `${a.en}${sep}${b.en}`, hi: `${a.hi}${sep}${b.hi}` });

export const messages = {
  'page.title': {
    en: 'Suhani & Aayush | Royal Rajasthani Wedding Invitation',
    hi: 'सुहानी एवं आयुष | शाही विवाह निमंत्रण',
  },

  /* Navigation */
  'nav.invitation': { en: 'Invitation', hi: 'शुभ निमंत्रण' },
  'nav.celebrations': { en: 'Celebrations', hi: 'उत्सव शृंखला' },
  'nav.family': { en: 'Family Details', hi: 'परिवार परिचय' },
  'nav.label': { en: 'Main navigation', hi: 'मुख्य नेविगेशन' },
  'nav.menu': { en: 'Open section menu', hi: 'अनुभाग मेनू खोलें' },
  'nav.menuClose': { en: 'Close section menu', hi: 'अनुभाग मेनू बंद करें' },
  'nav.home': { en: 'Suhani & Aayush, back to top', hi: 'सुहानी एवं आयुष, ऊपर जाएँ' },
  'lang.toggle': { en: 'हिन्दी', hi: 'English' },
  'lang.togglePrefix': { en: 'Switch language:', hi: 'भाषा बदलें:' },
  'nav.backToTop': { en: 'Back to top', hi: 'ऊपर जाएँ' },
  'skip': { en: 'Skip to invitation content', hi: 'निमंत्रण सामग्री पर जाएँ' },

  /* Hero */
  'hero.title': { en: `${couple.names.en.bride} & ${couple.names.en.groom}`, hi: `${couple.names.hi.bride} एवं ${couple.names.hi.groom}` },
  'hero.brideRole': { en: 'The Bride', hi: 'वधु' },
  'hero.groomRole': { en: 'The Groom', hi: 'वर' },
  'hero.bride': { en: couple.names.en.bride, hi: couple.names.hi.bride },
  'hero.groom': { en: couple.names.en.groom, hi: couple.names.hi.groom },
  'hero.brideBadge': couple.bride.badge,
  'hero.brideParents': couple.bride.parents,
  'hero.brideGrandparents': couple.bride.grandparents,
  'hero.groomBadge': couple.groom.badge,
  'hero.groomParents': couple.groom.parents,
  'hero.groomGrandparents': couple.groom.grandparents,
  'hero.date': wedding.date,
  'hero.place': join(wedding.venue, wedding.city, ' · '),
  'hero.cta': { en: 'Discover our celebration', hi: 'शुभ विवाह उत्सव दर्शन' },
  'hero.emblemAlt': { en: 'Lord Ganesha golden devotional emblem', hi: 'भगवान श्री गणेश का स्वर्णिम प्रतीक' },
  'hero.lineageLabel': { en: 'Families of the bride and groom', hi: 'वर एवं वधु पक्ष' },

  /* Invitation */
  'invitation.eyebrow': { en: 'A sacred invitation', hi: 'पावन निमंत्रण' },
  'invitation.title1': { en: 'A celebration woven', hi: 'स्नेह और परंपरा से सजी' },
  'invitation.title2': { en: 'with love.', hi: 'एक पावन शुरुआत।' },
  'invitation.lead': {
    en: 'With hearts full of joy and families full of blessings, we invite you to celebrate the beautiful beginning of Suhani and Aayush’s forever, surrounded by colour, music and the warmth of those we love.',
    hi: 'हृदय में असीम आनंद और परिजनों के शुभाशीष के साथ, हम आपको सुहानी और आयुष के मंगल परिणय उत्सव में सादर आमंत्रित करते हैं, जहाँ परंपरा, संगीत और अपनों का स्नेह इस शुभ बेला को अविस्मरणीय बनाएगा।',
  },
  'invitation.familyLink': { en: 'Meet our family & well-wishers', hi: 'परिवार एवं स्नेहीजनों से मिलें' },

  /* Countdown */
  'countdown.eyebrow': { en: 'The royal day awaits', hi: 'शुभ विवाह वेला की प्रतीक्षा' },
  'countdown.label': { en: 'Time remaining until the wedding day', hi: 'विवाह दिवस तक शेष समय' },
  'countdown.days': { en: 'Days', hi: 'दिन' },
  'countdown.hours': { en: 'Hours', hi: 'घंटे' },
  'countdown.minutes': { en: 'Minutes', hi: 'मिनट' },
  'countdown.seconds': { en: 'Seconds', hi: 'सेकंड' },
  'countdown.today': {
    en: 'Today is the day! Join us in blessing Suhani & Aayush.',
    hi: 'आज वह शुभ दिन है! सुहानी एवं आयुष को अपना आशीर्वाद दें।',
  },
  'countdown.after': {
    en: 'Suhani & Aayush are now happily married. Thank you for your blessings.',
    hi: 'सुहानी एवं आयुष परिणय सूत्र में बंध गए हैं। आपके स्नेह और आशीर्वाद के लिए हार्दिक आभार।',
  },

  /* Celebrations */
  'celebrations.eyebrow': { en: 'Ceremonies & Festivities', hi: 'मांगलिक उत्सव एवं रस्में' },
  'celebrations.title': { en: 'The wedding festivities', hi: 'शुभ विवाह उत्सव शृंखला' },
  'celebrations.lead': {
    en: 'Nine cherished moments. One unforgettable celebration.',
    hi: 'नौ पावन अवसर, एक अविस्मरणीय परिणय उत्सव।',
  },
  'schedule.rail': { en: 'Jump to a day', hi: 'दिन चुनें' },
  'schedule.prev': { en: 'Previous ceremony on this day', hi: 'इस दिन की पिछली रस्म' },
  'schedule.next': { en: 'Next ceremony on this day', hi: 'इस दिन की अगली रस्म' },
  'schedule.onDay': { en: 'Ceremonies on', hi: 'रस्में:' },
  'schedule.one': { en: '1 ceremony', hi: '1 रस्म' },
  'schedule.many': { en: '{n} ceremonies', hi: '{n} रस्में' },
  'when.today': { en: 'Today', hi: 'आज' },
  'when.tomorrow': { en: 'Tomorrow', hi: 'कल' },
  'when.inDays': { en: 'In {n} days', hi: '{n} दिन बाद' },
  'when.past': { en: 'Celebrated', hi: 'संपन्न' },
  'ceremony.date': { en: 'Date', hi: 'दिनांक' },
  'ceremony.time': { en: 'Time', hi: 'समय' },
  'ceremony.venue': { en: 'Venue', hi: 'स्थान' },
  'ceremony.map': { en: 'View venue location', hi: 'स्थान का नक्शा देखें' },
  'ceremony.mapHint': { en: '(opens Google Maps in a new tab)', hi: '(नए टैब में गूगल मैप्स खुलेगा)' },

  /* Family */
  'family.eyebrow': family.eyebrow,
  'family.title': family.heading,
  'family.call': { en: 'Call', hi: 'कॉल करें' },

  /* Footer & music */
  'footer.names': {
    en: `${couple.fullNames.en.bride} · ${couple.fullNames.en.groom}`,
    hi: `${couple.fullNames.hi.bride} · ${couple.fullNames.hi.groom}`,
  },
  'footer.meta': join(wedding.shortDate, wedding.city, ' · '),
  'footer.date': wedding.shortDate,
  'footer.city': wedding.city,
  'footer.calendar': { en: 'Add all ceremonies to your calendar', hi: 'सभी रस्में कैलेंडर में जोड़ें' },
  'motion.label': { en: 'Animations', hi: 'एनिमेशन' },
  'motion.on': { en: 'On', hi: 'चालू' },
  'motion.off': { en: 'Off', hi: 'बंद' },
  'music.play': { en: 'Play wedding music', hi: 'विवाह संगीत बजाएं' },
  'music.pause': { en: 'Pause wedding music', hi: 'विवाह संगीत रोकें' },
};
