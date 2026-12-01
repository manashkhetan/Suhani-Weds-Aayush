/**
 * The nine ceremonies, in the order they happen.
 *
 * Fixed facts: id, day, startsAt, map, name, title, date, time, venue.
 * Wording: kind (the small label), line (one-line summary), about (the paragraph), alt.
 * `startsAt` is null when the time is not fixed (evening, or the muhurat).
 */
import { MAPS } from './site.js';

const KHETAN_HOME = { en: 'Khetan Home, Jhunjhunu', hi: 'खेतान निवास, झुंझुनू' };
const AGARSEN_BHAWAN = { en: 'Agarsen Bhawan, Jhunjhunu', hi: 'अग्रसेन भवन, झुंझुनू' };

export const ceremonies = [
  {
    id: 'ganesh-pooja',
    day: '2026-12-06',
    startsAt: '2026-12-06T10:15:00+05:30',
    map: MAPS.khetanHome,
    venue: KHETAN_HOME,
    name: { en: 'Ganesh Sthapana', hi: 'गणेश स्थापना' },
    title: { en: 'Shree Ganesh Sthapana & Pooja', hi: 'श्री गणेश स्थापना एवं पूजन' },
    date: { en: 'Sunday, 06 December 2026', hi: 'रविवार, 06 दिसंबर 2026' },
    time: { en: 'Morning 10:15 AM onwards', hi: 'प्रातः 10:15 बजे से' },
    kind: { en: 'The first prayer', hi: 'प्रथम पूजन' },
    line: { en: 'Every good beginning starts with Ganesha', hi: 'हर शुभ कार्य का आरंभ, श्री गणेश के नाम' },
    about: {
      en: 'We open the celebrations at home by seating Lord Ganesha, the remover of obstacles, with Vedic prayers and an offering of modak, and ask his blessing for every day that follows.',
      hi: 'उत्सव का शुभारंभ घर पर विघ्नहर्ता श्री गणेश जी की स्थापना से होगा। वैदिक मंत्रों और मोदक के भोग के साथ हम आने वाले हर मंगल दिन के लिए उनका आशीर्वाद माँगेंगे।',
    },
    alt: { en: 'Bride, groom, and pandit facing Lord Ganesha on his throne during the Sthapana pooja in a Shekhawati haveli courtyard', hi: 'शेखावाटी हवेली के आँगन में स्थापना पूजन के दौरान श्री गणेश के समक्ष विराजमान वर-वधू और पंडितजी' },
  },
  {
    id: 'mangal-paath',
    day: '2026-12-08',
    startsAt: '2026-12-08T14:00:00+05:30',
    map: MAPS.khetanHome,
    venue: KHETAN_HOME,
    name: { en: 'Mangal Paath', hi: 'मंगल पाठ' },
    title: { en: 'Shri Chavo Sati Dadi Ji Mangal Paath', hi: 'श्री चावो सती दादी जी मंगल पाठ' },
    date: { en: 'Tuesday, 08 December 2026', hi: 'मंगलवार, 08 दिसंबर 2026' },
    time: { en: 'Afternoon 02:00 PM onwards', hi: 'दोपहर 02:00 बजे से' },
    kind: { en: 'Family devotion', hi: 'कुल आराधना' },
    line: { en: 'Hymns for the family’s own guardian, Dadi Ji', hi: 'कुलदेवी दादी जी का गुणगान' },
    about: {
      en: 'An afternoon of bhajans and the Mangal Paath in honour of Shri Chavo Sati Dadi Ji, the family’s guardian, as everyone gathers to sing her praises and bless the couple.',
      hi: 'श्री चावो सती दादी जी के सम्मान में मंगल पाठ और भजनों की एक पावन दोपहर, जिसमें पूरा परिवार दादी जी का गुणगान कर वर-वधू को आशीर्वाद देगा।',
    },
    alt: { en: 'Silver shrine of Shri Chavo Sati Dadi Ji in a sandstone haveli hall with family reading the Mangal Paath', hi: 'हवेली सभागार में श्री चावो सती दादी जी का चाँदी का दरबार और मंगल पाठ करतीं परिवार की महिलाएँ' },
  },
  {
    id: 'mehendi',
    day: '2026-12-10',
    startsAt: null,
    map: MAPS.khetanHome,
    venue: KHETAN_HOME,
    name: { en: 'Mehendi', hi: 'मेहंदी' },
    title: { en: 'Mehendi Ki Raat', hi: 'मेहंदी की रात' },
    date: { en: 'Thursday, 10 December 2026', hi: 'गुरुवार, 10 दिसंबर 2026' },
    time: { en: 'Evening onwards', hi: 'सायंकाल से' },
    kind: { en: 'Henna & folk songs', hi: 'हिना और लोकगीत' },
    line: { en: 'An evening of henna, dholak and stories', hi: 'मेहंदी, ढोलक और किस्सों की शाम' },
    about: {
      en: 'Hands are painted with fresh henna while the dholak keeps time and the old folk songs come out. The deeper the colour, the saying goes, the deeper the love.',
      hi: 'ढोलक की थाप और पुराने लोकगीतों के बीच हथेलियों पर ताज़ी मेहंदी रचेगी। कहते हैं, मेहंदी का रंग जितना गहरा, प्रेम उतना ही गहरा।',
    },
    alt: { en: 'Bride in emerald bandhani getting mehendi applied in a lantern-lit haveli courtyard with family singing and playing dholak', hi: 'रोशन हवेली आँगन में ढोलक और गीतों के बीच मेहंदी लगवाती वधू एवं परिजन' },
  },
  {
    id: 'engagement',
    day: '2026-12-11',
    startsAt: '2026-12-11T18:00:00+05:30',
    map: MAPS.agarsenBhawan,
    venue: AGARSEN_BHAWAN,
    name: { en: 'Engagement', hi: 'सगाई' },
    title: { en: 'The Royal Engagement (Sagai)', hi: 'शुभ सगाई एवं मुद्रिका रस्म' },
    date: { en: 'Friday, 11 December 2026', hi: 'शुक्रवार, 11 दिसंबर 2026' },
    time: { en: 'Evening 06:00 PM onwards', hi: 'सायं 06:00 बजे से' },
    kind: { en: 'The promise', hi: 'वचन' },
    line: { en: 'Two rings, two families, one promise', hi: 'दो अंगूठियाँ, दो परिवार, एक वचन' },
    about: {
      en: 'Suhani and Aayush exchange rings before both families, a quiet promise made in front of everyone they love, and the moment the two households become one.',
      hi: 'दोनों परिवारों की उपस्थिति में सुहानी और आयुष एक-दूसरे को अंगूठी पहनाएँगे। अपनों के सामने लिया गया यह वचन दो घरों को एक कर देगा।',
    },
    alt: { en: 'Bride and groom exchanging engagement rings in a candlelit Shekhawati palace courtyard surrounded by applauding family', hi: 'रोशन शेखावाटी महल के आँगन में परिवार की तालियों के बीच सगाई की अंगूठी पहनाते वर-वधू' },
  },
  {
    id: 'sangeet',
    day: '2026-12-11',
    startsAt: '2026-12-11T19:00:00+05:30',
    map: MAPS.agarsenBhawan,
    venue: AGARSEN_BHAWAN,
    name: { en: 'Sangeet', hi: 'संगीत' },
    title: { en: 'Sangeet Sandhya', hi: 'संगीत संध्या' },
    date: { en: 'Friday, 11 December 2026', hi: 'शुक्रवार, 11 दिसंबर 2026' },
    time: { en: 'Night 07:00 PM onwards', hi: 'रात्रि 07:00 बजे से' },
    kind: { en: 'Music & dance', hi: 'संगीत एवं नृत्य' },
    line: { en: 'Both families take the stage', hi: 'दोनों परिवार, एक मंच' },
    about: {
      en: 'Straight after the engagement the music starts: performances from both families, Rajasthani folk dances and a dance floor that stays open late. Come ready to join in.',
      hi: 'सगाई के ठीक बाद संगीत का दौर शुरू होगा: दोनों परिवारों की प्रस्तुतियाँ, राजस्थानी लोकनृत्य और देर रात तक खुला डांस फ़्लोर। आप भी थिरकने के लिए तैयार रहें।',
    },
    alt: { en: 'Bride and groom dancing with family and live folk musicians in an illuminated Rajasthani palace courtyard', hi: 'जगमगाते महल के आँगन में परिवार और लोक संगीतकारों के साथ नृत्य करते वर-वधू' },
  },
  {
    id: 'mayra',
    day: '2026-12-12',
    startsAt: '2026-12-12T10:30:00+05:30',
    map: MAPS.agarsenBhawan,
    venue: AGARSEN_BHAWAN,
    name: { en: 'Mayra', hi: 'मायरा' },
    title: { en: 'Shubh Mayra (Bhaat)', hi: 'शुभ मायरा (भात) रस्म' },
    date: { en: 'Saturday, 12 December 2026', hi: 'शनिवार, 12 दिसंबर 2026' },
    time: { en: 'Morning 10:30 AM onwards', hi: 'प्रातः 10:30 बजे से' },
    kind: { en: 'The maternal family', hi: 'ननिहाल की रस्म' },
    line: { en: 'Gifts and a chunri from the bride’s maternal family', hi: 'ननिहाल से चुनरी और शगुन' },
    about: {
      en: 'The bride’s maternal family arrives with the Mayra: a chunri for her shoulders, gifts for the household and their blessings, one of Rajasthan’s most loved wedding traditions.',
      hi: 'वधु का ननिहाल मायरा लेकर आएगा: लाडली के लिए चुनरी, परिवार के लिए उपहार और ढेरों आशीर्वाद। यह राजस्थान की सबसे प्रिय विवाह परंपराओं में से एक है।',
    },
    alt: { en: 'Maternal uncle and family arriving in a sunlit haveli courtyard with chunri and shagun platters', hi: 'धूप से सजे हवेली के आँगन में चुनरी और शगुन की थालियाँ लेकर आते मामाजी एवं परिजन' },
  },
  {
    id: 'haldi',
    day: '2026-12-12',
    startsAt: '2026-12-12T11:30:00+05:30',
    map: MAPS.agarsenBhawan,
    venue: AGARSEN_BHAWAN,
    name: { en: 'Haldi', hi: 'हल्दी' },
    title: { en: 'Haldi Rasam', hi: 'हल्दी की रस्म' },
    date: { en: 'Saturday, 12 December 2026', hi: 'शनिवार, 12 दिसंबर 2026' },
    time: { en: 'Morning 11:30 AM onwards', hi: 'प्रातः 11:30 बजे से' },
    kind: { en: 'Turmeric blessing', hi: 'हल्दी का लेप' },
    line: { en: 'Marigolds, laughter and a lot of yellow', hi: 'गेंदे के फूल, ठहाके और पीला रंग' },
    about: {
      en: 'Family and friends take turns to apply turmeric paste for luck and a bridal glow. Expect marigold petals, songs, laughter and, almost certainly, some yellow on your clothes.',
      hi: 'परिवार और मित्र बारी-बारी से शुभता और निखार के लिए हल्दी का उबटन लगाएँगे। गेंदे की पंखुड़ियाँ, गीत, ठहाके और कपड़ों पर थोड़ा-सा पीला रंग, सब तय है।',
    },
    alt: { en: 'Smiling bride in yellow with mogra floral jewellery as family applies haldi and showers marigold petals in sunlit courtyard', hi: 'धूप से सजे आँगन में फूलों की वर्षा के बीच हल्दी की रस्म मनाती वधू और परिवारजन' },
  },
  {
    id: 'baraat',
    day: '2026-12-12',
    startsAt: null,
    map: MAPS.agarsenBhawan,
    venue: AGARSEN_BHAWAN,
    name: { en: 'Baraat Swagat', hi: 'बारात स्वागत' },
    title: { en: 'Shahi Baraat Swagat', hi: 'शाही बारात स्वागत एवं तोरण' },
    date: { en: 'Saturday, 12 December 2026', hi: 'शनिवार, 12 दिसंबर 2026' },
    time: { en: 'Evening onwards', hi: 'सायंकाल से' },
    kind: { en: 'The welcome', hi: 'अगवानी' },
    line: { en: 'The groom arrives in procession', hi: 'दूल्हे राजा की शाही सवारी' },
    about: {
      en: 'Aayush arrives on a decorated ghodi with the band and the baraat dancing ahead. He is met with rose petals, strikes the toran at the door, and the two families greet each other in the Milni.',
      hi: 'सजी घोड़ी पर सवार आयुष के आगे बैंड-बाजे पर नाचते बाराती होंगे। गुलाब की पंखुड़ियों से स्वागत, द्वार पर तोरण की रस्म और फिर दोनों परिवारों की मिलनी।',
    },
    alt: { en: 'Groom on a decorated white Marwari horse welcomed with aarti and rose petals at the torch-lit haveli gate', hi: 'मशालों की रोशनी में सजे हवेली द्वार पर घोड़ी सवार दूल्हे की आरती और पुष्पवर्षा से अगवानी' },
  },
  {
    id: 'wedding',
    day: '2026-12-12',
    startsAt: null,
    map: MAPS.agarsenBhawan,
    venue: AGARSEN_BHAWAN,
    name: { en: 'The Wedding', hi: 'शुभ विवाह' },
    title: { en: 'Shubh Vivaah (Saat Pheras)', hi: 'शुभ विवाह एवं पावन सप्तपदी' },
    date: { en: 'Saturday, 12 December 2026', hi: 'शनिवार, 12 दिसंबर 2026' },
    time: { en: 'Auspicious muhurat · Night', hi: 'शुभ लग्न वेला (रात्रि)' },
    kind: { en: 'The marriage', hi: 'परिणय' },
    line: { en: 'Seven rounds of the sacred fire, seven vows', hi: 'अग्नि के सात फेरे, सात वचन' },
    about: {
      en: 'Under the mandap, with the sacred fire as witness, Suhani and Aayush walk the seven pheras and make their seven vows. This is the moment everything else has been leading to.',
      hi: 'मंडप में पवित्र अग्नि को साक्षी मानकर सुहानी और आयुष सात फेरे लेंगे और सात वचन निभाने का संकल्प करेंगे। यही वह क्षण है जिसकी ओर हर रस्म हमें ले आई है।',
    },
    alt: { en: 'Bride and groom seated before the sacred fire beneath a mogra-and-rose mandap, surrounded by the pandit and family', hi: 'मोगरा और गुलाबों से सजे मंडप में पवित्र अग्नि के समक्ष विराजमान वर-वधू, पंडितजी और परिवारजन' },
  },
].map((c) => ({
  ...c,
  image: { small: `images/ceremonies/${c.id}-480.webp`, large: `images/ceremonies/${c.id}-896.webp` },
}));

/** The distinct days, in order. */
export const days = [...new Set(ceremonies.map((c) => c.day))];
