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
 * RealEstateAgent JSON-LD node whose @id is not the homepage's `/#agency`. Long titles are
 * warnings, not failures: Google cuts by pixel width, not a fixed count.
 * Exits non-zero on any failure.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { locationPages } from '../src/data/content.js';
import { areaGuides } from '../src/data/areaGuides.js';
import { site } from '../src/data/site.js';

const DIST = new URL('../dist/', import.meta.url).pathname;
const ORIGIN = 'https://www.shrisidhanath.com';
const TITLE_WARN = 65;
const AGENCY_ID = `${ORIGIN}/#agency`;

let failures = 0;
let warnings = 0;
const fail = (msg) => (failures++, console.log('  FAIL ' + msg));
const warn = (msg) => (warnings++, console.log('  warn ' + msg));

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
    if (descriptions.has(d)) fail(`${path}: same description as ${descriptions.get(d)}`);
    descriptions.set(d, path);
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
    // One business, one entity: every RealEstateAgent node on the site must
    // carry the homepage's @id, not a per-page one (fixed 11 Dec 2026).
    if (node['@type'] === 'RealEstateAgent' && node['@id'] !== AGENCY_ID) {
      fail(`${path}: RealEstateAgent @id is ${node['@id']}, want ${AGENCY_ID}`);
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

console.log(`\n${urls.length} pages checked: ${failures} failure(s), ${warnings} warning(s).`);
process.exit(failures ? 1 : 0);
