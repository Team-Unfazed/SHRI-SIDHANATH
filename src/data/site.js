// Company facts. Every value here comes from the client brief or is evidenced on
// their Instagram. Nothing in this file is inferred. See docs/RESEARCH-INSTAGRAM.md

export const site = {
  legalName: 'Shri Sidhanath Constructions and Real Estate',
  name: 'Shri Sidhanath',
  fullName: 'Shri Sidhanath Constructions & Estate Consultant',
  tagline: 'Your Trusted Partner in Premium Real Estate Solutions',
  proprietor: 'Ravi Sargar',
  rera: 'A52000004595',
  reraAuthority: 'MahaRERA',
  headquarters: 'New Panvel, Navi Mumbai',

  phone: '8065532578',
  phoneIntl: '+918065532578',
  phoneDisplay: '+91 80655 32578',
  whatsapp: 'https://wa.me/918065532578',

  emails: [
    'ravisargar@gmail.com',
    'ravisargar@shrisidhanath.com',
    'shrisidhanathestate2000@gmail.com',
  ],

  address: {
    line1: 'Office 1, Siddhivinayak Krupa CHS Ltd',
    line2: 'Plot 18, Sector 7',
    line3: 'New Panvel West',
    city: 'Navi Mumbai',
    pincode: '410206',
    region: 'Maharashtra',
    country: 'IN',
  },

  // Verified live on the client's Google Business Profile via OpenSEO,
  // 2026-10-06 (re-check of the 2026-09-12 figures in
  // docs/RESEARCH-GOOGLE-FACEBOOK.md — rating unchanged, review count moved
  // 145 -> 150 -> 149 on 2026-11-11). These are the only rating, review-count and opening-hours
  // figures on the site, and they are not rounded or restated.
  google: {
    rating: '4.8',
    reviews: 149,
    opens: '09:00',
    closes: '22:00',
    hoursLabel: '9:00 to 22:00, daily',
    url: 'https://www.google.com/maps/search/?api=1&query=Shri+Sidhanath+Constructions+%26+Estate+Consultant%2C+Sector+7%2C+Panvel',
    // The Business Profile's CID, as in the homepage JSON-LD `hasMap`
    // (index.html, added 2026-12-04). Used by the area pages' JSON-LD.
    mapsCidUrl: 'https://maps.google.com/?cid=14041933793012083293',
  },

  social: {
    instagram: 'https://www.instagram.com/shrisidhanath.estate/',
    facebook: 'https://www.facebook.com/shrisidhanath/',
    youtube: 'https://www.youtube.com/@ShriSidhanathEstate',
  },
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
];

export const tel = `tel:${site.phoneIntl}`;
export const mailto = `mailto:${site.emails[0]}`;
