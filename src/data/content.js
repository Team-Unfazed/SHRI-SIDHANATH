// Editorial content. Service descriptions and positioning are written from the
// company profile supplied in the brief. Locations are the markets the client
// states they cover. No statistic, award or testimonial is invented anywhere.

export const services = [
  {
    id: 'project-management',
    image: '/images/services/advisory-blueprints-900.webp',
    imageAlt: 'Two people reviewing architectural drawings at a desk.',
    number: '01',
    title: 'Project Management & Advisory',
    summary:
      'We sit between buyers, land providers and developers, and keep a project moving on the terms it was agreed on.',
    points: [
      'Superior project implementation and management',
      'Liaison across buyers, land owners and developers',
      'Technical expertise applied from first drawing to handover',
    ],
  },
  {
    id: 'exclusive-mandates',
    image: '/images/services/mandates-residential-tower-900.webp',
    imageAlt: 'A contemporary residential high-rise with terracotta and white balconies.',
    number: '02',
    title: 'Exclusive Mandates',
    summary:
      'Taking a single asset or an entire inventory to market, with one team accountable for the outcome.',
    points: [
      'Positioning and pricing strategy',
      'Channel and buyer outreach',
      'One point of accountability from launch to close',
    ],
  },
  {
    id: 'resale-rental',
    image: '/images/services/resale-apartment-living-900.webp',
    imageAlt: 'A bright, furnished apartment living room.',
    number: '03',
    title: 'Resale & Rental Expertise',
    summary:
      'Resale and leasing across Navi Mumbai and the wider region, handled with the same rigour as a primary sale.',
    points: [
      'Resale valuation grounded in local transactions',
      'Tenant and buyer qualification',
      'Documentation and handover support',
    ],
  },
  {
    id: 'property-management',
    image: '/images/services/management-home-in-hand-900.webp',
    imageAlt: 'A small model house held in an open palm.',
    number: '04',
    title: 'Property Management',
    summary:
      'Looking after an asset once it is yours, so that ownership at a distance stays uncomplicated.',
    points: [
      'Tenancy administration and renewals',
      'Upkeep coordination and inspections',
      'Compliance and society liaison',
    ],
  },
];

export const locations = [
  {
    id: 'new-panvel',
    image: '/images/locations/new-panvel-office-1200.webp',
    imageSmall: '/images/locations/new-panvel-office-800.webp',
    imageAlt: 'The Shri Sidhanath shopfront in New Panvel at night, MahaRERA seal above the door.',
    licence: 'first-party',
    name: 'New Panvel',
    role: 'Headquarters',
    note: 'Our office is on Plot 18, Sector 7, New Panvel West, the base for all our Panvel real estate work. Everything we know about this market, we learned on foot.',
    // Contextual links inside the card copy. Since the New Panvel page took
    // this card's main link (24 Nov), the Panvel page had no card link from
    // the homepage; this restores one with the phrase people search for.
    noteLinks: { 'Panvel real estate': '/real-estate-agent-panvel.html' },
    primary: true,
    pagePath: '/real-estate-agent-new-panvel.html',
  },
  {
    id: 'navi-mumbai',
    image: '/images/locations/navi-mumbai-lunaris-1200.webp',
    imageSmall: '/images/locations/navi-mumbai-lunaris-800.webp',
    imageAlt: 'Lunaris by Raheja, Navi Mumbai: residential towers above a wooded ridge at sunset.',
    licence: 'client-supplied',
    name: 'Navi Mumbai',
    role: 'Core market',
    note: 'Kharghar, Kamothe, Kalamboli, Taloja and Ulwe, alongside the Panvel node.',
    noteLinks: {
      Kharghar: '/real-estate-agent-kharghar.html',
      Kamothe: '/real-estate-agent-kamothe.html',
      Kalamboli: '/real-estate-agent-kalamboli.html',
      'Panvel node': '/real-estate-agent-panvel.html',
    },
    primary: false,
    pagePath: '/real-estate-agent-navi-mumbai.html',
  },
  {
    id: 'mumbai',
    image: '/images/locations/mumbai-passcode-mulund-1200.webp',
    imageSmall: '/images/locations/mumbai-passcode-mulund-800.webp',
    imageAlt: 'Passcode Great Guarantee, Mulund: high-rise residences overlooking the city.',
    licence: 'client-supplied',
    name: 'Mumbai',
    role: 'Market',
    note: 'Island city and suburban addresses, including south-central Mumbai.',
    primary: false,
  },
  {
    id: 'thane',
    image: '/images/locations/thane-hoabl-1200.webp',
    imageSmall: '/images/locations/thane-hoabl-800.webp',
    imageAlt: 'The House of Abhinandan Lodha: a hillside residence above a lake at dusk.',
    licence: 'client-supplied',
    name: 'Thane',
    role: 'Market',
    note: 'Residential and commercial requirements across the Thane belt.',
    primary: false,
  },
  {
    id: 'raigad',
    image: '/images/locations/raigad-aero-state-khopoli-1200.webp',
    imageSmall: '/images/locations/raigad-aero-state-khopoli-800.webp',
    imageAlt: 'Aero State T3, Khopoli: the landscaped entrance gate and approach road.',
    licence: 'client-supplied',
    name: 'Raigad',
    role: 'Market',
    note: 'Khopoli and the wider district, where land and plotted development sit.',
    primary: false,
    pagePath: '/real-estate-agent-raigad.html',
  },
  {
    id: 'pune',
    image: '/images/locations/pune-township-1200.webp',
    imageSmall: '/images/locations/pune-township-800.webp',
    imageAlt: 'A Pune township: residential towers around a central green.',
    licence: 'client-supplied',
    name: 'Pune',
    role: 'Market',
    note: 'Selective mandates and investor requirements.',
    primary: false,
  },
];

export const categories = [
  { id: 'residential', name: 'Residential', note: 'Apartments and homes, new and resale.' },
  { id: 'commercial', name: 'Commercial', note: 'Space that has to earn its rent.' },
  { id: 'shops', name: 'Shops', note: 'High street and in-development retail units.' },
  { id: 'land', name: 'Land', note: 'Parcels with clean title and a clear use case.' },
  { id: 'plots', name: 'Plots', note: 'Plotted development and individual plots.' },
  { id: 'retail', name: 'Retail', note: 'Footfall-led space in planned developments.' },
  { id: 'office', name: 'Office', note: 'Fit-out ready and warm shell floors.' },
  { id: 'godowns', name: 'Godowns', note: 'Storage and distribution near the corridors.' },
  { id: 'industrial-units', name: 'Industrial Units', note: 'Built units in established estates.' },
  { id: 'industrial-plots', name: 'Industrial Plots', note: 'Land zoned and ready for industry.' },
];

// Developers whose projects the client markets. Presented under "Projects We Market".
// This is deliberately NOT phrased as partnership. See docs/RESEARCH-INSTAGRAM.md
export const developers = [
  { name: 'Hiranandani', evidenced: true },
  { name: 'Godrej Properties', evidenced: true },
  { name: 'Delta Group', evidenced: true },
  { name: 'Raheja', evidenced: true },
  { name: 'Lodha', evidenced: true },
  { name: 'The House of Abhinandan Lodha', evidenced: true },
  { name: 'Adhiraj', evidenced: true },
  { name: 'Marathon Realty', evidenced: true },
  { name: 'The Wadhwa Group', evidenced: true },
  { name: 'Siddha', evidenced: true },
  { name: 'Satyam Developers', evidenced: true },
  { name: 'Emporia World', evidenced: true },
  { name: 'Tata Housing', evidenced: false },
  { name: 'Mahindra Lifespaces', evidenced: false },
  { name: 'Embassy', evidenced: false },
  { name: 'Prestige Group', evidenced: false },
  { name: 'K Raheja', evidenced: false },
  { name: 'Raheja Universal', evidenced: false },
  { name: 'L&T Realty', evidenced: false },
  { name: 'Kamdhenu', evidenced: false },
  { name: 'Paradise Group', evidenced: false },
  { name: 'Greenscape', evidenced: false },
  { name: 'Bhagwati Group', evidenced: false },
];

export const whyPoints = [
  {
    id: 'judgement',
    tag: 'Advisory',
    title: 'Judgement before inventory',
    body: 'We start with the requirement, not with what we happen to be holding. If the right answer is to wait, we will say so.',
  },
  {
    id: 'technical',
    tag: 'Construction',
    title: 'Technical expertise',
    body: 'Hands-on construction and project experience means we read a plan, a spec and a stage of completion for what they are.',
  },
  {
    id: 'local',
    tag: 'Navi Mumbai',
    title: 'Market knowledge that is actually local',
    body: 'Sector by sector across Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe. Local knowledge is the whole job.',
  },
  {
    id: 'liaison',
    tag: 'Buyers · Developers',
    title: 'A genuine liaison',
    body: 'We work between buyers, land providers and developers, which means we understand what each side can and cannot move on.',
  },
  {
    id: 'efficiency',
    tag: 'Process',
    title: 'Transaction efficiency',
    body: 'Documentation, approvals and handover coordinated so that a deal closes on schedule rather than on hope.',
  },
  {
    id: 'transparency',
    tag: 'MahaRERA',
    title: 'Transparency',
    body: 'Registered with MahaRERA. What we know about a property, you know about a property.',
  },
];

export const faqs = [
  {
    q: 'Which locations do you cover?',
    a: 'Mumbai, Navi Mumbai, Thane, Raigad and Pune. Our deepest coverage is the Panvel node, where we are based, along with Kharghar, Kamothe, Kalamboli, Taloja and Ulwe.',
  },
  {
    // Added 2026-12-31. Search Console (1 Oct-29 Dec 2026): "near me"
    // searches are the homepage's largest cluster after the Panvel phrases —
    // "real estate agents near me" (81 impressions, position 5.6, 1 click),
    // "real estate agent near me" (29, 6.7), "broker near me" (15, 6.7),
    // "property agent near me" (13, 4.8), "estate agent near me" (10, 8.5),
    // "property broker office near me" (8, 10.3), "brokers near me",
    // "best real estate agent near me", "property dealer near me",
    // "property / real estate consultant near me" (6-8 each): about 200
    // appearances, 2 clicks. None of the homepage FAQs said where the
    // office is or when it is open; the address only sat in the footer.
    // Every fact is already on the site: address (site.js, footer), Khanda
    // Colony locality (Business Profile, New Panvel page), walking distance
    // from Panvel station (rental page), hours (site.js, Business Profile).
    q: 'Where is your office, and when can I visit?',
    a: 'Office 1, Siddhivinayak Krupa CHS Ltd, Plot 18, Sector 7, New Panvel West (Khanda Colony), Navi Mumbai 410206, within walking distance of Panvel railway station. The office is open 9:00 to 22:00 every day, and on Google Maps it is listed as Shri Sidhanath Constructions & Estate Consultant. If you are looking for a real estate agent or property broker near you in Panvel, New Panvel, Kharghar, Kamothe or Kalamboli, call or WhatsApp +91 80655 32578 before you come, so the visit or a site visit can be set at a time that suits you.',
  },
  {
    q: 'Is Shri Sidhanath MahaRERA registered?',
    a: 'Yes. Shri Sidhanath Constructions & Estate Consultant is registered with MahaRERA under agent registration number A52000004595. A MahaRERA agent number means the agent is on the state regulator\'s public register and can be looked up on maharera.maharashtra.gov.in before you deal with them.',
  },
  {
    q: 'What is a CIDCO resale flat, and does Shri Sidhanath deal in them?',
    a: 'A CIDCO resale flat is a flat in a building originally allotted or developed by CIDCO (the City and Industrial Development Corporation) in Navi Mumbai, now being resold by its owner rather than bought fresh from CIDCO or a developer. Shri Sidhanath deals in CIDCO resale flats across Panvel, New Panvel and the wider Navi Mumbai area, including checking a building\'s OC (occupancy certificate) status before recommending it.',
  },
  {
    q: 'Does Shri Sidhanath help with flat registration and stamp duty in Panvel?',
    a: 'Yes. Once a deal is agreed, our desk coordinates flat registration and stamp duty payment alongside the transaction, so a buyer is not left to run between offices separately for the paperwork.',
  },
  {
    q: 'Does Shri Sidhanath cover property near Navi Mumbai International Airport?',
    a: 'Yes. We handle residential enquiries in Ulwe and Dronagiri, the two nodes closest to Navi Mumbai International Airport (NMIA), alongside our core coverage of Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe.',
  },
  {
    q: 'What does a real estate agent in Panvel charge in brokerage?',
    a: 'Brokerage is agreed up front for each transaction rather than published as a fixed rate, since it depends on the property, the deal size and whether it is a sale, resale or rental. Call +91 80655 32578 and we will quote a figure before any work starts.',
  },
  {
    // Added 2026-12-10. Search Console (7 Sep-7 Dec 2026): rental searches
    // land on the homepage, not an area page — "brokers in panvel for rent"
    // (122 impressions, position 5.3; 6.7 on 24 Nov-9 Dec), "panvel room
    // rent agent contact number" (27, 7.3), "panvel broker number for rent",
    // "shop for rent in panvel" — and none of these FAQs mentioned renting.
    // Facts are the ones already on the Panvel page and in llms.txt
    // (rentals in the seven areas, brokerage agreed up front, leave and
    // licence agreements).
    q: 'Are you rental brokers in Panvel — flats, rooms and shops for rent?',
    a: 'Yes. Rentals are a regular part of the desk\'s work: tenants looking for a flat, room, row house, shop or office on rent, and landlords looking for a tenant, across New Panvel, Old Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe. The brokerage is agreed before any work starts. A residential rental in Maharashtra is signed as a registered leave and licence agreement, and landlords share tenant details with the police for verification, so plan for both before the move-in date. Call or WhatsApp +91 80655 32578 with your budget, area and move-in date.',
  },
  {
    // Added 2026-12-30. Search Console (27 Sep-27 Dec 2026): land and plot
    // searches reach only the homepage — "land for sale in panvel" and its
    // variants (9 impressions, positions 2-7.5), "land dealer near me" (5,
    // 9.8), "land for sale near me" (4, 9.3), "industrial plot for sale in
    // panvel" (10, 8.5) and ~12 one-off plot searches — and no homepage
    // FAQ said "land" or "plot". Facts are the ones already on the site:
    // land is in the practice (FAQ below), industrial plots towards Taloja
    // (Panvel page), NA / villa plots and agricultural land in Khopoli,
    // Karjat and Neral (Raigad page). The buyer checks are public-record
    // facts (7/12 extract, NA order, NAINA), not claims about the business.
    q: 'Do you deal in land and plots for sale in Panvel?',
    a: 'Yes. Land and plots are part of the same desk\'s work: industrial plots towards Taloja on the Panvel side, and NA (non-agricultural) plots, villa plots and agricultural land further into Raigad district, in Khopoli, Karjat and Neral, where most of the land work is. Title, zoning and approvals are checked on every parcel before it is recommended. As a buyer, ask to see the 7/12 extract (the state land record showing the owner), the NA conversion order for a non-agricultural plot, and whether the land falls under NAINA, the area around Navi Mumbai International Airport where CIDCO decides what can be built. Call or WhatsApp +91 80655 32578 with the size, use and budget you have in mind.',
  },
  {
    q: 'What is the difference between buying a new project flat and a resale flat in Panvel?',
    a: 'A new project flat is bought directly from a developer, usually under construction or newly completed, with the price and payment schedule set by the project\'s RERA registration. A resale flat is bought from its current owner, is typically ready to move into, and needs its own checks — OC status, society NOC, outstanding dues and clear title — which is where an on-ground local agent earns their fee.',
  },
  {
    // "property dealer" added 2026-12-05. Search Console (Sep–Dec 2026):
    // "property dealers in panvel" (16 impressions, position 16.2) and
    // "property dealer near me" (8, 10.4) land on the homepage, and this
    // answer, the one that explains the terms, never used the word.
    // "real estate agency" added 2027-01-02. Search Console (30 Sep-30 Dec
    // 2026): "real estate agency in panvel" (34 impressions, position 3.4,
    // 0 clicks) and "real estate agency near me" (3, 8.3) reach the
    // homepage, and "real estate agency in panvel" is one of the five
    // tracked Google Maps searches (4th on 2 Jan), yet the homepage's
    // visible text never said "agency". Facts unchanged: office address
    // (site.js), Khanda Colony (Business Profile), since 2004, RERA number.
    q: 'Is Shri Sidhanath a real estate agency, an agent, a property dealer, a broker or a consultant?',
    a: 'All of these describe the same MahaRERA-registered practice (A52000004595). Shri Sidhanath Constructions & Estate Consultant is a real estate agency in Panvel, with its office on Plot 18, Sector 7, New Panvel West (Khanda Colony). "Real estate agent", "property dealer", "property broker" and "property consultant" are used interchangeably in Panvel and Navi Mumbai for someone who is paid brokerage to connect buyers, sellers, landlords and tenants. The agency has operated in Panvel since 2004, handling sales, resale, rentals, land and property management under one desk.',
  },
];

// Property discovery filters
export const filters = {
  location: ['New Panvel', 'Panvel', 'Kharghar', 'Kamothe', 'Kalamboli', 'Taloja', 'Ulwe', 'Navi Mumbai', 'Mumbai', 'Thane', 'Raigad', 'Pune'],
  type: ['Residential', 'Commercial', 'Shops', 'Land', 'Plots', 'Retail', 'Office', 'Godowns', 'Industrial Units', 'Industrial Plots'],
  budget: ['Under 50 Lakh', '50 Lakh to 1 Cr', '1 Cr to 2 Cr', '2 Cr to 5 Cr', 'Above 5 Cr'],
  configuration: ['1 BHK', '2 BHK', '3 BHK', '4 BHK and above', 'Not applicable'],
  purpose: ['Buy', 'Rent', 'Sell', 'Invest', 'Lease out'],
};

// The mosaic gallery. Project exteriors first, then the two amenity views the
// client already publishes, then the office. Order matters: the first entry is
// what the large panel shows before anyone interacts.
export const gallery = [
  { id: 'g-delta', img: '/images/portfolio/residential/delta-prestige-tower.webp',
    name: 'Delta Prestige', where: 'New Panvel',
    alt: 'Delta Prestige, New Panvel: a mid-rise residential tower with a retail plinth.' },
  { id: 'g-godrej', img: '/images/portfolio/residential/godrej-city-panvel-towers.webp',
    name: 'Godrej City Panvel', where: 'Panvel',
    alt: 'Godrej City Panvel: a cluster of towers above a landscaped podium at dusk.' },
  { id: 'g-hiranandani', img: '/images/portfolio/residential/hiranandani-fortune-city-tower.webp',
    name: 'Hiranandani Fortune City', where: 'Panvel',
    alt: 'Hiranandani Fortune City, Panvel: a tower in the township elevation.' },
  { id: 'g-courtyard', img: '/images/portfolio/residential/delta-prestige-courtyard-900.webp',
    name: 'Courtyard deck', where: 'Delta Prestige',
    alt: 'A landscaped courtyard deck with seating and lawn.' },
  { id: 'g-sai', img: '/images/portfolio/residential/sai-world-empire-clubhouse.webp',
    name: 'Sai World Empire', where: 'Kharghar',
    alt: 'Sai World Empire, Kharghar: the domed clubhouse and central garden.' },
  { id: 'g-water', img: '/images/portfolio/residential/delta-prestige-water-garden-900.webp',
    name: 'Water garden', where: 'Delta Prestige',
    alt: 'A water feature and yoga lawn framed by pergolas.' },
  { id: 'g-meraki', img: '/images/portfolio/residential/meraki-panvel-tower.webp',
    name: 'Meraki', where: 'Panvel',
    alt: 'Meraki, Panvel: the tower elevation with its retail frontage.' },
  { id: 'g-emporia', img: '/images/portfolio/residential/emporia-hillcrest-towers.webp',
    name: 'Emporia Hillcrest', where: 'Panvel',
    alt: 'Emporia Hillcrest, Panvel: stepped towers above a retail plinth.' },
  { id: 'g-office', img: '/images/office/office-interior-signage-900.webp',
    name: 'The office', where: 'Sector 7, New Panvel',
    alt: 'The Shri Sidhanath office interior with brand signage and award shelving.' },
];

// Data for the three location landing pages added 2026-10-06, in the owner's
// stated priority order: Panvel first, then Raigad, then Navi Mumbai. Each
// page is a thin wrapper (src/pages/PanvelPage.jsx etc.) around the shared
// src/pages/LocationPage.jsx layout, and scripts/seo-fallback.js reads this
// same array to generate each page's no-JS fallback and JSON-LD at build
// time — edit this data, not the fallback or the JSX.
//
// Micro-market names come from three places only, never invented:
//   1. this file's existing `locations` array,
//   2. the business's own live Google Business Profile description, and
//   3. the business's own owner-authored replies to real Google reviews
//      (pulled via OpenSEO on 2026-10-06; see docs/GBP-CHECKLIST.md).
// No rating, review count, RERA number or address is restated here — every
// page pulls those straight from src/data/site.js so there is one source for
// the facts that must never drift.
export const locationPages = [
  {
    id: 'panvel',
    slug: 'real-estate-agent-panvel.html',
    path: '/real-estate-agent-panvel.html',
    navLabel: 'Panvel',
    breadcrumbLabel: 'Panvel',
    title: 'Panvel Real Estate Agent & Property Broker | Shri Sidhanath',
    metaDescription:
      "Call +91 80655 32578 — Panvel real estate agent, consultant & property dealer: flats, land, shops to buy, sell or rent. MahaRERA, 4.8★ (149 reviews).",
    kicker: 'Panvel desk',
    h1: 'Real estate agent in Panvel — New Panvel, Kharghar, Kamothe, Taloja, Ulwe & Kalamboli',
    lede:
      'The practice is based in New Panvel, and Panvel real estate is where its knowledge runs deepest: resale and rental flats, new projects, shops and land across six micro-markets, from one desk with one MahaRERA registration.',
    intro: [
      "Shri Sidhanath Constructions & Estate Consultant is headquartered on Plot 18, Sector 7, New Panvel West — a MahaRERA-registered (A52000004595) real estate agency, property dealer and consultant rated 4.8 on Google from 149 reviews. Panvel is not one market from this desk's side of the table; it is six, and each one gets treated differently.",
      "Buying, selling, resale, renting and property management are handled across all six, alongside CIDCO resale flats, flat registration, stamp duty coordination and OC (occupancy certificate) checks on older buildings before they are recommended to anyone.",
    ],
    heroImage: '/images/locations/new-panvel-office-1200.webp',
    heroImageSmall: '/images/locations/new-panvel-office-800.webp',
    heroImageAlt: 'The Shri Sidhanath shopfront in New Panvel at night, MahaRERA seal above the door.',
    serviceAreas: ['New Panvel', 'Panvel', 'Kharghar', 'Kamothe', 'Kalamboli', 'Taloja', 'Ulwe'],
    submarkets: [
      {
        // pagePath (2026-12-06): the Panvel page is the hub for these areas;
        // a micro-market that has its own page links to it from the card.
        name: 'New Panvel',
        pagePath: '/real-estate-agent-new-panvel.html',
        note:
          'Headquarters. Office 1, Siddhivinayak Krupa CHS Ltd, Plot 18, Sector 7, New Panvel West — the desk\'s own neighbourhood, within walking distance of Panvel railway station. Flats, shops and rentals on both sides of New Panvel, East and West, including Khanda Colony.',
      },
      {
        name: 'Old Panvel',
        note:
          'The older town centre around the station: resale flats, shops and godowns, where title history and society paperwork need a closer look than a new-build does.',
      },
      {
        name: 'Kharghar',
        pagePath: '/real-estate-agent-kharghar.html',
        note:
          'An established Navi Mumbai node with a deep resale and rental market — 1, 2 and 3 BHK flats, CIDCO-origin buildings and newer towers side by side.',
      },
      {
        name: 'Kamothe',
        pagePath: '/real-estate-agent-kamothe.html',
        note:
          'Residential blocks and a working retail strip along the Panvel–Kharghar corridor; a steady source of resale and rental enquiries.',
      },
      {
        name: 'Taloja',
        note:
          'Industrial estate alongside residential growth — godowns, industrial units and industrial plots as well as flats, with Taloja\'s MIDC belt a factor in demand.',
      },
      {
        name: 'Ulwe',
        note:
          'A CIDCO node that sits closest to Navi Mumbai International Airport, alongside neighbouring Dronagiri — the area drawing the most new-project interest right now.',
      },
      {
        name: 'Kalamboli',
        pagePath: '/real-estate-agent-kalamboli.html',
        note:
          'The circle and junction area on the Mumbai–Pune highway side of Panvel: resale flats and commercial frontage with heavy footfall.',
      },
      {
        // Added 2026-11-25. Search Console (22 Aug–22 Nov 2026): "real estate
        // panvel" was the most-seen query (139 impressions) but only the
        // homepage ranked, at position 24.6, and this page never appeared for
        // it. The page listed areas but not what real estate is actually on
        // offer. Every project, configuration, locality and MahaRERA number
        // below is copied from src/data/projects.js, projectRegister.js and
        // maharera-projects.json; no price is restated (prices change).
        name: 'New projects across Panvel',
        note:
          'New and under-construction projects the desk markets in Panvel include Godrej City Panvel (2 and 3 BHK), Hiranandani Fortune City (2 and 3 BHK, Bhokarpada), L&T Realty Crestoria Estate (Bhokarpada, Old Mumbai–Pune Highway), Kanakia Mumbai 2.5 – Riverside Homes (1 and 2 BHK, Bhokarpada, MahaRERA PR1271012600320, registered as Kanakia Valley), Sai World City (Paradise Group, 2 to 4 BHK, Palaspe Phata, registered in phases under MahaRERA P52000006318, P52000022708 and P52000053727), Today Global Anandam Phase II (1 and 2 BHK, Rohinjan, MahaRERA P52000048037), Deep Destiny-2 (1 and 2 BHK, Karanjade, MahaRERA PM1270002502941), Meraki (1 and 2 BHK, Shedung, MahaRERA P52000054448) and Krishna Sapphire (1 and 2 BHK plus shops, Shedung, MahaRERA PR1270002502555). Configurations, proposed completion dates and starting prices are on the projects page.',
      },
    ],
    faqs: [
      {
        q: 'Who is a reliable real estate agent in Panvel?',
        a: 'Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agent based in New Panvel, rated 4.8 on Google from 149 reviews, covering New Panvel, Old Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe. Call or WhatsApp +91 80655 32578.',
      },
      {
        // Added 2027-01-01. "Property consultant in Panvel" is a
        // tracked Google Maps search (6th on 31 Dec-1 Jan, Business Profile
        // routine), yet Search Console (2 Oct-31 Dec 2026) shows the website
        // never appeared for any "consultant ... panvel" search, while "property
        // consultant in navi mumbai" reaches the Navi Mumbai page. This page
        // said "consultant" only once, in passing. The answer lists only the
        // services already on the site (src/data/content.js `services`) and
        // the checks already stated in this page's intro. It mirrors the
        // Business Profile routine's proposed "Property consultant" service
        // (EXP-021), so the website and the listing say the same thing.
        q: 'Is Shri Sidhanath a property consultant in Panvel, or only a broker?',
        a: 'Both. Shri Sidhanath Constructions & Estate Consultant works as a property consultant in Panvel as well as a broker. It advises which micro-market and building suit a budget, values resale flats against local transactions, checks occupancy certificate (OC) status, society NOC and clear title before recommending a flat, and coordinates flat registration and stamp duty once a deal is agreed. Owners and developers can give the desk an exclusive mandate to take one property or a whole inventory to market, and owners who live elsewhere can hand over tenancy administration and upkeep. Call or WhatsApp +91 80655 32578, or visit the office on Plot 18, Sector 7, New Panvel West.',
      },
      {
        q: 'What kind of real estate can I buy or rent in Panvel?',
        a: 'Panvel real estate runs from CIDCO resale flats in New Panvel and Kharghar to new projects around Bhokarpada and the Old Mumbai–Pune Highway, plus rentals near Panvel station, shops and offices, and godowns and industrial units towards Taloja. Shri Sidhanath handles all of it from its New Panvel office: 1, 2 and 3 BHK flats to buy or rent, resale, new projects, commercial property and land. Call or WhatsApp +91 80655 32578 with your budget and preferred area.',
      },
      {
        q: 'Which new residential projects are there in Panvel?',
        a: 'New projects the desk markets in Panvel include Godrej City Panvel, Hiranandani Fortune City and L&T Realty Crestoria Estate at Bhokarpada, Kanakia Mumbai 2.5 – Riverside Homes at Bhokarpada (MahaRERA PR1271012600320, registered as Kanakia Valley), Sai World City at Palaspe Phata (P52000006318, P52000022708 and P52000053727), Today Global Anandam Phase II at Rohinjan (P52000048037), Deep Destiny-2 at Karanjade (PM1270002502941), and Meraki (P52000054448) and Krishna Sapphire (PR1270002502555) at Shedung, mostly 1, 2 and 3 BHK. Check the MahaRERA registration number of any project on the MahaRERA website before booking, and call +91 80655 32578 for what is open today.',
      },
      {
        // Added 2026-11-30. Search Console (Aug–Nov 2026): "best builders in
        // panvel" (12 impressions, position 24.2), "top builders in panvel" (8,
        // 38.1, 1 click), "panvel builders & developers list" (4, 18.5),
        // "builders in panvel" / "builder in panvel" (3 each, 53–54) all landed
        // on the homepage, page 2–6. Developer names come from
        // src/data/projects.js and projectRegister.js; no ranking is claimed.
        q: 'Which builders have new projects in Panvel?',
        a: 'Builders and developers behind the new projects the desk markets in Panvel include Godrej Properties (Godrej City Panvel), Hiranandani Communities (Hiranandani Fortune City, Bhokarpada), Larsen & Toubro Realty (L&T Realty Crestoria Estate, Bhokarpada), Kanakia (Kanakia Mumbai 2.5 – Riverside Homes, Bhokarpada), Paradise Group (Sai World City, Palaspe Phata), Today Global Homes (Anandam Phase II, Rohinjan), Sambhav Arena (Deep Destiny-2, Karanjade), Ekdant Emperia (Meraki, Shedung), Urbanio Infra & Krishna Group (Krishna Sapphire, Shedung) and Emporia World (Emporia Hillcrest), and in New Panvel, Delta Group (Delta Prestige), K T Infra (Sai Vrindavan), Homely Land Developers and Builders (Park 11) and Olive Builders (Sector Green, Akurli). Shri Sidhanath does not rank one builder above another: before booking, compare each project\'s MahaRERA registration, proposed completion date and the builder\'s finished buildings, and call +91 80655 32578 for site visits and what is open today.',
      },
      {
        q: 'Which parts of Panvel does Shri Sidhanath cover?',
        a: 'New Panvel (where the office is), Old Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe — buying, selling, resale, rental and property management in each.',
      },
      {
        // 2026-12-29: every page says the desk handles "selling", but no
        // page told an owner how selling works, although sellers are the
        // other half of every resale deal. Drafted by the Business Profile
        // routine on 18 Dec (EXP-007, AnswerSocrates: "flat sale panvel",
        // "flat sale in new panvel", "flat sell karne ka tarika"); Search
        // Console shows almost no seller searches yet, so this is a
        // completeness change, not a query-led one. Services named are the
        // ones on the homepage (resale valuation, buyer qualification,
        // documentation and handover support, registration and stamp duty
        // coordination); the paperwork list is general Maharashtra resale
        // practice. No fees, timelines or results are promised.
        q: 'How do I sell my flat in Panvel or New Panvel?',
        a: 'Shri Sidhanath works for owners selling resale flats across New Panvel, Old Panvel, Kharghar, Kamothe and Kalamboli, not only for buyers. The desk starts with a valuation based on recent local transactions, agrees its brokerage with you before any work starts, and checks that buyers are genuine before arranging visits. Keep these ready, because buyers and their banks ask for them: the registered agreement you bought the flat with, the society share certificate, paid maintenance and property tax receipts and, for older buildings, the OC (occupancy certificate). For a CIDCO flat, check whether CIDCO transfer permission is needed. Once a price is agreed, the desk coordinates the paperwork, registration at the sub-registrar\'s office and handover. Call or WhatsApp +91 80655 32578 with the building, flat size and floor.',
      },
      {
        q: 'Can I find a CIDCO resale flat in New Panvel through Shri Sidhanath?',
        a: 'Yes. CIDCO resale flats across New Panvel, Old Panvel and Kharghar are a core part of the practice, including an OC (occupancy certificate) check on the building before it is shown as an option.',
      },
      {
        q: 'Is Ulwe a good place to buy near Navi Mumbai International Airport?',
        a: 'Ulwe and neighbouring Dronagiri are the CIDCO nodes closest to Navi Mumbai International Airport (NMIA), which is why they are currently drawing the most new-project enquiries the desk sees. Whether it suits a specific budget and timeline is a conversation, not a blanket yes.',
      },
      {
        q: 'Is there a broker in Panvel for rent — flats, rooms or shops?',
        a: 'Yes. Shri Sidhanath takes rental requirements from tenants and landlords across New Panvel, Old Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe — flats, row houses, shops and offices — with the brokerage agreed up front before any work starts. In Maharashtra a residential rental is normally signed as a leave and licence agreement, which has to be registered, and landlords are expected to share tenant details with the local police for verification; plan for both before the move-in date. Call or WhatsApp +91 80655 32578 with your budget, area and move-in date.',
      },
      {
        // Rewritten 2026-12-01. Search Console (1 Sep–30 Nov 2026): "industrial
        // plot for sale in panvel" (10 impressions, position 8.5) and
        // "commercial property in panvel" (6, position 6.0) landed on the
        // homepage, not this page, and the old answer was one line that never
        // said "plot". Industrial plots, industrial units, godowns, office and
        // retail are property types the business lists in `categories` above
        // and in site.js; nothing new is claimed. The zoning / MIDC leasehold
        // line is buyer guidance, not a service promise.
        q: 'Does Shri Sidhanath handle commercial property in Panvel — shops, offices, godowns or industrial plots?',
        a: 'Yes. Alongside the residential practice, the desk handles commercial property in Panvel to buy or to rent: shops and retail frontage, office floors, godowns, industrial units and industrial plots, with the industrial work concentrated towards Taloja and its MIDC belt. Before committing to an industrial plot, confirm its zoning and whether it is MIDC leasehold or freehold land, since that decides what can be built and how the plot can be transferred. Call or WhatsApp +91 80655 32578 with the size, use and budget you have in mind.',
      },
      {
        // Added 2026-12-01. Search Console (1 Sep–30 Nov 2026) showed the
        // question "where can i find reliable info on upcoming commercial
        // projects near panvel?" (6 impressions, position 4.2) answered by the
        // homepage. Project names, localities, developers and MahaRERA numbers
        // are copied from src/data/projects.js (Greenscape entries); Nerul
        // Central is left out because it has no MahaRERA number yet.
        q: 'Where can I find reliable information on upcoming commercial projects near Panvel?',
        a: 'Start with the MahaRERA website: every registered project has a public page showing its registration number, promoter, approvals and proposed completion date, so check it before paying a booking amount. Commercial projects the desk markets in Navi Mumbai include Cyber Square (Nerul, MahaRERA P51700035100), Cyber Code (Nerul, P51700022442) and Cyber Works (Ghansoli, P51700022663), office spaces by Greenscape on MIDC leasehold land; their details are on the projects page. For shops, offices and godowns in Panvel itself, call or WhatsApp +91 80655 32578 for what is available today.',
      },
      {
        // Added 2026-12-05. Search Console (Sep–Dec 2026): "property dealers in
        // panvel" (16 impressions, position 16.2), a tracked target phrase, is
        // answered only by the homepage, while "real estate agents panvel" (59,
        // 6.0) and "real estate agents in panvel" (30, 6.5) show searchers
        // comparing several agents. Same four checks as the other area pages;
        // the Panvel points (six micro-markets, CIDCO resale) are already
        // stated on this page.
        q: 'How do I choose between property dealers and real estate agents in Panvel?',
        a: 'Check four things before you share a requirement. The dealer or agent should be registered with MahaRERA (the number can be looked up on the MahaRERA website), have recent Google reviews from real clients, agree the brokerage up front before any work starts, and check occupancy certificate (OC) status, society NOC, dues and clear title before showing a resale flat, which matters for the CIDCO resale flats common in New Panvel and Old Panvel. Panvel is also several markets at once, so a dealer who covers New Panvel, Old Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe can shortlist across all of them. Shri Sidhanath is registered under MahaRERA A52000004595, is rated 4.8 on Google from 149 reviews, and has worked in Panvel since 2004 from its office in New Panvel West.',
      },
      {
        // Added 2026-12-05. Search Console (Sep–Dec 2026): "panvel real estate
        // agents contact number" (62 impressions, position 5.4), "panvel room
        // rent agent contact number" (26, 7.4) and "panvel broker number" (24,
        // 3.8). Every other area page answers the contact-number search; this
        // one did not. Phone, address and hours as in src/data/site.js.
        q: 'What is the contact number for a property dealer or rental agent in Panvel?',
        a: 'Call or WhatsApp Shri Sidhanath on +91 80655 32578 for buying, selling, resale or rental property in Panvel, including flats and rooms on rent. The office is at Plot 18, Sector 7, New Panvel West, open 9:00 to 22:00 daily.',
      },
      {
        q: 'How do I book a site visit in Panvel?',
        a: 'Call or WhatsApp +91 80655 32578, or visit the office at Plot 18, Sector 7, New Panvel West (open 9:00 to 22:00, daily) and a visit will be arranged at a time that suits you.',
      },
    ],
  },
  {
    // Added 2026-11-24. Search Console (21 Aug–21 Nov 2026) showed the
    // homepage, not a dedicated page, earning New Panvel searches: "real
    // estate agents in new panvel" (32 impressions, position 10.1), "new
    // panvel real estate agents" (23, 5.0), "property in khanda colony" (16,
    // 5.3), "real estate agents in khanda colony" (7, 1.3). Khanda Colony is
    // the locality the business's own Google Business Profile gives for the
    // office ("Sector 7 Khanda Colony", docs/GBP-CHECKLIST.md). The projects
    // named below come from src/data/projects.js and projectRegister.js.
    id: 'new-panvel',
    slug: 'real-estate-agent-new-panvel.html',
    path: '/real-estate-agent-new-panvel.html',
    navLabel: 'New Panvel',
    breadcrumbLabel: 'New Panvel',
    title: 'Real Estate Agent in New Panvel & Khanda Colony | Shri Sidhanath',
    // 2026-12-21: description was 205 characters (cut off in Google before
    // "Flats, rentals, shops") and the H1 never said "broker". Search Console
    // 20 Sep–19 Dec: "real estate agents in new panvel" 44 appearances at
    // 8.7 and "new panvel real estate agents" 24 at 5.1, both answered by the
    // homepage; this page caught 3 at 26.3. Same phone-first pattern as
    // Kharghar (13 Dec) and Kamothe (20 Dec). No new facts.
    metaDescription:
      'Call +91 80655 32578 — New Panvel real estate agent & property broker, office in Khanda Colony. Flats to buy or rent, shops. MahaRERA, 4.8★ (149 reviews).',
    kicker: 'New Panvel desk',
    h1: 'Real estate agent & property broker in New Panvel — East, West and Khanda Colony',
    lede:
      'The office is in New Panvel itself, on Plot 18, Sector 7, New Panvel West, in the Khanda Colony area. This is the market the desk works every day: flats to buy or rent, shops, and new projects inside the node.',
    intro: [
      "Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agency, property broker and consultant rated 4.8 on Google from 149 reviews, and New Panvel is its home ground. The office is within walking distance of Panvel railway station, so buyers and tenants can drop in, talk through a requirement and go straight on to a site visit.",
      'New Panvel is a CIDCO-planned node of numbered sectors on both sides, East and West. Most enquiries start with a sector, a budget and a flat size. Before a resale flat is shown as an option the desk checks occupancy certificate (OC) status for the building, the society NOC and share certificate, outstanding dues and clear title, and once a deal is agreed it coordinates flat registration and stamp duty payment.',
    ],
    heroImage: '/images/locations/new-panvel-office-1200.webp',
    heroImageSmall: '/images/locations/new-panvel-office-800.webp',
    heroImageAlt: 'The Shri Sidhanath shopfront in New Panvel at night, MahaRERA seal above the door.',
    serviceAreas: ['New Panvel', 'Khanda Colony', 'Panvel', 'Kamothe', 'Kalamboli', 'Kharghar'],
    submarkets: [
      {
        name: 'New Panvel West and Khanda Colony',
        note:
          "The office's own neighbourhood: Google lists it at Sector 7, Khanda Colony. Resale and rental flats in society buildings, plus shops on the neighbourhood's main roads, shown by a desk that is a short walk away.",
      },
      {
        name: 'New Panvel East',
        note:
          'Flats to buy or rent on the East side, handled by the same desk and the same phone number, so a shortlist can mix options from East and West.',
      },
      {
        name: 'New projects in New Panvel',
        note:
          'Projects the desk markets inside the node include Delta Prestige (Delta Group, Sector 17, 2 and 3 BHK), Sai Vrindavan (K T Infra, Plot 30+31, Sector 17, New Panvel West, MahaRERA P52000055382) Park 11 (Homely Land Developers and Builders, 1 and 2 BHK, MahaRERA PR1270002500699) and Sector Green (Olive Builders, 2 and 3 BHK, Akurli, MahaRERA PR1271012502204). Details are on the projects page.',
      },
      {
        name: 'Rentals near Panvel station',
        note:
          'Flats and rooms on rent for tenants who want the station within reach, and for landlords looking for a tenant, with the brokerage agreed up front before any work starts.',
      },
    ],
    faqs: [
      {
        q: 'Who is a reliable real estate agent or property consultant in New Panvel?',
        a: 'Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agent, property broker and consultant with its office in Sector 7, New Panvel West, rated 4.8 on Google from 149 reviews. It handles buying, selling, resale and rentals across New Panvel East and West. Call or WhatsApp +91 80655 32578.',
      },
      {
        q: 'What is the contact number for a property broker in New Panvel?',
        a: 'Call or WhatsApp Shri Sidhanath on +91 80655 32578, open 9:00 to 22:00 daily. Tell the desk the sector, budget and flat size you want and whether you are buying or renting, and it will shortlist what is currently available in New Panvel.',
      },
      {
        q: 'How do I choose between real estate agents in New Panvel?',
        a: 'Check four things before you share a requirement. The agent should be registered with MahaRERA (the number can be looked up on the MahaRERA website), have recent Google reviews from real clients, agree the brokerage up front before any work starts, and check occupancy certificate (OC) status, society NOC and clear title before showing a resale flat. In New Panvel it also helps if the office is in the node, so you can walk in and go straight on to a site visit. Shri Sidhanath is registered under MahaRERA A52000004595, is rated 4.8 on Google from 149 reviews, and its office is in Sector 7, New Panvel West.',
      },
      {
        q: 'Is there a real estate agent in Khanda Colony?',
        a: 'Yes. The Shri Sidhanath office is in Khanda Colony itself: Office 1, Siddhivinayak Krupa CHS Ltd, Plot 18, Sector 7, New Panvel West, Navi Mumbai 410206. Walk in between 9:00 and 22:00 any day, or call +91 80655 32578 first.',
      },
      {
        q: 'Which new projects can I buy into in New Panvel?',
        a: 'Projects the desk markets in New Panvel include Delta Prestige (2 and 3 BHK, Sector 17), Sai Vrindavan (Sector 17, New Panvel West, MahaRERA P52000055382, proposed completion December 2029) Park 11 (1 and 2 BHK, MahaRERA PR1270002500699, proposed completion May 2029) and Sector Green (2 and 3 BHK, Akurli, MahaRERA PR1271012502204, proposed completion December 2029). Availability and prices change, so call for what is open today.',
      },
      {
        q: 'Can you help me rent a flat in New Panvel?',
        a: 'Yes. The desk takes rental requirements from tenants and landlords across New Panvel, with the brokerage agreed before any work starts. In Maharashtra a residential rental is normally signed as a leave and licence agreement, which has to be registered, and landlords are expected to share tenant details with the local police for verification; plan for both before the move-in date.',
      },
      {
        q: 'What checks are done on a resale flat in New Panvel?',
        a: 'Occupancy certificate (OC) status for the building, the society NOC and share certificate, outstanding maintenance and other dues, and clear title, before the flat is shown as an option. Flat registration and stamp duty payment are coordinated once a deal is agreed.',
      },
    ],
  },
  {
    id: 'raigad',
    slug: 'real-estate-agent-raigad.html',
    path: '/real-estate-agent-raigad.html',
    navLabel: 'Raigad',
    breadcrumbLabel: 'Raigad',
    title: 'Real Estate Agent in Raigad, Khopoli & Karjat | Shri Sidhanath',
    metaDescription:
      "Call +91 80655 32578 — Raigad real estate agent for land, NA plots and property in Khopoli, Karjat and Pen–Alibaug. MahaRERA-registered, 4.8★ on Google.",
    kicker: 'Raigad district',
    h1: 'Real estate agent in Raigad district — Khopoli, Karjat and the Pen–Alibaug corridor',
    lede:
      'Where land and plotted development sit: NA plots, villa plots and agricultural land across Raigad, advised on from the same MahaRERA-registered desk that runs the Panvel practice.',
    intro: [
      "Raigad district, south of Panvel, is where Shri Sidhanath's land and plotted-development work concentrates — NA (non-agricultural) plots, villa plots and agricultural land, alongside flats and bungalows, handled by the same MahaRERA-registered (A52000004595) desk based in New Panvel.",
      "Khopoli and Karjat anchor that coverage, with enquiries extending into the wider corridor toward Pen and Alibaug. Title, zoning and approval status are checked on every parcel before it is put in front of a buyer — a non-negotiable step with land, where paperwork problems are harder to undo than with a flat.",
    ],
    heroImage: '/images/locations/raigad-aero-state-khopoli-1200.webp',
    heroImageSmall: '/images/locations/raigad-aero-state-khopoli-800.webp',
    heroImageAlt: 'Aero State T3, Khopoli: the landscaped entrance gate and approach road.',
    serviceAreas: ['Raigad', 'Khopoli', 'Karjat'],
    submarkets: [
      {
        name: 'Khopoli',
        note:
          'A core node for plotted development in the practice\'s Raigad coverage — land and plots, including branded projects such as Aero State.',
      },
      {
        name: 'Karjat',
        note:
          'NA plots, villa plots and agricultural land, extending the practice\'s Khopoli coverage further along the Mumbai–Pune rail and road corridor, plus new flats such as Residences at Kalpataru Aria (Kalpataru, 2 BHK, Varne, MahaRERA P52000080104).',
      },
      {
        name: 'Neral',
        note:
          'Neighbouring Karjat on the same corridor; enquiries here are usually for agricultural land and weekend-home plots rather than ready flats.',
      },
      {
        name: 'Pen & Alibaug corridor',
        note:
          'The wider district toward Pen and Alibaug, where the desk advises buyers and investors evaluating land on the same title, zoning and approval basis as the Khopoli–Karjat belt — this is advisory coverage, not a claim of an office or a completed transaction in every town named.',
      },
    ],
    faqs: [
      {
        q: 'Does Shri Sidhanath deal in land and plots in Raigad district?',
        a: 'Yes. NA plots, villa plots and agricultural land across Khopoli, Karjat and the wider Raigad district are a core part of the practice, alongside flats and bungalows. Title, zoning and approvals are checked on every parcel before it is recommended.',
      },
      {
        q: 'What is an NA plot?',
        a: 'An NA (non-agricultural) plot is agricultural land that has been officially converted for non-agricultural use — residential, commercial or industrial — by the relevant authority. Buying agricultural land that has not been converted carries real restrictions on what can be built, which is why conversion status is checked before any Raigad land deal is recommended.',
      },
      {
        q: 'Is Khopoli a good place to invest in a plot?',
        a: 'Khopoli is one of the desk\'s core areas in Raigad district for plotted development, including branded projects. Whether it suits a specific budget, timeline and use case (residence, weekend home or investment) depends on the individual parcel — call +91 80655 32578 to discuss a shortlist.',
      },
      {
        q: 'Are there new flats for sale in Karjat?',
        a: 'Yes. Alongside land and plots, the desk markets new flats in Karjat such as Residences at Kalpataru Aria at Varne (Kalpataru, 2 BHK, MahaRERA P52000080104). Check the registration on the MahaRERA website before booking, and call +91 80655 32578 for site visits and current availability.',
      },
      {
        q: 'Does Shri Sidhanath cover Alibaug or Pen?',
        a: 'The desk advises buyers and investors looking in the wider corridor toward Pen and Alibaug on the same basis as its core Khopoli–Karjat coverage — title, zoning and approval checks first. Depth of coverage there is less than in Khopoli and Karjat, so it is worth a direct call to confirm fit for a specific parcel.',
      },
      {
        q: 'How do I contact a real estate agent for Raigad district property?',
        a: 'Call or WhatsApp +91 80655 32578. The desk is based in New Panvel (Plot 18, Sector 7, New Panvel West), open 9:00 to 22:00 daily, and is MahaRERA-registered under A52000004595.',
      },
    ],
  },
  {
    id: 'navi-mumbai',
    slug: 'real-estate-agent-navi-mumbai.html',
    path: '/real-estate-agent-navi-mumbai.html',
    navLabel: 'Navi Mumbai',
    breadcrumbLabel: 'Navi Mumbai',
    // 2026-12-12: was 'Real Estate Agent & Property Consultant in Navi Mumbai
    // | Shri Sidhanath' (71 characters, cut off in Google and the one warning
    // npm run check:seo raised). Search Console 5–11 Dec: the page had 115
    // appearances, 0 clicks, average position 19.8 (16.8 the week before).
    title: 'Real Estate Agent & Consultant in Navi Mumbai | Shri Sidhanath',
    metaDescription:
      // 2026-12-22: was 210 characters, so Google cut it off before the
      // areas; now phone-first like the Kharghar, Kamothe and New Panvel pages.
      "Call +91 80655 32578 — Navi Mumbai real estate agent, property consultant & broker for Kharghar, Kamothe, Kalamboli & Ulwe. MahaRERA, 4.8★ (149 reviews).",
    kicker: 'Navi Mumbai',
    // 2026-12-12: the H1, lede and areaServed led with Vashi, Nerul and
    // Belapur, the nodes this page itself says are covered only on request,
    // while the intro, cards and FAQs say the deepest coverage is the Panvel
    // node. They now lead with Kharghar, Kamothe, Kalamboli, Ulwe and Taloja
    // (the areas the business serves day to day); Vashi, Nerul and Belapur
    // stay in the copy, cards, FAQs and areaServed. No new facts.
    h1: 'Real estate agent & property consultant in Navi Mumbai — Kharghar, Kamothe, Kalamboli, Ulwe & Taloja',
    lede:
      'One MahaRERA-registered desk for Navi Mumbai\'s Panvel side — Kharghar, Kamothe, Kalamboli, Ulwe and Taloja — run from the office in New Panvel, with Vashi, Nerul and Belapur taken on request.',
    intro: [
      "As a real estate agent and property broker, Shri Sidhanath's deepest coverage in Navi Mumbai is the Panvel node — Kharghar, Kamothe, Kalamboli, Taloja and Ulwe — run from the practice's own office in New Panvel. The same MahaRERA-registered (A52000004595) desk also takes buying, selling, resale and rental requirements in Navi Mumbai's other established nodes: Vashi, Nerul and Belapur.",
      "This is advisory coverage in the same vein as the practice's selective mandates in Mumbai, Thane and Pune — real requirements the desk works on, not a claim of an office or an exclusive listing in every node named. For a buyer who wants a shortlist across more than one part of Navi Mumbai without talking to five different agents, it is one desk and one phone number.",
    ],
    heroImage: '/images/locations/navi-mumbai-lunaris-1200.webp',
    heroImageSmall: '/images/locations/navi-mumbai-lunaris-800.webp',
    heroImageAlt: 'Lunaris by Raheja, Navi Mumbai: residential towers above a wooded ridge at sunset.',
    serviceAreas: ['Navi Mumbai', 'Kharghar', 'Kamothe', 'Kalamboli', 'Ulwe', 'Taloja', 'Vashi', 'Nerul', 'Belapur'],
    submarkets: [
      // 2026-12-06: the intro and H1 say the desk's deepest Navi Mumbai
      // coverage is the Panvel node, but the cards only described Kharghar
      // plus the advisory nodes (Vashi, Nerul, Belapur). Kamothe, Ulwe,
      // Kalamboli and Taloja added, using facts already on the Panvel, Kamothe and
      // Kalamboli pages; nodes with their own page link to it.
      {
        name: 'Kharghar',
        pagePath: '/real-estate-agent-kharghar.html',
        note:
          'The desk\'s deepest Navi Mumbai coverage outside Panvel itself — resale and rental flats across CIDCO-origin and newer buildings alike.',
      },
      {
        name: 'Kamothe',
        pagePath: '/real-estate-agent-kamothe.html',
        note:
          'A CIDCO-planned node of numbered sectors between Kharghar and Kalamboli: resale and rental flats, and shops along its main roads. Mansarovar and Khandeshwar are the nearby Harbour line stations.',
      },
      {
        name: 'Ulwe',
        note:
          'A CIDCO node that sits closest to Navi Mumbai International Airport, alongside neighbouring Dronagiri — the area drawing the most new-project interest right now.',
      },
      {
        name: 'Kalamboli',
        pagePath: '/real-estate-agent-kalamboli.html',
        note:
          'Where the Sion–Panvel Highway meets the Mumbai–Pune Expressway: CIDCO-sector flats to buy or rent, and shops and commercial units along its busy roads.',
      },
      {
        name: 'Taloja',
        note:
          'Industrial estate alongside residential growth: flats to buy or rent, plus godowns, industrial units and industrial plots near Taloja\'s MIDC belt.',
      },
      {
        name: 'Vashi',
        note:
          'Navi Mumbai\'s established commercial and residential hub; enquiries here are handled on the same advisory basis as the practice\'s Mumbai and Thane work.',
      },
      {
        name: 'Nerul',
        note:
          'A planned residential node with a steady resale market; requirements are shortlisted and checked the same way as the Panvel-side markets.',
      },
      {
        name: 'Belapur (CBD Belapur)',
        note:
          'Navi Mumbai\'s administrative and commercial centre; the desk takes residential and office-space requirements here on request.',
      },
    ],
    faqs: [
      {
        q: 'Does Shri Sidhanath work as a real estate agent in Navi Mumbai outside Panvel?',
        a: 'Yes. Alongside its deepest coverage in the Panvel node (Kharghar, Kamothe, Kalamboli, Taloja, Ulwe), the desk takes buying, selling, resale and rental requirements in Vashi, Nerul and Belapur on an advisory basis, the same way it handles selective mandates in Mumbai, Thane and Pune.',
      },
      {
        q: 'Which part of Navi Mumbai does Shri Sidhanath know best?',
        a: 'Kharghar and the Panvel node — Kamothe, Kalamboli, Taloja and Ulwe — where the practice is based and where it has the deepest local knowledge. Vashi, Nerul and Belapur are covered on request.',
      },
      {
        q: 'Can Shri Sidhanath help with a flat in Vashi or Nerul?',
        a: 'Yes, on an advisory basis — call +91 80655 32578 with the budget, configuration and timeline and the desk will work the requirement, drawing on the same documentation, valuation and registration process used across its Panvel-node transactions.',
      },
      {
        q: 'Is Shri Sidhanath MahaRERA registered for work across Navi Mumbai?',
        a: 'Yes. The registration (MahaRERA A52000004595) is held by the agency, not by a single locality, so it applies to every transaction the desk handles, in any Navi Mumbai node.',
      },
      {
        // 2026-12-06: Search Console (8 Nov–5 Dec) has the plural phrasings
        // ranking far below the singular: "navi mumbai real estate agents"
        // 11 impressions at 24.1, "real estate agents navi mumbai" 11 at 11,
        // "real estate agents in navi mumbai" 3 at 11.3, and "property
        // dealer(s) in navi mumbai" 5 at 27–64. Question and opening now use
        // those words; the four checks and facts are unchanged.
        // 2026-12-28: answer also says "real estate brokers" ("top real
        // estate brokers in navi mumbai" 2 at 7; no page used the phrase).
        q: 'How do I choose the best real estate agent or consultant in Navi Mumbai?',
        a: 'When comparing real estate agents, real estate brokers, property dealers and consultants in Navi Mumbai, check four things before you share a requirement. The agent should be registered with MahaRERA (the number can be looked up on the MahaRERA website), have recent Google reviews from real clients, agree the brokerage up front before any work starts, and check occupancy certificate (OC) status, society NOC and clear title before showing a resale flat. Shri Sidhanath is registered under MahaRERA A52000004595, is rated 4.8 on Google from 149 reviews, and works that way across Kharghar, Kamothe, Ulwe and the Panvel node.',
      },
      {
        // 2026-12-22: Search Console (21 Sep–20 Dec) has "real estate
        // company / companies in navi mumbai" and "top real estate companies
        // in navi mumbai" (20 appearances, positions 30–62) answered by the
        // homepage, which never uses the word "company". Many such searchers
        // mean developers, so the answer says plainly what the business is
        // and is not. Projects named are already in src/data/projects.js.
        q: 'Is Shri Sidhanath a real estate company in Navi Mumbai, or a builder?',
        a: 'Shri Sidhanath Constructions & Estate Consultant is a real estate company in the sense most buyers mean: a MahaRERA-registered (A52000004595) agency and property consultancy, working in Panvel since 2004 from its office in New Panvel. It is not the developer of the projects it markets. Many lists of top real estate companies in Navi Mumbai are lists of builders; the desk works alongside them, marketing developers\' projects such as Sai World Empire by Paradise Group in Kharghar, Metro One by Today Shyam Developers at the Navade–Roadpali junction, and Greenscape\'s Cyber Square and Cyber Code office projects in Nerul, as well as resale flats and rentals across Kharghar, Kamothe, Kalamboli, Ulwe and Taloja. The "Constructions" in the name reflects hands-on construction and project experience, which the desk uses to read a plan, a specification and a stage of completion before recommending a project.',
      },
      {
        q: 'What is the contact number for a property broker in Navi Mumbai?',
        a: 'Call or WhatsApp Shri Sidhanath on +91 80655 32578 for buying, selling, resale or rental property in Navi Mumbai: Kharghar, Kamothe, Ulwe and the Panvel node, or Vashi, Nerul and Belapur on request. The office is at Plot 18, Sector 7, New Panvel West, open 9:00 to 22:00 daily.',
      },
    ],
  },
  {
    id: 'kharghar',
    slug: 'real-estate-agent-kharghar.html',
    path: '/real-estate-agent-kharghar.html',
    navLabel: 'Kharghar',
    breadcrumbLabel: 'Kharghar',
    title: 'Property Broker & Real Estate Agent in Kharghar | Shri Sidhanath',
    metaDescription:
      "Call +91 80655 32578 — Kharghar property broker & real estate agent for flats to buy, resale and rent. MahaRERA-registered, 4.8★ on Google (149 reviews).",
    kicker: 'Kharghar',
    h1: 'Real estate agent & property broker in Kharghar — flats to buy, resale and rent',
    lede:
      "Kharghar sits inside the Panvel node the practice knows best: the same MahaRERA-registered desk that works New Panvel and Kamothe handles Kharghar buying, resale and rental requirements.",
    intro: [
      "Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agency, property broker and consultant based in New Panvel. Kharghar is part of its core coverage alongside Kamothe, Kalamboli, Taloja and Ulwe, and the desk takes buying, selling, resale and rental requirements there.",
      "The practice markets Kharghar projects including Sai World Empire (Sector 36, opposite CIDCO Valleyshilp), Symphony and Adhiraj. For resale and rental flats the desk checks the paperwork that matters before a flat is shown as an option — occupancy certificate (OC) status for older buildings, society NOC, outstanding dues and clear title — and coordinates flat registration and stamp duty once a deal is agreed.",
    ],
    heroImage: '/images/locations/new-panvel-office-1200.webp',
    heroImageSmall: '/images/locations/new-panvel-office-800.webp',
    heroImageAlt: 'The Shri Sidhanath shopfront in New Panvel at night, MahaRERA seal above the door.',
    serviceAreas: ['Kharghar', 'Navi Mumbai', 'Kamothe', 'New Panvel', 'Panvel'],
    submarkets: [
      {
        name: 'Resale flats in Kharghar',
        note:
          'CIDCO-origin buildings and newer towers side by side. Each resale option is checked for OC status, society NOC, dues and title before it is recommended.',
      },
      {
        name: 'Rental flats in Kharghar',
        note:
          'Rental requirements for tenants and landlords, agreed with the brokerage fixed up front rather than discovered at the end.',
      },
      // Added 2026-12-19. Kharghar is the area page with the most Google
      // appearances (153 in 11-17 Dec, avg position 8.4, 0 clicks) but, unlike
      // the Kamothe and Kalamboli pages, it said nothing local: no station, no
      // commute. These two cards and the "which part of Kharghar" FAQ add that
      // context. Facts: Kharghar station is on the Harbour line; Navi Mumbai
      // Metro Line 1 (CBD Belapur to Pendhar, through Kharghar, stations
      // include Central Park) opened 17 Nov 2023 (CIDCO; Wikipedia "Line 1
      // (Navi Mumbai Metro)"). No sector numbers beyond those already on the page.
      {
        name: 'Near Kharghar station',
        note:
          'Kharghar railway station is on the Harbour line, so tenants and buyers who commute by train usually start with the sectors within walking distance of it. Resale and rental flats here are mostly in CIDCO-origin society buildings.',
      },
      {
        name: 'Along Metro Line 1 and the newer sectors',
        note:
          'Navi Mumbai Metro Line 1 runs from CBD Belapur through Kharghar, past Central Park, to Pendhar. The newer towers are mostly in the higher-numbered sectors on the Taloja side, such as Sector 36, where Sai World Empire stands.',
      },
      {
        name: 'New projects in Kharghar',
        note:
          'Projects the desk markets here include Sai World Empire (Sector 36, opposite CIDCO Valleyshilp), Symphony and Adhiraj. See the projects page for the current list.',
      },
      {
        name: 'Beyond Kharghar',
        note:
          'Buyers comparing Kharghar with its neighbours can shortlist across Kamothe, New Panvel and Ulwe with the same desk and the same phone number.',
      },
    ],
    faqs: [
      {
        q: 'Who is a reliable real estate agent in Kharghar?',
        a: 'Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agent based in New Panvel, rated 4.8 on Google from 149 reviews. Kharghar is part of its core coverage for buying, selling, resale and rentals.',
      },
      {
        // 2026-12-28: Search Console (29 Nov–26 Dec) has "real estate brokers
        // in kharghar" (9 appearances, position 14) and "estate agents in
        // kharghar" (5, 15.2) well below "brokers in kharghar" (7.7); no page
        // on the site used the words "real estate broker". Wording only.
        q: 'How do I choose between real estate agents and brokers in Kharghar?',
        a: 'When comparing real estate agents and real estate brokers in Kharghar, check four things before you share a requirement. The agent should be registered with MahaRERA (the number can be looked up on the MahaRERA website), have recent Google reviews from real clients, agree the brokerage up front before any work starts, and check occupancy certificate (OC) status, society NOC, dues and clear title before showing a resale flat, which matters in Kharghar because CIDCO-origin buildings and newer towers stand side by side. Many Kharghar buyers also compare Kamothe, New Panvel and Ulwe, so an agent who covers those nodes too can shortlist across all of them. Shri Sidhanath is registered under MahaRERA A52000004595, is rated 4.8 on Google from 149 reviews, and covers Kharghar and its neighbours from its New Panvel office.',
      },
      {
        q: 'Does Shri Sidhanath have flats for sale in Kharghar?',
        a: 'The desk markets Kharghar projects including Sai World Empire (Sector 36), Symphony and Adhiraj, and also handles resale flats. Call +91 80655 32578 with your budget and configuration and the desk will shortlist what is currently available.',
      },
      {
        q: 'Is there a broker in Kharghar who handles rentals?',
        a: 'Yes. Shri Sidhanath takes rental requirements from both tenants and landlords in Kharghar, with the brokerage agreed up front before any work starts. In Maharashtra a residential rental is normally signed as a leave and licence agreement, which has to be registered, and landlords are expected to share tenant details with the local police for verification; plan for both before the move-in date. Call or WhatsApp +91 80655 32578 with your budget, sector and move-in date.',
      },
      {
        q: 'Which part of Kharghar should I look at to buy or rent a flat?',
        a: 'Start from your commute and the age of building you want. If you travel by Harbour line train, look first at the sectors within walking distance of Kharghar station. If you travel within Navi Mumbai, the sectors along Metro Line 1, which runs from CBD Belapur through Kharghar and Central Park to Pendhar, are worth comparing. Newer towers are mostly in the higher-numbered sectors on the Taloja side, while the sectors nearer the station are mostly older CIDCO-origin society buildings, where OC status and society paperwork need a closer look. Call or WhatsApp +91 80655 32578 with your budget, flat size and where you travel to, and the desk will shortlist across Kharghar and, if useful, Kamothe next door.',
      },
      {
        q: 'What checks are done on a resale flat in Kharghar?',
        a: 'Occupancy certificate (OC) status for the building, society NOC, outstanding dues and clear title, before the flat is shown as an option. Flat registration and stamp duty payment are coordinated once a deal is agreed.',
      },
      {
        q: 'What is the contact number for a property broker in Kharghar?',
        a: 'Call or WhatsApp Shri Sidhanath on +91 80655 32578 for buying, selling, resale or rental property in Kharghar. The office is at Plot 18, Sector 7, New Panvel West, open 9:00 to 22:00 daily.',
      },
    ],
  },
  {
    id: 'kamothe',
    slug: 'real-estate-agent-kamothe.html',
    path: '/real-estate-agent-kamothe.html',
    navLabel: 'Kamothe',
    breadcrumbLabel: 'Kamothe',
    title: 'Real Estate Agent & Broker in Kamothe | Shri Sidhanath',
    metaDescription:
      "Call +91 80655 32578 — Kamothe property broker & real estate agent for resale flats, rentals and shops. MahaRERA-registered, 4.8★ on Google (149 reviews).",
    kicker: 'Kamothe',
    h1: 'Real estate agent & property broker in Kamothe — resale flats, rentals and shops',
    lede:
      'Kamothe sits between Kharghar and Kalamboli, a short drive from the New Panvel office: resale and rental flats in its numbered sectors, and shops along its main roads.',
    intro: [
      "Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agency, property broker and consultant based in New Panvel, rated 4.8 on Google from 149 reviews. Kamothe is part of its core coverage alongside Kharghar, Kalamboli, Taloja and Ulwe, and most of the Kamothe work is resale and rental: buyers and tenants looking for a flat, owners looking to sell or let one, and shopkeepers looking for frontage.",
      "Kamothe is a CIDCO-planned node laid out in numbered sectors along the Sion–Panvel Highway, so most enquiries start with a sector and a budget rather than a project name. Before a resale flat is shown as an option the desk checks the paperwork that matters: occupancy certificate (OC) status for the building, the society's NOC and share certificate, outstanding dues and clear title. Flat registration and stamp duty are coordinated once a deal is agreed.",
    ],
    heroImage: '/images/locations/new-panvel-office-1200.webp',
    heroImageSmall: '/images/locations/new-panvel-office-800.webp',
    heroImageAlt: 'The Shri Sidhanath shopfront in New Panvel at night, MahaRERA seal above the door.',
    serviceAreas: ['Kamothe', 'Navi Mumbai', 'Kharghar', 'Kalamboli', 'New Panvel', 'Panvel'],
    submarkets: [
      {
        name: 'Resale flats in Kamothe',
        note:
          '1, 2 and 3 BHK flats in CIDCO-origin society buildings and newer towers. Each option is checked for OC status, society NOC, dues and title before it is recommended.',
      },
      {
        name: 'Flats and rooms on rent in Kamothe',
        note:
          'Rental requirements from tenants and landlords, with the brokerage agreed up front. Commuters usually ask about the Harbour line first: Mansarovar and Khandeshwar are the nearby stations.',
      },
      // Added 2026-12-20, same treatment as the Kharghar page on 19 Dec.
      // Search Console (3 months): "kamothe real estate agent" 30 appearances
      // at 8.4, "real estate agents in kamothe" 17 at 11.6, "kamothe broker
      // contact number" 21 (3.8 on this page, 14.8 when the homepage answers).
      // Facts: Mansarovar and Khandeshwar are consecutive Harbour line stations
      // between Kharghar and Panvel (Central Railway); the Sion–Panvel Highway
      // was already on this page. No sector numbers, prices or new claims.
      {
        name: 'Near Mansarovar and Khandeshwar stations',
        note:
          'Mansarovar and Khandeshwar, the two Harbour line stations between Kharghar and Panvel, are the stations Kamothe commuters use. Tenants and buyers who travel by train usually start with the sectors within walking or short auto distance of one of them.',
      },
      {
        name: 'Shops and commercial frontage',
        note:
          "Shops and small commercial units on Kamothe's main roads and its retail strip, to buy or to rent, alongside the residential work.",
      },
      {
        name: 'Kamothe and its neighbours',
        note:
          'Buyers comparing Kamothe with Kharghar, Kalamboli or New Panvel can shortlist across all four with the same desk and the same phone number.',
      },
    ],
    faqs: [
      {
        q: 'Who is a reliable real estate agent in Kamothe?',
        a: 'Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agent and property broker based in New Panvel, rated 4.8 on Google from 149 reviews. Kamothe is part of its core coverage for buying, selling, resale and rentals. Call or WhatsApp +91 80655 32578.',
      },
      {
        q: 'What is the contact number for a property broker in Kamothe?',
        a: 'Call or WhatsApp Shri Sidhanath on +91 80655 32578, open 9:00 to 22:00 daily. Share the sector, budget and configuration you want and the desk will shortlist what is currently available in Kamothe.',
      },
      {
        q: 'How do I choose between real estate agents in Kamothe?',
        a: 'Check four things before you share a requirement. The agent should be registered with MahaRERA (the number can be looked up on the MahaRERA website), have recent Google reviews from real clients, agree the brokerage up front before any work starts, and check occupancy certificate (OC) status, society NOC, dues and clear title before showing a resale flat, which matters in Kamothe because its sectors mix CIDCO-origin society buildings with newer towers. Shri Sidhanath is registered under MahaRERA A52000004595, is rated 4.8 on Google from 149 reviews, and covers Kamothe from its New Panvel office.',
      },
      {
        q: 'Can you help me rent a flat or a room in Kamothe?',
        a: 'Yes. The desk takes rental requirements from tenants and landlords in Kamothe, with the brokerage agreed before any work starts. In Maharashtra a residential rental is normally signed as a leave and licence agreement, which has to be registered, and landlords are expected to share tenant details with the local police for verification; plan for both before the move-in date.',
      },
      {
        q: 'Which part of Kamothe should I look at to buy or rent a flat?',
        a: 'Start from how you travel. If you commute by Harbour line train, look first at the sectors nearest Mansarovar or Khandeshwar station. If you mostly drive, the sectors closer to the Sion–Panvel Highway make the run towards Kharghar, Vashi or Mumbai easier. Across Kamothe, CIDCO-origin society buildings and newer towers stand side by side, so the age of the building matters as much as the sector: older buildings need a closer look at OC status and society paperwork. Call or WhatsApp +91 80655 32578 with your budget, flat size and where you travel to, and the desk will shortlist across Kamothe and, if useful, Kharghar or Kalamboli next door.',
      },
      {
        q: 'What checks are done on a resale flat in Kamothe?',
        a: 'Occupancy certificate (OC) status for the building, the society NOC and share certificate, outstanding maintenance and other dues, and clear title, before the flat is shown as an option. Flat registration and stamp duty payment are coordinated once a deal is agreed.',
      },
      {
        q: 'Is Kamothe or Kharghar better for buying a flat?',
        a: 'It depends on budget and commute. Kamothe and Kharghar are neighbouring nodes, and buyers often compare the two on price, building age and distance to the station. The desk covers both, so a shortlist can include options from each.',
      },
      {
        q: 'Where is the Shri Sidhanath office for Kamothe enquiries?',
        a: 'Office 1, Siddhivinayak Krupa CHS Ltd, Plot 18, Sector 7, New Panvel West, Navi Mumbai 410206, open 9:00 to 22:00 daily. Site visits in Kamothe are arranged at a time that suits you.',
      },
    ],
  },
  {
    id: 'kalamboli',
    slug: 'real-estate-agent-kalamboli.html',
    path: '/real-estate-agent-kalamboli.html',
    navLabel: 'Kalamboli',
    breadcrumbLabel: 'Kalamboli',
    title: 'Real Estate Agent & Broker in Kalamboli | Shri Sidhanath',
    metaDescription:
      'Call +91 80655 32578 — Kalamboli property broker & real estate agent for resale flats, rentals, shops and new projects. MahaRERA, 4.8★ (149 reviews).',
    kicker: 'Kalamboli',
    h1: 'Real estate agent & property broker in Kalamboli — resale flats, rentals and commercial space',
    lede:
      'Kalamboli sits at the junction where the Sion–Panvel Highway meets the Mumbai–Pune Expressway, next to New Panvel: CIDCO-sector flats to buy or rent, and shops and commercial units along its busy roads.',
    intro: [
      "Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agency, property broker and consultant based in New Panvel, rated 4.8 on Google from 149 reviews. Kalamboli is part of its core coverage alongside Kharghar, Kamothe, Taloja and Ulwe. Most of the Kalamboli work is resale and rental — families and working tenants looking for a flat, owners looking to sell or let one — plus shops and commercial frontage, where the junction's traffic brings footfall.",
      'Kalamboli is a CIDCO-planned node of numbered sectors, best known for its road links and for the steel market on its edge. It has no Harbour line station of its own, so tenants and buyers who commute by train usually ask first how far a flat is from Khandeshwar or Panvel station; those who drive to Mumbai or Pune ask about the Expressway. Before a resale flat is recommended, the desk checks occupancy certificate (OC) status, the society NOC and share certificate, outstanding dues and clear title, and coordinates flat registration and stamp duty once a deal is agreed.',
    ],
    heroImage: '/images/locations/new-panvel-office-1200.webp',
    heroImageSmall: '/images/locations/new-panvel-office-800.webp',
    heroImageAlt: 'The Shri Sidhanath shopfront in New Panvel at night, MahaRERA seal above the door.',
    serviceAreas: ['Kalamboli', 'Navi Mumbai', 'New Panvel', 'Kamothe', 'Taloja', 'Panvel'],
    submarkets: [
      {
        name: 'Resale flats in Kalamboli',
        note:
          '1, 2 and 3 BHK flats in CIDCO-origin society buildings and newer towers across its sectors, each checked for OC status, society NOC, dues and title before it is shown.',
      },
      {
        name: 'Flats on rent in Kalamboli',
        note:
          'Rental requirements from tenants and landlords, brokerage agreed up front. A common brief: a flat that keeps the Expressway, the JNPT road and Khandeshwar or Panvel station within easy reach.',
      },
      {
        name: 'Shops and commercial units',
        note:
          'Shops and commercial frontage on Kalamboli’s main roads, to buy or to rent. Godown enquiries along the highway corridors are taken by the same commercial desk that covers Taloja.',
      },
      {
        // Added 2026-12-07. The client added Intelligentia Supreme (Kalamboli)
        // and Metro One (Navade–Roadpali junction) to src/data/projects.js on
        // 6 Dec; until then this page marketed no Kalamboli project. Names,
        // developers, configurations and MahaRERA numbers are copied from
        // projects.js; no price is restated (prices change).
        name: 'New projects in Kalamboli',
        note:
          'New flats the desk markets here include Intelligentia Supreme (Haware Properties, 1 and 2 BHK, MahaRERA PR1270002601146) and, at the Navade–Roadpali junction on Kalamboli’s edge, Metro One (Today Shyam Developers, 1 and 2 BHK, MahaRERA P52000015331). Starting prices are on the projects page.',
      },
      {
        name: 'Kalamboli and New Panvel',
        note:
          'The office is a short drive away in New Panvel West, so buyers weighing Kalamboli against New Panvel, Kamothe or Taloja can shortlist across all of them with one desk and one phone number.',
      },
    ],
    faqs: [
      {
        q: 'Who is a reliable real estate agent in Kalamboli?',
        a: 'Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agent and property broker based in New Panvel, next to Kalamboli, rated 4.8 on Google from 149 reviews. It handles buying, selling, resale and rentals in Kalamboli. Call or WhatsApp +91 80655 32578.',
      },
      {
        q: 'What is the contact number for a property broker in Kalamboli?',
        a: 'Call or WhatsApp Shri Sidhanath on +91 80655 32578, open 9:00 to 22:00 daily. Tell the desk the sector, budget and flat size you want in Kalamboli, and whether you are buying or renting, and it will shortlist what is available.',
      },
      {
        q: 'How do I choose between real estate agents in Kalamboli?',
        a: 'Check four things before you share a requirement. The agent should be registered with MahaRERA (the number can be looked up on the MahaRERA website), have recent Google reviews from real clients, agree the brokerage up front before any work starts, and check occupancy certificate (OC) status, society NOC, dues and clear title before showing a resale flat. In Kalamboli, ask too whether the agent handles shops and commercial units, since much of the demand there is along its main roads. Shri Sidhanath is registered under MahaRERA A52000004595, is rated 4.8 on Google from 149 reviews, and handles residential and commercial work in Kalamboli from its New Panvel office.',
      },
      {
        q: 'Can you find me a flat on rent in Kalamboli?',
        a: 'Yes. The desk takes rental requirements from tenants and landlords in Kalamboli, with the brokerage agreed before any work starts. A residential rental in Maharashtra is normally signed as a registered leave and licence agreement, and landlords are expected to share tenant details with the local police for verification, so allow time for both before moving in.',
      },
      {
        q: 'Do you handle shops or commercial property in Kalamboli?',
        a: 'Yes. Shops and commercial units on Kalamboli’s main roads, to buy or rent, alongside the residential work. Godown and warehouse requirements near the highway corridors are handled by the same desk that covers Taloja’s godowns and industrial units.',
      },
      {
        q: 'Are there new residential projects in Kalamboli?',
        a: 'Yes. New projects the desk markets in and around Kalamboli include Intelligentia Supreme by Haware Properties (1 and 2 BHK, MahaRERA PR1270002601146) and Metro One by Today Shyam Developers at the Navade–Roadpali junction (1 and 2 BHK, MahaRERA P52000015331). Check any project\'s registration on the MahaRERA website before booking, and call +91 80655 32578 for site visits and what is available today.',
      },
      {
        q: 'Is Kalamboli or New Panvel better for buying a flat?',
        a: 'It depends on how you commute. Kalamboli suits buyers who drive, with the Mumbai–Pune Expressway, the Sion–Panvel Highway and the JNPT road at its junction; New Panvel suits buyers who want to walk to Panvel station. The desk covers both, so a shortlist can include options from each.',
      },
      {
        q: 'Where is the Shri Sidhanath office for Kalamboli enquiries?',
        a: 'Office 1, Siddhivinayak Krupa CHS Ltd, Plot 18, Sector 7, New Panvel West, Navi Mumbai 410206, open 9:00 to 22:00 daily — a short drive from Kalamboli. Site visits in Kalamboli are arranged at a time that suits you.',
      },
    ],
  },
];

// Service landing pages: same layout as the area pages (LocationPage.jsx) but
// organised around one kind of work rather than one place, so they are kept
// out of `locationPages` and the "Real estate agent in <area>" link lists.
//
// Rentals (added 2026-12-17). Search Console, 17 Sep-16 Dec 2026: rental
// searches are the largest group of non-brand queries with no page of their
// own — "brokers in panvel for rent" (157 impressions, position 5.6, 2
// clicks), "panvel room rent agent contact number" (45, 6.7-7.8), "broker in
// kharghar for rent" (16, 8.6), "panvel broker number for rent", "shop for
// rent in panvel" and some 25 "...for rent near me" variants — about 250
// impressions and 3 clicks, nearly all landing on the homepage, whose title
// says nothing about renting. Every fact below is already stated elsewhere on
// the site (areas, brokerage agreed up front, leave and licence registration,
// tenant police verification, Harbour line stations, commercial and Taloja
// industrial work); no rents, fees or listings are claimed.
export const servicePages = [
  {
    id: 'rent-panvel',
    slug: 'rental-broker-panvel.html',
    path: '/rental-broker-panvel.html',
    navLabel: 'Panvel rentals',
    linkLabel: 'Rental broker in Panvel',
    whatsappText:
      "Hi Shri Sidhanath, I found your Panvel rentals page. I'm looking for a place on rent / a tenant — area, budget and move-in date: ",
    breadcrumbLabel: 'Rentals in Panvel',
    title: 'Panvel Rental Broker: Flats & Rooms for Rent | Shri Sidhanath',
    metaDescription:
      'Call or WhatsApp +91 80655 32578 — Panvel rental broker for flats, rooms and shops on rent. MahaRERA-registered, 4.8★ on Google (149 reviews).',
    kicker: 'Rentals',
    h1: 'Rental broker in Panvel — flats, rooms and shops for rent',
    lede:
      'Looking for a flat or a room on rent in Panvel, or a tenant for one? The New Panvel desk takes rental requirements from both sides, with the brokerage agreed before any work starts.',
    intro: [
      "Shri Sidhanath Constructions & Estate Consultant is a MahaRERA-registered (A52000004595) real estate agency and property broker in New Panvel, rated 4.8 on Google from 149 reviews. Rentals are a regular part of the desk's work: tenants looking for a flat, room, row house, shop or office on rent, and landlords looking for a tenant, across New Panvel, Old Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe.",
      'Most rental enquiries start with three things: the area or station you need to be near, the budget, and the move-in date. Share those on a call or WhatsApp and the desk shortlists what is currently available, arranges visits, and once terms are agreed coordinates the leave and licence agreement, its registration and the tenant details the landlord shares with the police.',
    ],
    heroImage: '/images/locations/new-panvel-office-1200.webp',
    heroImageSmall: '/images/locations/new-panvel-office-800.webp',
    heroImageAlt: 'The Shri Sidhanath shopfront in New Panvel at night, MahaRERA seal above the door.',
    serviceAreas: ['Panvel', 'New Panvel', 'Kharghar', 'Kamothe', 'Kalamboli', 'Taloja', 'Ulwe'],
    marketsLabel: 'Where to rent',
    marketsHeading: 'Renting across the Panvel node',
    faqHeading: 'Renting in Panvel, answered',
    ctaHeading: 'Looking for a flat, room or shop on rent?',
    submarkets: [
      {
        name: 'New Panvel, East and West',
        pagePath: '/real-estate-agent-new-panvel.html',
        note:
          "The office's own neighbourhood, including Khanda Colony: flats and rooms on rent for tenants who want Panvel station within reach, and shops on the main roads.",
      },
      {
        name: 'Kharghar',
        pagePath: '/real-estate-agent-kharghar.html',
        note: 'Flats on rent in CIDCO-origin buildings and newer towers, for tenants and for landlords looking for one.',
      },
      {
        name: 'Kamothe',
        pagePath: '/real-estate-agent-kamothe.html',
        note:
          'Flats and rooms on rent in its numbered sectors. Commuters usually ask about the Harbour line first: Mansarovar and Khandeshwar are the nearby stations.',
      },
      {
        name: 'Kalamboli',
        pagePath: '/real-estate-agent-kalamboli.html',
        note: 'CIDCO-sector flats on rent, and shops and commercial units along its busy roads.',
      },
      {
        name: 'Taloja and Ulwe',
        note:
          "Flats on rent in both nodes, plus godowns and industrial units near Taloja's MIDC belt for businesses that need space rather than a home.",
      },
      {
        name: 'Shops, offices and godowns',
        note:
          'Commercial space on rent across the Panvel node: shops and retail frontage, office floors, godowns and industrial units, with the industrial work concentrated towards Taloja.',
      },
    ],
    faqs: [
      {
        q: 'Is there a rental broker in Panvel for flats and rooms?',
        a: 'Yes. Shri Sidhanath, a MahaRERA-registered (A52000004595) property broker in New Panvel rated 4.8 on Google from 149 reviews, takes rental requirements from tenants and landlords across New Panvel, Old Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe: flats, rooms, row houses, shops and offices. Call or WhatsApp +91 80655 32578.',
      },
      {
        q: 'What is the contact number for a room rent agent in Panvel?',
        a: 'Call or WhatsApp Shri Sidhanath on +91 80655 32578, open 9:00 to 22:00 daily. Say which area or station you need to be near, your budget, the flat size or room you want and your move-in date, and the desk will shortlist what is currently available.',
      },
      {
        q: 'How much brokerage does a rental broker charge in Panvel?',
        a: 'At Shri Sidhanath the brokerage is agreed up front for each rental rather than published as a fixed rate, since it depends on the property and the deal. Ask for the figure on the first call; you will have it before any visit is arranged.',
      },
      {
        q: 'What paperwork is needed to rent a flat in Panvel?',
        a: 'In Maharashtra a residential rental is normally signed as a leave and licence agreement, which has to be registered, with stamp duty and a registration fee paid on it. Both sides provide identity and address proof. Landlords are also expected to share tenant details with the local police for verification. Plan for all three before the move-in date; the desk coordinates them once terms are agreed.',
      },
      {
        q: 'I own a flat in Panvel. Can you find a tenant for it?',
        a: 'Yes. Landlords in New Panvel, Kharghar, Kamothe, Kalamboli, Taloja and Ulwe list flats, shops and offices with the desk. It shows the property to prospective tenants, and once terms are agreed it coordinates the leave and licence agreement and its registration. Brokerage is agreed before any work starts.',
      },
      {
        q: 'Do you have shops and offices for rent in Panvel?',
        a: 'The desk handles commercial rentals alongside homes: shops and retail frontage, office floors, godowns and industrial units, with the industrial work concentrated towards Taloja and its MIDC belt. Call +91 80655 32578 with the area, size and budget and it will tell you what is currently available.',
      },
      {
        q: 'Where is the office for rental enquiries in Panvel?',
        a: 'Office 1, Siddhivinayak Krupa CHS Ltd, Plot 18, Sector 7, New Panvel West, Navi Mumbai 410206, within walking distance of Panvel railway station and open 9:00 to 22:00 daily. Visits to rental flats are arranged at a time that suits you.',
      },
    ],
  },
];
