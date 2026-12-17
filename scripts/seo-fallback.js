/**
 * Build-time SEO content, generated from the same data the React app renders.
 *
 * Both pages mount into an empty #root, so a crawler that reads the HTML before
 * running JavaScript (Bing, social previews, AI search, and Google's first pass)
 * would see almost nothing. This plugin fills the markers in index.html and
 * projects.html with plain, semantic HTML — headings, services, localities,
 * FAQs, projects — plus matching JSON-LD. React replaces the fallback on mount,
 * so visitors never see it; it is the same content, never a keyword-stuffed
 * variant (that is cloaking, and Google penalises it).
 *
 * Because it is generated from src/data, the fallback cannot drift from the
 * page. Edit the data, not this file.
 */
import { services, locations, faqs, locationPages, servicePages } from '../src/data/content.js';
import { projects } from '../src/data/projects.js';
import { site } from '../src/data/site.js';
import { areaGuides } from '../src/data/areaGuides.js';
import { noteSegments } from '../src/lib/noteLinks.js';

const ORIGIN = 'https://www.shrisidhanath.com';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const jsonld = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function homeFallback() {
  const svc = services
    .map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p></li>`)
    .join('');
  const loc = locations
    .map(
      (l) =>
        `<li><h3>${
          l.pagePath
            ? `<a href="${esc(l.pagePath)}">Real estate agent in ${esc(l.name)}</a>`
            : `Real estate agent in ${esc(l.name)}`
        }</h3><p>${noteSegments(l.note, l.noteLinks)
          .map((seg) => (seg.href ? `<a href="${esc(seg.href)}">${esc(seg.text)}</a>` : esc(seg.text)))
          .join('')}</p></li>`
    )
    .join('');
  const faq = faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
  // Same area-guide links the footer renders (src/sections/Footer.jsx), so
  // every location page, Kharghar included, is one link from the homepage HTML.
  const guides = `<p>Area guides: ${locationPages
    .map((o) => `<a href="${esc(o.path)}">Real estate agent in ${esc(o.navLabel)}</a>`)
    .join(' &middot; ')}</p>${servicePages
    .map((o) => `<p><a href="${esc(o.path)}">${esc(o.linkLabel)}</a></p>`)
    .join('')}`;
  const proj = projects
    .map((p) => `<li>${esc(p.name)}, ${esc(p.area)}${p.config ? ` (${esc(p.config)})` : ''}</li>`)
    .join('');

  return `
        <section><h2>Real estate services in Panvel and Navi Mumbai</h2><ul>${svc}</ul></section>
        <section><h2>Areas we serve</h2><ul>${loc}</ul>${guides}</section>
        <section><h2>Projects we market</h2><ul>${proj}</ul><p><a href="/projects.html">See all projects in Panvel and Navi Mumbai</a></p></section>
        <section><h2>Frequently asked questions</h2>${faq}</section>`;
}

function faqSchema() {
  return jsonld({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });
}

function projectsFallback() {
  const items = projects
    .map(
      (p) =>
        `<li><h2>${esc(p.name)}</h2><p>${esc([p.location || p.area, p.category, p.config].filter(Boolean).join(' · '))}</p>` +
        `${p.priceFrom ? `<p>From ${esc(p.priceFrom)}</p>` : ''}${p.detail ? `<p>${esc(p.detail)}</p>` : ''}` +
        `${p.reraNumber ? `<p>Promoter: ${esc(p.developer)}. MahaRERA: ${esc(p.reraNumber)}</p>${p.sourceUrl ? `<a href="${esc(p.sourceUrl)}">View on MahaRERA</a>` : ''}` : ''}</li>`
    )
    .join('');
  return `
      <main data-fallback>
        <h1>New projects and properties in Panvel, Kharghar and Navi Mumbai</h1>
        <p>Residential and land projects marketed by ${esc(site.fullName)}, a MahaRERA-registered
        (${esc(site.rera)}) real estate consultant in New Panvel. Call <a href="tel:${esc(site.phoneIntl)}">${esc(site.phoneDisplay)}</a>.</p>
        <ul>${items}</ul>
        <nav aria-label="Area guides"><p>Area guides: ${areaGuides
          .map((g) => `<a href="${esc(g.href)}">Real estate agent in ${esc(g.label)}</a>`)
          .join(' &middot; ')}</p></nav>
        <p><a href="/">Shri Sidhanath, real estate agent in Panvel</a></p>
      </main>`;
}

function projectsSchema() {
  return jsonld({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Projects marketed by Shri Sidhanath in Panvel and Navi Mumbai',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': p.source === 'MahaRERA' && !p.projectType ? 'Place' : 'Residence',
        name: p.name,
        ...(p.detail ? { description: p.detail } : {}),
        ...(p.reraNumber ? { identifier: p.reraNumber, ...(p.sourceUrl ? { sameAs: p.sourceUrl } : {}) } : {}),
        address: { '@type': 'PostalAddress', addressLocality: p.area, addressRegion: 'Maharashtra', addressCountry: 'IN' },
        ...(p.image ? { image: ORIGIN + p.image } : {}),
      },
    })),
  });
}

// One location landing page (Panvel, Raigad or Navi Mumbai — see
// src/data/content.js's `locationPages`) rendered as plain HTML: the
// micro-market list and FAQ a crawler sees before React mounts.
function locationFallback(lp) {
  const sub = lp.submarkets
    // A micro-market with its own area page links to it (pagePath), the same
    // link LocationPage.jsx renders on the card heading.
    .map(
      (m) =>
        `<li><h3>${
          m.pagePath ? `<a href="${esc(m.pagePath)}">${esc(m.name)}</a>` : esc(m.name)
        }</h3><p>${esc(m.note)}</p></li>`
    )
    .join('');
  const faq = lp.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
  const intro = lp.intro.map((p) => `<p>${esc(p)}</p>`).join('');
  // Mirrors the "Also serving" links LocationPage.jsx renders, so a crawler
  // reading the HTML before React mounts can reach every sibling page directly
  // instead of only via the homepage.
  const others = [
    ...locationPages
      .filter((o) => o.id !== lp.id)
      .map((o) => `<a href="${esc(o.path)}">Real estate agent in ${esc(o.navLabel)}</a>`),
    ...servicePages
      .filter((o) => o.id !== lp.id)
      .map((o) => `<a href="${esc(o.path)}">${esc(o.linkLabel)}</a>`),
  ].join(' &middot; ');

  return `
      <main data-fallback>
        <h1>${esc(lp.h1)}</h1>
        ${intro}
        <address>
          ${esc(lp.breadcrumbLabel)} desk: ${esc(site.address.line1)}, ${esc(site.address.line2)},
          ${esc(site.address.line3)}, ${esc(site.address.city)} ${esc(site.address.pincode)}.
          Phone <a href="tel:${esc(site.phoneIntl)}">${esc(site.phoneDisplay)}</a>. Open
          ${esc(site.google.hoursLabel)}. ${esc(site.reraAuthority)} ${esc(site.rera)}.
        </address>
        <section><h2>${esc(lp.marketsHeading || `Micro-markets in ${lp.navLabel}`)}</h2><ul>${sub}</ul></section>
        <section><h2>Frequently asked questions</h2>${faq}</section>
        <nav aria-label="Other areas we serve"><p>Also serving: ${others}</p></nav>
        <p><a href="/">Shri Sidhanath, real estate agent in Panvel</a> &middot;
        <a href="/projects.html">All projects</a></p>
      </main>`;
}

// WebPage, RealEstateAgent, BreadcrumbList and FAQPage JSON-LD for one
// location page. There is one business with one office, so the
// RealEstateAgent node reuses the homepage's @id (`/#agency`) and url instead
// of declaring a separate business per area page; the WebPage node says the
// page is *about* that business and part of the site's WebSite (`/#website`).
// areaServed lists only this page's areas, a subset of the homepage's list.
// The RERA number, phone, address and social profiles are read from
// src/data/site.js, never restated by hand, so they cannot drift from the
// homepage's figures; hasMap is the Google Business Profile CID also used in
// the homepage JSON-LD (index.html). No aggregateRating: the 4.8 / review
// count are Google reviews, and Google's review-snippet rules do not allow a
// business to mark up ratings collected on another site (or self-serving
// LocalBusiness ratings). The rating stays as visible text on the page.
function locationSchema(lp) {
  const url = `${ORIGIN}${lp.path}`;
  return [
    jsonld({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: lp.title,
      description: lp.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#agency` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    }),
    jsonld({
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      '@id': `${ORIGIN}/#agency`,
      name: site.fullName,
      url: `${ORIGIN}/`,
      // Same written form as the homepage JSON-LD (+91-80655-32578).
      telephone: site.phoneDisplay.replace(/ /g, '-'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${site.address.line1}, ${site.address.line2}, ${site.address.line3}`,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.pincode,
        addressCountry: site.address.country,
      },
      hasMap: site.google.mapsCidUrl,
      areaServed: lp.serviceAreas.map((name) => ({ '@type': 'Place', name })),
      identifier: { '@type': 'PropertyValue', propertyID: 'MahaRERA', value: site.rera },
      sameAs: Object.values(site.social),
    }),
    jsonld({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: lp.breadcrumbLabel, item: url },
      ],
    }),
    jsonld({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: lp.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }),
  ].join('\n    ');
}

export default function seoFallback() {
  return {
    name: 'seo-fallback',
    transformIndexHtml(html) {
      let out = html
        .replace('<!--seo:home-->', homeFallback())
        .replace('<!--seo:faq-schema-->', faqSchema())
        .replace('<!--seo:projects-->', projectsFallback())
        .replace('<!--seo:projects-schema-->', projectsSchema());

      for (const lp of [...locationPages, ...servicePages]) {
        out = out
          .replace(`<!--seo:${lp.id}-->`, locationFallback(lp))
          .replace(`<!--seo:${lp.id}-schema-->`, locationSchema(lp));
      }
      return out;
    },
  };
}
