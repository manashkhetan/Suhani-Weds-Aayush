/**
 * Family and well-wishers, in invitation (patrika) order.
 * Names, address and phone numbers are fixed. Phone numbers are Indian mobiles without +91.
 * `layout`: 'feature' (the host, full width), 'pair' (two people side by side),
 * 'single' (one name), 'roster' (a list of names with a closing line).
 */
export const familyGroups = [
  {
    id: 'awaiting',
    layout: 'feature',
    role: { en: 'Awaiting your presence', hi: 'उत्तराकांक्षी' },
    people: [
      {
        name: { en: 'Sanjay Kumar Khetan', hi: 'संजय कुमार खेतान' },
        phone: '9461248831',
      },
    ],
  },
  {
    id: 'hosts',
    layout: 'pair',
    role: { en: 'Your hosts', hi: 'स्वागतकर्ता' },
    people: [
      { name: { en: 'Ajay Khetan', hi: 'अजय खेतान' }, phone: '7877059871' },
      { name: { en: 'Manash Khetan', hi: 'मानस खेतान' }, phone: '7014640904' },
    ],
  },
  {
    id: 'special',
    layout: 'single',
    role: { en: 'Special invitation', hi: 'विशेषाग्रह' },
    people: [{ name: { en: 'Saroj Devi & Omparkash Gupta', hi: 'सरोज देवी एवं ओमप्रकाश गुप्ता' } }],
  },
  {
    id: 'maternal',
    layout: 'single',
    role: { en: 'Maternal family', hi: 'ननिहाल पक्ष' },
    people: [{ name: { en: 'Gopiram Untwalia', hi: 'गोपीराम ऊँटवालिया' } }],
  },
  {
    id: 'wishes',
    layout: 'roster',
    role: { en: 'With best wishes', hi: 'दर्शनाभिलाषी' },
    people: [
      { name: { en: 'Vijay Kumar', hi: 'विजय कुमार' } },
      { name: { en: 'Prem Kumar', hi: 'प्रेम कुमार' } },
      { name: { en: 'Jyoti Parkash', hi: 'ज्योति प्रकाश' } },
      { name: { en: 'Jay Parkash', hi: 'जय प्रकाश' } },
    ],
    closing: { en: 'and the whole Khetan family', hi: 'एवं समस्त खेतान परिवार' },
  },
];
