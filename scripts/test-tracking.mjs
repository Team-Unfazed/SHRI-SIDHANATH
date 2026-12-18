// Enquiry tracking test (src/lib/tracking.js). Needs a running preview:
//   npm run build && npx vite preview   then   npm run test:tracking
// With GA4 on:  VITE_GA4_ID=G-TEST12345 npx vite build --outDir /tmp/dist-ga
//   npx vite preview --outDir /tmp/dist-ga --port 4174
//   node scripts/test-tracking.mjs http://localhost:4174 ga
// Network to Supabase and Google is stubbed; nothing leaves the machine.
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:4173';
const expectGa = process.argv[3] === 'ga';
const b = await chromium.launch();
let pass = 0, fail = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : '  FAIL ') + m); c ? pass++ : fail++; };
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const gtmReqs = []; let posted = null;
await ctx.route('**/*', (route) => {
  const u = route.request().url();
  if (u.includes('googletagmanager.com')) { gtmReqs.push(u); return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); }
  if (u.includes('supabase.co/rest/v1/website_enquiries')) { posted = route.request().postDataJSON(); return route.fulfill({ status: 201, body: '' }); }
  if (u.includes('supabase.co')) return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  return route.continue();
});
const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
// 1. Land on the Kharghar page from Google.
await pg.goto(base + '/real-estate-agent-kharghar.html', { referer: 'https://www.google.com/', waitUntil: 'load' });
const t1 = await pg.evaluate(() => sessionStorage.getItem('ss_first_touch'));
ok(t1 && JSON.parse(t1).source === 'Google' && JSON.parse(t1).landing === '/real-estate-agent-kharghar.html', 'first touch from Google recorded: ' + t1);
// Click the phone link without dialing.
await pg.evaluate(() => document.addEventListener('click', (e) => { if (e.target.closest('a[href^="tel:"],a[href*="wa.me"]')) e.preventDefault(); }));
await pg.locator('a[href^="tel:"]').first().click({ force: true });
await pg.locator('a[href*="wa.me"]').first().click({ force: true });
const ev1 = await pg.evaluate(() => (window.dataLayer || []).filter((a) => a[0] === 'event').map((a) => [a[1], a[2]]));
if (expectGa) {
  ok(ev1.some((e) => e[0] === 'phone_click' && e[1].first_touch_source === 'Google' && e[1].page_path === '/real-estate-agent-kharghar.html'), 'phone_click event with source and page: ' + JSON.stringify(ev1[0]));
  ok(ev1.some((e) => e[0] === 'whatsapp_click'), 'whatsapp_click event');
} else ok(ev1.length === 0 && (await pg.evaluate(() => typeof window.gtag)) === 'undefined', 'no GA without VITE_GA4_ID (no gtag, no events)');
// 2. Move to the homepage in the same tab; first touch must not be overwritten.
await pg.goto(base + '/?nomotion', { referer: base + '/real-estate-agent-kharghar.html', waitUntil: 'load' });
const t2 = await pg.evaluate(() => sessionStorage.getItem('ss_first_touch'));
ok(t2 === t1, 'first touch kept after moving to the homepage');
// 3. Submit the enquiry form.
await pg.getByRole('button', { name: /enquire now/i }).first().click();
await pg.waitForTimeout(600);
await pg.locator('.enquiry-form input').nth(0).fill('Test Visitor');
await pg.locator('.enquiry-form input[type="tel"], .enquiry-form input').nth(1).fill('9999999999');
await pg.locator('.enquiry-form [type="submit"]').click();
await pg.waitForTimeout(1500);
ok(posted && /\| Source: Google, first page \/real-estate-agent-kharghar\.html$/.test(posted.message), 'enquiry saved with source line: ' + JSON.stringify(posted));
ok(posted && Object.keys(posted).sort().join(',') === 'full_name,message,phone,property_type', 'enquiry uses only the existing columns');
if (expectGa) {
  const ev2 = await pg.evaluate(() => (window.dataLayer || []).filter((a) => a[0] === 'event').map((a) => a[1]));
  ok(ev2.includes('generate_lead'), 'generate_lead event on enquiry submit');
  ok(gtmReqs.length >= 1 && gtmReqs[0].includes('id=G-TEST12345'), 'gtag.js requested once page loaded: ' + gtmReqs.length);
} else ok(gtmReqs.length === 0, 'no request to googletagmanager.com');
// 4. Direct visit in a fresh tab.
const p2 = await ctx.newPage(); await p2.goto(base + '/real-estate-agent-panvel.html', { waitUntil: 'load' });
ok(JSON.parse(await p2.evaluate(() => sessionStorage.getItem('ss_first_touch'))).source === 'direct', 'direct visit recorded as direct');
const p3 = await ctx.newPage(); await p3.goto(base + '/real-estate-agent-panvel.html?utm_source=gbp', { waitUntil: 'load' });
ok(JSON.parse(await p3.evaluate(() => sessionStorage.getItem('ss_first_touch'))).source === 'gbp', 'utm_source wins over referrer');
const p4 = await ctx.newPage(); await p4.goto(base + '/real-estate-agent-panvel.html', { referer: 'https://chatgpt.com/', waitUntil: 'load' });
ok(JSON.parse(await p4.evaluate(() => sessionStorage.getItem('ss_first_touch'))).source === 'ChatGPT', 'ChatGPT referrer named');
// 5. WhatsApp buttons open with a first message naming the page (2026-12-18).
const waTexts = async (p) => p.$$eval('a[href*="wa.me"]', (as) => as.map((a) => new URL(a.href).searchParams.get('text') || ''));
const kh = await waTexts(pg.url().includes('kharghar') ? pg : await (async () => { const p = await ctx.newPage(); await p.goto(base + '/real-estate-agent-kharghar.html', { waitUntil: 'load' }); return p; })());
ok(kh.length >= 2 && kh.every((t) => t.includes('Kharghar page') && t.includes('property in Kharghar')), 'Kharghar page WhatsApp links name Kharghar: ' + JSON.stringify(kh[0]));
const rp = await ctx.newPage(); await rp.goto(base + '/rental-broker-panvel.html', { waitUntil: 'load' });
const rt = await waTexts(rp);
ok(rt.length >= 2 && rt.every((t) => t.includes('Panvel rentals page') && t.includes('on rent')), 'rental page WhatsApp links ask about renting: ' + JSON.stringify(rt[0]));
const hp = await ctx.newPage(); await hp.goto(base + '/?nomotion', { waitUntil: 'load' });
const ht = await waTexts(hp);
ok(ht.length >= 2 && ht.every((t) => t.includes('found you on your website')), `homepage WhatsApp links (${ht.length}) carry the website line`);
ok(errs.length === 0, 'no page errors ' + errs.join(';'));
console.log(`\n${pass} passed, ${fail} failed`);
await b.close(); process.exit(fail ? 1 : 0);
