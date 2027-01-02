# SEO

Target searches: "best / top real estate agent, agency, consultant, property
dealer in Panvel" and the same for New Panvel, Kharghar, Kamothe, Taloja, Ulwe
— then, in priority order, Raigad district and Navi Mumbai more broadly.

The live domain is **`shrisidhanath.com`** (confirmed by the owner 2026-10-03;
`shrisidhanath.in` is no longer registered/resolving as of 2026-10-06). Every
canonical, Open Graph and JSON-LD URL across the site uses `.com` — if that
ever changes, grep the repo for the old domain and fix every occurrence, the
same way it was fixed on 2026-10-06.

## What the site does (on-page)

- **Title and description** (`index.html`) lead with those phrases and back
  "top-rated" with the visible 4.8 Google rating. `projects.html` targets
  "new projects / flats for sale in Panvel, Kharghar, Navi Mumbai".
- **Location landing pages** (Panvel, Raigad, Navi Mumbai added 2026-10-06; **New Panvel added 2026-11-24**; **Kharghar added 2026-11-13**; **Kamothe added 2026-11-21**; **Kalamboli added 2026-11-22** — `real-estate-agent-kharghar.html`, targeting "real estate agent in Kharghar", 590/mo KD 0 in OpenSEO's Sep 2026 India data), one per priority area,
  linked from the homepage Locations cards and the footer (not the primary
  nav — reached by search, AI answers and those internal links):
  - `real-estate-agent-panvel.html` — New Panvel, Old Panvel, Kharghar,
    Kamothe, Kalamboli, Taloja, Ulwe.
  - `real-estate-agent-raigad.html` — Khopoli, Karjat, the Pen–Alibaug
    corridor; land and plotted development.
  - `real-estate-agent-navi-mumbai.html` — Kharghar, Ulwe and the Panvel node, plus Vashi, Nerul, Belapur.
  Each page's content lives in `src/data/content.js`'s `locationPages` array
  (edit there, not the JSX or the fallback); layout is the shared
  `src/pages/LocationPage.jsx`.
- **Structured data:** `RealEstateAgent` (name, address, phone, hours,
  MahaRERA, areas served, services), `WebSite`, `FAQPage` and, on the projects
  page, an `ItemList` of projects. Each location page additionally gets a
  `WebPage` (about the business, part of the `WebSite`), the business's
  `RealEstateAgent` node under the homepage's `@id` with that page's
  `areaServed`, a `BreadcrumbList` and a `FAQPage` (see
  `scripts/seo-fallback.js`'s `locationSchema`; one-entity change 2026-12-11).
- **Internal links (2026-11-16):** Search Console showed the Panvel and Navi
  Mumbai pages as "Discovered - currently not indexed" (Google knew the URLs
  but had never crawled them) while Raigad and Kharghar were indexed. Every
  location page's crawlable HTML now links to all its sibling location pages
  ("Also serving", mirroring `LocationPage.jsx`), and the homepage HTML carries
  an "Area guides" line linking all four (mirroring the footer). The
  `aggregateRating` JSON-LD was removed from the homepage and location pages:
  the 4.8 / review count are Google reviews, and Google's review-snippet rules
  do not allow marking up ratings collected on another site (and do not show
  self-serving LocalBusiness stars anyway). The rating stays visible as text.
- **Homepage title (2026-11-17):** "Real Estate Agents & Property Brokers in
  Panvel | Shri Sidhanath", description opening with the phone number. Search
  Console showed the plural and "contact number" phrasings ("real estate
  agents panvel", "panvel real estate agents contact number", "broker panvel")
  earning the homepage's impressions with zero clicks. The Panvel page keeps
  the singular "Real Estate Agent & Property Broker in Panvel".
- **IndexNow (2026-11-17):** `public/aed531e9c00e40249eb56514efd4fa2d.txt` is
  the IndexNow key (created through OpenSEO). It lets us tell Bing, which
  ChatGPT search reads, that a page changed. Do not delete or rename it; after
  a deploy, submit changed URLs through OpenSEO's `submit_indexnow_urls`.
  Google does not use IndexNow.
- **Navi Mumbai page + "property dealer" (2026-11-18):** the Navi Mumbai page
  title was 86 characters (cut off in Google) and led with Vashi, Nerul and
  Belapur, the nodes covered only on an advisory basis. New title "Real Estate
  Agent & Property Consultant in Navi Mumbai | Shri Sidhanath"; H1 and
  description now lead with Kharghar, Kamothe, Ulwe and the Panvel node where
  coverage is deepest. "Property dealer" (a tracked Panvel / Navi Mumbai search
  phrase, position ~19 for "property dealers in panvel") was only in an HTML
  comment; it now appears in the Panvel and Navi Mumbai descriptions and the
  Panvel intro. Both descriptions put the phone number before Google's snippet
  cut-off. llms.txt review count synced to 149 (it still said 150).
- **New Panvel West / Khanda Colony (2026-11-20):** Search Console showed the
  homepage for "property in khanda colony" (pos 5.5), "new panvel real estate
  agents" (6.6) and "real estate agents in new panvel" (11.7), but no page
  named Khanda Colony. The homepage New Panvel card now says "New Panvel
  West"; the Panvel page's New Panvel submarket covers East and West,
  including Khanda Colony.
- **Kamothe page (2026-11-21):** `real-estate-agent-kamothe.html`, targeting
  "real estate agent in kamothe" (260/mo, KD 0 in OpenSEO's Sep 2026 India
  data). Search Console (3 months) already showed the homepage for "real estate
  agents in kamothe" (position 15.6) and "kamothe broker contact number" (33)
  with no page about Kamothe. Content is resale, rentals and shops (the work
  the business actually does there; no Kamothe projects are marketed). Same
  day: Google indexed the Panvel and Navi Mumbai pages (crawled 20 Nov
  evening, after the deploy), so all six earlier pages are now indexed.
- **Kalamboli page (2026-11-22):** `real-estate-agent-kalamboli.html`.
  Search Console (3 months) showed the homepage for "kalamboli real estate
  agents" (8 impressions, position 17.1; 4 impressions at 17.8 in 8-22 Nov)
  and "real estate agents in kalamboli", with no Kalamboli page. Monthly
  search volume could NOT be checked (OpenSEO credits exhausted) — the
  evidence is first-party impressions only. Content is resale, rentals and
  shops/commercial frontage (what the Panvel page already says the desk does
  in Kalamboli); no Kalamboli projects are claimed. Built on top of the
  unmerged Kamothe commit, so merging this branch publishes both.
- **Below-the-fold videos load on arrival (2026-11-23):** a mobile Lighthouse
  run on the production build showed the homepage downloading all three
  background videos at page load: 19.6 MB in total (Lighthouse 20,108 KiB), 17.3 MB of it video,
  including the About (5 MB) and Shortlist (5.4 MB) clips a visitor has not
  scrolled to. `src/lib/backgroundVideo.js` now starts a clip only once its
  section is on screen (and pauses it when it leaves), and the About video
  lost `autoPlay` / gained `preload="none"`. Page weight at load: 19.6 MB ->
  9.3 MB (9,547 KiB). The Lighthouse performance score did not move (29-30): that is
  held down by the 3D intro (≈10 s of main-thread work in headless Chrome,
  which renders WebGL in software, so real phones fare better) and by the
  hero headline appearing only after the intro (LCP 10.6 s). Those are
  design decisions for the owner, not changed here. The hero video
  (`main-bg-video.mp4`, 9.8 MB file, 7 MB fetched) is fingerprint-protected
  (`docs/hero-video-preservation.json`) and was not touched; a smaller
  mobile encode would be the next weight saving.
- **New Panvel page (2026-11-24):** `real-estate-agent-new-panvel.html`.
  Search Console (21 Aug–21 Nov) had the homepage, not a dedicated page,
  answering "real estate agents in new panvel" (32 impressions, position
  10.1), "new panvel real estate agents" (23, 5.0), "property in khanda
  colony" (16, 5.3) and "real estate agents in khanda colony" (7, 1.3). The
  office itself is in New Panvel West; the GBP gives its locality as "Sector 7
  Khanda Colony". The page covers East, West and Khanda Colony, rentals near
  the station, and the New Panvel projects already in `src/data` (Delta
  Prestige, Sai Vrindavan, Park 11). The homepage "New Panvel / Headquarters"
  card now links here instead of the Panvel page, and the Panvel page's meta
  description says "in Panvel" rather than "in New Panvel" so the two pages
  do not compete for the same phrase. Search volume was not checked (OpenSEO
  had 3 credits); the case rests on Search Console demand.
- **Panvel page answers "real estate in Panvel" (2026-11-25):** Search
  Console (22 Aug–22 Nov) showed "real estate panvel" as the single most-seen
  query (139 impressions) with only the homepage ranking, at position 24.6
  (page 3), while "panvel real estate" ranked 3.7. The Panvel page listed
  areas but never said what real estate is on offer. It now has a "New
  projects across Panvel" micro-market card and two FAQs ("What kind of real
  estate can I buy or rent in Panvel?", "Which new residential projects are
  there in Panvel?") naming Godrej City Panvel, Hiranandani Fortune City, L&T
  Realty Crestoria Estate, Kanakia Valley, Today Global Anandam Phase II,
  Deep Destiny-2 and Meraki with the MahaRERA numbers, localities and
  configurations already in `src/data` (no prices restated). The lede now
  says "Panvel real estate". Title unchanged. Search volume not checked
  (OpenSEO 3 credits); the case rests on Search Console demand.
- **Kharghar page: "broker" and "contact number" (2026-11-26):** the
  Kharghar page is live and indexed (crawled 15 Nov) and its appearances rose
  from 27 (12–18 Nov) to 70 (19–25 Nov), but it sits at position 9.3, the
  bottom of page one, with 0 clicks. Its top query in Search Console (13–25
  Nov) is "kharghar broker contact number" (8 impressions, position 9), with
  "broker in kharghar for rent" (8.5) and "broker in kharghar" (7) alongside
  the "real estate agent(s) in kharghar" variants (9–10.7). The page never
  said "broker" and its description put the phone number last, past Google's
  snippet cut-off. Same treatment the Panvel page got on 16–18 Nov: title
  "Real Estate Agent & Property Broker in Kharghar | Shri Sidhanath" (was
  "Real Estate Agent in Kharghar | Flats for Sale & Rent | …"), phone-first
  description, H1 and intro say "property broker", the rental FAQ now
  answers "Is there a broker in Kharghar who handles rentals?" (leave and
  licence registration, tenant police verification, as on the Panvel page),
  and the contact FAQ is phrased as the search is ("What is the contact
  number for a property broker in Kharghar?"). No new facts were added.
- **Navi Mumbai page: "broker" and "contact number" (2026-11-27):** the
  page is indexed (crawled 20 Nov) and earned 58 appearances and 2 clicks on
  20–26 Nov at position 10.2. Its queries in Search Console (13–26 Nov)
  include "navi mumbai broker contact number" (5 impressions, position 6.4)
  and "nerul agent number" (11), but the page never said "broker". The
  description now reads "Real estate agent, property broker & dealer for
  Navi Mumbai — call +91 80655 32578 …" (the title keeps "Property
  Consultant", which carries "property consultant in navi mumbai"), the
  first intro paragraph names the desk as agent and property broker, and
  the contact FAQ is phrased as the search is ("What is the contact number
  for a property broker in Navi Mumbai?"). No new facts were added.
- **Broken MahaRERA links + Raigad title (2026-11-28):** a pre-merge audit
  of every built page found that the projects page's crawlable HTML (written
  by `scripts/seo-fallback.js`) linked 17 "View on MahaRERA" anchors to
  `href="undefined"` for projects with a RERA number but no `sourceUrl`;
  crawlers resolved them to `https://www.shrisidhanath.com/undefined`, a 404
  (confirmed on the live page via TinyFish fetch). The fallback now prints the
  link only when `sourceUrl` exists, matching `ProjectRegistration.jsx`, and
  the ItemList JSON-LD omits `sameAs` the same way. The Raigad title was 86
  characters (Google cuts at ~60); it is now "Real Estate Agent in Raigad,
  Khopoli & Karjat | Shri Sidhanath" (62), and its description leads with
  the phone number like the other area pages. Raigad's Search Console queries
  are all anonymised (too few searches each), so this is hygiene, not a
  query-led change.
- **Navi Mumbai "best consultant" FAQ + projects title (2026-11-29):**
  the 28 Nov merge put all nine waiting commits live (sitemap now 9 URLs;
  New Panvel, Kamothe and Kalamboli crawled and indexed 29 Nov; changed
  URLs sent to Bing via IndexNow). Search Console (3 months) showed the
  homepage, not the Navi Mumbai page, answering "best real estate
  consultant in navi mumbai" (9 impressions, position 19.9) and other
  Navi Mumbai phrasings at 30-57, while the Navi Mumbai page ranks 5-7 for
  the queries it does catch. The Navi Mumbai page gained one FAQ, "How do
  I choose the best real estate consultant in Navi Mumbai?", answered as a
  buyer's checklist (MahaRERA agent registration, recent Google reviews,
  brokerage agreed up front, OC / NOC / title checks) plus the desk's own
  facts already on the site. The projects page's static title was 80
  characters; it is now "New Projects & Flats in Panvel & Navi Mumbai |
  Shri Sidhanath" (61). No new facts were added.
- **Panvel "builders" FAQ + head-tag fixes (2026-11-30):** Search Console
  (Aug–Nov) showed builder searches landing on the homepage at page 2–6:
  "best builders in panvel" (12 impressions, position 24.2), "top builders in
  panvel" (8, 38.1, 1 click), "panvel builders & developers list" (4, 18.5),
  "builders in panvel" / "builder in panvel" (3 each, 53–54). The Panvel page
  now answers "Which builders have new projects in Panvel?", naming the
  developers behind the projects already in `src/data` (Godrej Properties,
  Hiranandani Communities, L&T Realty, Kanakia, Today Global Homes, Sambhav
  Arena, Ekdant Emperia, Emporia World; Delta Group, K T Infra, Homely Land in
  New Panvel). It ranks no builder above another. Two leftovers fixed: the
  Panvel page's static meta description still said "in New Panvel" (the
  24 Nov change only reached `metaDescription` in `content.js`, which feeds
  the schema, not the `<head>`), so it now says "in Panvel" as intended; and
  the Raigad page's `og:title` / `og:description` (WhatsApp/Facebook share
  preview) still carried the pre-28-Nov wording. Search volume not checked
  (OpenSEO 3 credits).
- **Area-page call band + Panvel commercial answers (2026-12-01):** the
  closing "Looking for something in …?" band on all seven area pages is
  marked `.on-dark` (white lede, white ghost phone button, white area links)
  but `.on-dark` sets no background, so since 6 Oct the band sat on the
  light page: the phone number button and the "Also serving" links were
  white on near-white, effectively invisible on phones and desktops (found
  in a Playwright screenshot; computed background `rgba(0,0,0,0)`).
  `.locp__cta` now has the black background and white text that the
  projects page's `.pp__cta` already had; checked on all 7 pages at 390 and
  1440 px. Same day, the Panvel page's commercial FAQ was rewritten to name
  offices, godowns, industrial units and industrial plots (Search Console
  1 Sep–30 Nov: "industrial plot for sale in panvel" 10 impressions at 8.5,
  "commercial property in panvel" 6 at 6.0, both on the homepage), and a new
  FAQ answers "Where can I find reliable information on upcoming commercial
  projects near Panvel?" (6 impressions at 4.2) with the MahaRERA check and
  the Greenscape office projects already in `src/data/projects.js`. Taloja's
  submarket note now says "industrial plots" too. Property types come from
  `categories`; nothing new is claimed. IndexNow: the 8 pages that went live
  with the 28 Nov merge were submitted the same day.
- **Homepage links back to the Panvel page (2026-12-02):** URL Inspection
  showed Google had not re-crawled the Panvel page since 20 Nov (12 days),
  while the homepage is crawled daily and the Navi Mumbai, Raigad and
  projects pages were re-crawled 1–2 Dec. Since 24 Nov the homepage's New
  Panvel / Headquarters card links to the New Panvel page, so the Panvel
  page (the top-priority page) had no card link from the homepage, only the
  "Area guides" line and the footer. Meanwhile "real estate panvel" (161
  impressions in 3 months, the most-seen query) is still answered by the
  homepage at position 23.5. Location cards in `src/data/content.js` now take
  an optional `noteLinks` map (phrase -> page), rendered as links in both the
  React card (`Locations.jsx`) and the crawlable HTML (`seo-fallback.js`) via
  `src/lib/noteLinks.js`: the New Panvel card links "Panvel real estate" to
  the Panvel page, and the Navi Mumbai card links Kharghar, Kamothe,
  Kalamboli and "Panvel node" to their pages. Homepage sitemap lastmod
  bumped to 2026-12-02. No facts changed; the New Panvel note gained one
  clause ("the base for all our Panvel real estate work").
- **Plural "real estate agents in <area>" FAQs (2026-12-03):** Search
  Console (5 Nov–2 Dec) shows the plural phrasing ranking well below the
  singular on the area pages: "real estate agents in new panvel" 10.6,
  "kalamboli real estate agents" 15 (answered by the homepage, not the
  Kalamboli page), "real estate agents in kamothe" 19.4, against 5–8 for
  the singular forms. No area page used the plural anywhere. A plural search
  usually means the searcher is comparing several agents, so the New Panvel,
  Kamothe and Kalamboli pages each gained one FAQ phrased as that search
  ("How do I choose between real estate agents in <area>?") answering it
  with the same four checks as the Navi Mumbai page (MahaRERA lookup, recent
  Google reviews, brokerage agreed up front, OC/NOC/title checks) plus one
  area-specific point (walk-in office in New Panvel; CIDCO-origin and newer
  buildings in Kamothe; shops and commercial units in Kalamboli). Kharghar
  was left alone (changed 26 Nov, re-crawled 29 Nov, still settling); Navi
  Mumbai already has the equivalent FAQ (29 Nov). Sitemap lastmod for the
  three pages bumped to 2026-12-03. No new facts; titles unchanged.
- **Kharghar plural FAQ + homepage `hasMap` (2026-12-04):** Google re-read
  the Kharghar page on 29 Nov (after the 28 Nov deploy), so the 26 Nov
  "broker" change has been seen. In 13 Nov–3 Dec the page earned 73
  appearances and 0 clicks; the plural searches are its largest cluster
  after "kharghar broker contact number" (22, position 6.8): "real estate
  agents kharghar" 12 at 7.3, "kharghar real estate agents" 7 at 9.9, "real
  estate agents in kharghar" 7 at 9.6. Added the same "How do I choose
  between real estate agents in Kharghar?" FAQ as the other area pages, with
  two Kharghar points already stated on the page (CIDCO-origin and newer
  towers side by side; buyers comparing Kamothe, New Panvel and Ulwe). The
  homepage `RealEstateAgent` JSON-LD gained `hasMap` pointing at the Google
  Business Profile by its CID (14041933793012083293), which ties the website
  entity to the Maps listing; the brand query "sidhanath" sits at position
  7.3 (8 impressions in 3 months), partly because the word is also a deity
  name. Sitemap lastmod for the homepage and Kharghar bumped to 2026-12-04.
- **Panvel "property dealers" + contact-number FAQs (2026-12-05):** Search
  Console (Sep–Dec) has "property dealers in panvel" (16 impressions,
  position 16.2), a tracked target phrase, answered only by the homepage on
  page two, and "property dealer near me" at 10.4. The homepage FAQ that
  explains the terms ("Is Shri Sidhanath a real estate agent, a property
  broker, or a consultant?") never said "dealer"; it now reads "…a real
  estate agent, a property dealer, a broker or a consultant?" and its answer
  lists all four terms. The Panvel page was the only area page without a
  contact-number FAQ ("panvel real estate agents contact number" 62
  impressions at 5.4, "panvel room rent agent contact number" 26 at 7.4,
  "panvel broker number" 24 at 3.8) or a "how do I choose" FAQ; it gained
  "How do I choose between property dealers and real estate agents in
  Panvel?" (same four checks as the other area pages plus the CIDCO resale
  and six-micro-market points already on the page) and "What is the contact
  number for a property dealer or rental agent in Panvel?". Sitemap lastmod
  for the homepage and Panvel bumped to 2026-12-05. No new facts. Note:
  `npm test` (`scripts/interact.mjs`, last updated 5 Oct) times out because
  the timed enquiry popup covers the menu button; the test predates the
  popup and needs a dismiss step. Not caused by this change.
- **Navi Mumbai cards + hub-to-area links (2026-12-06):** the Navi Mumbai
  page's intro says its deepest coverage is the Panvel node (Kharghar,
  Kamothe, Kalamboli, Taloja, Ulwe), but its "Where in Navi Mumbai,
  exactly" cards described only Kharghar plus the advisory nodes Vashi,
  Nerul and Belapur. It now has Kamothe, Ulwe, Kalamboli and Taloja cards
  (wording from the Panvel, Kamothe and Kalamboli pages; nothing new
  claimed). Micro-market cards take an optional `pagePath`: the card heading
  links to that area's page in both `LocationPage.jsx` and the crawlable HTML
  (`seo-fallback.js`). The Panvel page (New Panvel, Kharghar, Kamothe,
  Kalamboli) and the Navi Mumbai page (Kharghar, Kamothe, Kalamboli) now link
  their area cards to the dedicated pages, so the two hub pages pass
  in-context links down to the area pages instead of only the "Also serving"
  list. Same day, the Navi Mumbai "best consultant" FAQ became "How do I
  choose the best real estate agent or consultant in Navi Mumbai?", its
  answer opening "When comparing real estate agents, property dealers and
  consultants in Navi Mumbai…": Search Console (8 Nov–5 Dec) has "navi mumbai
  real estate agents" at 24.1 (11 impressions), "real estate agents navi
  mumbai" at 11 (11), "property dealer(s) in navi mumbai" at 27–64 (5),
  against 6.2 for "real estate agent navi mumbai". Sitemap lastmod for Panvel
  and Navi Mumbai bumped to 2026-12-06. Note: the Navi Mumbai page is a
  top-two priority (top-five objective) and averages position 17.3 (29 Nov–5
  Dec), the weakest of the area pages.
- **Area pages match the 6 Dec project update (2026-12-07):** the
  developer commit 803e0fd (6 Dec, on `main`) added seven client-supplied
  listings to `src/data/projects.js` and renamed two: MahaRERA
  PR1271012600320 is now marketed as "Kanakia Mumbai 2.5 – Riverside Homes"
  (MahaRERA still calls it Kanakia Valley) and PR1271012502204 as "Sector
  Green" (register name Olive Boulevard, Akurli). The area pages still said
  "Kanakia Valley", which no longer appears on the projects page they link
  to, and the Kalamboli page marketed no project although the client now
  lists one there. Changes, all copied from `projects.js` /
  `projectRegister.js`, no prices restated: Panvel card + projects FAQ +
  builders FAQ use the marketed Kanakia name ("registered as Kanakia
  Valley") and add Sai World City (Paradise Group, Palaspe Phata, three
  phase registrations) and Krishna Sapphire (Urbanio Infra & Krishna Group,
  Shedung); the builders FAQ adds Olive Builders (Sector Green) under New
  Panvel; the New Panvel card and FAQ add Sector Green (2 and 3 BHK, Akurli,
  completion December 2029); the Kalamboli page gains a "New projects in
  Kalamboli" card and FAQ (Intelligentia Supreme by Haware Properties;
  Metro One by Today Shyam Developers at the Navade–Roadpali junction); the
  Raigad Karjat card and a new FAQ name Residences at Kalpataru Aria
  (Varne, 2 BHK). Search Console demand for project searches is small
  (e.g. "khanda colony new projects", 1-2 impressions), so this is an
  accuracy and completeness change, not a query-led one. Sitemap lastmod:
  projects 2026-12-06; Panvel, New Panvel, Kalamboli, Raigad 2026-12-07.
  This branch also merges `main` (803e0fd) into the 29 Nov-6 Dec work, so
  it is 10 commits ahead of `main` and 0 behind.
- **Projects page links to every area page + `npm run check:seo`
  (2026-12-08):** URL Inspection (8 Dec) showed `projects.html` is the page
  Google re-reads most often (last crawl 7 Dec 22:36 UTC; homepage 6 Dec)
  while the Panvel page had not been re-read since 20 Nov. The projects page
  linked only back to the homepage, in both the React page and its
  crawlable fallback, so a crawl of it led nowhere else. It now carries an
  "Area guides" row (all seven area pages) under the closing call to
  action, mirrored in the fallback HTML, and choosing a market filter that
  has an area page (Panvel, Kharghar, Navi Mumbai, Raigad) shows a
  "<area> area guide" link next to the count. The link list lives in
  `src/data/areaGuides.js` (labels and paths only, so the projects bundle
  does not import all of `content.js`). New `scripts/seo-check.mjs`
  (`npm run build && npm run check:seo`) checks the built HTML for what
  earlier audits caught by hand: every sitemap URL built and not noindex;
  one title, description, canonical (matching the sitemap) and H1 per page,
  no duplicate titles/descriptions; JSON-LD parses; no `href="undefined"`
  or links to unbuilt pages; the main phone number on every page;
  `areaGuides.js` agrees with `locationPages`; the homepage and projects
  page link to every area page. It warns (does not fail) on titles over 65
  characters: today only the Navi Mumbai title (71). Sitemap lastmod:
  projects 2026-12-08.
- **`npm test` works again + pre-merge sweep (2026-12-09):** the
  interaction test (`scripts/interact.mjs`) had failed since October: it
  clicked a `#services` menu link (section removed 27 Oct) and hero tabs
  (replaced by the single headline), and the timed enquiry popup covered the
  menu button. It now loads the page with the existing `?nomotion` QA hatch
  (which skips the popup), scrolls via the Locations menu link, and checks
  the hero's enquiry routes instead: the Call button dials +91 80655 32578,
  "Enquire now" opens the form, Escape closes it and the page scrolls again.
  Requests a sandbox cannot make (the live listings database) are reported as
  a note, not a failure. Run: `npm run build && npx vite preview` then
  `node scripts/interact.mjs --url http://localhost:4173/` (22 passed, 0
  failed). The 12-commit branch was also swept in a browser at 390 and 1440 px:
  all 9 pages load (200), one H1 each, the main phone and WhatsApp links on
  every page, no horizontal scroll, 0 page errors. No page content changed.
- **Homepage rental FAQ (2026-12-10):** Search Console (7 Sep–7 Dec)
  shows rental searches landing almost only on the homepage, not an area
  page: "brokers in panvel for rent" (122 impressions, position 5.3, slipping
  to 6.7 on 24 Nov–9 Dec, 2 clicks), "panvel room rent agent contact number"
  (27, 7.3), "panvel broker number for rent" (4, 1.8), "shop for rent in
  panvel", "row house for rent in panvel" and some 25 "…for rent near me"
  variants. None of the homepage's eight FAQs mentioned renting. It gained a
  ninth, "Are you rental brokers in Panvel — flats, rooms and shops for
  rent?", using only facts already on the Panvel page and in llms.txt (the
  seven areas, brokerage agreed up front, leave and licence registration and
  tenant police verification). Homepage FAQPage JSON-LD now has 9 questions.
  Sitemap lastmod for the homepage 2026-12-10. Checks: build OK; check:seo
  0 failures; npm test 22/22; the new question opens at 390 and 1440 px with
  no sideways scroll and 0 page errors. Still not live: main is 803e0fd (6
  Dec) and the Panvel page was last crawled 20 Nov.
- **Area pages describe one business, not seven (2026-12-11):** each
  area page's JSON-LD declared its own `RealEstateAgent` with a page-specific
  `@id` (`…/real-estate-agent-kamothe.html#agency`), `url` set to the area
  page and `sameAs` pointing at the homepage, so in structured-data terms the
  site described eight businesses with the same name, address and phone. The
  node now uses the homepage's `@id` (`https://www.shrisidhanath.com/#agency`)
  and `url`, the homepage's phone format (+91-80655-32578), the Business
  Profile `hasMap` (CID, now `site.google.mapsCidUrl` in `src/data/site.js`)
  and the Instagram, Facebook and YouTube profiles as `sameAs`, keeping only
  that page's `areaServed`. A new `WebPage` node per area page says the page
  is `about` the business and `isPartOf` the site's `WebSite`, and links its
  `BreadcrumbList` by `@id`. Name, address, RERA number and phone are
  unchanged and still read from `site.js`. `npm run check:seo` now fails if
  any `RealEstateAgent` node carries a different `@id` (checked by
  breaking one page by hand: it failed as expected). Why: consistent entity
  signals help Google and AI answer engines tie the area pages, the website
  and the Maps listing to one business; this is groundwork, not a ranking
  change anyone should expect to see in a week. No visible content changed.
  Checks: build OK; check:seo 0 failures (1 warning, Navi Mumbai title 71
  characters); npm test 22/22; all 9 pages at 390 and 1440 px load (200),
  one H1, phone link present, no sideways scroll, 0 page errors.
  validator.schema.org is not reachable from the automation, so validation
  was by parse and property check only.
- **Live on 11 Dec:** GitHub shows a Vercel *Production* deployment of
  `main` at 4c2a40a (all work from 29 Nov to 11 Dec) succeeding at
  2026-12-11 12:38 UTC. URL Inspection (12 Dec): the Panvel page was
  finally re-crawled on 10 Dec (first time since 20 Nov); 9/9 pages indexed.
- **Navi Mumbai page leads with the areas it really covers (2026-12-12):**
  Search Console 5–11 Dec: 115 appearances, 0 clicks, average position
  19.8 (16.8 the week before; ~10 of those appearances are an irrelevant
  "real estate lead generation in navi mumbai" at position ~92). The H1,
  lede and `areaServed` led with Vashi, Nerul and Belapur, the nodes the
  page itself says are covered only on request, while the intro, cards and
  FAQs say the deepest coverage is the Panvel node. H1 now "Real estate
  agent & property consultant in Navi Mumbai — Kharghar, Kamothe,
  Kalamboli, Ulwe & Taloja"; lede rewritten to match; `areaServed` gains
  Kamothe, Kalamboli, Ulwe and Taloja (Vashi, Nerul, Belapur kept). Title
  shortened from 71 to 62 characters ("Real Estate Agent & Consultant in
  Navi Mumbai | Shri Sidhanath") in `content.js` and the page's HTML head,
  which clears the last `check:seo` warning. No new facts. Sitemap lastmod
  2026-12-12. Checks: build OK; check:seo 0 failures, 0 warnings; npm test
  22/22; page at 390 and 1440 px loads (200), one H1, phone link, no
  sideways scroll, 0 page errors. A Panvel FAQ about the agency office and
  hours (suggested by another 12 Dec report) was not added: the Panvel
  page's intro already says "real estate agency, property dealer and
  consultant" and two of its FAQs already give the address and hours.
- **Kharghar snippet leads with "broker" and the phone number
  (2026-12-13):** the Kharghar page is the most-seen area page (Search
  Console 15 Nov–12 Dec: 171 appearances, 0 clicks, positions 6–10). More
  than half of those appearances are broker phrasings: "kharghar broker
  contact number" 40 (position 6.0), "brokers in kharghar" 21 (7.3),
  "broker in kharghar for rent" 15 (8.9), "broker in kharghar" 14 (7.0);
  the agent phrasings add up to about 69. The title now reads "Property
  Broker & Real Estate Agent in Kharghar | Shri Sidhanath" (64 characters,
  same words, broker first) and the description opens with the phone
  number, the same pattern the homepage has used since 17 Nov: "Call +91
  80655 32578 — Kharghar property broker & real estate agent for flats to
  buy, resale and rent. MahaRERA-registered, 4.8★ on Google (149
  reviews)." (153 characters, down from 199, so it is not cut). H1, body,
  FAQs and schema are unchanged; no new facts. This is a click-rate test:
  compare clicks on the Kharghar page for the 14 days after it goes live
  against 15 Nov–12 Dec (0 clicks / 171). Sitemap lastmod 2026-12-13.
  Checks: build OK; check:seo 0 failures, 0 warnings; npm test 22/22; all
  9 pages at 390 and 1440 px load (200), one H1, phone link, no sideways
  scroll, 0 page errors. Not done: an Ulwe or Taloja page. Search Console
  (3 months) shows 2 searches each, the site markets no project in either
  node, and OpenSEO had too few credits for volume data, so a page there
  would be thin today.
- **Homepage business data readable again (2026-12-13):** URL Inspection
  (13 Dec) of the homepage, re-crawled 12 Dec 15:27 UTC, reported its
  rich-results check as FAIL: "Unparsable structured data — Duplicate
  unique property" (error). The homepage `RealEstateAgent` object carried
  `hasMap` twice: a Maps search URL from the original markup and the
  Business Profile CID added on 4 Dec (2642db2, live from 11 Dec).
  `JSON.parse` keeps the last value silently, so the build check passed,
  but Google drops the whole block, which means name, address, phone,
  hours, MahaRERA number and areas served were not being read from the
  homepage. The search-URL `hasMap` is removed; the CID one stays (it
  matches the area pages and `site.google.mapsCidUrl`). `check:seo` now
  fails on any JSON-LD object that repeats a property name (tested by
  re-adding a duplicate to the built homepage: it failed as expected).
  After the merge, request indexing of the homepage in Search Console
  (URL Inspection → Request indexing) so Google re-reads it sooner.
- **Logo file sized for how it is shown (2026-12-14):** every page loaded
  `logo-mark-trimmed.png` (855×451 px, 74 KB) to show it at 20–52 CSS px.
  On the area pages it was the largest single file (74 of 327 KB in a
  Lighthouse mobile run of the Panvel page). `logo-mark-208.png` (208×110,
  11 KB, same artwork resized with Lanczos, full colour, no palette
  reduction) is now used in every `<img>` that showed the old file: the
  area-page and projects-page headers, the floating nav, the hero bar, the
  About heading, project cards, the project ring and the property detail.
  208 px covers the largest display size (52 px) at 4×. The original file
  stays in `public/` (nothing in the repo references it any more). Panvel
  page total transfer 327 → 265 KB, Kharghar 262 KB; Lighthouse mobile
  score 94 → 92 and LCP 2.9 s both times (score difference is run-to-run
  noise; LCP there is the lede text, not the logo). Checks: build OK;
  check:seo 0/0; npm test 22/22; all 9 pages at 390 and 1440 px: 200, one
  H1, phone link, every logo image loaded (natural width 208), no sideways
  scroll, 0 page errors.
- **Homepage mobile speed (re-measured 2026-12-14, not changed):** same
  finding as 23 Nov (performance 29-30 then, see "Below-the-fold videos"
  above). Lighthouse mobile (simulated slow 4G, local production build,
  `/` without `?nomotion`; headless Chromium renders WebGL in software, so
  real phones fare better than this): performance 36, accessibility 93,
  best practices 96, SEO 100; FCP 3.4 s, LCP 10.7 s, TBT 2,060 ms, CLS 0,
  8.5 MB transferred.
  The LCP element is the hero H1 and 96% of the LCP time is render delay:
  the headline waits for the 3D intro (`FLOOR` 3.6 s, `CAP` 6.5 s in
  `Intro.jsx`) under a throttled CPU. The 6 MB `main-bg-video.mp4` starts
  downloading about 0.5 s in. Both are deliberate design decisions (see
  `src/lib/intro.js` and `docs/hero-video-preservation.json`), so nothing
  was changed. Options for the owner: play the intro once per visitor
  (e.g. `sessionStorage`) so people returning from Google land straight on
  the page; and/or serve a smaller hero clip or the poster only on phones.
  Area pages are unaffected (92–94).
- **Panvel page title leads with "Panvel Real Estate" + projects share
  preview (2026-12-15):** the Panvel page and the homepage had almost the
  same title ("Real Estate Agent & Property Broker in Panvel" vs "Real
  Estate Agents & Property Brokers in Panvel"), and Google answers nearly
  every Panvel agent search with the homepage (Search Console 15 Nov–14
  Dec: "real estate agents panvel" 73 appearances at 6.8 on the homepage,
  10 at 8.9 on the Panvel page; "real estate agents in panvel" 40 at 6.4
  vs 3 at 33.7). The Panvel page fell from 100 appearances / position 9.3
  (30 Nov–6 Dec) to 68 / 10.9 (7–13 Dec), 0 clicks. Meanwhile "real
  estate panvel", the most-seen query the site does not rank for, sits at
  position 22 (70 appearances, homepage only), against 5 for "panvel real
  estate". The Panvel page title is now "Panvel Real Estate Agent &
  Property Broker | Shri Sidhanath" (59 characters, same words, "Panvel
  Real Estate" first) and its description opens "Panvel real estate
  agent & property dealer — call …", so the two snippets differ and the
  Panvel page carries the "Panvel real estate" phrasing the 25 Nov
  content already answers. Homepage, H1 and body unchanged; no new facts.
  Measure: Panvel page appearances, position and clicks, and "real estate
  panvel", for 14 days after it goes live vs 7–13 Dec. Same day,
  `projects.html` gained the `og:description` it lacked (WhatsApp and
  Facebook showed no summary when the page was forwarded), and
  `check:seo` now fails on any sitemap page without `og:title`,
  `og:description` or `og:image` (checked: it failed on the old
  projects page). Sitemap lastmod: Panvel and projects 2026-12-15.
  Checks: build OK; check:seo 0 failures, 0 warnings; npm test 22/22;
  Panvel, projects and homepage at 390 and 1440 px: 200, one H1, phone
  and WhatsApp links, no sideways scroll, 0 page errors.
- **Enquiry tracking (2026-12-16):** the site had no analytics at all
  (no GA4, no Vercel Analytics, no tag manager), so nothing could say which
  calls, WhatsApp chats or enquiries came from Google, an area page or an AI
  assistant. Search Console counts clicks, not enquiries, and most of the
  site's searches are "contact number" searches where Google shows the phone
  number and people may call without clicking. Meanwhile Google's AI
  features (AI Overviews / AI Mode) showed the site 1,370 times from 15 Sep
  to 14 Dec (homepage 1,234, 11 clicks), rising from about 6 a day in
  October to about 32 a day in December. `src/lib/tracking.js`, imported by
  every page entry, now:
  1. **Always:** records the first page a visitor opens in a tab and where
     they came from (`Google`, `Bing`, `ChatGPT`, `Perplexity`, `Gemini`,
     `Facebook`, …, `direct`, or the link's `utm_source`) in
     sessionStorage. Only the referring host name is kept. The enquiry form
     appends it to the message it already saves to Supabase, e.g.
     `2 BHK. | Source: Google, first page /real-estate-agent-kharghar.html`,
     so every enquiry in `website_enquiries` names its source. No new
     columns: the insert still sends only full_name, phone, property_type
     and message.
  2. **Only once `VITE_GA4_ID` is set** (Vercel → Project → Settings →
     Environment Variables, value `G-…`, then redeploy): loads gtag.js after
     the page's load event and sends `phone_click`, `whatsapp_click`,
     `email_click` and `generate_lead` with the page path and first-touch
     source. Mark the first, second and fourth as key events in GA4. Before
     switching it on, add a line about analytics cookies to the site's
     privacy wording (India's DPDP Act). Without the variable no script
     loads and no request goes to Google.
  Checks: build OK; check:seo 0/0; npm test 22/22; `npm run test:tracking`
  10/10 without GA4 and 12/12 with a test ID (`G-TEST12345`, separate
  build): first touch from a Google referrer on the Kharghar page survives
  moving to the homepage, the stubbed Supabase insert carries the source
  line and only the four existing fields, phone and WhatsApp clicks produce
  events with page and source, no googletagmanager request without the ID;
  all 9 pages at 390 px: 200, one H1, no sideways scroll, 0 page errors.
- **Rental broker page (2026-12-17):** `rental-broker-panvel.html`.
  Search Console (17 Sep–16 Dec) showed rental searches as the largest
  non-brand query group with no page of their own: "brokers in panvel for
  rent" (157 impressions, position 5.6, 2 clicks), "panvel room rent agent
  contact number" (45, 6.7), "broker in kharghar for rent" (16, 8.6), "panvel
  broker number for rent", "shop for rent in panvel" and ~25 "…for rent near
  me" variants: about 250 impressions and 3 clicks, nearly all on the
  homepage, whose title does not mention renting. The page is a service page,
  not another area page: its data is `servicePages` in `src/data/content.js`
  (kept out of `locationPages` so it does not appear as "Real estate agent in
  …" in the area link lists), rendered by the same `LocationPage.jsx`, which
  now takes optional `marketsLabel`, `marketsHeading`, `faqHeading` and
  `ctaHeading`. Content uses only facts already on the site (areas, brokerage
  agreed up front, registered leave and licence agreement, tenant police
  verification, Mansarovar/Khandeshwar stations, Taloja commercial work); no
  rents, fees or listings are claimed. Linked from the footer and homepage
  HTML, and from every area page's "Also serving" row; in the sitemap and
  llms.txt. `check:seo` now fails if a service page is missing from the
  sitemap or not linked from the homepage and every area page. Watch for:
  the homepage should keep its rental impressions for a few weeks while
  Google picks the new page up; if both pages split "brokers in panvel for
  rent" for more than a month, revisit the homepage rental FAQ. Checks:
  build OK; check:seo 0 failures, 0 warnings (10 pages); npm test 22/22;
  test:tracking 10/10; homepage, rental, Panvel and Kamothe pages at 390 and
  1440 px: 200, one H1, phone link, no sideways scroll, 0 page errors.
- **WhatsApp buttons open with a first message (2026-12-18):** every
  "WhatsApp the desk" button opened an empty chat, so a WhatsApp enquiry
  said nothing about which page it started on, and the site has no
  analytics until `VITE_GA4_ID` is set (the enquiry form already records
  its source since 16 Dec; WhatsApp did not). Search Console 11–17 Dec: the
  area pages earned 8 of the site's 17 clicks (Navi Mumbai 4, Kamothe 2,
  Kalamboli 1, Raigad 1), so most search visitors now land on an area page.
  `src/data/site.js` gains `waLink(text)`, `waHome` and `waForPage(page)`.
  Area pages open WhatsApp with "Hi Shri Sidhanath, I found your <area>
  page. I'm looking for property in <area> — budget and BHK: "; the rental
  page asks about renting (its own `whatsappText` in `servicePages`); the
  projects page names new projects; the homepage's floating menu, FAQ and
  footer buttons say "I found you on your website". The visitor sees the
  text and can edit or delete it before sending; nothing is sent for them.
  The enquiry-form and property-detail WhatsApp messages are unchanged.
  This is a conversion and attribution change, not a ranking change: the
  desk can count WhatsApp chats per page from the first line. Checks: build
  OK; check:seo 0/0 (10 pages); npm test 22/22; `test:tracking` 13/13
  (three new checks: Kharghar, rental and homepage links carry their
  message); all 10 pages at 390 and 1440 px: 200, one H1, every WhatsApp
  link prefilled, phone link, no sideways scroll, 0 page errors.
- **Kharghar page gets local commute context (2026-12-19):** Kharghar is
  the area page Google shows most (153 appearances in 11-17 Dec, position
  8.4, 0 clicks; "kharghar broker contact number" 51 and "kharghar real
  estate agents" 26 over 30 days) but, unlike Kamothe and Kalamboli, it said
  nothing about the place itself. Two new cards ("Near Kharghar station",
  "Along Metro Line 1 and the newer sectors") and a FAQ "Which part of
  Kharghar should I look at to buy or rent a flat?" add commute-led guidance:
  Kharghar station on the Harbour line; Navi Mumbai Metro Line 1 (CBD
  Belapur through Kharghar and Central Park to Pendhar, opened 17 Nov 2023);
  newer towers on the Taloja side such as Sector 36 (Sai World Empire, already
  on the page). No new business claims, prices or sector numbers. Sitemap
  lastmod Kharghar 2026-12-19. Judge on the Kharghar page's clicks and
  position for 14 days after it goes live (baseline 11-17 Dec: 0 clicks,
  153 appearances, 8.4).
- **Kamothe page: "broker" in the H1, phone-first snippet, where to look
  (2026-12-20):** Search Console 10–18 Dec: the Kamothe page earned 141
  appearances and 2 clicks at position 7.3; over 3 months "kamothe real
  estate agent" 30 appearances at 8.4, "kamothe broker contact number" 21
  (3.8 when this page answers, 14.8 when the homepage does) and "real
  estate agents in kamothe" 17 at 11.6. The description was 205 characters
  (cut off in Google) and the H1 never said "broker". Same treatment the
  Kharghar page got on 13 and 19 Dec: description now "Call +91 80655
  32578 — Kamothe property broker & real estate agent for resale flats,
  rentals and shops. MahaRERA-registered, 4.8★ on Google (149 reviews)."
  (about 150 characters) in both `content.js` and the page head; H1 "Real
  estate agent & property broker in Kamothe — resale flats, rentals and
  shops"; `og:description` says "property broker"; a new card "Near
  Mansarovar and Khandeshwar stations" and a FAQ "Which part of Kamothe
  should I look at to buy or rent a flat?" (Harbour line stations vs the
  Sion–Panvel Highway, building age and paperwork). Title unchanged (it
  already says "Broker"). FAQPage now 8 questions. No sector numbers,
  prices or new business claims. Sitemap lastmod Kamothe 2026-12-20.
  Judge on the Kamothe page's clicks and position for 14 days after it
  goes live (baseline 10–18 Dec: 2 clicks, 141 appearances, 7.3). Checks:
  build OK; check:seo 10 pages 0 failures, 0 warnings; npm test 22/22;
  test:tracking 13/13; all 10 pages at 390 and 1440 px: 200, one H1, phone
  and WhatsApp links, no sideways scroll, 0 page errors. Still not live:
  main is 4c2a40a (11 Dec); the homepage rich-results check still reads
  FAIL ("Duplicate unique property", last crawl 14 Dec).
- **New Panvel page: "broker" in the H1, phone-first snippet
  (2026-12-21):** Search Console 20 Sep–19 Dec: "real estate agents in new
  panvel" 44 appearances at position 8.7 and "new panvel real estate
  agents" 24 at 5.1, both answered by the homepage; the New Panvel page
  caught 3 at 26.3. In 13–19 Dec the page had 71 appearances, 1 click,
  position 6.6 (63 / 0 / 9.0 the week before). Its description was 205
  characters (cut off before "Flats, rentals, shops") and its H1 never said
  "broker". Same treatment as Kharghar (13 Dec) and Kamothe (20 Dec):
  description "Call +91 80655 32578 — New Panvel real estate agent &
  property broker, office in Khanda Colony. Flats to buy or rent, shops.
  MahaRERA, 4.8★ (149 reviews)." (154 characters) in `content.js` and the
  page head; H1 "Real estate agent & property broker in New Panvel — East,
  West and Khanda Colony"; `og:description` says "property broker". Title,
  body and FAQs unchanged; no new facts. Note: Google last read this page
  on 1 Dec, before the 11 Dec deploy, so it has not yet seen the 3 Dec
  plural FAQ either; after the merge, request indexing of this page.
  Sitemap lastmod 2026-12-21. Judge on the page's clicks and position for
  14 days after it goes live (baseline 13–19 Dec: 1 click, 71 appearances,
  6.6). Checks: build OK; check:seo 10 pages 0 failures, 0 warnings; npm
  test 22/22; test:tracking 13/13; all 10 pages at 390 and 1440 px: 200,
  one H1, phone and WhatsApp links, no sideways scroll, 0 page errors.
  Still not live: main is 4c2a40a (11 Dec); the homepage rich-results
  check still reads FAIL ("Duplicate unique property", re-crawled 20 Dec
  18:07 UTC).
- **Navi Mumbai page: phone-first snippet + "real estate company" FAQ
  (2026-12-22):** the Navi Mumbai page is a top-two priority (top-five
  objective) and still the weakest area page: 72 appearances, 1 click,
  position 14.1 in 14–20 Dec (124 / 3 / 21.6 the week before). Its
  description was 210 characters, so Google cut it off before the areas.
  It now reads "Call +91 80655 32578 — Navi Mumbai real estate agent,
  property consultant & broker for Kharghar, Kamothe, Kalamboli & Ulwe.
  MahaRERA, 4.8★ (149 reviews)." (153 characters, "property consultant"
  kept for "property consultant in navi mumbai", 9 appearances at 17.6) in
  `content.js` and the page head; `og:description` says "broker" and names
  Kalamboli and Taloja. Search Console (21 Sep–20 Dec) also has "real
  estate company / companies in navi mumbai" and "top real estate companies
  in navi mumbai" (20 appearances, positions 30–62, mostly on the homepage)
  with no page using the word "company". New FAQ "Is Shri Sidhanath a real
  estate company in Navi Mumbai, or a builder?" says plainly that it is a
  MahaRERA-registered agency and consultancy, not the developer of the
  projects it markets, names developers' projects already in
  `src/data/projects.js` (Sai World Empire, Metro One, Cyber Square, Cyber
  Code) and explains "Constructions" in the name with the existing
  "hands-on construction and project experience" wording. FAQPage now 7
  questions. Title and H1 unchanged; no new facts. Sitemap lastmod
  2026-12-22. Judge on the page's clicks and position for 14 days after it
  goes live (baseline 14–20 Dec: 1 click, 72 appearances, 14.1). Checks:
  build OK; check:seo 10 pages 0 failures, 0 warnings; npm test 22/22;
  test:tracking 13/13; all 10 pages at 390 and 1440 px: 200, one H1, phone
  and WhatsApp links, no sideways scroll, 0 page errors; the new FAQ opens
  at 390 px. Still not live: main is 4c2a40a (11 Dec).
- **Kalamboli page: "broker" in the H1, phone-first snippet
  (2026-12-23):** Kalamboli was the last area page with the old
  description: 209 characters, so Google cut it off, with the phone number
  after the areas. It now reads "Call +91 80655 32578 — Kalamboli property
  broker & real estate agent for resale flats, rentals, shops and new
  projects. MahaRERA, 4.8★ (149 reviews)." (149 characters) in
  `content.js` and the page head; H1 "Real estate agent & property broker in
  Kalamboli — resale flats, rentals and commercial space";
  `og:description` says "property broker" and "new projects" (the page
  already lists Intelligentia Supreme and Metro One). Title unchanged (it
  already says "Broker"); body and FAQs unchanged; no new facts. Search
  Console 15–21 Dec: 61 appearances, 1 click, position 6.8 (8–14 Dec: 49,
  0, 6.7); named queries are few ("kalamboli real estate agents" 9 at 7.6,
  "real estate agent in kalamboli" 7 at 7.0 over 30 days), so this is a
  consistency change, not a query-led one. Google last read the page on 1
  Dec. Sitemap lastmod 2026-12-23. Judge on the page's clicks and position
  for 14 days after it goes live (baseline 15–21 Dec: 1 click, 61
  appearances, 6.8). Checks: build OK; check:seo 10 pages 0 failures, 0
  warnings; npm test 22/22; test:tracking 13/13; all 10 pages at 390 and
  1440 px: 200, one H1, phone and WhatsApp links, no sideways scroll, 0
  page errors. Still not live: main is 4c2a40a (11 Dec); the homepage
  rich-results check still reads FAIL ("Duplicate unique property",
  re-crawled 20 Dec 18:07 UTC).
- **Every page description fits Google's snippet (2026-12-24):** after the
  area-page series (13-23 Dec), five pages still had descriptions Google cuts
  off at about 155-160 characters: homepage 208, projects 227, Panvel 207,
  Raigad 204, rental 205. The homepage matters most: Search Console 16-22
  Dec gives it 1,056 of the site's 1,476 appearances (13 of 18 clicks,
  position 5.8), and its top searches are "panvel real estate agents contact
  number" (77 in 25 Nov-22 Dec, position 6.0, 0 clicks), "real estate agents
  panvel" (73, 6.9, 0) and "brokers in panvel for rent" (83, 6.6, 0). New
  descriptions, all phone first, no new facts: homepage (148) "Call +91 80655
  32578 — real estate agents & property brokers in Panvel and New Panvel to
  buy, sell or rent. MahaRERA-registered, 4.8★ (149 reviews)."; Panvel (151)
  "…Panvel real estate agent & property dealer: flats, land and shops to buy,
  sell or rent…"; Raigad (152) "…Raigad real estate agent for land, NA plots
  and property in Khopoli, Karjat and Pen–Alibaug…" (the MahaRERA number
  stays on the page, not in the snippet); rental (142) "Call or WhatsApp …
  Panvel rental broker for flats, rooms and shops on rent…"; projects (156)
  keeps Hiranandani Fortune City, Godrej City Panvel and Delta Prestige and
  adds the phone number. `content.js` and the page heads changed together;
  titles, H1s, body text and `og:description` unchanged. `npm run check:seo`
  now warns on any description over 160 characters (it caught the projects
  page, which the manual list had missed). Google may still write its own
  snippet; this makes the one we supply complete. Sitemap lastmod 2026-12-24
  for the five pages. Judge on homepage clicks and click rate for 14 days
  after it goes live (baseline 16-22 Dec: 13 clicks, 1,056 appearances,
  1.23%, position 5.8). Checks: build OK; check:seo 10 pages 0 failures, 0
  warnings; npm test 22/22; test:tracking 13/13; all 10 pages at 390 and
  1440 px: 200, one H1, phone link, JSON-LD parses, rendered description at
  or under 160, no sideways scroll, 0 page errors. Still not live: main is
  4c2a40a (11 Dec); the homepage rich-results check still reads FAIL
  ("Duplicate unique property", re-crawled 23 Dec 12:00 UTC, day 13).
- **Homepage service names match the Business Profile (2026-12-26):** the
  Business Profile routine renamed two GBP services on 25 Dec to plain names,
  "Property consultant" and "Property broker (buy, sell, rent)", and on 26 Dec
  Google already showed "Provides: Property broker (buy, sell, rent)" under
  the listing on "property broker in panvel" (it never showed a "Provides"
  line under the old, place-stuffed name). The homepage `RealEstateAgent`
  JSON-LD still listed made-up service names ("Property buying assistance in
  Panvel", "Resale and rental property services", ...). `makesOffer` now
  starts with the same two plain names, each with a one-line description
  taken from visible FAQ copy (brokerage agreed up front; flats, shops, plots
  and land), and lists "Flat registration and stamp duty assistance"
  (visible FAQ), "Exclusive selling mandates", "Property management" and
  "Project management and advisory". No visible text changed: the homepage
  has no services section, and its FAQ "Is Shri Sidhanath a real estate
  agent, a property dealer, a broker or a consultant?" already says "property
  broker" and "property consultant". `npm run check:seo` now fails if a
  `makesOffer` list names a service twice or has an unnamed entry (tested by
  duplicating a name by hand). This is EXP-015 in the GBP experiment log;
  judge 7 days after it goes live on whether "property consultant in panvel"
  gets a "Provides" line (baseline 26 Dec: Maps consultant 6th, broker 4th).
  Sitemap lastmod homepage 2026-12-26. Checks: build OK; check:seo 10 pages
  0 failures; npm test 22/22; test:tracking 13/13. Still not live: main is
  4c2a40a (11 Dec); the homepage rich-results check still reads FAIL
  ("Duplicate unique property", last crawl 23 Dec 12:00 UTC, day 15).
- **Google rating and review count from one place (2026-12-27):** "4.8"
  and "149 reviews" were typed out by hand in 36 places: every page's meta
  description, 25 FAQ and intro answers in `content.js`, the crawlable
  homepage text and `public/llms.txt`. The Business Profile routine's main
  lever is new reviews (EXP-009/013), so the count will change, and a missed
  copy would leave one page saying 149 next to one saying 152: conflicting
  facts for Google and AI answers, and careless-looking to a customer.
  `npm run set:reviews -- <count> [rating]` now rewrites every phrasing the
  site uses (only where the current figures appear, so MahaRERA IDs and
  prices cannot be touched) plus `src/data/site.js`. `npm run check:seo`
  now fails if any built page, script bundle or `llms.txt` states a rating
  or review count that differs from `site.js`. Use only a figure read off
  the live Business Profile that day. Tested: changing one Kalamboli
  description to "150 reviews" fails the check; `set:reviews -- 152 4.9`
  changed all 36 places and site.js, the check passed with no 149 left, and
  running it again reported nothing to change (then reverted). No visible
  text or figure changed today; the site still says 4.8 from 149 reviews,
  which the Business Profile routine confirmed this morning. Checks: build
  OK; check:seo 10 pages 0 failures, 0 warnings; npm test 22/22;
  test:tracking 13/13. Still not live: main is 4c2a40a (11 Dec); the
  homepage rich-results check still reads FAIL ("Duplicate unique
  property", last crawl 23 Dec 12:00 UTC, day 16).
- **"Real estate brokers" in the Kharghar and Navi Mumbai FAQs
  (2026-12-28):** no page on the site used the words "real estate
  broker(s)" (it says "property broker"). Search Console (29 Nov–26 Dec):
  "real estate brokers in kharghar" 9 appearances at position 14 and
  "estate agents in kharghar" 5 at 15.2, against 7.7 for "brokers in
  kharghar"; "top real estate brokers in navi mumbai" 2 at 7; "real estate
  brokers in panvel" 29 at 4.6 (homepage, already fine, not changed). The
  Kharghar FAQ is now "How do I choose between real estate agents and
  brokers in Kharghar?", its answer opening "When comparing real estate
  agents and real estate brokers in Kharghar, …"; the Navi Mumbai choose
  FAQ's answer now opens "When comparing real estate agents, real estate
  brokers, property dealers and consultants in Navi Mumbai, …". Wording
  only: same four checks, same facts; titles, H1s and descriptions
  unchanged. Sitemap lastmod for both pages 2026-12-28. Small demand, so
  judge it only together with the other Kharghar / Navi Mumbai changes once
  the branch is live. Same day, a note for the report: the 11.7 average
  for "real estate agents in panvel" (20–26 Dec) is not a slip; the
  homepage held 3–9 every day, and the Panvel page appearing alongside it
  at 32–35 drags the average down. Checks: build OK; check:seo 10 pages 0
  failures, 0 warnings; npm test 22/22; test:tracking 13/13; both pages at
  390 and 1440 px: 200, one H1, the FAQ opens and shows the new answer, no
  sideways scroll, 0 page errors. Still not live: main is 4c2a40a (11
  Dec); URL Inspection 28 Dec: homepage re-crawled 28 Dec 03:13 UTC and
  its rich-results check still reads FAIL ("Duplicate unique property",
  day 17; fixed on this branch since 13 Dec).
- **Panvel page FAQ for owners selling a flat (2026-12-29):** every
  page says the desk handles "selling", but no page told an owner how
  selling works, though sellers are half of every resale deal. The
  Panvel page gained "How do I sell my flat in Panvel or New Panvel?",
  adapted from the Business Profile routine's 18 Dec patch (EXP-007,
  which could not reach the repository): valuation from recent local
  transactions, brokerage agreed before work starts, buyers checked
  before visits, the papers buyers and banks ask for (registered purchase
  agreement, share certificate, maintenance and property tax receipts, OC
  for older buildings; CIDCO transfer permission for CIDCO flats), then
  paperwork, sub-registrar registration and handover. Services named are
  the homepage's ("Resale valuation grounded in local transactions",
  "Tenant and buyer qualification", "Documentation and handover
  support"); no fee, timeline or result is promised. Search Console shows
  almost no seller searches (2 in 6 months), so this is a completeness
  change, not a query-led one: do not expect a measurable traffic change.
  Sitemap lastmod for the Panvel page 2026-12-29. Checks: build OK;
  check:seo 10 pages 0 failures, 0 warnings (the question is in the
  crawlable HTML and the FAQPage JSON-LD); npm test 22/22; test:tracking
  13/13; Panvel page at 390 and 1440 px: 200, one H1, the question opens
  and shows the answer, no sideways scroll, 0 page errors. Still not live:
  main is 4c2a40a (11 Dec); URL Inspection 29 Dec: homepage last read 28
  Dec 03:13 UTC, rich results still FAIL ("Duplicate unique property",
  day 18); Panvel page last read 10 Dec, New Panvel 1 Dec.
- **Homepage FAQ for land and plot searches (2026-12-30):** Search
  Console (27 Sep-27 Dec) shows land and plot searches reaching only the
  homepage: "land for sale in panvel" and variants (9 impressions,
  positions 2-7.5), "land dealer near me" (5, 9.8), "land for sale near
  me" (4, 9.3), "industrial plot for sale in panvel" (10, 8.5) and about
  12 one-off plot searches. None of the homepage FAQs said "land" or
  "plot". It gained a tenth, "Do you deal in land and plots for sale in
  Panvel?", using only facts already on the site (industrial plots towards
  Taloja from the Panvel page; NA / villa plots and agricultural land in
  Khopoli, Karjat and Neral from the Raigad page), plus three public-record
  checks for buyers (7/12 extract, NA conversion order, whether the parcel
  is in NAINA, CIDCO's planning area around the airport). llms.txt now
  names industrial plots towards Taloja. Demand is small (~50 appearances
  in 3 months), but land buyers are high-value enquiries. Sitemap lastmod
  for the homepage 2026-12-30. Checks: build OK; check:seo 10 pages, 0
  failures, 0 warnings (homepage FAQPage JSON-LD 10 questions); npm test
  22/22; test:tracking 13/13; homepage at 390 and 1440 px: 200, one H1,
  the question opens, no sideways scroll, 0 page errors. Still not live:
  main is 4c2a40a (11 Dec); URL Inspection 30 Dec: homepage last read 28
  Dec 03:13 UTC, rich results still FAIL ("Duplicate unique property",
  day 19); Panvel page last read 10 Dec.
- **Homepage FAQ: where the office is (2026-12-31):** Search Console
  (1 Oct-29 Dec) shows "near me" searches as the homepage's largest
  cluster after the Panvel phrases: "real estate agents near me" 81
  appearances at position 5.6 (1 click), "real estate agent near me" 29
  at 6.7, "broker near me" 15, "property agent near me" 13, "estate agent
  near me" 10, "property broker office near me" 8 at 10.3, plus dealer and
  consultant variants: about 200 appearances, 2 clicks. No homepage FAQ
  said where the office is or when it is open (the address was only in
  the footer). New second FAQ "Where is your office, and when can I
  visit?": full address with the Khanda Colony locality, walking distance
  from Panvel station, 9:00-22:00 daily, the Google Maps listing name,
  and call / WhatsApp first. Every fact was already on the site. Ranking
  for "near me" depends mostly on where the searcher is, so this helps
  the people who land decide to visit or call; expect little ranking
  change. Same day, `llms.txt` now says Vashi, Nerul and Belapur are
  covered "on request", matching the Navi Mumbai page since 12 Dec.
  Homepage FAQPage JSON-LD 11 questions; sitemap lastmod homepage
  2026-12-31. Checks: build OK; check:seo 10 pages, 0 failures, 0
  warnings; npm test 22/22; test:tracking 13/13; homepage at 390 and
  1440 px: 200, one H1, the question opens and shows the answer, no
  sideways scroll, 0 page errors. Still not live: main is 4c2a40a (11
  Dec); URL Inspection 31 Dec: homepage last read 28 Dec 03:13 UTC, rich
  results still FAIL ("Duplicate unique property", day 20).
- **Panvel page: "property consultant" (2027-01-01):** "property
  consultant in panvel" is one of the five tracked Google Maps searches
  (6th on 31 Dec and 1 Jan in the Business Profile routine's check), but
  Search Console (2 Oct-31 Dec 2026) shows the website never appeared in
  Google Search for any "consultant ... panvel" phrasing, while "property
  consultant in navi mumbai" reaches the Navi Mumbai page (10 appearances,
  position 16.6, 1 click). The Panvel page used "consultant" once, in
  passing. It gained the FAQ "Is Shri Sidhanath a property consultant in
  Panvel, or only a broker?", answered only with services already on the
  site (advice on micro-market and building, resale valuation, OC / NOC /
  title checks, registration and stamp duty, exclusive mandates, property
  management), and its meta description now reads "Panvel real estate
  agent, consultant & property dealer" (149 characters; both the
  `content.js` value and the static `<head>`). The New Panvel page's first
  FAQ became "Who is a reliable real estate agent or property consultant in
  New Panvel?" ("property consultant in New Panvel" is a tracked phrase).
  This matches the Business Profile routine's proposed "Property
  consultant" service (EXP-021), so the listing and the website say the
  same thing. Sitemap lastmod for both pages 2027-01-01. Checks: build OK;
  check:seo 10 pages, 0 failures, 0 warnings; Panvel FAQPage JSON-LD now 15
  questions; npm test 22/22; test-tracking 13/13; both pages at 390 and
  1440 px: 200, one H1, the question opens and shows its answer, no
  sideways scroll, 0 page errors. No new facts. Search volume not checked
  (OpenSEO 1 credit).
- **Homepage says "real estate agency" (2027-01-02):** "real estate agency
  in panvel" is one of the five tracked Google Maps searches (4th on 2 Jan
  in the Business Profile routine's check). Search Console (30 Sep-30 Dec
  2026) shows it reaching the homepage 34 times at position 3.4 with 0
  clicks, plus "real estate agency near me" (3, 8.3). The homepage's
  visible text never said "agency" (only the JSON-LD `@id` did); the
  Business Profile routine found the same on the live page (INV-041) and
  proposed this as the website half of EXP-022. The homepage FAQ that
  explains the terms is now "Is Shri Sidhanath a real estate agency, an
  agent, a property dealer, a broker or a consultant?" and its answer says
  the practice "is a real estate agency in Panvel, with its office on Plot
  18, Sector 7, New Panvel West (Khanda Colony)". The homepage
  `og:description` and the llms.txt summary line say "real estate agency"
  too. Title and meta description unchanged (they carry "agents" and
  "brokers", which bring far more appearances). Facts unchanged (address
  from `site.js`, Khanda Colony from the Business Profile, since 2004, RERA
  number). Sitemap lastmod homepage 2027-01-02. Checks: build OK;
  check:seo 10 pages, 0 failures, 0 warnings; the FAQPage JSON-LD carries
  the new question; npm test 22/22; test-tracking 13/13; homepage at 390
  and 1440 px: 200, one H1, the question opens and shows its answer, no
  sideways scroll, 0 page errors. Search volume not checked (OpenSEO 1
  credit).
- **Deployment (2026-11-20):** the live site deploys from
  `Team-Unfazed/SHRI-SIDHANATH` `main` (Vercel repo connection switched by the
  owner on 2026-11-20). A push to `main` is what triggers a deploy.
- **Crawlable fallback:** `scripts/seo-fallback.js` writes services, areas,
  projects and FAQs into the HTML at build time from `src/data`, so crawlers
  that do not run JavaScript read the same content visitors see. Edit the
  data, never the fallback. The same mechanism now also generates each
  location page's fallback content and schema.
- **AEO/GEO:** `public/llms.txt` summarizes the business for AI agents/answer
  engines. `public/robots.txt` explicitly allows GPTBot, OAI-SearchBot,
  ChatGPT-User, Google-Extended, PerplexityBot and ClaudeBot (on top of the
  default `Allow: /`, so this is belt-and-suspenders, not a behavior change).
  FAQ answers across the site (`src/data/content.js`) are written as direct,
  specific, snippet-ready answers — the kind an AI Overview or ChatGPT quotes
  verbatim — rather than vague marketing copy.
- **Share image:** `public/images/og/shri-sidhanath-panvel.jpg` (1200×630 JPG).
- `public/sitemap.xml` and `public/robots.txt`.

Keep the name, address and phone **identical** everywhere (site, Google, Justdial,
99acres, Facebook): consistent NAP is a local-ranking signal. **As of
2026-10-06 the live Google Business Profile does not match the site** on
phone number and address locality — see `docs/GBP-CHECKLIST.md` section 1,
confirmed with the owner, fix pending on the GBP side.

## What decides "top of Google in Panvel" (off-site, not code)

For "real estate agent in Panvel", Google mostly shows the **Map pack** first.
It ranks on the Google Business Profile far more than on the website:

1. **Google Business Profile:** primary category *Real estate agency*, secondary
   *Real estate consultant*. Website field set to the live URL. Weekly photos
   and posts. Services and products filled in. See `docs/GBP-CHECKLIST.md`
   for the full, current-as-of-2026-10-06 checklist, including a NAP mismatch
   that needs fixing and ready-to-post drafts.
2. **Reviews:** keep asking every closed client. Reply to every review. Recency
   and count both matter.
3. **Citations:** list on Justdial, Sulekha, 99acres, MagicBricks, Housing.com,
   NoBroker and the MahaRERA agent page, with the same NAP.
4. **Backlinks:** developer channel-partner pages, local news, society
   associations. A handful of real local links beats hundreds of directory ones.
5. **Search Console:** verify the domain, submit `sitemap.xml`, watch the
   queries report for "panvel" terms. Once the `.com` canonical fix is live,
   use URL Inspection to request indexing on the homepage and the three new
   location pages — that's a manual, one-time nudge, not something a code
   change can trigger.

## Honest expectation

No code change guarantees the #1 position. The on-page work makes the site
eligible and clear; the Business Profile, reviews and links decide the order.
Expect movement over weeks to months, not days.

## Still to fix before launch

- 7 project images are Google-sourced placeholders (`npm run check:assets`).
- Symphony (Kharghar) has no image: two projects share the name, confirm
  which one with the client.
- Passcode Great Guarantee is listed at Wadala, but its banner says Mulund.
  Confirm the location with the client.
