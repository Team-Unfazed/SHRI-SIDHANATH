/**
 * Enquiry tracking: which search engine, AI assistant or campaign brought a
 * visitor, and which calls, WhatsApp chats and enquiries followed.
 *
 * Imported once, for its side effects, by every page entry (src/*.jsx).
 *
 * 1. First touch (always on). On the first page a visitor opens in a tab, the
 *    referrer is reduced to a source name (Google, Bing, ChatGPT, Perplexity,
 *    …, "direct") and stored with that landing path in sessionStorage, which
 *    survives moving between pages of the site in the same tab. The enquiry
 *    form appends it to the message it saves (see EnquiryModal.jsx), so each
 *    enquiry in the database says where it came from. Only the referring
 *    site's host name is read, never the full referrer URL, and nothing
 *    leaves the browser until the visitor submits the form themselves.
 *
 * 2. Google Analytics 4 (off until configured). Set VITE_GA4_ID to the
 *    property's measurement ID (G-XXXXXXXXXX) in the Vercel project's
 *    environment variables and redeploy. Without it no analytics script is
 *    loaded and trackEvent() does nothing. With it, gtag.js loads after the
 *    page has finished loading (so it does not delay the first paint) and
 *    these events are sent: phone_click, whatsapp_click, email_click and
 *    generate_lead (enquiry form sent), each with the page path and the
 *    first-touch source. Mark phone_click, whatsapp_click and generate_lead
 *    as key events in GA4 to count them as conversions.
 */

const STORE_KEY = 'ss_first_touch';
const GA4_ID = (import.meta.env.VITE_GA4_ID || '').trim();
const ga4Enabled = /^G-[A-Z0-9]{4,}$/.test(GA4_ID);

// Checked in order, so the more specific Google products come before Google.
const SOURCES = [
  [/(^|\.)gemini\.google\./, 'Gemini'],
  [/(^|\.)maps\.google\./, 'Google Maps'],
  [/(^|\.)google\.|googlequicksearchbox/, 'Google'],
  [/(^|\.)bing\.com$/, 'Bing'],
  [/(^|\.)(chatgpt\.com|chat\.openai\.com)$/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$/, 'Perplexity'],
  [/(^|\.)copilot\.microsoft\.com$/, 'Copilot'],
  [/(^|\.)claude\.ai$/, 'Claude'],
  [/(^|\.)duckduckgo\.com$/, 'DuckDuckGo'],
  [/(^|\.)yahoo\.com$/, 'Yahoo'],
  [/(^|\.)(facebook\.com|fb\.com|l\.facebook\.com|m\.facebook\.com)$/, 'Facebook'],
  [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)youtube\.com$/, 'YouTube'],
  [/(^|\.)justdial\.com$/, 'Justdial'],
];

export function sourceFromReferrer(referrer, ownHost) {
  if (!referrer) return 'direct';
  let host = '';
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return 'direct';
  }
  if (!host) return 'direct';
  if (ownHost && host === ownHost.toLowerCase()) return 'internal';
  for (const [pattern, name] of SOURCES) {
    if (pattern.test(host)) return name;
  }
  return host.replace(/^www\./, '');
}

function readStore() {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORE_KEY) || 'null');
  } catch {
    return null;
  }
}

function recordFirstTouch() {
  if (readStore()) return;
  const params = new URLSearchParams(window.location.search);
  // A tagged link (e.g. the Business Profile's website button, if it carries
  // utm_source) names its own source; otherwise the referrer decides.
  const utm = (params.get('utm_source') || '').trim().slice(0, 40);
  const source = utm || sourceFromReferrer(document.referrer, window.location.hostname);
  const touch = { source, landing: window.location.pathname };
  try {
    window.sessionStorage.setItem(STORE_KEY, JSON.stringify(touch));
  } catch {
    // Private mode or storage blocked: the enquiry is simply saved without it.
  }
}

/** "Source: Google, first page /real-estate-agent-kharghar.html", or "". */
export function sourceNote() {
  const touch = readStore();
  if (!touch || !touch.source) return '';
  return `Source: ${touch.source}, first page ${touch.landing || '/'}`;
}

export function trackEvent(name, params = {}) {
  if (!ga4Enabled || typeof window.gtag !== 'function') return;
  const touch = readStore();
  window.gtag('event', name, {
    page_path: window.location.pathname,
    first_touch_source: touch ? touch.source : undefined,
    ...params,
  });
}

function startGa4() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, as Google's snippet does.
    window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID);

  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(s);
  };
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });

  // One listener for every call, WhatsApp and email link on the page,
  // including ones React renders later.
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      let name = '';
      if (href.startsWith('tel:')) name = 'phone_click';
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) name = 'whatsapp_click';
      else if (href.startsWith('mailto:')) name = 'email_click';
      if (name) trackEvent(name, { link_url: href.split('?')[0] });
    },
    { capture: true }
  );
}

if (typeof window !== 'undefined') {
  recordFirstTouch();
  if (ga4Enabled) startGa4();
}
