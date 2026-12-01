/**
 * Wedding facts — the couple, their families, the wedding day and the shared media.
 * Every visitor-facing string is bilingual: { en, hi }.
 * Facts (names, dates, venues, map links) are fixed; only the wording around them may change.
 */

/** Media library (images and audio), relative to the page. */
export const ASSET_ROOT = 'assets/';

/** Start of the wedding day in India Standard Time; drives the countdown. */
export const WEDDING_DAY = '2026-12-12T00:00:00+05:30';

export const MAPS = {
  khetanHome: 'https://maps.app.goo.gl/3Qpw6zP7Wb7Zi5eU6',
  agarsenBhawan: 'https://maps.app.goo.gl/N4aKyTfUwJiYLvmE7',
};

export const couple = {
  bride: {
    name: { en: 'Suhani', hi: 'सुहानी' },
    fullName: { en: 'Suhani Khetan', hi: 'सुहानी खेतान' },
    parents: {
      en: 'Daughter of Smt. Manju & Shri Sanjay Kumar Khetan',
      hi: 'सुपुत्री श्रीमती मंजू एवं श्री संजय कुमार खेतान',
    },
    grandparents: {
      en: 'Granddaughter of Late Smt. Gayatri Devi & Late Shri Hanuman Parsad Khetan',
      hi: 'पौत्री स्व. श्रीमती गायत्री देवी एवं स्व. श्री हनुमान प्रसाद खेतान',
    },
  },
  groom: {
    name: { en: 'Aayush', hi: 'आयुष' },
    fullName: { en: 'Aayush Agarwal', hi: 'आयुष अग्रवाल' },
    parents: {
      en: 'Son of Smt. Neelam & Shri Sanjay Agarwal',
      hi: 'सुपुत्र श्रीमती नीलम एवं श्री संजय अग्रवाल',
    },
    grandparents: {
      en: 'Grandson of Smt. Vimla Devi & Late Shri Jitendra Kumar Agarwal',
      hi: 'पौत्र श्रीमती विमला देवी एवं स्व. श्री जितेन्द्र कुमार अग्रवाल',
    },
  },
};

export const wedding = {
  date: { en: 'Saturday, 12 December 2026', hi: 'शनिवार, 12 दिसंबर 2026' },
  shortDate: { en: '12 December 2026', hi: '12 दिसंबर 2026' },
  venue: { en: 'Agarsen Bhawan', hi: 'अग्रसेन भवन' },
  city: { en: 'Jhunjhunu, Rajasthan', hi: 'झुंझुनू, राजस्थान' },
};

export const media = {
  hero: { small: 'images/hero/wedding-hero-960.webp', large: 'images/hero/wedding-hero-1672.webp' },
  emblem: 'images/emblem/ganesh-emblem-320.webp',
  iconSprite: 'images/icons/ceremonies.svg',
  music: { opus: 'audio/wedding-music.webm', mp3: 'audio/wedding-music.mp3' },
};
