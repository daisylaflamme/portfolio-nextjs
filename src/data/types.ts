/**
 * Shapes of the content in src/data. Every field the UI reads is listed here, so a
 * typo in projects.ts or certificates.ts fails `npm run typecheck` instead of
 * silently rendering nothing.
 */

/** Every tag used in projects.ts. Filters and display labels are checked against it. */
export const PROJECT_TAGS = [
  "html",
  "css",
  "scss",
  "bootstrap",
  "tailwind",
  "shadcn-ui",
  "javascript",
  "typescript",
  "angular",
  "react",
  "nextjs",
  "d3",
  "vite",
  "wordpress",
  "supabase",
  "stripe",
  "runway-api",
  "ecommerce",
  "payments",
  "cms",
  "api-integrations",
  "ui-components",
  "maps",
  "accessibility",
  "ai",
  "ux",
  "ux-design",
  "product-design",
  "qa",
  "seo",
  "digital-product",
  "digital-media",
  "publishing",
  "pdf",
  "instructional-design",
  "volunteer",
  "startup",
  "small-business",
] as const;

export type ProjectTag = (typeof PROJECT_TAGS)[number];

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** URL-safe and unique; used in ?project=<id> deep links. */
  id: string;
  title: string;
  /** One or two sentences for cards. */
  summary: string;
  /** Long form; split into an overview and highlights when `problem`/`whatIBuilt` are absent. */
  description: string;
  thumbnail: string;
  /**
   * Optional composite (e.g. devices on a transparent background) for the project cards.
   * Shown whole with object-contain, so its frames are never cropped.
   */
  heroImage?: string;
  /** Full-size images for the case-study gallery; the first one is also the card image. */
  images: string[];
  /** Alt text for the first image. */
  imageAlt: string;
  /** Optional alt text for every image, in `images` order (the case-study gallery and lightbox use it). */
  imageAlts?: string[];
  /**
   * Live site, or null when the work isn't public any more. A link starting with "/" is a
   * page on this site: it opens in the same tab and also becomes the card's main button.
   */
  link: string | null;
  /** Label for `link` on the card and in the modal; defaults to "visit site". */
  linkLabel?: string;
  extraLinks?: ProjectLink[];
  tags: ProjectTag[];

  // Case-study fields, set on featured projects.
  role?: string;
  team?: string;
  dates?: string;
  /** Display names, e.g. "Angular"; overrides the stack derived from tags. */
  stack?: string[];
  problem?: string;
  whatIBuilt?: string[];
  impact?: string[];
  /** Optional "Team" paragraph in the modal. */
  teamContribution?: string;
}

/** A degree or university study in the Education section: school logo (or initials) plus text. */
export interface Degree {
  school: string;
  /** The degree, or the kind of study when it didn't end in a degree (coursework transferred elsewhere). */
  degree: string;
  field: string;
  /** Graduation year. Leave it out when there isn't one to show. */
  year?: number;
  /** City and country, shown after the school (used for study outside the US). */
  location?: string;
  /** Path under public/. Without one (or until the file exists), the initials tile is shown. */
  logo?: string;
  initials: string;
}

export type CertificateProvider = "linkedin" | "lynda" | "udemy";

export interface Certificate {
  /** Empty string when the provider's logo is used instead (see `provider`). */
  thumbnail: string;
  image: string;
  title: string;
  year: number;
  provider?: CertificateProvider;
}

/** Tags for the archive categories (graphics, dashboards, presentations). */
export const WORK_TAGS = [
  // Marketing & design sections, in display order
  "landing-pages",
  "branding",
  "advertising",
  "print",
  "illustration",
  // Tools and topics
  "photoshop",
  "figma",
  "prototype",
  "tableau",
  "javascript",
  "jquery",
  "data-visualization",
  "retail",
  "demographics",
  "ux-research",
  "react",
  "typescript",
  "d3",
  "nextjs",
  "accessibility",
  "usability",
  "education",
  "nonprofit",
] as const;

export type WorkTag = (typeof WORK_TAGS)[number];

/**
 * One piece of archive work: a design, a dashboard or a presentation.
 * Image paths point into public/images/archive/<category>/ (see npm run images:archive).
 */
export interface WorkItem {
  /** URL-safe and unique within its category. */
  id: string;
  title: string;
  /** One or two short sentences. */
  summary: string;
  year: number;
  /** One or more images; the first is the cover. */
  images: string[];
  /** Describes what the images show; extra images get "(2 of 3)" appended. */
  imageAlt: string;
  tags: WorkTag[];
  /** External page for the work, e.g. the slides online. */
  link?: ProjectLink;
  /** A PDF in public/, e.g. "/images/archive/presentations/hci-project.pdf". */
  pdf?: string;
  /** Short write-up bullets (dashboards). */
  highlights?: string[];
  /** Tools used, as display names. */
  tools?: string[];
}

/**
 * A live, built project shown as the featured card on an archive page, with the same
 * case-study fields as a Project. Its page lives at `href`.
 */
export interface FeaturedWorkItem extends WorkItem {
  href: string;
  /** Small label above the title, e.g. "// featured · live dashboard". */
  eyebrow: string;
  /** Display names for the stack line, e.g. ["React", "TypeScript", "D3"]. */
  stack: string[];
  role: string;
  dates: string;
  problem: string;
  /** 3–5 bullets. */
  whatIBuilt: string[];
  /** Where the data comes from; shown on the card and the page. */
  source: string;
  /** Optional device composite on a transparent background, shown whole (object-contain). */
  heroImage?: string;
  /** id of the archive item this rebuilds (shown as its "before"). */
  before?: string;
}

/** A block in a blog post. Kept as data so the pages stay server components. */
export type BlogBlock =
  | {
      type: "p";
      text: string;
      /** Optional bold opening sentence. */
      lead?: string;
      /** Optional link shown after the paragraph: a site path, or an https:// URL (opens in a new tab). */
      link?: { href: string; label: string };
    }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; caption: string; code: string }
  /**
   * An image under public/ (WebP), with its intrinsic size so it never shifts the layout.
   * `src` is the dark-theme image; optional `srcLight` (same size) replaces it in the light theme.
   */
  | {
      type: "figure";
      src: string;
      srcLight?: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    };

export interface BlogPost {
  /** URL slug under /blog/. */
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Short kicker above the title, e.g. "Angular and React". */
  kicker: string;
  tags: string[];
  /** Card text on the blog index; falls back to description (which is the meta description). */
  summary?: string;
  /** Where the material was learned, shown under the post as "Where I learned: …". */
  source?: { label: string; href?: string };
  /** src of the body figure to use as the card image on the blog index; defaults to the first figure. */
  coverSrc?: string;
  /** Short text for the generated card cover when the post has no figure, e.g. "A ⇄ R". */
  coverGlyph?: string;
  body: BlogBlock[];
}

/** A post's card image: one of its figures (with the light-theme version, if any). */
export interface BlogCover {
  src: string;
  srcLight?: string;
  alt: string;
  width: number;
  height: number;
}

/** What the blog index needs to draw a post's card; plain data, so it can go to a client component. */
export interface BlogCard {
  slug: string;
  href: string;
  title: string;
  kicker: string;
  /** ISO date, for <time dateTime>. */
  date: string;
  dateLabel: string;
  summary: string;
  cover?: BlogCover;
  coverGlyph?: string;
}
