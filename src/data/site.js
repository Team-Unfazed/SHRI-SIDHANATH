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

// WhatsApp link that opens the chat with a first message already typed. The
// visitor sees it and can edit or delete it before sending; nothing is sent
// on their behalf. The message names the page they came from, so the desk can
// tell which page a WhatsApp enquiry started on (the site has no analytics
// unless VITE_GA4_ID is set, and a blank chat says nothing). Added 2026-12-18.
export const waLink = (text) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Homepage and site-wide WhatsApp buttons.
export const waHome = waLink(
  "Hi Shri Sidhanath, I found you on your website. I'm looking for property — area, budget and BHK: "
);

// Area and service pages: `navLabel` is the page's area name ("Kamothe"),
// or a page can set its own `whatsappText` in src/data/content.js.
export const waForPage = (page) =>
  waLink(
    page.whatsappText ||
      `Hi Shri Sidhanath, I found your ${page.navLabel} page. I'm looking for property in ${page.navLabel} — budget and BHK: `
  );
