import type { Project } from "./types";
import { onlineRetailDashboard, retailDashboard } from "./dashboards.ts";

/**
 * Portfolio projects data.
 * Add new projects here. Place images in public/images/projects/
 * (thumbnails in public/images/projects/thumbnails/).
 * Use paths like "/images/projects/thumbnails/your-image.png" for local images.
 * Each project has `images`: an array of one or more image paths (e.g. ["/images/projects/foo.png"] or multiple).
 */
// export const projects = [
//   {
//     id: "product-configuration",
//     title: "Product Configuration",
//     summary:
//       "Worked in a senior dev team to add a major new product page feature allowing web site users to select different product configurations.",
//     description:
//       "Worked in a senior dev team to add a major new product page feature allowing web site users to select different product configurations. Implemented angular 6 components, templates and styles. Implemented LESS architecture.",
//     thumbnail: "/images/projects/thumbnails/asi-variant-pdp.webp",
//     images: ["/images/projects/asi-variant-pdp.webp",
//     imageAlt: "Product Configuration",
//     link: "https://www.americansignaturefurniture.com/product/group/living-room/seating/sectionals/campbell-cumulus-2-piece-sectional-with-right-facing-sofa-cement/2224589/2141781",
//   },
//   {
//     id: "clickable-swatches",
//     title: "Clickable Swatches",
//     summary:
//       "Worked in a team to add interactive functionality to color swatches and optimize search page results.",
//     description:
//       "Worked in a team to add interactive functionality to color swatches and optimize search page results.",
//     thumbnail: "http://daisylaflamme.net/images/thumbnails/asi-search-page-clickable-swatches-angular6.png",
//     images: ["http://daisylaflamme.net/images/asi-search-page-clickable-swatches-angular6.png",
//     imageAlt: "Clickable Swatches",
//     link: "https://www.americansignaturefurniture.com",
//   },
//   {
//     id: "re-styling",
//     title: "Re-styling",
//     summary: "Re-styling a third party filter extension",
//     description: "Re-styling a third party filter extension",
//     thumbnail: "http://daisylaflamme.net/images/thumbnails/lovesac-swatch-page.png",
//     images: ["http://daisylaflamme.net/images/lovesac-swatch-page.png",
//     imageAlt: "Re-styling",
//     link: "https://www.lovesac.com/search/fabric",
//   },
// ];

// src/data/projects.ts
// Curated from http://daisylaflamme.net/ws2.html
// Paths assume images are copied into:
//   public/images/projects/thumbnails/
//   public/images/projects/

export const projects: Project[] = [
  // --- Modern e-commerce: American Signature / Levin / Lovesac / HUB ---
  {
    id: "blueport-multisite-platform-ui",
    title: "E-commerce Platform UI",
    summary:
      "Implemented scalable, polished UI components and interactions that delivered consistent shopping experiences across 20+ furniture e-commerce sites on Blueport’s platform.",
    description:
      "Contributed to a multi-tenant e-commerce platform powering furniture retailers by translating hundreds of design mocks into production-ready, responsive front-end experiences. Implemented and enhanced a shared library of brand-configurable UI patterns—including custom pages, carousels, sliders, tabs, modals, forms, filters, and site configuration—so multiple clients could adopt consistent UX while preserving unique visual identity. Delivered core shopping surfaces such as mobile/desktop navigation and menus, global footers, search results grids, masonry galleries, product cards, PDP layouts, and cart pages with order summaries and sticky interactive CTAs. Collaborated cross-functionally to lead checkout UI flow initiatives, improving usability and consistency across brands while maintaining a high bar for semantic markup, maintainable styling, and scalable component architecture. Built and maintained features in a mixed legacy + modern stack (Angular, JavaScript, HTML,SCSS, CSS, C#, AngularJS, jQuery, LESS, Bootstrap) integrated with platform services.",
    role: "Front-End Developer → Senior Front-End Engineer",
    team: "Cross-functional; led checkout UI initiatives",
    dates: "2016 – 2025",
    stack: ["Angular","AngularJS","JavaScript","SCSS","LESS","Bootstrap"],
    problem: "20+ furniture retailers shared one e-commerce platform but each needed its own brand identity.",
    whatIBuilt: ["Translated hundreds of design mocks into responsive, production-ready front-end experiences.","Shared library of brand-configurable patterns: carousels, sliders, tabs, modals, forms, filters.","Core shopping surfaces: navigation, footers, search grids, product cards, PDPs, and cart.","Led checkout UI flow initiatives for usability and consistency across brands."],
    impact: ["20+ storefronts running on one shared UI library","Hundreds of design mocks shipped as production UI","Each brand kept its own visual identity"],
    thumbnail: "/images/projects/platform/platform-hero-phones.webp",
    heroImage: "/images/projects/platform/platform-hero-phones.webp",
    images: [
      "/images/projects/platform/platform-hero-phones.webp",
      "/images/projects/platform/platform-mobile-home-carousel.webp",
      "/images/projects/platform/platform-mobile-promo-homepage.webp",
      "/images/projects/platform/platform-mobile-home-editorial.webp",
      "/images/projects/platform/platform-mobile-navigation.webp",
      "/images/projects/platform/platform-mobile-pdp-financing.webp",
      "/images/projects/platform/platform-desktop-homepage.webp",
      "/images/projects/platform/platform-desktop-product-grid.webp",
      "/images/projects/platform/platform-desktop-pdp.webp",
      "/images/projects/platform/platform-desktop-cart.webp",
      "/images/projects/platform/platform-cms-page-editor.webp",
    ],
    imageAlt:
      "Three mobile storefronts built on the shared platform: August Haven's editorial homepage, Morris Home's anniversary sale carousel with flexible payment options, and a Cardi's product page with financing messages.",
    imageAlts: [
      "Three mobile storefronts built on the shared platform: August Haven's editorial homepage, Morris Home's anniversary sale carousel with flexible payment options, and a Cardi's product page with financing messages.",
      "Morris Home mobile homepage with a promotional hero carousel, a flexible payment options bar (Synchrony, PayPal, Google Pay, Apple Pay, Affirm) and a 60-month financing banner.",
      "Morris Home mobile homepage during a Black Friday campaign, with a doorbusters hero, product color swatches and a financing promotion.",
      "August Haven mobile homepage with a holiday editorial hero and image category tiles for decor, found objects and lighting.",
      "Cardi's mobile navigation menu with expandable categories, offers, financing and account links.",
      "Cardi's mobile product page for a reclining sofa showing price, monthly financing and Affirm messages, quantity stepper and add-to-cart button.",
      "WG&R Furniture desktop homepage with a promotional carousel, room category tiles and seasonal content modules.",
      "Rana Furniture product listing grid for sofas with filters, sorting, favorite buttons, sale badges and a chat widget.",
      "Steinhafels product page for a leather sofa with color options, pricing, add-to-cart and delivery methods.",
      "American Signature Furniture shopping cart with delivery and pick-up options and an order summary.",
      "Platform CMS \"Edit Home Page\" editor with a rich-text toolbar and homepage content blocks for marketing teams.",
    ],
    link: null,
    tags: ["html", "angular", "javascript", "scss", "css", "bootstrap", "ecommerce", "cms", "api-integrations", "ui-components"],
  },
  {
    id: "asi-header-redesign",
    title: "Responsive Header Redesign for American Signature & Value City",
    summary:
      "Redesigned the shared storefront header for American Signature and Value City Furniture on Blueport's multi-tenant Angular platform, with separate mobile, tablet and desktop navigation and keyboard-accessible, click-to-open menus.",
    description:
      "Worked on the shared, versioned header for American Signature and Value City Furniture on Blueport's multi-tenant Angular platform. The header combined CMS-driven navigation, search suggestions, cart status, Auth0 sign-in states, store location and promotional content, and new Figma designs called for different navigation and information architecture on mobile, tablet and desktop. The BFF supplied nested menu nodes with different behaviors, and RxJS streams supplied menu variants, search, cart, store and postal code, and sign-in state. The redesign separated navigation triggers from dropdown rendering, replaced hover with click-to-open, and reused dropdown layouts for desktop mega menus and mobile flyouts. It shipped as a configurable 2025 header path alongside the existing header variations, keeping each brand's styling and behavior through shared CSS tokens.",
    role: "Senior Front-End Engineer",
    team: "Platform team; worked from new Figma designs",
    dates: "2025",
    stack: ["Angular", "RxJS", "Auth0", "BFF APIs", "CMS"],
    problem:
      "New Figma designs called for different navigation and information architecture on mobile, tablet and desktop, in a header that already combined CMS navigation, search suggestions, cart status, Auth0 sign-in states, store location and promotions.",
    whatIBuilt: [
      "Separated top-level navigation triggers from dropdown rendering and replaced hover with click-to-open.",
      "Reusable dropdown layouts for desktop mega menus and mobile flyouts, driven by nested BFF menu nodes and RxJS streams for menus, search, cart, store and sign-in state.",
      "Distinct mobile, tablet and desktop structures instead of one desktop layout compressed with CSS, plus a sticky minified header and CMS promo zones.",
      "Keyboard traversal, visible focus and focus restoration through menus and dropdowns, labelled controls and hidden decorative SVGs.",
      "Debounced search requests, conditional results, priority loading for the brand logo and attention to layout stability (CLS).",
    ],
    impact: [
      "Shipped behind a config flag alongside the existing header variations",
      "One shared, versioned header; each brand keeps its own branding through shared CSS tokens",
      "Keyboard-accessible, click-to-open menus at every breakpoint",
    ],
    teamContribution:
      "The header is a shared, versioned platform component built by the team. I worked on the design and refactor decisions above, starting with the config-flagged 2025 header path in May 2025, then header modals, close-all behavior and the favorites modal in June–July 2025.",
    thumbnail: "/images/projects/asi-header/asi-header-hero.webp",
    heroImage: "/images/projects/asi-header/asi-header-hero.webp",
    images: [
      "/images/projects/asi-header/asi-header-hero.webp",
      "/images/projects/asi-header/asi-header-account-menu.webp",
      "/images/projects/asi-header/asi-header-order-lookup-validation.webp",
      "/images/projects/asi-header/asi-header-location-modal.webp",
      "/images/projects/asi-header/asi-header-favorites-flyout.webp",
      "/images/projects/asi-header/asi-header-mobile-menu.webp",
      "/images/projects/asi-header/vcf-header-mobile-home.webp",
      "/images/projects/asi-header/vcf-header-desktop-home.webp",
      "/images/projects/asi-header/asi-header-pdp.webp",
    ],
    imageAlt:
      "Redesigned American Signature Furniture header on desktop, tablet and phone: the account menu with order lookup, the location modal with closest store details, and the mobile navigation menu.",
    imageAlts: [
      "Redesigned American Signature Furniture header on desktop, tablet and phone: the account menu with order lookup, the location modal with closest store details, and the mobile navigation menu.",
      "American Signature desktop header with the signed-in account menu open, showing order lookup, account links and a Continue Shopping button.",
      "Account menu order lookup with an inline \"Order number is required\" validation message and a close button.",
      "Header location modal with a zip code field, delivery and pick-up availability, closest store address, phone and showroom hours.",
      "Header favorites flyout showing saved product thumbnails and a View Your Favorites button.",
      "American Signature mobile navigation menu with favorites, stores, financing, order and help shortcuts above expandable category links.",
      "Value City Furniture mobile header on the homepage, sharing the redesigned header with brand-specific styling.",
      "Value City Furniture desktop homepage with the shared redesigned header, utility links and category navigation.",
      "American Signature product page with the redesigned header, utility bar, category navigation and cart count.",
    ],
    link: null,
    tags: ["html", "css", "angular", "ecommerce", "cms", "api-integrations", "ui-components", "accessibility"],
  },
  {
    id: "checkout-multi-payments",
    title: "Multi‑Payment Checkout Enablement",
    summary:
      "Enabled enterprise furniture eCommerce brands to offer flexible checkout options by integrating multiple payment providers end‑to‑end.",
    description:
      "Led front‑end integration of a multi‑provider payment ecosystem across checkout (Payment → Review → Thank You pages) for multiple client storefronts. Implemented and standardized integrations for Acima, Affirm, PayLater, Progressive Leasing, SetPay, ChargeAfter, credit/debit cards, and gift cards—expanding customer choice and improving conversion potential. Wrapped complex vendor JavaScript SDKs / npm packages into secure, reusable Angular library components with configuration‑driven feature flags so the same codebase could be safely shared across brands. Coordinated UI state, validation, and async payment authorization flows, wiring components to BFF endpoints (tokenization, order totals, promotions, financing eligibility, and payment capture) to keep sensitive logic server‑side while delivering a seamless, responsive, cross‑browser experience across mobile, tablet, and desktop.",
    role: "Senior Front-End Engineer · integration lead",
    team: "Owned it; worked with UX, product, payment vendors, and back-end",
    dates: "2019 – 2025",
    stack: ["Angular","JavaScript","SCSS","Vendor SDKs","BFF APIs"],
    problem: "Multiple furniture brands needed many payment and financing options in checkout, all running on one shared codebase.",
    whatIBuilt: ["Integrated Acima, Affirm, PayLater, Progressive Leasing, SetPay, ChargeAfter, cards, and gift cards.","Wrapped vendor SDKs and npm packages into reusable Angular library components.","Configuration-driven feature flags so each brand enables only its providers.","Validation and async authorization flows across Payment, Review, and Thank You pages.","Wired components to BFF endpoints so sensitive payment logic stays server-side."],
    impact: ["8 payment methods: 6 financing and leasing providers, plus cards and gift cards","One checkout codebase shared across brands via feature flags","Sensitive payment logic kept server-side"],
    thumbnail: "/images/projects/checkout/checkout-hero-devices.webp",
    heroImage: "/images/projects/checkout/checkout-hero-devices.webp",
    images: [
      "/images/projects/checkout/checkout-hero-devices.webp",
      "/images/projects/checkout/checkout-card-payment.webp",
      "/images/projects/checkout/checkout-chargeafter-financing.webp",
      "/images/projects/checkout/checkout-affirm.webp",
      "/images/projects/checkout/checkout-progressive-leasing.webp",
      "/images/projects/checkout/checkout-payment-methods-morris.webp",
      "/images/projects/checkout/checkout-mobile-payment.webp",
      "/images/projects/checkout/checkout-split-payment.webp",
    ],
    imageAlt:
      "Multi-payment checkout on desktop, tablet and phone: Cardi's ChargeAfter financing modal with Synchrony, Concora and Acima; Morris payment options including Google Pay, Apple Pay, Affirm and PayPal; and the mobile payment step.",
    imageAlts: [
      "Multi-payment checkout on desktop, tablet and phone: Cardi's ChargeAfter financing modal with Synchrony, Concora and Acima; Morris payment options including Google Pay, Apple Pay, Affirm and PayPal; and the mobile payment step.",
      "Cardi's checkout payment step with credit/debit card selected and the card form filled with test data, alongside Affirm and store credit card options.",
      "ChargeAfter \"Buy Now, Pay Over Time\" financing modal over Cardi's checkout, with Synchrony, Concora Credit and Acima provider options.",
      "Affirm pay-over-time modal launched from Cardi's checkout payment step.",
      "Progressive Leasing lease-to-own modal opened from the checkout payment step.",
      "Morris Home checkout payment options: credit/debit card, Google Pay, Apple Pay, Morris credit card financing, Affirm and PayPal, plus financing partners.",
      "Mobile checkout payment step with card, Fortiva and Progressive Leasing options above the order summary.",
      "Checkout with \"Use more than one payment method\" enabled, splitting the order across two payment methods.",
    ],
    link: null,
    tags: ["html", "angular", "javascript", "ecommerce", "scss", "css", "api-integrations", "payments"],
  },
  {
    id: "store-details-maps",
    title: "Store Details Maps Modernization",
    summary:
      "Owned a full end‑to‑end migration of store‑locator maps across multiple brands—reducing annual mapping costs by ~80% while improving UX and brand consistency.",
    description:
      "Drove the initiative from discovery to delivery: evaluated map platform options, created a clear decision matrix for leadership, and aligned stakeholders on the recommended approach. Implemented a shared Angular base component that supports Mapbox and OpenStreetMap, with secure, configuration‑driven branding (custom pin colors, styles, and per‑brand toggles) reusable across all storefronts. Added a custom store‑type legend (e.g., Furniture Store vs Mattress Store) and ensured accessible, responsive behavior across devices. Partnered with QA and UX to validate interactions, edge cases, and performance, and delivered a production‑ready rollout with thorough testing and release support.",
    role: "Senior Front-End Engineer · initiative owner",
    team: "UX, QA, and leadership stakeholders",
    dates: "2019 – 2025",
    stack: ["Angular","Mapbox","OpenStreetMap","SCSS"],
    problem: "Store-locator maps across several brands were costly, and each brand needed its own look on a shared platform.",
    whatIBuilt: ["Evaluated map platforms and wrote a decision matrix for leadership.","Shared Angular base component supporting both Mapbox and OpenStreetMap.","Per-brand pin colors, styles, and toggles driven by secure configuration.","Custom store-type legend, such as Furniture Store versus Mattress Store.","Validated accessibility, responsiveness, and performance with QA and UX before rollout."],
    impact: ["~80% lower annual mapping costs","One map component reused across all storefronts","Production rollout with full testing and release support"],
    thumbnail: "/images/projects/thumbnails/store-details.webp",
    images: [
      "/images/projects/store-details.webp",
      "/images/projects/store-details-stn.webp",
      "/images/projects/store-details-rana.webp",
      "/images/projects/store-details-wgr.webp"
    ],
    imageAlt:
      "Store details pages showing an interactive map with a branded location pin, nearby store results, and a store-type legend across multiple furniture brands.",
    link: "https://www.morrisathome.com/store/furniture-store/OH/Reynoldsburg/2339-Taylor-Park-Drive",
    tags: ["html", "angular", "ecommerce", "scss", "css", "api-integrations", "maps"],
  },
  {
    // Copy comes from the Dashboards entry (src/data/dashboards.ts), so both read the same.
    // Only the bottom source note on the dashboard page mentions where the data comes from.
    id: "larrys-stores-dashboard",
    title: retailDashboard.title,
    summary: retailDashboard.summary,
    description: retailDashboard.problem,
    role: retailDashboard.role,
    dates: retailDashboard.dates,
    stack: ["React", "TypeScript", "Next.js", "D3"],
    problem: retailDashboard.problem,
    whatIBuilt: retailDashboard.whatIBuilt,
    thumbnail: "/images/projects/retail-dashboard/retail-dashboard-light-hero.webp",
    heroImage: "/images/projects/retail-dashboard/retail-dashboard-light-hero.webp",
    images: [
      "/images/projects/retail-dashboard/retail-dashboard-light-hero.webp",
      "/images/projects/retail-dashboard/retail-dashboard-light-desktop.webp",
      "/images/projects/retail-dashboard/retail-dashboard-light-phone.webp",
    ],
    imageAlt: retailDashboard.imageAlt,
    imageAlts: [
      retailDashboard.imageAlt,
      "Larry’s Stores dashboard in a desktop browser, light theme: store filters, five KPI tiles, the daily revenue chart and revenue by store.",
      "Larry’s Stores dashboard on a phone, light theme: the title, the three questions it answers, the date and store summary, and store filters.",
    ],
    link: retailDashboard.href,
    linkLabel: "open dashboard",
    tags: ["react", "typescript", "nextjs", "d3", "accessibility", "ui-components"],
  },
  {
    // Copy and images come from the Dashboards entry (src/data/dashboards.ts), so both read the same.
    id: "online-retail-dashboard",
    title: onlineRetailDashboard.title,
    summary: onlineRetailDashboard.summary,
    description: onlineRetailDashboard.problem,
    role: onlineRetailDashboard.role,
    team: "Solo, built with Claude Code",
    dates: onlineRetailDashboard.dates,
    stack: onlineRetailDashboard.stack,
    problem: onlineRetailDashboard.problem,
    whatIBuilt: onlineRetailDashboard.whatIBuilt,
    thumbnail: "/images/projects/online-retail-dashboard/online-retail-dashboard-hero.webp",
    heroImage: "/images/projects/online-retail-dashboard/online-retail-dashboard-hero.webp",
    images: [
      "/images/projects/online-retail-dashboard/online-retail-dashboard-hero.webp",
      "/images/projects/online-retail-dashboard/online-retail-dashboard-desktop.webp",
      "/images/projects/online-retail-dashboard/online-retail-dashboard-phone.webp",
    ],
    imageAlt: onlineRetailDashboard.imageAlt,
    imageAlts: [
      onlineRetailDashboard.imageAlt,
      "Online retail dashboard in a desktop browser, dark theme: section tabs, date, country and category filters, four KPI tiles, the monthly revenue line and the revenue-by-country map.",
      "Online retail dashboard on a phone, dark theme: the title, intro, the date range and snapshot badge, section tabs and filters.",
    ],
    link: onlineRetailDashboard.href,
    linkLabel: "open dashboard",
    tags: ["react", "typescript", "nextjs", "d3", "accessibility", "ui-components"],
  },
  {
    id: "js-in-colors",
    title: "JavaScript in Colors: Learning App for Kids",
    summary:
      "An Angular 22 app that teaches JavaScript ideas to children aged 6 to 12 through color, shape and tiny interactions. Built to WCAG 2.2 AA and private by design: no accounts, no tracking.",
    description:
      "JavaScript in Colors introduces young children to programming ideas with almost no typing. Every concept has its own color, shape and word: numbers are blue circles, words are green pills, yes-or-no is a purple diamond, and a variable is a jar with a name on it. Ten lessons run on a data-driven lesson engine, Home shows the lessons as a color path, and finishing all ten earns a certificate made entirely in the browser. Ask Dot, the mascot, answers JavaScript questions in a safe demo mode, with an optional live AI mode behind a small server. I made the product and design calls and built it with Claude Code in four days, working from official mockups and recording each decision in an architecture decision record.",
    role: "Product owner, designer and developer",
    team: "Solo, built with Claude Code",
    dates: "Nov 2026",
    stack: ["Angular 22", "TypeScript", "Nx", "NgRx SignalStore", "SCSS", "Hono", "Vitest", "Storybook", "Cypress"],
    problem:
      "Teach children aged 6 to 12 what code does without asking them to type it, and do it without collecting anything about them.",
    whatIBuilt: [
      "Lesson engine that renders ten lessons from YAML, validated and compiled to typed, lazy-loaded modules at build time.",
      "Design system where every concept pairs a color with a shape and a word, in light, dark and high-contrast themes.",
      "Responsive lesson screen from phone to desktop: overlay menu, bottom tab bar and bottom sheet on phones; side tabs and drawer on larger screens.",
      "Ask Dot chat: reviewed demo answers by default, and a live AI mode through a Hono server with layered child-safety checks.",
      "Progress kept only on the device under a random resume code, and a certificate drawn and downloaded in the browser.",
    ],
    impact: [
      "Lighthouse mobile 99 on Home and lessons, 100 for accessibility",
      "0 axe violations at phone, tablet and desktop, in all 3 themes",
      "101 kB gzipped initial JavaScript and CSS",
      "32 of 32 child-safety chat checks passed against the live AI",
    ],
    thumbnail: "/images/projects/js-in-colors/thumbnails/devices.webp",
    images: [
      "/images/projects/js-in-colors/devices.webp",
      "/images/projects/js-in-colors/lesson-desktop.webp",
      "/images/projects/js-in-colors/lesson-tablet.webp",
      "/images/projects/js-in-colors/phone-screens.webp",
      "/images/projects/js-in-colors/home-color-path.webp",
      "/images/projects/js-in-colors/code-peek.webp",
      "/images/projects/js-in-colors/ask-dot.webp",
      "/images/projects/js-in-colors/certificate.webp",
      "/images/projects/js-in-colors/design-tokens.webp",
    ],
    imageAlt:
      "JavaScript in Colors lesson screen mockups on desktop, tablet and phone: Dot the mascot beside a jar labelled favorite holding the number 7.",
    imageAlts: [
      "JavaScript in Colors lesson screen mockups on desktop, tablet and phone: Dot the mascot beside a jar labelled favorite holding the number 7.",
      "Desktop lesson mockup: the lesson menu with the color path, the Variables lesson, concept chips, and choices to put in the jar.",
      "Tablet lesson mockup: menu closed, with Tip, Library and Read to me tabs on the right edge.",
      "Four phone mockups: the lesson, the menu as an overlay, the Library as a bottom sheet, and a tip above the tab bar.",
      "Home mockup: the color path of ten lessons as concept shapes, with a Continue button and a legend.",
      "Lesson mockup with Peek at the code open: one line of real JavaScript explained in plain words.",
      "Ask Dot chat mockup in demo mode, with suggested questions and Dot's safe chat rules.",
      "Certificate of Discovery mockup with a typed name, Download and Print buttons, and the concept shapes.",
      "Design token mockup: each concept's color, shape and word, with measured contrast ratios.",
    ],
    link: "https://daisylaflamme.github.io/js-in-colors/",
    extraLinks: [{ label: "Git Code", href: "https://github.com/daisylaflamme/js-in-colors" }],
    tags: [
      "angular",
      "typescript",
      "scss",
      "accessibility",
      "ai",
      "ui-components",
      "ux-design",
      "product-design",
      "instructional-design",
      "qa",
      "digital-product",
    ],
  },
  {
    id: "gifspark-ai-greeting-app",
    title: "GifSpark: AI Photo-to-GIF Greeting App",
    summary:
      "Created an AI-powered digital product that turns a single photo into a short animated greeting using Runway, React, TypeScript, Stripe payments, and a polished conversion-focused UX.",
  
    description:
      "Built GifSpark as an AI-powered digital product from concept through launch planning, combining product discovery, UX strategy, prototyping, implementation, QA, and monetization. The app allows users to upload a photo, generate a personalized greeting, and export it as WebP, GIF, or MP4. I led the product experience end-to-end—defining user flows, refining UX details, improving responsive behavior, and optimizing performance for media-heavy processing workflows. The platform integrates Runway gen4_turbo for AI animation generation, Stripe for credit-based payments, and Supabase/Lovable Cloud for authentication, storage, database management, and Edge Functions. I also introduced in-app AI support chat and built safeguards around key flows such as generation, downloads, payments, and account usage.",
  
    role: "Founder, designer, and developer",
    team: "Solo project",
    stack: ["React","TypeScript","Vite","Tailwind","Supabase","Stripe","Runway API"],
    problem: "Turn a single photo into a personalized animated greeting people can pay for and download.",
    whatIBuilt: ["Upload, generate, and export flow producing WebP, GIF, or MP4 greetings.","Runway gen4_turbo integration for AI animation generation.","Credit-based Stripe payments with Supabase auth, storage, database, and Edge Functions.","In-app AI support chat and safeguards around generation, downloads, and payments."],
    impact: ["Live with paying users through Stripe","Designed, built, and launched solo","3 export formats: WebP, GIF, and MP4"],
    thumbnail: "/images/projects/gifspark/thumbnails/devices.webp",
    images: [
      "/images/projects/gifspark/devices.webp",
      "/images/projects/gifspark/create-tablet.webp",
      "/images/projects/gifspark/result.webp",
      "/images/projects/gifspark/greeting.webp",
      "/images/projects/gifspark/customize-phone.webp",
      "/images/projects/gifspark/phone-screens.webp",
      "/images/projects/gifspark/buy-credits.webp",
    ],
    imageAlt:
      "GifSpark AI greeting app showing photo upload, AI animation generation, message overlay, and downloadable animated greeting formats.",
    imageAlts: [
      "GifSpark screens on desktop, tablet and phone: a finished animated greeting with download buttons, the upload and customize form, and a photo added on mobile.",
      "Tablet create screen: step 1 drag-and-drop photo upload, step 2 an optional short message, six motion styles and frame vibes, and the Animate Photo button.",
      "Result screen: the AI-generated animation of a woman waving, with Download Animated WebP, GIF and MP4 buttons and share options.",
      "An animated greeting made with GifSpark: a woman waves from a window seat with the message Hello, Good morning.",
      "Mobile customize screen: uploaded photo with Adjust, a typed message, Wave selected, and a checkbox confirming permission to use the image.",
      "Two phone screens: a photo uploaded with credits shown in the header, and the Redeem a promo code dialog.",
      "Buy Credits dialog: 1, 3 and 10 credit packs with per-credit prices, the current balance, and Stripe secure checkout.",
    ],
  
    link: null,
  
    extraLinks: [
      {
        label: "Live App",
        href: "https://gifspark.lovable.app/",
      }
    ],
  
    tags: [
      "react",
      "typescript",
      "vite",
      "tailwind",
      "shadcn-ui",
      "runway-api",
      "stripe",
      "supabase",
      "ai",
      "product-design",
      "ux",
      "qa",
      "seo",
      "digital-product",
      "api-integrations",
      "payments",
    ],
  },
  {
    id: "ai-digital-book-project",
    title: "AI Digital Book: Interactive App → Published Manuscript",
    summary:
      "Designed and built an AI-assisted digital book experience using React and Tailwind, transforming generated content into an interactive web app, downloadable PDF, and a fully published Kindle and paperback book.",
    description: "This project brings together UI engineering, AI-assisted creation, and digital publishing into a cohesive product experience. Using Lovable as an AI co-builder, I iterated on application structure, UI flows, and content, shaping them into a production-ready digital platform. The app presents the book as a fully responsive, interactive experience across mobile, tablet, and desktop, with subtle skeuomorphic motion to emulate real page transitions. In parallel, I established a content pipeline that generates both a high-quality downloadable PDF and a print-ready manuscript, published on Amazon Kindle and in paperback. The result is a complete digital-to-publishing workflow, combining modern front-end architecture with AI-driven tooling to deliver a polished, end-to-end product.",
    thumbnail: "/images/projects/thumbnails/ai-app-cover-preview.webp",
    images: [
      "/images/projects/digital-ai-cover-full-view.webp",
      "/images/projects/ai-book-preview.webp"
    ],
    imageAlt:
      "AI digital book project: interactive web app experience alongside the generated PDF and published book formats.",
    link: "https://designing-tomorrow-with-milo.lovable.app/",
    extraLinks: [
      {
        label: "Git Code",
        href: "https://github.com/daisylaflamme/ai-future-book-dont-panic",
      },
      {
        label: "Amazon",
        href: "https://www.amazon.com/Designing-Tomorrow-Milo-Families-Together/dp/B0HLH8S53G/ref=sr_1_1?crid=5WZQ62TJ60AC&dib=eyJ2IjoiMSJ9.HslFHmCKoGRTArHXN8r9-ewSwSWYapaJ5sI9Ypn9wGTGjHj071QN20LucGBJIEps.6f8qaUxJnFIQ0jWdMc7Pj753M9rcrVbDSo5Xy0aLzno&dib_tag=se&keywords=designing+tomorrow+with+milo&qid=1790783633&sprefix=designing+tomorrow+with+milo%2Caps%2C161&sr=8-1",
      },
    ],
    tags: ["react", "vite", "tailwind", "typescript", "ai", "digital-media", "pdf", "publishing"],
  },
  {
    id: "cms-hero-carousel",
    title: "CMS‑Driven Hero Carousel Widget",
    summary:
      "Built a reusable, plug‑and‑play hero carousel that lets non‑technical teams publish and manage homepage marketing content through the CMS—without code changes.",
    description:
      "Architected and delivered a configurable carousel widget that can be dropped into any client landing page or custom homepage layout. Integrated the Tiny‑Slider JavaScript library and wrapped it in a maintainable component pattern with CMS‑controlled content (images, slide order, links, and placement) so marketing teams could self‑serve updates. Optimized layout, touch interactions, and loading behavior for mobile, tablet, and desktop, and validated quality through cross‑browser and responsive testing. This unlocked faster campaign launches and improved homepage engagement by keeping featured promotions fresh across multiple brands.",
    role: "Front-End Developer · owner",
    team: "Owned it; worked with UX, product, and back-end",
    dates: "2016 – 2019",
    stack: ["JavaScript","Tiny-Slider","SCSS","CMS"],
    problem: "Marketing teams needed to update homepage promotions without waiting on engineering.",
    whatIBuilt: ["Configurable carousel widget that drops into any landing page or custom homepage.","Tiny-Slider wrapped in a maintainable component with CMS-controlled images, order, and links.","Optimized touch interactions, layout, and loading for mobile, tablet, and desktop."],
    impact: ["Marketing self-serves homepage promotions without code changes","Faster campaign launches across multiple brands"],
    thumbnail: "/images/projects/carousel/carousel-hero.webp",
    heroImage: "/images/projects/carousel/carousel-hero.webp",
    images: [
      "/images/projects/carousel/carousel-hero.webp",
      "/images/projects/carousel/carousel-desktop.webp",
      "/images/projects/carousel/carousel-tablet.webp",
      "/images/projects/carousel/carousel-mobile.webp",
    ],
    imageAlt:
      "CMS-driven hero carousel on desktop, tablet and phone: Cardi's gift card campaign on desktop and Morris Home's anniversary sale on tablet and mobile.",
    imageAlts: [
      "CMS-driven hero carousel on desktop, tablet and phone: Cardi's gift card campaign on desktop and Morris Home's anniversary sale on tablet and mobile.",
      "Cardi's desktop homepage hero carousel promoting gift cards, with slide arrows and a brand logo strip.",
      "Morris Home tablet homepage carousel showing the anniversary sale with a Shop MH Studio call to action.",
      "Morris Home mobile homepage carousel with an anniversary mattress sale slide and slide arrows.",
    ],
    link: null,
    tags: ["html", "javascript", "cms", "ecommerce", "scss", "css", "ui-components"],
  },
  {
    id: "angular-modal-system",
    title: "Configurable Modal System for Checkout and UX Flows",
    summary:
      "Built a reusable, accessibility‑first modal system with multiple interaction patterns, enabling teams to standardize UX while meeting brand and ADA requirements.",
    description:
      "Architected a shared modal library in Angular to support common client interaction needs across high‑traffic eCommerce flows. Delivered multiple modal variants—including a lightweight info/lightbox modal for gated selections, a full‑width takeover modal for maximum focus, a header‑anchored modal with precise positioning and partial overlay, and a slide‑in side modal for smooth, non‑blocking experiences. Implemented configurable behavior via Angular inputs (layout, size, overlay, focus handling, and close rules) and validated keyboard navigation, focus trapping, screen‑reader semantics, and responsive behavior to align with ADA/WCAG expectations. This standardized UI patterns across brands while keeping implementations consistent, configurable, and easy to adopt.",
    role: "Senior Front-End Engineer · owner",
    team: "Owned it; worked with UX, product, and back-end",
    dates: "2019 – 2025",
    stack: ["Angular","SCSS","ARIA"],
    problem: "High-traffic checkout and UX flows needed consistent modals that met brand and ADA requirements.",
    whatIBuilt: ["Info/lightbox, full-width takeover, header-anchored, and slide-in side modal variants.","Angular inputs for layout, size, overlay, focus handling, and close rules.","Keyboard navigation, focus trapping, and screen-reader semantics validated against WCAG."],
    impact: ["4 modal variants from one configurable library","Keyboard, focus, and screen-reader behavior validated against WCAG"],
    thumbnail: "/images/projects/modals/modals-hero.webp",
    heroImage: "/images/projects/modals/modals-hero.webp",
    images: [
      "/images/projects/modals/modals-hero.webp",
      "/images/projects/modals/modals-header-desktop.webp",
      "/images/projects/modals/modals-header-mobile.webp",
      "/images/projects/modals/modals-side-drawer.webp",
      "/images/projects/modals/modals-info-lightbox.webp",
      "/images/projects/modals/modals-full-page.webp",
    ],
    imageAlt:
      "Reusable modal system on desktop and mobile: a header-anchored store-location modal on American Signature Furniture and the same pattern on a Value City Furniture phone.",
    imageAlts: [
      "Reusable modal system on desktop and mobile: a header-anchored store-location modal on American Signature Furniture and the same pattern on a Value City Furniture phone.",
      "Header-anchored \"Change your location\" modal on American Signature Furniture, positioned under the header with a partial overlay.",
      "Mobile \"Change your location\" modal on Value City Furniture with zip code field, closest store details and a store location button.",
      "Slide-in side modal on Cardi's checkout for choosing an in-store pick-up location.",
      "Informational lightbox modal on the Steinhafels shopping cart for changing location.",
      "Full-page takeover modal for reviewing lease payment details before signing.",
    ],
    link: null,
    tags: ["html", "angular", "ecommerce", "scss", "css","javascript", "ui-components", "accessibility"],
  },
  {
    id: "gift-card-balance-widget",
    title: "Gift Card Balance Checker Widget",
    summary:
      "Built a plug‑and‑play gift card balance checker as a reusable web component, enabling multiple brands to add the feature anywhere on their websites with consistent UX across devices.",
    description:
      "Architected and implemented a standalone Angular library component packaged as a web component so client teams could embed a gift card balance check on any custom page without bespoke development. Integrated secure, configuration‑driven theming for brand consistency and delivered a seamless mobile, tablet, and desktop experience. Wired the front end to BFF endpoints that broker requests to the Loft API, keeping sensitive integrations server‑side while providing fast, reliable balance lookups. Supported multi‑brand reuse through shared configuration, robust validation, and thorough cross‑browser and responsive testing.",
    role: "Senior Front-End Engineer · owner",
    team: "Owned it; worked with UX, product, Loft API vendor, and back-end",
    dates: "2019 – 2025",
    stack: ["Angular","Web Components","BFF APIs","Loft API"],
    problem: "Brands wanted a gift card balance check on any page without custom development each time.",
    whatIBuilt: ["Standalone Angular library component packaged as an embeddable web component.","Secure, configuration-driven theming for each brand.","Wired to BFF endpoints that broker Loft API requests server-side."],
    impact: ["Embeddable anywhere without bespoke development","Reused across brands through shared configuration"],
    thumbnail: "/images/projects/gift-card/gift-card-hero.webp",
    heroImage: "/images/projects/gift-card/gift-card-hero.webp",
    images: [
      "/images/projects/gift-card/gift-card-hero.webp",
      "/images/projects/gift-card/gift-card-desktop-morris.webp",
      "/images/projects/gift-card/gift-card-mobile-morris.webp",
      "/images/projects/gift-card/gift-card-desktop-cardis.webp",
      "/images/projects/gift-card/gift-card-desktop-august-haven.webp",
    ],
    imageAlt:
      "Gift card balance checker on Morris Home desktop and mobile with a gift card number field and a branded gift card image.",
    imageAlts: [
      "Gift card balance checker on Morris Home desktop and mobile with a gift card number field and a branded gift card image.",
      "Morris Home desktop gift card balance page with a card number field, Check my balance button and branded gift card.",
      "Morris Home mobile gift card balance page with the branded gift card above the card number field.",
      "Cardi's desktop gift card balance page with a card number field and a Cardi's and Ashley gift card image.",
      "August Haven desktop gift card balance page using the default card graphic, showing per-brand theming.",
    ],
    link: null,
    tags: ["html", "angular", "ecommerce", "scss", "css","javascript", "api-integrations", "ui-components"],
  },
  {
    id: "cross-sell-addon-slider",
    title: "Add‑On & Cross‑Sell Slider",
    summary:
      "Implemented a configurable add‑on slider to display complementary products on the PDP, standardizing cross‑sell UX across brands and improving attach‑rate potential.",
    description:
      "Built a reusable Angular library component that renders add‑on and cross‑sell product options in a compact, scrollable slider—optimized for mobile and scalable to desktop. Implemented lightweight, semantic HTML and maintainable SCSS, with per‑brand styling driven by configuration to support multiple client themes. Wired the component to Cross‑Sell BFF services to fetch eligible items and update selection state, including real‑time price updates as shoppers add or remove items. Validated responsive behavior and accessibility (keyboard/touch interactions, focus states, and readable semantics) to ensure a consistent experience across clients while supporting higher cross‑sell conversion.",
    thumbnail: "/images/projects/cross-sell/cross-sell-hero.webp",
    heroImage: "/images/projects/cross-sell/cross-sell-hero.webp",
    images: [
      "/images/projects/cross-sell/cross-sell-hero.webp",
      "/images/projects/cross-sell/cross-sell-mobile.webp",
      "/images/projects/cross-sell/cross-sell-desktop-steinhafels.webp",
      "/images/projects/cross-sell/cross-sell-desktop-cardis.webp",
      "/images/projects/cross-sell/cross-sell-desktop-morris.webp",
    ],
    imageAlt:
      "Add-on and cross-sell sliders for mattress protectors, foundations and frames on a Steinhafels product page, on desktop and mobile.",
    imageAlts: [
      "Add-on and cross-sell sliders for mattress protectors, foundations and frames on a Steinhafels product page, on desktop and mobile.",
      "Steinhafels mobile product page with add-on sliders for protectors, foundations and frames, and a sticky price with add-to-cart.",
      "Steinhafels desktop mattress product page with size options and \"You might also need\" add-on sliders.",
      "Cardi's desktop mattress product page with size options and add-on sliders for foundations, protectors and frames.",
      "Morris Home desktop mattress product page with size options and add-on sliders for foundations and adjustable bases.",
    ],
    link: null,
    tags: ["html", "angular", "scss", "ecommerce", "css", "api-integrations", "ui-components", "accessibility"],
  },
  {
    id: "portfolio-redesign-nextjs",
    title: "Portfolio Redesign: Bootstrap → Next.js → v3",
    summary:
      "Rebuilt my portfolio three times: a Bootstrap site, a first Next.js + Tailwind version for learning React, and v3, a redesign I made after reviewing visitor data in Vercel Analytics.",
    description:
      "Version 1 was a Bootstrap, HTML, CSS and JavaScript site with a content-heavy layout and a custom two-flower navigation. Version 2 rebuilt it in Next.js and Tailwind as a hands-on React learning project: an AI agent crawled the original site and turned its projects and images into a structured data source for the React components. After reviewing visitor data in Vercel Analytics, I redesigned it again as version 3: dark first with a light theme, work grouped by category, case studies in accessible dialogs, live data dashboards and a blog. I built v3 with Claude Code as an AI assistant while owning the architecture, design and review.",
    role: "Designer and engineer (solo)",
    team: "Solo project, built with Claude Code as an AI assistant",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "D3", "GraphQL", "Playwright", "Vercel"],
    problem:
      "The portfolio needed to show senior-level work to recruiters and hiring managers quickly, on phones as well as desktops, and the earlier flower navigation put a menu between visitors and the work.",
    whatIBuilt: [
      "A dark-first design system with a light theme: color tokens as CSS variables exposed to Tailwind, with WCAG AA contrast in both themes.",
      "Work grouped by category (web engineering, dashboards, graphics, presentations), with case-study dialogs and shareable ?project= links.",
      "Two live data dashboards (D3, GraphQL, optional Postgres and an AI summary) and a blog with diagrams for both themes.",
      "Strict TypeScript, unit tests, and Playwright end-to-end tests at 390px and 1280px with axe checks in both themes, run in CI on every pull request.",
      "Cookieless Vercel Analytics and a plain-language privacy page.",
    ],
    thumbnail: "/images/projects/thumbnails/portfolio-red.webp",
    heroImage: "/images/projects/portfolio-v3/portfolio-v3-hero.webp",
    images: [
      "/images/projects/portfolio-v3/portfolio-v3-desktop.webp",
      "/images/projects/portfolio-v3/portfolio-v3-light-desktop.webp",
      "/images/projects/portfolio-v3/portfolio-v3-phone.webp",
      "/images/projects/portfolio-redesign.webp",
      "/images/projects/old-portfolio.webp",
    ],
    imageAlt: "Version 3 of the portfolio home page in the dark theme, in a browser window.",
    imageAlts: [
      "Version 3 of the portfolio home page in the dark theme, in a browser window.",
      "Version 3 of the portfolio home page in the light theme, in a browser window.",
      "Version 3 of the portfolio home page on a phone, in the dark theme.",
      "Version 2: the first Next.js portfolio, with a flower-shaped navigation and a slide-out menu.",
      "Version 1: the original Bootstrap portfolio with a two-flower navigation concept.",
    ],
    link: null,
    extraLinks: [
      {
        label: "Git Code",
        href: "https://github.com/daisylaflamme/portfolio-nextjs",
      },
    ],
    tags: ["html", "nextjs", "react", "typescript", "tailwind", "d3", "accessibility", "javascript", "ai", "css"],
  },
  {
    id: "product-card-redesign",
    title: "Pixel-Perfect Product Card Redesign (PLP)",
    summary:
      "Delivered a new, responsive product card system from Figma—implemented pixel-perfect across mobile, tablet, and desktop to modernize PLP browsing and improve shopping clarity.",
    description:
      "Partnered with a fellow UI engineer to implement a sleek new product card design directly from client Figma mockups, meeting a tight delivery timeline with a high-quality, pixel-accurate result. Built responsive layouts and interaction details across breakpoints (including pricing, badges, swatches, favorites, and merchandising cues) while maintaining clean, scalable front-end structure. Collaborated with a BFF engineer to align on API and data-shape updates needed to support the new UI, ensuring reliable rendering and consistent behavior across storefronts. The launch shipped with minimal iteration due to strong alignment with the mocks and careful execution, resulting in a polished browsing experience for customers.",
    role: "Senior Front-End Engineer",
    team: "Paired with a UI engineer; coordinated with a BFF engineer",
    dates: "2019 – 2025",
    stack: ["Angular","SCSS","Figma","BFF APIs"],
    problem: "The product listing pages needed a new product card from client Figma mockups on a tight timeline.",
    whatIBuilt: ["Pixel-accurate product cards from Figma across mobile, tablet, and desktop.","Pricing, badges, swatches, favorites, and merchandising cues in a scalable structure.","Aligned API and data-shape updates with the BFF engineer for reliable rendering."],
    impact: ["Shipped on a tight timeline with minimal iteration","Consistent behavior across storefronts"],
    thumbnail: "/images/projects/thumbnails/plp-asi.webp",
    images: [
      "/images/projects/plp-asi.webp",
      "/images/projects/product-card-design.webp"
    ],
    imageAlt:
      "Product listing page showing a redesigned product card layout with imagery, pricing, badges, and swatches, implemented responsively across devices.",
    link: null,
    tags: ["html", "ecommerce", "scss", "css", "angular", "api-integrations", "ui-components"],
  },
  {
    id: "custom-input-controls",
    title: "Reusable Checkbox & Radio Input Components (Multi-Brand)",
    summary:
      "Built shared Angular checkbox and radio components used across multiple storefronts and checkout flows, combining brand-configurable styling with strong accessibility and keyboard support.",
    description:"Implemented a reusable input-control library (checkbox + radio) to standardize form interactions across brands and use cases (delivery options, protection plans, payment selection, etc.). Components are configurable via Angular inputs for IDs/names, ARIA labeling, tab order, custom CSS classes, SVG sizing, and behavior toggles (e.g., preventing checkbox state changes while still emitting events). Added layout flexibility so teams can place the label/content on the left or right and control whether the checkbox/radio appears on the left or right—supporting different brand patterns and dense checkout layouts. Both controls support keyboard interaction (space/enter) and expose a clean API via a value + valueChange emitter pattern, while allowing rich label composition through ng-content slots. This delivered consistent UI behavior across multi-tenant themes with a maintainable, accessible foundation.",
    thumbnail: "/images/projects/inputs/inputs-hero.webp",
    heroImage: "/images/projects/inputs/inputs-hero.webp",
    images: [
      "/images/projects/inputs/inputs-hero.webp",
      "/images/projects/inputs/inputs-checkbox-radio-rana.webp",
      "/images/projects/inputs/inputs-protection-checkboxes-steinhafels.webp",
      "/images/projects/inputs/inputs-payment-radios-american-signature.webp",
      "/images/projects/inputs/inputs-delivery-radios-cardis.webp",
      "/images/projects/inputs/inputs-payment-radios-morris.webp",
      "/images/projects/inputs/inputs-right-aligned-radios-levin.webp",
      "/images/projects/inputs/inputs-mobile-payment-steinhafels.webp",
    ],
    imageAlt:
      "Reusable checkbox and radio components themed for multiple brands: Steinhafels protection-plan checkboxes and mobile payment step, American Signature payment radios, a split-payment checkbox with selected card option, Cardi's delivery options and Morris payment radios.",
    imageAlts: [
      "Reusable checkbox and radio components themed for multiple brands: Steinhafels protection-plan checkboxes and mobile payment step, American Signature payment radios, a split-payment checkbox with selected card option, Cardi's delivery options and Morris payment radios.",
      "Checked \"Use more than one payment method\" checkbox and a selected credit/debit card radio option in a split-payment checkout.",
      "Steinhafels \"Protect your purchase\" checkboxes for VIP Total Care and VIP Plus Pets Care with prices and a Go to Shopping Cart button.",
      "American Signature Furniture payment step with radio options for credit/debit, Signature Plus Card, Fortiva and Synchrony monthly installments selected.",
      "Cardi's delivery option radios with Customer Pick Up selected and premium weekday and weekend delivery prices.",
      "Morris Home payment step with a gift card link, split-payment checkbox and radio options for credit/debit card and Morris financing.",
      "Levin Furniture payment options with radios placed on the right of the label, showing the component's configurable control position.",
      "Steinhafels mobile payment step with radio options for card, PayPal, Steinhafels Card and Affirm, and financing offer radios with a selected special-rate offer.",
    ],
    link: null,
    tags: ["html", "angular", "ecommerce", "scss", "css","javascript", "ui-components", "accessibility"],
  },
  {
    id: "cookie-consent-multi-brand",
    title: "Cookie Consent & Preference Management",
    summary: "Implemented a reusable, CMS-driven cookie consent experience across multiple brands, integrating Termly and Google Tag Manager to enforce user preferences and support compliant analytics/marketing behavior across devices.",
    description: "Built a configurable cookie consent feature that can be deployed across multi-tenant storefronts via the CMS with consistent UX on mobile, tablet, and desktop. Implemented the UI with JavaScript, HTML, and CSS, supporting brand styling and flexible placement patterns. Integrated the Termly third-party consent banner and connected preference signals to site behavior so analytics, personalization, and marketing tags respect user choices. Configured Google Tag Manager to conditionally fire third-party JavaScript libraries based on consent state, aligning GTM triggers and tag settings with Termly categories to enable/disable cookies appropriately. Delivered a reliable consent workflow that improves compliance readiness while keeping the experience clear and unobtrusive for shoppers.",
    role: "Senior Front-End Engineer · owner",
    team: "Owned it; worked with UX, product, Termly, and back-end",
    dates: "2019 – 2025",
    stack: ["JavaScript","Termly","Google Tag Manager","CMS"],
    problem: "Every brand needed a consent experience that actually controls which analytics and marketing tags run.",
    whatIBuilt: ["CMS-deployable cookie consent UI with brand styling and flexible placement.","Integrated the Termly consent banner with site behavior and user preferences.","GTM triggers and tag settings aligned with Termly categories to fire tags by consent."],
    impact: ["Analytics and marketing tags respect user consent","One consent setup deployable to every brand through the CMS"],
    thumbnail: "/images/projects/cookie-consent/cookie-hero.webp",
    heroImage: "/images/projects/cookie-consent/cookie-hero.webp",
    images: [
      "/images/projects/cookie-consent/cookie-hero.webp",
      "/images/projects/cookie-consent/cookie-desktop-banner.webp",
      "/images/projects/cookie-consent/cookie-tablet-banner.webp",
      "/images/projects/cookie-consent/cookie-banner-detail.webp",
    ],
    imageAlt:
      "Cookie consent banners on desktop and tablet: Steinhafels homepage with a preferences banner and Cardi's homepage with a \"We value your privacy\" banner.",
    imageAlts: [
      "Cookie consent banners on desktop and tablet: Steinhafels homepage with a preferences banner and Cardi's homepage with a \"We value your privacy\" banner.",
      "Steinhafels desktop homepage with a cookie consent banner offering preferences, decline and accept options.",
      "Cardi's tablet homepage with a full-width \"We value your privacy\" cookie banner and an Accept All button.",
      "Close-up of the \"We value your privacy\" cookie consent banner with privacy policy link and Accept All button.",
    ],
    link: null,
    tags: ["html", "javascript", "css", "cms", "ecommerce", "api-integrations"],
  },
  {
    id: "finance-messaging-integrations",
    title: "Multi-Provider Financing Messages for PDP & Search",
    summary:
      "Integrated compliant third-party financing messages across product and search pages, enabling shoppers to understand payment options early and improving conversion into checkout across multiple brands.",
    description:
      "Implemented financing messaging integrations for Affirm, Unify, Charge After, Progressive Leasing, Acima, PayLater, and SetPay on high-traffic PDP and search/PLP experiences. Followed vendor documentation and legal display requirements to ensure accurate, compliant messaging (APR, term, eligibility language, and disclosure patterns). Wrapped vendor JavaScript SDKs and embed patterns into secure, standalone Angular library components that can be reused across multi-tenant brands via configuration-driven theming. Wired components to custom BFF APIs and client financing services to fetch the correct offer context (price, promos, location rules) and support interactive flows that guide users from browsing into financing qualification and checkout.",
    thumbnail: "/images/projects/financing/financing-hero.webp",
    heroImage: "/images/projects/financing/financing-hero.webp",
    images: [
      "/images/projects/financing/financing-hero.webp",
      "/images/projects/financing/financing-pdp-desktop.webp",
      "/images/projects/financing/financing-affirm-modal.webp",
      "/images/projects/financing/financing-pdp-mobile-morris.webp",
      "/images/projects/financing/financing-pdp-mobile-cardis.webp",
      "/images/projects/financing/financing-search-results.webp",
      "/images/projects/financing/financing-message-detail.webp",
    ],
    imageAlt:
      "Financing messages on product pages: Value City Furniture desktop with Synchrony and Progressive Leasing messages, and Morris Home mobile with special financing and Affirm messages.",
    imageAlts: [
      "Financing messages on product pages: Value City Furniture desktop with Synchrony and Progressive Leasing messages, and Morris Home mobile with special financing and Affirm messages.",
      "Value City Furniture desktop product page with suggested monthly payment messages for special financing, Synchrony Pay Later and Progressive Leasing.",
      "Affirm \"Buy now, pay over time\" modal on a Cardi's product page showing example monthly payment plans.",
      "Morris Home mobile product page with 12-month special financing and Affirm monthly payment messages.",
      "Cardi's mobile product page with 72-month financing and Affirm monthly payment messages.",
      "Search results grid with financing messages under each product price.",
      "Close-up of the multi-provider financing message component: special financing options, Synchrony Pay Later and Progressive Leasing.",
    ],
    link: null,
    tags: ["html", "angular", "javascript", "ecommerce", "scss", "css", "api-integrations", "payments"],
  },
  {
    id: "pizzeria-prototype-lovable",
    title: "Pizzeria Marketing Website Prototype (Lunch Specials Focus)",
    summary:
      "Created a polished marketing-site prototype for a local pizzeria to promote lunch specials and drive weekday lunch traffic through clear offers and strong visual storytelling.",
    description:
      "Used Lovable.dev to rapidly prototype a small-business website designed to increase lunch orders and present the brand professionally online. Structured the homepage around lunch specials, clear calls-to-action (order/call, view specials), credibility elements (testimonials, service highlights), and a visual menu gallery—optimized for quick scanning and conversion. Focused on layout hierarchy, promotional messaging, and a cohesive, modern look that a small business can use as a foundation for a production site.",
    thumbnail: "/images/projects/thumbnails/pizza.webp",
    images: ["/images/projects/pizza.webp"],
    imageAlt:
      "Pizzeria marketing homepage prototype highlighting lunch specials, calls to action, testimonials, and a photo gallery of menu items.",
    link: "https://quincy-pizza-pal.lovable.app",
    tags: ["small-business", "ai", "react"],
  },
  {
    id: "product-configuration",
    title: "Product Configuration",
    summary:
      "Delivered a configurable product page so shoppers can select product variants directly on the PDP.",
    description:
      "Worked in a senior dev team to add a major new product page feature that lets web users select different product configurations. Implemented Angular 6 components, templates, styles, and a reusable LESS architecture for consistent theming.",
    thumbnail: "/images/projects/thumbnails/asi-variant-pdp.webp",
    images: ["/images/projects/asi-variant-pdp.webp"],
    imageAlt:
      "Product configuration page showing a sofa with selectable color swatches and configuration options.",
    link:
      "https://www.americansignaturefurniture.com/product/group/living-room/seating/sectionals/campbell-cumulus-2-piece-sectional-with-right-facing-sofa-cement/2224589/2141781",
    tags: ["html", "angular", "css", "ecommerce", "scss"],
  },
  {
    id: "mvc-to-angular-migration",
    title: "ASP.NET MVC to Angular Storefront Migration",
    summary:
      "Helped move multi-brand furniture storefronts from ASP.NET MVC Razor views, jQuery and AngularJS to Angular components, keeping each brand's look while modernizing the front end.",
    description:
      "Blueport's storefronts started as ASP.NET MVC with Razor views, brand SCSS and LESS, jQuery and AngularJS. Tenant pages for product, cart, checkout and custom content moved into Angular, backed by REST/BFF contracts and shared Angular libraries. I scoped existing C# Razor views, planned how each would split into Angular parent and child components, and migrated pages client by client while keeping each brand's visual design.",
    role: "Front-End Developer",
    dates: "2018 – 2019",
    stack: ["ASP.NET MVC", "Razor", "AngularJS", "jQuery", "Angular", "SCSS", "LESS"],
    problem:
      "Storefronts ran on ASP.NET MVC Razor views with brand SCSS/LESS, jQuery and AngularJS, and needed to move to Angular pages backed by REST/BFF contracts and shared Angular libraries.",
    whatIBuilt: [
      "Scoped existing C# Razor views and planned how each would split into Angular parent and child components.",
      "Migrated product (PDP), shopping cart, checkout and custom pages to Angular, client by client.",
      "Tenant Angular page and brand SCSS work for American Signature, Steinhafels, Cardi's, Levin and Morris Home.",
      "Moved the product configurator into core Angular.",
    ],
    impact: [
      "Storefronts looked the same to shoppers, now on modern Angular",
      "Pages built on shared Angular libraries and REST/BFF contracts",
    ],
    thumbnail: "/images/projects/thumbnails/asi-variant-pdp.webp",
    images: ["/images/projects/asi-variant-pdp.webp"],
    imageAlt:
      "American Signature Furniture product page on Angular for the Brittney Sofa, with color swatches, pricing and financing, pick-up details and an add-to-cart button.",
    link: null,
    tags: ["html", "css", "scss", "javascript", "angular", "ecommerce"],
  },

  {
    id: "lovesac-asf-storefront-ui",
    title: "Lovesac & American Signature Storefront UI",
    summary: "Built and restyled key shopping surfaces for two furniture brands: search grids, swatches, filters, sign-in, and third-party widgets made to feel native.",
    description: "Worked in a team on Lovesac and American Signature Furniture storefronts. Added clickable color swatches to American Signature search results so shoppers can preview and switch product colors inline. Re-styled a third-party filter extension to match Lovesac's design system. Developed a responsive product grid used for Lovesac product lists, search pages, and landing pages, and re-styled and debugged a third-party chat widget so it matched the brand and worked reliably alongside the grid. Implemented a responsive Lovesac sign-in page from precise desktop and mobile mockups.",
    role: "Front-End Developer",
    dates: "Oct 2016 – Oct 2019",
    whatIBuilt: ["Clickable color swatches on search results so shoppers preview and switch colors inline.","Restyled a third-party filter extension to match Lovesac's design system.","Responsive product grid for Lovesac product lists, search, and landing pages.","Restyled and debugged a third-party chat widget to work alongside the grid.","Responsive sign-in page built from precise desktop and mobile mockups."],
    thumbnail: "/images/projects/thumbnails/lovesac-search-page-with-chat.webp",
    images: ["/images/projects/lovesac-search-page-with-chat.webp","/images/projects/asi-search-page-clickable-swatches-angular6.webp","/images/projects/lovesac-swatch-page.webp","/images/projects/lovesac-log-in-page.webp"],
    imageAlt: "Lovesac search results with a chat widget, American Signature search results with clickable swatches, Lovesac fabric filters, and the Lovesac sign-in page.",
    link: null,
    extraLinks: [{"label":"Lovesac search","href":"https://www.lovesac.com/search/modular-furniture/sectionals"},{"label":"Lovesac fabric filters","href":"https://www.lovesac.com/search/fabric"},{"label":"Lovesac sign-in","href":"https://www.lovesac.com/account/sign-in"},{"label":"American Signature search","href":"https://www.americansignaturefurniture.com/search/a/living-room/seating/sofas"}],
    tags: ["html","angular","javascript","ecommerce","scss","css","api-integrations"],
  },

  {
    id: "levin-dropship-checkout-responsive",
    title: "Responsive Multi-Step Checkout & Cart Experience",
    summary:
      "Implemented a responsive, multi-page cart-to-checkout experience for Levin Furniture—delivering consistent UI and UX flows across mobile, tablet, and desktop.",
    description:
      "Collaborated within an engineering team to translate detailed device-specific mockups into a unified, production-ready checkout journey. Built responsive layouts and interaction patterns for the cart and multi-step checkout, ensuring delivery preferences, forms, and order details remained clear, touch-friendly, and consistent across breakpoints. Focused on usability and conversion fundamentals—readable hierarchy, persistent cart context, and predictable navigation—while maintaining a scalable front-end implementation that supports ongoing enhancements.",
    thumbnail: "/images/projects/thumbnails/levin-dropship-checkout-page-iphoneX.webp",
    images: [
      "/images/projects/levin-dropship-checkout-page-iphoneX.webp",
      "/images/projects/levin-dropship-checkout-page-ipad.webp",
      "/images/projects/levin-dropship-checkout-page.webp",
      "/images/projects/levin-dropship-cart-page.webp"
    ],
    imageAlt:
      "Responsive Levin Furniture cart and multi-step checkout flow showing delivery options and order summaries across mobile, tablet, and desktop layouts.",
    link: null,
    tags: ["html", "ecommerce", "css", "scss","javascript","angular"],
  },



  {
    id: "multi-brand-store-locator",
    title: "Multi-Brand Store Locator Experience",
    summary:
      "Delivered responsive, SEO-friendly store locator experiences across multiple retail brands, improving location discoverability while maintaining brand-consistent UI patterns.",
    description:
      "Implemented and refined store locator UIs that combine searchable location listings with map-based browsing, optimized for responsiveness and search visibility. For Lovesac, led UI delivery while coordinating day-to-day work with a teammate to ensure consistent quality and timely execution. For American Signature Furniture, styled and integrated the locator experience to align with brand standards while keeping layouts fast, accessible, and easy to navigate. Across both implementations, focused on scalable UI patterns that support regional landing pages and help drive local store traffic.",
    thumbnail: "/images/projects/thumbnails/lovesac-store-locator.webp",
    images: [
      "/images/projects/lovesac-store-locator.webp",
      "/images/projects/asi-store-locator.webp"
    ],
    imageAlt:
      "Store locator pages for multiple brands showing responsive layouts with a map and a list of nearby store locations.",
    link: null,
    tags: ["html", "ecommerce", "javascript", "scss", "css", "api-integrations", "maps"],
  },

  {
    id: "promo-builder",
    title: "Promotion Builder for Cart Discounts",
    summary:
      "Delivered an internal promotion builder that enables non-technical teams to launch and manage sophisticated shopping-cart promotions through a guided UI—no engineering required for day-to-day updates.",
    description:
      "Collaborated with a senior engineering team to implement end-to-end UI workflows for creating shopping-cart promotions, from shell setup screens to advanced rule definition. Built configurable form experiences that support complex eligibility and discount logic while keeping the interface approachable for marketers. Implemented the front end in a mixed stack (AngularJS + Angular 6) and integrated with server-side services (C#) using scalable HTML and LESS patterns to ensure maintainability and consistent admin UX.",
    thumbnail: "/images/projects/thumbnails/hub-cart-promotion-shell.webp",
    images: [
      "/images/projects/hub-cart-promotion-shell.webp",
      "/images/projects/hub-cart-promotion-rules.webp"
    ],
    imageAlt:
      "Internal admin interfaces for managing shopping cart promotions, including promotion setup and rule configuration screens.",
    link: null,
    tags: ["html", "angular", "javascript", "ecommerce", "scss", "css", "api-integrations"],
  },

  {
    id: "cms-admin-tools",
    title: "CMS & Store Admin Tools for Non-Technical Teams",
    summary: "Built admin interfaces that let non-technical teams create landing pages, assemble reusable content sections, and maintain store location pages without developers.",
    description: "Worked in a team on the platform's admin tools for non-technical users. Delivered a page-builder UI for creating web pages, landing pages, and region-based home pages from layout and content blocks. Implemented a widget management interface that organizes reusable content sections so editors can assemble rich layouts without editing code. Enhanced the store admin used to add and edit store information, making location details, operating hours, and region-specific content easier to manage across a large store network.",
    whatIBuilt: ["Page builder for web pages, landing pages, and region-based home pages.","Widget manager listing reusable content sections editors assemble without code.","Store admin improvements for location details, hours, and region-specific content."],
    thumbnail: "/images/projects/thumbnails/hub-custom-page.webp",
    images: ["/images/projects/hub-custom-page.webp","/images/projects/hub-page-element-list-page.webp","/images/projects/hub-store-edit-page.webp"],
    imageAlt: "Admin screens: custom page builder, reusable page-element list, and store information editor.",
    link: null,
    tags: ["html","cms","ecommerce","scss","css","javascript","angular"],
  },



  // --- Cambridge / Zoom / GlobalU / KL / GPHomestay era ---

  {
    id: "cambridge-institute-web-properties",
    title: "Educational Websites & Integrations (Cambridge Institute)",
    summary: "As Web Content Manager, maintained and extended a network of up to 18 educational websites, including a WordPress migration, branded third-party portals, and a QuickBase-integrated registration form.",
    description: "Managed, updated, and optimized up to 18 educational websites for The Cambridge Institute of International Education. Maintained and evolved TheCambridgeNetwork.com marketing site with new content sections, refined navigation, and updated branding. Migrated a PHP-coded website into WordPress so non-developers could make updates, and maintained a WordPress orientation site for international students and their families. Built a registration form that posts directly into a QuickBase database, reducing manual data entry. Customized a Cornerstone-powered career site and the hosted Zoom classroom login to match company brand guidelines.",
    role: "Web Content Manager",
    team: "IT, Marketing, and HR teams",
    dates: "Feb 2016 – Sep 2016",
    stack: ["WordPress","PHP","JavaScript","jQuery","Bootstrap","QuickBase"],
    whatIBuilt: ["Maintained TheCambridgeNetwork.com: new content sections, refined navigation, updated branding.","Migrated a PHP-coded site to WordPress so non-developers could update it.","Maintained a WordPress orientation site for international students and families.","Registration form posting directly into QuickBase, reducing manual data entry.","Branded the Cornerstone career site and Zoom classroom login to company guidelines."],
    thumbnail: "/images/projects/thumbnails/thecambridgenetwork-home-page.webp",
    images: ["/images/projects/thecambridgenetwork-home-page.webp","/images/projects/tciie-for-students.webp","/images/projects/cambridge-orientation-en.webp","/images/projects/cambridge-orientation-registration-cn-and-database-integration-api.webp","/images/projects/the-cambridge-network-career-site.webp","/images/projects/sage-academics-online-classroom-login-page.webp"],
    imageAlt: "Cambridge Network marketing site, TCIIE WordPress site, orientation site, QuickBase registration form, career site, and branded Zoom classroom login.",
    link: null,
    tags: ["html","css","javascript","bootstrap","cms","wordpress","instructional-design","api-integrations"],
  },


  {
    id: "globalu-site-pages",
    title: "GlobalU Travel Site Pages & Responsive Templates",
    summary:
      "Delivered responsive GlobalU website templates by converting PSD designs into production-ready code, supporting new content pages and ongoing site enhancements.",
    description:
      "Implemented multiple GlobalU travel experiences by translating detailed PSD layouts into responsive, pixel-accurate front-end pages. Built key templates including tour listings, destination overviews, and individual itinerary pages, with a focus on clean typography, image-led storytelling, and mobile-friendly layout behavior. Also supported ongoing site maintenance and content updates, ensuring consistency across templates and a stable, cohesive user experience.",
    thumbnail: "/images/projects/thumbnails/globalu-home-page.webp",
    images: [
      "/images/projects/globalu-individual-itinarary.webp",
      "/images/projects/usa-page.webp",
      "/images/projects/globalu-tours.webp",
      "/images/projects/globalu-home-page.webp"
    ],
    imageAlt:
      "GlobalU travel site pages including tour listings, USA overview, and itinerary layouts built from PSD designs as responsive Bootstrap templates.",
    link: null,
    tags: ["html", "javascript", "css", "bootstrap"],
  },


  {
    id: "https-migration-kl",
    title: "Website HTTPS Migration",
    summary:
      "Led HTTP-to-HTTPS migration across multiple sites to improve security and SEO.",
    description:
      "Supported the migration of five websites from HTTP to HTTPS, addressing mixed-content issues and template updates. Helped improve security posture and search-engine friendliness across the portfolio.",
    thumbnail: "/images/projects/thumbnails/kl.webp",
    images: ["/images/projects/kl.webp"],
    imageAlt:
      "Website home page for KL Education after HTTPS migration.",
    link: "https://www.kleducation.org/",
    tags: ["html", "javascript", "instructional-design"],
  },


  {
    id: "wechat-raffle-game",
    title: "WeChat Raffle Game",
    summary:
      "Developed a mobile raffle game integrating jQuery UI with the WeChat SDK.",
    description:
      "Built a mobile raffle game using HTML, CSS, jQuery, and the WeChat API. The experience lets users spin for prizes on their phones while capturing engagement data for the event.",
    thumbnail:
      "/images/projects/thumbnails/raffle-smart-phone-wechat-application-development-sdk.webp",
    images: [
      "/images/projects/raffle-smart-phone-wechat-application-development-sdk.webp",
    ],
    imageAlt:
      "Mobile raffle game interface on a smartphone screen.",
    link: null,
    tags: ["html", "javascript", "css", "api-integrations"],
  },

  {
    id: "dragon-boat-campaign",
    title: "Dragon Boat Festival Campaign Landing Pages",
    summary:
      "Delivered a cohesive Dragon Boat Festival campaign experience with mobile-first landing pages and a complementary desktop microsite layout optimized for clarity, speed, and conversion.",
    description:
      "Built the front-end experience for a Dragon Boat Festival event campaign by implementing responsive landing pages designed to load quickly and communicate key details at a glance. Created a mobile-first layout with clear calls to action and concise content, then extended the campaign into a desktop-friendly microsite that preserved the visual identity while improving readability and information hierarchy on larger screens. Implemented the layouts with clean, responsive HTML and CSS to ensure consistent behavior across devices.",
    thumbnail: "/images/projects/thumbnails/dragon-boath-thank-you.webp",
    images: [
      "/images/projects/dragon.webp",
      "/images/projects/dragon-boat-festival-2016-landing-page.webp"
    ],
    imageAlt:
      "Dragon Boat Festival campaign landing pages showing mobile-first layouts and a desktop microsite with hero imagery and event details.",
    link: null,
    tags: ["html", "javascript", "css"],
  },


  {
    id: "gphomestay-digital-experiences",
    title: "GPHomestay Marketing, Content, and Lead Capture Experiences",
    summary:
      "Delivered responsive, conversion-focused web experiences for GPHomestay—spanning mobile content UX, paid-campaign landing pages, testimonial storytelling, CRM-integrated lead capture, and interactive customer quizzes.",
    description:
      "Contributed to the build and ongoing enhancement of GPHomestay.com by implementing key templates and interactive features that supported both marketing and program growth. Optimized a content-heavy blog for mobile readability with Bootstrap 3, created streamlined AdWords landing pages aligned with campaign messaging, and integrated a “Host Stories” testimonial layout into a custom WordPress theme for long-form content. Implemented a lead-generation form integrated with Salesforce and supporting database APIs to route inquiries into the CRM pipeline, and built a lightweight online quiz experience to collect user responses through an intuitive, guided UI. Supported site maintenance and iterative improvements to keep templates cohesive and performant.",
    role: "Web Content Manager",
    team: "IT, Marketing, and HR teams",
    dates: "Feb 2016 – Sep 2016",
    stack: ["WordPress","Bootstrap 3","JavaScript","Salesforce"],
    problem: "GPHomestay needed marketing pages and lead capture that fed inquiries straight into its CRM.",
    whatIBuilt: ["Mobile-readable content-heavy blog with Bootstrap 3.","AdWords landing pages aligned with campaign messaging.","“Host Stories” testimonial layout in a custom WordPress theme.","Lead form integrated with Salesforce to route inquiries into the CRM.","Guided online quiz collecting user responses."],
    impact: ["Inquiries routed directly into Salesforce","Landing pages matched to paid-campaign messaging"],
    thumbnail: "/images/projects/thumbnails/dev-gphomestay-home-page-july28-2016.webp",
    images: [
      "/images/projects/monetary-landing-page-a.webp",
      "/images/projects/gp-testimonials.webp",
      "/images/projects/gp-inqary-form-integration.webp",
      "/images/projects/dev-gphomestay-home-page-july28-2016.webp",
      "/images/projects/customer-quiz.webp"
    ],
    imageAlt:
      "GPHomestay digital experiences including a mobile-optimized blog, AdWords landing page, testimonial stories, Salesforce-integrated lead form, main site homepage, and an interactive online quiz.",
    link: null,
    tags: ["html", "cms", "bootstrap", "javascript", "css", "api-integrations", "wordpress"],
  },

  {
    id: "invite-education-prototypes",
    title: "Invite Education White-Label Student Platform Prototypes",
    summary:
      "Built front-end prototypes for a startup developing a white-label student guidance platform, collaborating with a San Francisco–based UX team to translate designs into clear, student-friendly experiences.",
    description:
      "Contributed to an early-stage product that supports employees and soon-to-be college students throughout the college application journey. Worked closely with a UX team based in San Francisco—collaborating remotely and on-site as needed—to iterate on layout, navigation, and information hierarchy. Implemented semantic HTML/CSS prototypes for the public-facing homepage and a “Student Passport” dashboard concept, focusing on clarity, approachable UI, and a foundation that could be handed off for production development.",
    thumbnail: "/images/projects/thumbnails/ie-home.webp",
    images: [
      "/images/projects/ie-home.webp",
      "/images/projects/ie-passport.webp"
    ],
    imageAlt:
      "Invite Education prototypes including a homepage concept and a student dashboard (“passport”) interface.",
    link: null,
    tags: ["html", "javascript", "css", "startup"],
  },

  {
    id: "umb-map-mooc",
    title: "Map-Based Learning Module for UMass Boston MOOC",
    summary:
      "Collaborated with UMass Boston’s Instructional Design team to build an interactive Google Maps learning module for an online course experience.",
    description:
      "Partnered with the Instructional Design department to design and implement an interactive map component used within a UMass Boston MOOC. Built a custom-styled Google Map that visualized course-related locations and supported guided exploration as part of the curriculum. Focused on a clear learner experience, intuitive interactions, and a maintainable implementation that could be reused and updated as the course evolved.",
    thumbnail: "/images/projects/thumbnails/umb-map.webp",
    images: ["/images/projects/umb-map.webp"],
    imageAlt:
      "Interactive Google Map module showing course-related markers used in an online learning experience.",
    link: null,//"http://www.daisylaflamme.net/umb-map/index.html",
    tags: ["html", "javascript", "instructional-design", "css", "bootstrap", "api-integrations", "maps"],
  },

  // 4) Casino Ballroom Support
  {
    id: "casino-ballroom-support",
    title: "Ballroom Support",
    summary:
      "Provided front-end support and UI adjustments for the Casino Ballroom web experience.",
    description:
      "Supported front-end updates and UI improvements for the Casino Ballroom website as part of an I-volutions project. Assisted with layout refinements, styling updates, and visual consistency efforts to enhance user experience for event visitors.",
    thumbnail: "/images/projects/thumbnails/cb.webp",
    images: ["/images/projects/cb.webp"],
    imageAlt: "Casino Ballroom website interface",
    link: "http://www.casinoballroom.com/",
    tags: ["html", "small-business", "css", "javascript"],
  },

  // 5) ClariLegal HTML Prototype
  {
    id: "clarilegal-prototype",
    title: "eDiscovery Application Prototype",
    summary:
      "Built HTML wireframes and interactive prototypes for an e-discovery startup’s workflow tools.",
    description:
      "Delivered HTML wireframes and user interface prototypes for ClariLegal, an e-discovery startup. The project included iterative UX planning, layout structuring, and early-stage interface implementation on top of a Django-based technology stack to support legal workflow visualization.",
    thumbnail: "/images/projects/thumbnails/cl-dashboard.webp",
    images: ["/images/projects/cl-dashboard.webp"],
    imageAlt: "ClariLegal HTML prototype dashboard",
    link: null,
    tags: ["html", "startup", "javascript", "css", "ux-design"],
  },

  // 6) UMass Boston Wireframes
  {
    id: "umb-open-data-ux-ui",
    title: "UMass Boston Open Data Analytics UX & UI",
    summary:
      "Delivered UX wireframes and implemented UI work for UMass Boston’s Open Data Analytics initiative, improving structure and accessibility for research-focused content.",
    description:
      "Created a complete set of UX wireframes for the Open Data Analytics website, including user-flow planning, page-level layouts, and structured interface sketches to guide how academic and analytical content would be presented. Contributed to the site’s UI implementation by refining layouts and content structure to support clarity, accessibility, and engagement for academic and community users.",
    thumbnail: "/images/projects/thumbnails/odai.webp",
    images: [
      "/images/projects/odai-wireframes.webp",
      "/images/projects/odai.webp"
    ],
    imageAlt:
      "UMass Boston Open Data Analytics wireframes and the implemented website UI showcasing research and analytical content.",
    link: "http://photography.daisylaflamme.net/wireframes.pdf",
    tags: ["html", "instructional-design", "javascript", "css", "bootstrap", "cms", "accessibility", "ux-design"],
  },

  // 8) Boston Strategics
  {
    id: "boston-strategics",
    title: "WordPress Website for Startup (Boston Strategics)",
    summary:
      "Collaborated with the Boston Strategics team to build and iteratively refine a WordPress website that established their startup’s online presence and enabled the staff to manage content confidently.",
    description:
      "Partnered closely with the company team to define requirements, iterate on page layouts and messaging, and deliver a polished WordPress marketing site aligned with evolving business needs. Implemented maintainable page templates and a clear content structure, then trained staff on day-to-day updates (editing pages, publishing content, and basic site management) to reduce reliance on engineering. Provided ongoing maintenance and enhancements to keep the site stable, current, and aligned with the company’s growth.",
    thumbnail: "/images/projects/thumbnails/bs2.webp",
    images: ["/images/projects/bs2.webp", "/images/projects/bs.webp"],
    imageAlt: "Boston Strategics WordPress website and supporting design concepts.",
    link: null,
    tags: ["html", "cms", "startup", "css", "bootstrap", "wordpress"],
  },

  // 9) Bioarray Therapeutics
  {
    id: "bioarray-site",
    title: "Bioarray Site Maintenance",
    summary:
      "Updated content and front-end layout for Bioarray Therapeutics’ corporate website.",
    description:
      "Implemented content updates and front-end refinements for the Bioarray Therapeutics corporate website. Work included adjusting page structures, improving readability, and aligning the layout with branding needs while preparing for future content expansion.",
    thumbnail: "/images/projects/thumbnails/bioarray.webp",
    images: ["/images/projects/bioarray.webp"],
    imageAlt: "Bioarray Therapeutics website layout",
    link: null,
    tags: ["html", "small-business", "css", "javascript","bootstrap","cms"],
  },

  // 10) Refuge Place International
  {
    id: "refuge-place",
    title: "Refuge Place International WordPress Website",
    summary:
      "Volunteered to develop Refuge Place International’s WordPress website, including a PayPal-powered donation flow that supported fundraising efforts to help build a hospital in Liberia for women and children.",
    description:
      "Volunteered as a web developer for Refuge Place International by building and enhancing their WordPress site with customized templates, selected plug-ins, and API-powered features. Implemented a dedicated donation page wired to PayPal to streamline contributions, and optimized the editing experience so staff could update content with minimal friction. Delivered a stable, mission-aligned online presence that supported community outreach and fundraising initiatives.",
    thumbnail: "/images/projects/thumbnails/00.webp",
    images: ["/images/projects/00.webp"],
    imageAlt:
      "Refuge Place International WordPress website with donation and mission-focused content.",
    link: null,
    tags: ["html", "cms", "volunteer", "css", "bootstrap","javascript", "api-integrations", "payments", "wordpress"],
  },

  // 11) GlobalPeace Aid
  {
    id: "globalpeace-aid",
    title: "Global Peace Aid Nonprofit WordPress Website",
    summary:
      "Volunteered to build and maintain Global Peace Aid’s WordPress website, strengthening their online presence and supporting fundraising and outreach—helping position the organization to secure $100K in state grants for global peace and conflict resolution initiatives.",
    description:
      "Volunteered as the web lead for Global Peace Aid by developing and maintaining their WordPress site end-to-end. Managed website hosting and ongoing site operations, implemented key pages and flows including a PayPal donation experience and events content, and maintained the organization’s content assets to keep messaging accurate and up to date. Integrated tools such as Google APIs and analytics to support outreach and visibility, delivering a reliable, brand-aligned online presence that supported fundraising efforts and strengthened credibility for grant opportunities.",
    thumbnail: "/images/projects/thumbnails/7.webp",
    images: ["/images/projects/7.webp"],
    imageAlt: "Global Peace Aid nonprofit WordPress website with donation and events information.",
    link: null,
    tags: ["html", "cms", "volunteer", "css", "bootstrap","javascript", "api-integrations", "payments", "wordpress"],
  },
  {
    id: "js-girls-platform",
    title: "JavaScript Learning Platform",
    summary:
      "Built an interactive JavaScript learning platform designed to engage early learners—especially girls—through visual, simplified, and confidence-building content.",
    description:
      "Created a full instructional platform for early learners as part of my Digital Media Instructor master’s thesis, focusing on increasing girls’ participation in technology. The system included a left-navigation tutorial structure and dynamic right-panel concept modals that broke down JavaScript, HTML, and CSS into approachable, highly visual lessons. I designed and authored tutorials for all major JavaScript fundamentals, integrating UX patterns that support young learners—clear pacing, simplified language, welcoming visuals, and scaffolded exercises. The platform demonstrated how thoughtful UI, tone, and educational design can make core programming concepts feel accessible, intuitive, and exciting for middle-school–level students.",
    thumbnail: "/images/projects/thumbnails/jsgirls-small.webp",
    images: ["/images/projects/jsgirls2.webp"],
    imageAlt:
      "UI screens from a JavaScript learning platform for young female learners, featuring tutorials and concept modals.",
    link: null,
    tags: ["html", "javascript", "css", "instructional-design", "bootstrap"],
  },
  {
    id: "photo-portfolio",
    title: "Photography Portfolio",
    summary:
      "Built a photography portfolio site to showcase curated work in a clean, responsive layout.",
    description:
      "Created a standalone photography portfolio site with a clean, responsive layout for browsing images. Focused on image presentation, simple navigation, and minimal chrome so the photos remain the primary focus.",
    thumbnail: "/images/projects/thumbnails/photography-small.webp",
    images: ["/images/projects/photography.webp"],
    imageAlt:
      "Grid of photography thumbnails on a clean portfolio page.",
    link:
      "http://photography.daisylaflamme.net/portfolio.html",
    tags: ["html", "javascript", "css", "bootstrap"],
  },
  {
    id: "hci-mockup",
    title: "Human-Computer Interaction Mockups",
    summary:
      "Produced a comprehensive interface mockup as part of a Human–Computer Interaction course.",
    description:
      "Created a comprehensive interface mockup for a Human–Computer Interaction project. Focused on user flows, layout, and visual hierarchy to demonstrate best practices in usable design.",
    thumbnail: "/images/projects/thumbnails/validity.webp",
    images: ["/images/projects/validity.webp"],
    imageAlt:
      "Complex application mockup created for an HCI project.",
    link: null,
    tags: ["instructional-design", "ux-design"],
  },
   {
    id: "flyer-design",
    title: "Cape Cod Small Business Website for Flyer Services",
    summary:
      "Built a simple, professional website to strengthen a Cape Cod small business’s online presence and help attract new clients who need event flyers.",
    description:
      "Designed and implemented a lightweight, mobile-friendly site for a local flyer-design business, focusing on credibility and lead generation. Organized the layout to showcase sample flyer work, communicate services clearly, and make it easy for potential customers to contact the business. Prioritized clean typography, strong visual hierarchy, and a polished presentation so the owner could stand out locally and convert visitors into new clients.",
    thumbnail: "/images/projects/thumbnails/mariya.webp",
    images: ["/images/projects/mariya.webp"],
    imageAlt:
      "Small business website showcasing event flyer design services and sample flyer work.",
    link: "http://mariyaholbrook.daisylaflamme.net",
    tags: ["html", "small-business", "javascript", "css", "bootstrap"],
  },

  // 2) Student Resume Portfolio
  {
    id: "student-portfolio",
    title: "IT Portfolio",
    summary:
      "Built a responsive student resume and project portfolio showcasing academic work and design capabilities.",
    description:
      "Designed and developed a responsive digital resume and project portfolio to showcase academic achievements and early professional work. The layout was crafted for clarity and ease of navigation, highlighting the student's strengths through structured sections and cohesive visual presentation.",
    thumbnail: "/images/projects/thumbnails/puhi.webp",
    images: ["/images/projects/puhi.webp"],
    imageAlt: "Student resume and project portfolio screenshot",
    link: null,
    tags: ["html", "javascript", "css", "bootstrap"],
  },

  // 3) Mobile Joomla Portfolio App
  {
    id: "mobile-joomla-portfolio",
    title: "Mobile Portfolio",
    summary:
      "Developed a mobile-optimized Joomla portfolio designed specifically for smartphones.",
    description:
      "Created a mobile-friendly web portfolio using Joomla, optimized exclusively for smartphone screens. The project included custom template adjustments, lightweight layouts, and simplified navigation to deliver an app-like browsing experience while preserving the portfolio’s visual identity.",
    thumbnail: "/images/projects/thumbnails/i2.webp",
    images: ["/images/projects/i2.webp"],
    imageAlt: "Mobile Joomla portfolio interface",
    link: null,
    tags: ["html", "cms", "javascript", "css"],
  },

  // 12) Scratch Game Development
  // {
  //   id: "scratch-game",
  //   title: "Scratch Game",
  //   summary:
  //     "Built an interactive Scratch-based educational game featuring custom animations.",
  //   description:
  //     "Designed and implemented an interactive educational game using Scratch, combining simple animations, character interactions, and playful mechanics. The project demonstrates early programming logic and an understanding of user engagement through animated storytelling.",
  //   thumbnail: "/images/projects/thumbnails/8.webp",
  //   images: ["/images/projects/8.webp"],
  //   imageAlt: "Scratch-based educational game with animated characters",
  //   link: "http://scratch.mit.edu/projects/desislava/2778494"
  // },
];

/**
 * Display order for the "Featured Engineering Work" section on /work/web-engineering.
 * Any project whose id is not listed here appears under "Earlier Web & UI Work",
 * in its order within `projects`.
 */
/** Old project ids that still open their renamed case study (?project=<old id> in shared links). */
export const projectIdAliases: Record<string, Project["id"]> = {
  "larrys-secret-dashboard": "larrys-stores-dashboard",
};

export const featuredProjectIds: Project["id"][] = [
  "checkout-multi-payments",
  "gifspark-ai-greeting-app",
  "js-in-colors",
  "online-retail-dashboard",
  "asi-header-redesign",
  "store-details-maps",
  "blueport-multisite-platform-ui",
  "angular-modal-system",
  "cms-hero-carousel",
  "cookie-consent-multi-brand",
  "product-card-redesign",
  "cross-sell-addon-slider",
  "finance-messaging-integrations",
  "custom-input-controls",
  "gift-card-balance-widget",
  // Last in the featured grid, just before Earlier work.
  "larrys-stores-dashboard",
];