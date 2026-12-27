/**
 * SEO checks on the production build.
 *
 *   npm run build && npm run check:seo
 *
 * Reads dist/ (the HTML a crawler gets before JavaScript runs) and fails on the
 * problems earlier audits found by hand: a sitemap URL with no page, a missing
 * or duplicated title/description/H1/canonical, JSON-LD that does not parse,
 * links to "undefined" or to pages that do not exist (the 17 broken MahaRERA
 * links of 28 Nov 2026), a page without the main phone number, and an area
 * page that the homepage or projects page no longer links to, and a
 * RealEstateAgent JSON-LD node whose @id is not the homepage's `/#agency`, and a JSON-LD
 * object that repeats a property name (JSON.parse keeps the last one silently; Google
 * reports "Duplicate unique property" and drops the block), and a makesOffer list that
 * names a service twice or not at all, and a Google rating or review count that differs
 * from src/data/site.js (change them with npm run set:reviews). Long titles are
 * warnings, not failures: Google cuts by pixel width, not a fixed count.
 * Exits non-zero on any failure.
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { locationPages, servicePages } from '../src/data/content.js';
import { areaGuides } from '../src/data/areaGuides.js';
import { site } from '../src/data/site.js';

const DIST = new URL('../dist/', import.meta.url).pathname;
const ORIGIN = 'https://www.shrisidhanath.com';
const TITLE_WARN = 65;
// Google usually cuts a description at about 155-160 characters on mobile.
// Every page was trimmed under this between 13 and 24 Dec 2026.
const DESC_WARN = 160;
const AGENCY_ID = `${ORIGIN}/#agency`;

let failures = 0;
let warnings = 0;
const fail = (msg) => (failures++, console.log('  FAIL ' + msg));
const warn = (msg) => (warnings++, console.log('  warn ' + msg));

// Property names that appear twice in the same JSON object. JSON.parse keeps
// the last value without complaint, but Google's parser rejects the whole
// block ("Unparsable structured data: Duplicate unique property"), which is
// what happened to the homepage's two `hasMap` lines (live 11-13 Dec 2026).
function duplicateKeys(text) {
  const found = [];
  const stack = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      let j = i + 1;
      while (text[j] !== '"') j += text[j] === '\\' ? 2 : 1;
      const top = stack[stack.length - 1];
      if (top && top.obj && top.expectKey) {
        const key = JSON.parse(text.slice(i, j + 1));
        if (top.keys.has(key)) found.push(key);
        top.keys.add(key);
        top.expectKey = false;
      }
      i = j;
    } else if (c === '{') stack.push({ obj: true, keys: new Set(), expectKey: true });
    else if (c === '[') stack.push({ obj: false });
    else if (c === '}' || c === ']') stack.pop();
    else if (c === ',') {
      const top = stack[stack.length - 1];
      if (top && top.obj) top.expectKey = true;
    }
  }
  return found;
}

if (!existsSync(join(DIST, 'index.html'))) {
  console.log('dist/ is missing: run `npm run build` first.');
  process.exit(1);
}

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const fileFor = (path) => (path === '/' ? 'index.html' : path.replace(/^\//, ''));

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) fail('sitemap.xml lists no URLs');

const titles = new Map();
const descriptions = new Map();
const phoneDigits = site.phoneIntl.replace(/\D/g, '').slice(-10);

for (const url of urls) {
  const path = url.replace(ORIGIN, '') || '/';
  const file = fileFor(path);
  console.log(path);
  if (!existsSync(join(DIST, file))) {
    fail(`${path}: in sitemap.xml but dist/${file} was not built`);
    continue;
  }
  const html = readFileSync(join(DIST, file), 'utf8');

  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) fail(`${path}: in sitemap.xml but marked noindex`);

  const title = html.match(/<title>([\s\S]*?)<\/title>/);
  if (!title) fail(`${path}: no <title>`);
  else {
    const t = decode(title[1].trim());
    if (t.length > TITLE_WARN) warn(`${path}: title is ${t.length} characters, may be cut in Google: "${t}"`);
    if (titles.has(t)) fail(`${path}: same title as ${titles.get(t)}`);
    titles.set(t, path);
  }

  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/);
  if (!desc || !desc[1].trim()) fail(`${path}: no meta description`);
  else {
    const d = decode(desc[1].trim());
    if (d.length > DESC_WARN) warn(`${path}: description is ${d.length} characters, may be cut in Google`);
    if (descriptions.has(d)) fail(`${path}: same description as ${descriptions.get(d)}`);
    descriptions.set(d, path);
  }

  // Share previews (WhatsApp, Facebook): a page without og:description shows
  // a bare link when someone forwards it (projects.html until 2026-12-15).
  for (const prop of ['og:title', 'og:description', 'og:image']) {
    const m = html.match(new RegExp(`<meta\\s+property="${prop}"\\s+content="([^"]*)"`));
    if (!m || !m[1].trim()) fail(`${path}: no ${prop} (share preview)`);
  }

  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
  if (!canonical) fail(`${path}: no canonical`);
  else if (canonical[1] !== url) fail(`${path}: canonical ${canonical[1]} differs from sitemap URL ${url}`);

  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail(`${path}: ${h1s.length} <h1> elements in the crawlable HTML (want 1)`);

  for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let node;
    try {
      node = JSON.parse(body);
    } catch (e) {
      fail(`${path}: JSON-LD does not parse (${e.message})`);
      continue;
    }
    for (const key of duplicateKeys(body)) {
      fail(`${path}: JSON-LD repeats the property "${key}" in one object`);
    }
    // One business, one entity: every RealEstateAgent node on the site must
    // carry the homepage's @id, not a per-page one (fixed 11 Dec 2026).
    if (node['@type'] === 'RealEstateAgent' && node['@id'] !== AGENCY_ID) {
      fail(`${path}: RealEstateAgent @id is ${node['@id']}, want ${AGENCY_ID}`);
    }
    // Service names in makesOffer mirror the Google Business Profile's service
    // list (plain names, 26 Dec 2026): each name once, none empty.
    if (Array.isArray(node.makesOffer)) {
      const seen = new Set();
      for (const offer of node.makesOffer) {
        const name = offer?.itemOffered?.name?.trim();
        if (!name) fail(`${path}: makesOffer entry without a service name`);
        else if (seen.has(name.toLowerCase())) fail(`${path}: makesOffer lists "${name}" twice`);
        else seen.add(name.toLowerCase());
      }
    }
  }

  for (const [, href] of html.matchAll(/href="([^"]*)"/g)) {
    if (!href.trim() || /undefined|null/.test(href)) {
      fail(`${path}: broken link href="${href}"`);
      continue;
    }
    const internal = href.startsWith('/') && !href.startsWith('//') ? href : href.startsWith(ORIGIN) ? href.slice(ORIGIN.length) || '/' : null;
    if (!internal) continue;
    const target = internal.split(/[?#]/)[0] || '/';
    if (target === '/' || target.endsWith('.html')) {
      if (!existsSync(join(DIST, fileFor(target)))) fail(`${path}: links to ${target}, which was not built`);
    }
  }

  if (!html.replace(/\D/g, '').includes(phoneDigits)) fail(`${path}: main phone number ${site.phoneDisplay} not found`);
}

// The light link list must name exactly the area pages that exist.
const pagePaths = new Set(locationPages.map((l) => l.path));
const guidePaths = new Set(areaGuides.map((g) => g.href));
for (const p of pagePaths) if (!guidePaths.has(p)) fail(`areaGuides.js is missing ${p}`);
for (const p of guidePaths) if (!pagePaths.has(p)) fail(`areaGuides.js lists ${p}, which is not in locationPages`);

// Every area page reachable in one click from the homepage and the projects page.
for (const hub of ['index.html', 'projects.html']) {
  const html = readFileSync(join(DIST, hub), 'utf8');
  for (const p of pagePaths) if (!html.includes(`href="${p}"`)) fail(`${hub} does not link to ${p}`);
}
// Every area page in the sitemap.
for (const p of pagePaths) if (!urls.includes(ORIGIN + p)) fail(`${p} is not in sitemap.xml`);
// Service pages (rentals): linked from the homepage and every area page, and in the sitemap.
for (const { path: p } of servicePages) {
  if (!urls.includes(ORIGIN + p)) fail(`${p} is not in sitemap.xml`);
  for (const hub of ['index.html', ...locationPages.map((l) => l.slug)]) {
    if (!readFileSync(join(DIST, hub), 'utf8').includes(`href="${p}"`)) fail(`${hub} does not link to ${p}`);
  }
}

// Google rating and review count: written out by hand in every description,
// several FAQ answers, the crawlable homepage text and llms.txt. All of them
// must agree with src/data/site.js, so a page never says 149 reviews next to
// one that says 152. To change the figures: npm run set:reviews -- <count> [rating].
{
  const { rating, reviews } = site.google;
  const targets = [
    ...readdirSync(DIST).filter((f) => f.endsWith('.html') || f.endsWith('.txt')),
    ...readdirSync(join(DIST, 'assets')).filter((f) => f.endsWith('.js')).map((f) => `assets/${f}`),
  ];
  let seen = 0;
  for (const file of targets) {
    const text = readFileSync(join(DIST, file), 'utf8');
    const bad = new Set();
    for (const [, n] of text.matchAll(/\b(\d[\d,]*) reviews\b/g)) {
      seen++;
      if (n.replace(/,/g, '') !== String(reviews)) bad.add(`"${n} reviews"`);
    }
    for (const [, r] of text.matchAll(/(\d\.\d) ?★/g)) {
      seen++;
      if (r !== rating) bad.add(`"${r}★"`);
    }
    for (const [, r] of text.matchAll(/\b[Rr]ated (\d\.\d)(?:\/5)? on Google/g)) {
      seen++;
      if (r !== rating) bad.add(`"rated ${r} on Google"`);
    }
    for (const b of bad) fail(`${file}: says ${b}, but site.js has ${rating} from ${reviews} reviews (npm run set:reviews)`);
  }
  if (!seen) fail('no Google rating or review count found anywhere in dist/; has the wording changed?');
}

console.log(`\n${urls.length} pages checked: ${failures} failure(s), ${warnings} warning(s).`);
process.exit(failures ? 1 : 0);
