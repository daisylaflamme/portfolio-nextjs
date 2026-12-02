/**
 * Pages for `npm run screenshots`. Each entry is captured at the listed viewports and
 * framed like the existing case-study heroes (browser window and phone).
 *
 * - route:     path on the site
 * - name:      file prefix, e.g. "retail-dashboard-light" → retail-dashboard-light-hero.webp
 * - viewports: any of "desktop" (1280×800) and "phone" (390×844)
 * - theme:     "dark" or "light"
 * - outDir:    folder under the repo, usually public/images/projects/<name>
 * - hero:      also write the 1600×1000 laptop + phone composite (needs both viewports)
 * - scrollTo:  optional { desktop?: selector, phone?: selector } to capture from that
 *              element (placed just below the site header) instead of the page top
 */
const entries = [
  {
    route: "/work/dashboards/larrys-stores",
    // "-light" in the file names, so caches never serve the earlier dark captures under the same URL.
    name: "retail-dashboard-light",
    viewports: ["desktop", "phone"],
    // Light, so its cards read differently from the Online Retail ones (dark).
    theme: "light",
    outDir: "public/images/projects/retail-dashboard",
    hero: true,
    // The laptop shows the filters, KPIs and first charts; the phone keeps the title.
    scrollTo: { desktop: '[aria-label="Filter by store"]' },
  },
  {
    route: "/work/dashboards/online-retail",
    name: "online-retail-dashboard",
    viewports: ["desktop", "phone"],
    theme: "dark",
    outDir: "public/images/projects/online-retail-dashboard",
    hero: true,
    // The laptop starts at the section tabs: filters, KPI tiles, monthly line and map; the phone keeps the title.
    scrollTo: { desktop: '[aria-label="Dashboard sections"]' },
  },
  {
    // Portfolio v3 case study: the home page, dark, laptop + phone composite for the card.
    route: "/",
    name: "portfolio-v3",
    viewports: ["desktop", "phone"],
    theme: "dark",
    outDir: "public/images/projects/portfolio-v3",
    hero: true,
  },
  {
    // The same home page in the light theme, for the case-study gallery.
    route: "/",
    name: "portfolio-v3-light",
    viewports: ["desktop"],
    theme: "light",
    outDir: "public/images/projects/portfolio-v3",
    hero: false,
  },
];

export default entries;
