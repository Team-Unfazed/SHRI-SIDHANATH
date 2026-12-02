/**
 * Split a short line of copy into plain-text and link segments.
 *
 * `links` maps an exact phrase in `text` to the page it should link to, e.g.
 * { 'Kharghar': '/real-estate-agent-kharghar.html' }. Each phrase is linked at
 * its first occurrence only. Used by the homepage Locations cards and by the
 * build-time crawler HTML (scripts/seo-fallback.js), so both always carry the
 * same links.
 */
export function noteSegments(text, links) {
  if (!links) return [{ text }];
  const hits = Object.entries(links)
    .map(([phrase, href]) => ({ phrase, href, at: text.indexOf(phrase) }))
    .filter((h) => h.at >= 0)
    .sort((a, b) => a.at - b.at);

  const out = [];
  let i = 0;
  for (const h of hits) {
    if (h.at < i) continue; // overlapping phrase; keep the earlier one
    if (h.at > i) out.push({ text: text.slice(i, h.at) });
    out.push({ text: h.phrase, href: h.href });
    i = h.at + h.phrase.length;
  }
  if (i < text.length) out.push({ text: text.slice(i) });
  return out;
}
