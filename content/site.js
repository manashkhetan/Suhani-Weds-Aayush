/**
 * Site-wide wedding facts. Single source of truth shared by every version of the site.
 * Every human-readable value is bilingual: { en, hi }.
 */

export const SITE_URL = 'https://manashkhetan.github.io/Suhani-Weds-Aayush/';

/** Start of the wedding day in IST; drives every countdown. */
export const WEDDING_DAY_ISO = '2026-12-12T00:00:00+05:30';

export const MAPS = {
  khetanHome: 'https://maps.app.goo.gl/3Qpw6zP7Wb7Zi5eU6',
  agarsenBhawan: 'https://maps.app.goo.gl/N4aKyTfUwJiYLvmE7',
};

export const couple = {
  monogram: { first: 'S', second: 'A' },
  names: {
    en: { bride: 'Suhani', groom: 'Aayush' },
    hi: { bride: 'सुहानी', groom: 'आयुष' },
  },
  fullNames: {
    en: { bride: 'Suhani Khetan', groom: 'Aayush Agarwal' },
    hi: { bride: 'सुहानी खेतान', groom: 'आयुष अग्रवाल' },
  },
  bride: {
    badge: { en: 'Suhani · Bride’s Family', hi: 'सुहानी · वधु पक्ष' },
    parents: {
      en: 'Daughter of Smt. Manju & Shri Sanjay Kumar Khetan',
      hi: 'सुपुत्री: श्रीमती मंजू एवं श्री संजय कुमार खेतान',
    },
    grandparents: {
      en: 'Granddaughter of Late Smt. Gayatri Devi & Late Shri Hanuman Parsad Khetan',
      hi: 'पौत्री: स्व. श्रीमती गायत्री देवी एवं स्व. श्री हनुमान प्रसाद खेतान',
    },
  },
  groom: {
    badge: { en: 'Aayush · Groom’s Family', hi: 'आयुष · वर पक्ष' },
    parents: {
      en: 'Son of Smt. Neelam & Shri Sanjay Agarwal',
      hi: 'सुपुत्र: श्रीमती नीलम एवं श्री संजय अग्रवाल',
    },
    grandparents: {
      en: 'Grandson of Smt. Vimla Devi & Late Shri Jitendra Kumar Agarwal',
      hi: 'पौत्र: श्रीमती विमला देवी एवं स्व. श्री जितेन्द्र कुमार अग्रवाल',
    },
  },
};

export const wedding = {
  date: { en: 'Saturday, 12 December 2026', hi: 'शनिवार, 12 दिसंबर 2026' },
  shortDate: { en: '12 December 2026', hi: '12 दिसंबर 2026' },
  venue: { en: 'Agarsen Bhawan', hi: 'अग्रसेन भवन' },
  city: { en: 'Jhunjhunu, Rajasthan', hi: 'झुंझुनू, राजस्थान' },
};

export const invocation = {
  mantra: 'ॐ श्री गणेशाय नमः',
  shloka: ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥'],
};

export const media = {
  hero: { small: 'hero/wedding-hero-960.webp', large: 'hero/wedding-hero-1672.webp' },
  emblem: 'emblem/ganesh-emblem-320.webp',
  share: 'social/og-share.jpg',
  music: { opus: 'audio/wedding-music.webm', mp3: 'audio/wedding-music.mp3' },
};
