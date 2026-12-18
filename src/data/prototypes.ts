import type { WorkItem } from "./types";

/**
 * Interactive prototypes for the "Landing pages and prototypes" section of
 * /work/marketing-design. Unlike landingPages.ts, these aren't web engineering case
 * studies, so each entry is complete here and links to the prototype itself.
 */
const img = (name: string) => `/images/archive/prototypes/${name}.webp`;

/** The public Figma file for the garage organizing app prototype. */
export const GARAGE_APP_FIGMA_URL =
  "https://www.figma.com/design/iceFNBCrVkSpjaUZlWvYnL/Garage-Organizing-App--Community-?node-id=0-1&p=f";

export const prototypes: WorkItem[] = [
  {
    id: "garage-organizing-app",
    title: "Garaging: garage organizing app prototype",
    summary:
      "A three-screen mobile app prototype for a garage organizing business, designed from scratch in Figma with reusable components, color and text styles, and linked screens.",
    year: 2026,
    images: [
      img("garage-organizing-app-cover"),
      img("garage-organizing-app-home"),
      img("garage-organizing-app-services"),
      img("garage-organizing-app-order"),
      img("garage-organizing-app-components-styles"),
      img("garage-organizing-app-prototype-flow"),
    ],
    imageAlt:
      "Garaging mobile app prototype in Figma: home, services and order screens, its reusable components and styles, and the prototype flow",
    tags: ["landing-pages", "prototype", "figma"],
    link: { label: "Open the prototype in Figma", href: GARAGE_APP_FIGMA_URL },
  },
];
