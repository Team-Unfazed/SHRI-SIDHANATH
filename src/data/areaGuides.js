/**
 * The area landing pages, as plain links: label and path only.
 *
 * Kept separate from content.js's `locationPages` (which carries every page's
 * full copy) so a page that only needs the links, such as /projects.html,
 * does not pull all of that text into its bundle. `npm run check:seo` fails
 * the build check if this list and `locationPages` ever disagree.
 */
export const areaGuides = [
  { label: 'Panvel', href: '/real-estate-agent-panvel.html' },
  { label: 'New Panvel', href: '/real-estate-agent-new-panvel.html' },
  { label: 'Kharghar', href: '/real-estate-agent-kharghar.html' },
  { label: 'Kamothe', href: '/real-estate-agent-kamothe.html' },
  { label: 'Kalamboli', href: '/real-estate-agent-kalamboli.html' },
  { label: 'Navi Mumbai', href: '/real-estate-agent-navi-mumbai.html' },
  { label: 'Raigad', href: '/real-estate-agent-raigad.html' },
];

/** The area guide for a projects-page market filter, if there is one. */
export const guideFor = (market) => areaGuides.find((g) => g.label === market);
