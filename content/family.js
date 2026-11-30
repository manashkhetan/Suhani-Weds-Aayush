/**
 * Family & well-wishers listed on the invitation (patrika order).
 * Phone numbers are Indian mobile numbers without the country code; components add +91 for tel: links.
 */

export const family = {
  heading: { en: 'Family & Well-Wishers', hi: 'परिवार एवं स्नेहीजन' },
  eyebrow: { en: 'With blessings and affection', hi: 'स्नेह एवं शुभाशीष सहित' },
  groups: [
    {
      id: 'awaiting',
      featured: true,
      role: { en: 'Awaiting Your Auspicious Presence', hi: 'उत्तराकांक्षी' },
      people: [
        {
          name: { en: 'Sanjay Kumar Khetan', hi: 'संजय कुमार खेतान' },
          address: {
            en: ['Khetano Ka Mohalla', 'Jhunjhunu - 333001 (Rajasthan)'],
            hi: ['खेतानों का मोहल्ला', 'झुंझुनू - 333001 (राजस्थान)'],
          },
          phone: '9461248831',
        },
      ],
    },
    {
      id: 'hosts',
      role: { en: 'Welcome Hosts', hi: 'स्वागतकर्ता' },
      people: [
        { name: { en: 'Ajay Khetan', hi: 'अजय खेतान' }, phone: '7877059871' },
        { name: { en: 'Manash Khetan', hi: 'मानस खेतान' }, phone: '7014640904' },
      ],
    },
    {
      id: 'special',
      role: { en: 'Special Invitation', hi: 'विशेषाग्रह' },
      people: [{ name: { en: 'Saroj Devi & Omparkash Gupta', hi: 'सरोज देवी एवं ओमप्रकाश गुप्ता' } }],
    },
    {
      id: 'maternal',
      role: { en: 'Maternal Family', hi: 'ननिहाल पक्ष' },
      people: [{ name: { en: 'Gopiram Untwalia', hi: 'गोपीराम ऊँटवालिया' } }],
    },
    {
      id: 'wishes',
      wide: true,
      role: { en: 'With Best Wishes', hi: 'दर्शनाभिलाषी' },
      people: [
        { name: { en: 'Vijay Kumar', hi: 'विजय कुमार' } },
        { name: { en: 'Prem Kumar', hi: 'प्रेम कुमार' } },
        { name: { en: 'Jyoti Parkash', hi: 'ज्योति प्रकाश' } },
        { name: { en: 'Jay Parkash', hi: 'जय प्रकाश' } },
      ],
      closing: { en: 'And the Entire Khetan Family', hi: 'एवं समस्त खेतान परिवार' },
    },
  ],
};
