/**
 * Update the Google rating and review count everywhere the site states them.
 *
 *   npm run set:reviews -- 152          # new review count, rating unchanged
 *   npm run set:reviews -- 152 4.9      # new count and new rating
 *
 * Why: the count is written out by hand in about 37 places (every page's
 * meta description, the "who is the best agent" FAQ answers, the crawlable
 * homepage text and llms.txt), because Google and AI answers read the plain
 * text, not a variable. Updating them one by one invites a page that says 149
 * next to a page that says 152, which reads as careless to a customer and as
 * conflicting facts to Google. This script changes them all from
 * src/data/site.js; `npm run check:seo` then fails the build if any page
 * still disagrees with site.js.
 *
 * Only use a figure read off the live Google Business Profile on the day,
 * never an estimate or a rounded number. After running it: npm run build &&
 * npm run check:seo, review `git diff`, then commit.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { site } from '../src/data/site.js';

const [countArg, ratingArg] = process.argv.slice(2);
const newCount = Number(countArg);
const newRating = ratingArg ?? site.google.rating;
if (!Number.isInteger(newCount) || newCount < 1 || !/^[1-5]\.\d$/.test(newRating)) {
  console.error('Usage: npm run set:reviews -- <review count> [rating, e.g. 4.8]');
  process.exit(1);
}

const oldCount = site.google.reviews;
const oldRating = site.google.rating;
if (newCount === oldCount && newRating === oldRating) {
  console.log(`Already ${oldRating} from ${oldCount} reviews; nothing to change.`);
  process.exit(0);
}

const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const R = esc(oldRating);
const N = esc(oldCount);

// Every phrasing the site uses, matched only with the current figures, so an
// unrelated number (a MahaRERA ID, a price) can never be touched.
const rules = [
  // "4.8★ (149 reviews)" and "4.8★ on Google (149 reviews)"
  [new RegExp(`${R}★( on Google)? \\(${N} reviews\\)`, 'g'), (_, g) => `${newRating}★${g ?? ''} (${newCount} reviews)`],
  // "4.8★ on Google." with no count (the Raigad description); only when the
  // rating itself changes, so an unchanged rating is not counted as an edit.
  ...(newRating === oldRating ? [] : [[new RegExp(`${R}★ on Google(?! \\()`, 'g'), () => `${newRating}★ on Google`]]),
  // "rated 4.8 on Google from 149 reviews", "Rated 4.8/5 on Google from 149 reviews"
  [new RegExp(`([Rr])ated ${R}(/5)? on Google from ${N} reviews`, 'g'), (_, r, five) => `${r}ated ${newRating}${five ?? ''} on Google from ${newCount} reviews`],
];

const files = [
  'index.html',
  'projects.html',
  'real-estate-agent-panvel.html',
  'real-estate-agent-new-panvel.html',
  'real-estate-agent-navi-mumbai.html',
  'real-estate-agent-kharghar.html',
  'real-estate-agent-kamothe.html',
  'real-estate-agent-kalamboli.html',
  'real-estate-agent-raigad.html',
  'rental-broker-panvel.html',
  'src/data/content.js',
  'public/llms.txt',
];

let total = 0;
for (const file of files) {
  const url = new URL(`../${file}`, import.meta.url);
  let text;
  try {
    text = readFileSync(url, 'utf8');
  } catch {
    continue;
  }
  let n = 0;
  for (const [re, to] of rules) text = text.replace(re, (...m) => (n++, to(...m)));
  if (n) {
    writeFileSync(url, text);
    console.log(`  ${file}: ${n}`);
    total += n;
  }
}

const siteUrl = new URL('../src/data/site.js', import.meta.url);
const siteText = readFileSync(siteUrl, 'utf8')
  .replace(new RegExp(`rating: '${R}'`), `rating: '${newRating}'`)
  .replace(new RegExp(`reviews: ${N},`), `reviews: ${newCount},`);
writeFileSync(siteUrl, siteText);

console.log(`\n${oldRating} from ${oldCount} reviews -> ${newRating} from ${newCount} reviews: ${total} places, plus src/data/site.js.`);
console.log('Next: npm run build && npm run check:seo, then review git diff.');
