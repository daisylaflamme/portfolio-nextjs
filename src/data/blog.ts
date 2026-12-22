import { ONLINE_RETAIL_PATH } from "../lib/dashboards/online-retail/content.ts";
import { GARAGE_APP_FIGMA_URL } from "./prototypes.ts";
import type { BlogBlock, BlogCard, BlogCover, BlogPost } from "./types.ts";

/**
 * Blog posts at /blog, newest first. Written from work that actually exists: Blueport Angular
 * storefronts, GifSpark (React), this Next.js portfolio, js-in-colors (Angular 22), and what
 * Daisy learned building in Webflow and Figma. A post is never dated before the work it mentions.
 */
const posts: BlogPost[] = [
  {
    slug: "photoshop-illustrator-to-figma",
    title: "From Photoshop and Illustrator to Figma: the skills you already have",
    description:
      "How layers, groups, masks, the move and pen tools and more carry over from Photoshop and Illustrator to Figma, what's new for prototyping, and a practice project to learn it.",
    summary:
      "A tool-by-tool map from Photoshop and Illustrator to Figma, what's new for prototyping, and the mobile app prototype I built to practice.",
    date: "2026-12-18",
    kicker: "Design tools",
    coverSrc: "/images/archive/prototypes/garage-organizing-app-cover.webp",
    tags: ["figma", "photoshop", "illustrator", "prototyping", "ux"],
    body: [
      {
        type: "p",
        text: "If you’ve spent years in Photoshop and Illustrator, you already know more Figma than you think. Many teams now design and prototype apps and websites in Figma, and most of what you do every day has a Figma name and often the same shortcut. The bigger change isn’t the tools. It’s working in reusable parts, linking screens into a clickable prototype, and sharing one live file with your team.",
      },
      {
        type: "figure",
        src: "/images/blog/photoshop-illustrator-to-figma.webp",
        srcLight: "/images/blog/photoshop-illustrator-to-figma-light.webp",
        width: 1600,
        height: 1060,
        alt: "Table mapping Photoshop and Illustrator tools to Figma: artboards become frames (F), the layers panel stays the layers panel, groups stay groups (Ctrl+G), a clipping mask (Ctrl+7 in Illustrator) becomes Use as mask (Ctrl+Alt+M), the Move or Selection tool stays Move (V), Direct Selection (A) becomes editing a vector's points (double-click or Enter), Pen (P) and Type (T) become Pen and Text, Smart Objects and Symbols become components and instances (Ctrl+Alt+K), swatches and character styles become color and text styles and variables, layer styles become effects, and Export for screens becomes the Export panel. A strip lists what's new in Figma: auto layout, variants, prototype links and animations, live collaboration and comments, and Dev Mode handoff. Windows shortcuts are shown.",
        caption: "Most of your Photoshop and Illustrator habits have a Figma name, often with the same shortcut.",
      },
      { type: "h2", text: "What carries over" },
      {
        type: "ul",
        items: [
          "Artboards → frames. A frame is a screen, but it can also clip, scroll and lay out what’s inside it, like a smart container.",
          "Layers and groups work the same way, with the same Ctrl+G shortcut. Name your layers; your developers will thank you.",
          "Clipping masks → “Use as mask”: the bottom layer shapes everything above it in the group, just like in Photoshop.",
          "Move (V), Pen (P) and Text (T) keep their shortcuts. Instead of Illustrator’s Direct Selection, double-click a shape to edit its points.",
          "Layer styles → effects: drop shadow, inner shadow and blur, with blend modes you already know.",
          "Export for screens → the Export panel: PNG, JPG, SVG or PDF, at 1x, 2x or 3x, for any frame or layer.",
        ],
      },
      { type: "h2", text: "What’s new, and why it matters for prototyping" },
      {
        type: "ul",
        items: [
          "Components and instances. Design a button or a navigation bar once; every copy updates when you change the original. It’s Illustrator symbols, built for whole interfaces.",
          "Styles and variables. Save colors and text settings once and apply them everywhere, so a brand color change takes seconds.",
          "Auto layout. Frames that grow and shrink with their content, like CSS flexbox: add a word to a button and it resizes.",
          "Prototype mode. Link a button to another screen, pick a transition, and press play to click through the app like a real user.",
          "One shared, live file. Teammates comment right on the design, developers inspect sizes and colors in Dev Mode, with no more PSDs emailed back and forth.",
        ],
      },
      { type: "h2", text: "What still belongs in Photoshop and Illustrator" },
      {
        type: "p",
        text: "Figma isn’t a photo editor. Retouching, compositing and color correction are still Photoshop’s job, and detailed vector art or print work is still easier in Illustrator. Finish those there, then bring the result into Figma as an image or an SVG.",
      },
      { type: "h2", text: "How to learn it: a course plus one small project" },
      {
        type: "p",
        text: "A structured course gets you through the basics quickly. I followed LinkedIn Learning’s Figma Essential Training, which goes from frames and shapes through components, prototyping and exporting.",
        link: {
          href: "https://www.linkedin.com/learning/figma-essential-training-25318166",
          label: "Figma Essential Training on LinkedIn Learning",
        },
      },
      {
        type: "p",
        text: "Then make the lessons stick with a small project of your own. Pick an idea with three to five screens and make yourself use each part of Figma that’s new to you:",
      },
      {
        type: "ul",
        items: [
          "Design the screens in frames, using a phone preset.",
          "Save your brand colors and text as styles before you reuse them.",
          "Turn anything that repeats, like a navigation bar or a button, into a component.",
          "Link the screens in Prototype mode and click through it with the play button.",
          "Share the file with a link and ask someone to leave a comment.",
        ],
      },
      { type: "h2", text: "My practice project: a garage organizing app" },
      {
        type: "p",
        text: "To practice, I designed Garaging, a mobile app prototype for a garage organizing business, from scratch in Figma. It has three screens: a home screen with the logo and a menu button, a services screen for custom shelves and organizing, and an order summary with items and a total.",
      },
      {
        type: "figure",
        src: "/images/archive/prototypes/garage-organizing-app-cover.webp",
        width: 1600,
        height: 1200,
        alt: "Three phone screens of the Garaging app prototype. Home: the Garaging logo over a photo of an organized garage, with an orange Menu button. Services: Services, Products and Promos tabs, then Custom Garage Shelves and Garage Organizing Service, each with a photo and a short description. Order: Your Order, with wall hooks and storage boxes, quantities, prices and a total of 57.00. Each screen has a bottom navigation bar with home, shopping bag, heart and more icons.",
        caption: "The three screens of the Garaging prototype: home, services and order.",
      },
      {
        type: "p",
        text: "The reusable parts were the point of the exercise. The bottom navigation bar and the menu button are components, and the orange button color and the Instrument Sans text are saved styles. I drew the home and shopping bag icons with Figma’s shape tools and used the heart and more icons from Figma’s shared UI kit assets. The photos are placeholders I made with Figma’s AI image generation.",
      },
      {
        type: "figure",
        src: "/images/archive/prototypes/garage-organizing-app-components-styles.webp",
        width: 1600,
        height: 900,
        alt: "The reusable parts of the Garaging file. Components: the bottom navigation bar with home, shopping bag, heart and more icons, used on all three screens, and the orange Menu button and label, which links the home screen to the services screen. Styles: the CTA Button color style (#F15A24) and an Instrument Sans text style at 16 with auto line height.",
        caption: "Two components and two styles, built once and reused.",
      },
      {
        type: "p",
        text: "In Prototype mode, the screens are connected: the menu button opens the services screen, the shopping bag opens the order, and the home icon goes back to the start. The file is public, so you can open it, inspect the layers and press play to try the flow.",
        link: { href: GARAGE_APP_FIGMA_URL, label: "Open the prototype in Figma" },
      },
      {
        type: "figure",
        src: "/images/archive/prototypes/garage-organizing-app-prototype-flow.webp",
        width: 1244,
        height: 784,
        alt: "Figma's Prototype view of the Garaging app with connection lines between screens: the Menu button on the home screen links to the services screen, the shopping bag icon links to the order screen, and the home icon on the services screen links back to the home screen.",
        caption: "Prototype mode: each line is a link from a button to a screen.",
      },
      {
        type: "p",
        text: "You can also see it with my other design work, under Landing pages and prototypes.",
        link: { href: "/work/marketing-design#landing-pages-heading", label: "See it in my work" },
      },
      { type: "h2", text: "The takeaway" },
      {
        type: "p",
        text: "Your eye for layout, type and color is the hard part, and you already have it. Learn Figma’s names for the tools you know, then spend your energy on what’s new: components, styles, prototypes and designing in the open with your team.",
      },
    ],
  },
  {
    slug: "pair-programming-and-developer-experience",
    title: "Pair programming and developer experience: when two heads beat one",
    description:
      "When pair programming helps and when it doesn’t, how driving and navigating work, why it’s such a good way to learn, and what developer experience (DevEx) means for a team.",
    summary:
      "When pairing speeds a team up, when it slows it down, how mentoring fits in, and why some companies have people dedicated to developer experience.",
    date: "2026-12-01",
    kicker: "Developer experience",
    coverGlyph: "{ } { }",
    tags: ["pair-programming", "devex", "mentoring", "teamwork", "ai"],
    body: [
      {
        type: "p",
        text: "Pair programming is two developers working on the same code at the same time: one types, the other reviews and thinks ahead, and they switch often. It sounds like paying two people for one person’s work. Done at the right moments, it’s the opposite: two brains catch problems earlier, make better decisions and finish with code both of them understand.",
      },
      { type: "h2", text: "Driver and navigator" },
      {
        type: "ul",
        items: [
          "The driver has the keyboard and focuses on the line being written.",
          "The navigator watches the bigger picture: the next step, edge cases, naming, and whether the approach still makes sense.",
          "Switch roles every 20–30 minutes, or at each passing test (“ping-pong” pairing), so both people stay engaged.",
          "Remote pairing works well with a shared editor or screen sharing that lets either person take control.",
        ],
      },
      { type: "h2", text: "When pairing is worth it" },
      {
        type: "ul",
        items: [
          "Someone is stuck. A fresh pair of eyes often spots the problem in minutes, because they don’t share the same assumptions.",
          "The problem is hard or risky: checkout, payments, authentication, a tricky migration. Two people catch mistakes before they reach production.",
          "The deadline is tight and the design must be right the first time. On a storefront platform, I paired with another UI engineer to build a new product card from Figma on a tight timeline, and it shipped with very little rework.",
          "Someone is learning: a new team member, a new part of the codebase, or a new framework.",
        ],
      },
      {
        type: "p",
        text: "There’s research behind the quality gain too. In a well-known study by Alistair Cockburn and Laurie Williams, pairs spent about 15% more total effort than solo developers, but their code had about 15% fewer defects, and fewer defects saves far more time later (see Sources below).",
      },
      { type: "h2", text: "When it isn’t" },
      {
        type: "ul",
        items: [
          "Simple, well-understood tasks: small fixes, copy changes, routine updates. One person is faster.",
          "All day, every day. Pairing is intense, and people need time alone to think, research and recharge.",
          "One person drives and the other just watches. That’s a demo, not pairing.",
          "Very different paces without patience on either side. Pairing works when both people feel safe to say “wait, explain that.”",
        ],
      },
      { type: "h2", text: "Pairing as mentoring" },
      {
        type: "p",
        text: "Pairing is one of the best ways to learn, because you see how someone thinks, not just the finished code. When I lead or navigate a session, I’m usually training or mentoring: I ask questions instead of giving answers, let the other person drive, and explain why, not just what. Other times the goal is simply to get something done together, and that’s fine too. Knowing which kind of session you’re in, and saying it at the start, keeps both people’s expectations right.",
      },
      { type: "h2", text: "Pairing with AI" },
      {
        type: "p",
        text: "AI coding assistants now act like an always-available pair: they suggest code, explain errors and draft tests. They’re useful, and I build with them, but they don’t replace a human pair. An assistant doesn’t know your team’s history, won’t push back unless you ask, and can be confidently wrong. I treat AI as a fast driver and keep the navigator’s job, owning the architecture and reviewing every change, for myself.",
      },
      { type: "h2", text: "What developer experience means" },
      {
        type: "p",
        text: "Developer experience (DevEx) is how easy or hard it is for developers to do good work: how fast builds and tests run, how clear the docs are, how quickly a new person can ship their first change, and how often they’re interrupted. Researchers describe it in three parts: fast feedback loops, low cognitive load (less to keep in your head) and time for focused flow. Pair programming touches all three: instant feedback, shared understanding and fewer hours lost while stuck.",
      },
      {
        type: "p",
        text: "Some companies have people or whole teams dedicated to it, often called developer experience or platform engineering. They improve the tools every developer uses every day: CI pipelines, local setup, shared component libraries, templates and documentation. When developers spend less time fighting their tools, they spend more time building for customers.",
      },
      { type: "h2", text: "The takeaway" },
      {
        type: "p",
        text: "Pair when two minds make the work faster or better: hard problems, stuck moments, risky code and learning. Work solo when the path is clear. And treat developer experience as part of the product, because how a team works shows up in what it ships.",
      },
      { type: "h2", text: "Sources" },
      {
        type: "p",
        text: "Alistair Cockburn and Laurie Williams, “The Costs and Benefits of Pair Programming” (2000): the study behind the 15% effort and 15% fewer defects figures.",
        link: {
          href: "https://web.eecs.umich.edu/~weimerw/2018-481/readings/pairprogramming.pdf",
          label: "Read the paper (PDF)",
        },
      },
      {
        type: "p",
        text: "Abi Noda, Margaret-Anne Storey, Nicole Forsgren and Michaela Greiler, “DevEx: What Actually Drives Productivity,” ACM Queue (2023): the three parts of developer experience (feedback loops, cognitive load and flow).",
        link: { href: "https://queue.acm.org/detail.cfm?id=3595878", label: "Read the article" },
      },
    ],
  },
  {
    slug: "analytics-consent-and-respect",
    title: "Who’s counting your visit? Analytics, consent and respect",
    description:
      "How websites measure visits, clicks, bounce rate and heatmaps, why cookie banners exist, why analytics should wait for consent, and how AI chats and AI crawlers fit in.",
    summary:
      "What websites measure, why consent banners exist, the most common consent mistake, and how to respect visitors’ data, including in AI chats.",
    date: "2026-11-19",
    kicker: "Privacy and analytics",
    tags: ["analytics", "privacy", "consent", "accessibility", "ai"],
    body: [
      {
        type: "p",
        text: "Every website wants to know what visitors do: which pages they open, what they click, and where they leave. That’s analytics. Done well, it helps a business fix confusing pages and build what people actually use. Done carelessly, it tracks people who never agreed to it.",
      },
      {
        type: "figure",
        src: "/images/blog/analytics-consent.webp",
        srcLight: "/images/blog/analytics-consent-light.webp",
        width: 1600,
        height: 900,
        alt: "Diagram titled “Analytics should wait for your choice.” Left: a phone with a small consent banner at the bottom offering Accept, Reject and Choices, with Accept and Reject styled the same and the page content still visible. Middle, the common mistake: the page loads with analytics already running, the banner appears, the visitor taps Reject, but the visit was already sent. Below it, consent first: the page loads with analytics set to wait, the visitor chooses, the consent tool tells the analytics tool, and tracking starts or stays off. Right, what analytics see: visitors who allowed it (pages, clicks, scrolls, time on page), cookieless tools (anonymous totals only) and most AI crawlers, which read the page but don’t run scripts, so they usually aren’t counted.",
        caption: "A consent banner only works if the analytics tool waits for the answer.",
      },
      { type: "h2", text: "What businesses measure" },
      {
        type: "ul",
        items: [
          "Page views: which pages are opened, how often, and where visitors came from.",
          "Clicks and events: buttons pressed, forms sent, videos played, items added to a cart.",
          "Bounce rate: in Google Analytics, the share of visits that weren’t “engaged,” meaning they lasted under 10 seconds, viewed only one page and didn’t complete a key action.",
          "Heatmaps and session recordings: where people click, how far they scroll, and replays of how they moved through a page.",
        ],
      },
      { type: "h2", text: "Popular tools" },
      {
        type: "ul",
        items: [
          "Google Analytics 4 and Adobe Analytics: full traffic and marketing reports.",
          "Hotjar and Microsoft Clarity: heatmaps and session recordings.",
          "Mixpanel and Amplitude: product analytics, such as which features people use.",
          "Plausible, Fathom and Vercel Web Analytics: lighter, privacy-focused tools that count visits without building a profile of each visitor.",
        ],
      },
      { type: "h2", text: "Why almost every site has a cookie banner" },
      {
        type: "p",
        text: "In the EU and the UK, a site generally needs your consent before it stores or reads trackers on your device, such as analytics or advertising cookies. Only strictly necessary ones, like a shopping cart or sign-in, are allowed without asking. Some regulators make a narrow exception for basic audience measurement under strict conditions, but most popular analytics setups don’t qualify. In the US, rules are lighter and vary by state: they mostly require a clear notice and a way to opt out. Many companies show one banner everywhere, which is why you see them on almost every site.",
      },
      {
        type: "p",
        text: "The practical rule: analytics and marketing tags that use cookies or identify visitors should stay off until the visitor says yes.",
      },
      { type: "h2", text: "The most common mistake" },
      {
        type: "p",
        text: "Many companies add a consent tool and assume they’re done. But a banner on its own doesn’t stop anything. If the analytics script loads with the page, the visit is sent before anyone taps a button, and “Reject” changes nothing. The consent tool has to be connected to the analytics and tag systems, and those systems have to wait for its answer. With Google’s Consent Mode, that means starting with everything denied and switching it on only after the visitor agrees:",
      },
      {
        type: "code",
        caption: "Start with analytics and ads denied, and grant only what the visitor accepts",
        code: `// Runs first, before any analytics or ad tags load
gtag("consent", "default", {
  analytics_storage: "denied",
  ad_storage: "denied",
});

// Later, when the visitor taps "Accept" in the banner
gtag("consent", "update", { analytics_storage: "granted" });`,
      },
      {
        type: "p",
        text: "On the multi-brand storefronts I worked on, the consent tool (Termly) loaded first, analytics and advertising started as denied, and the tag manager fired each tag only for the categories the shopper accepted. Each brand could change its banner through the CMS without a code change.",
        link: {
          href: "/work/web-engineering?project=cookie-consent-multi-brand",
          label: "See the cookie consent case study",
        },
      },
      { type: "h2", text: "Consent should be easy, not forced" },
      {
        type: "p",
        text: "Most banners sit at the bottom of the page, and many are designed so that “Accept” is the fastest way to make them disappear. On a phone, a banner can cover half the screen. Visitors are impatient: they accept just to read, or they leave. Neither is real consent, and in Europe it isn’t legal either: France’s data regulator fined Google and Facebook in 2022 because refusing cookies took more clicks than accepting them.",
      },
      {
        type: "ul",
        items: [
          "Make “Reject” as easy to find and tap as “Accept.”",
          "Keep the banner small, especially on phones, so the content stays readable.",
          "Make it accessible: reachable with a keyboard, readable contrast, clear button labels for screen readers, and focus that doesn’t get trapped.",
          "Remember the choice, and let people change it later from a link in the footer.",
        ],
      },
      { type: "h2", text: "How this site handles it" },
      {
        type: "p",
        text: "This portfolio uses Vercel Web Analytics and Speed Insights. They don’t use cookies and only report anonymous totals, such as page views, referring sites and device types. I can’t see who you are, and there’s nothing to accept, so there’s no banner. The privacy page explains what is collected, including how résumé links are counted and where contact form messages go.",
        link: { href: "/privacy", label: "Read the privacy page" },
      },
      { type: "h2", text: "AI chats and prompts need the same care" },
      {
        type: "p",
        text: "AI features collect data too: whatever people type. In GifSpark, my AI greeting app, the support chat runs through a server, so the AI key never reaches the browser. It only answers questions about the app, keeps a short, capped message history and limits how often anyone can ask. When people describe a custom animation, the request is short and blocked if it asks for things like weapons, nudity, extra people or a changed scene. Only photos the person uploaded can be animated, and the privacy policy explains that the photo is deleted right after processing and isn’t used to train AI models.",
        link: { href: "https://gifspark.lovable.app/legal", label: "Read GifSpark’s privacy policy" },
      },
      {
        type: "p",
        text: "js-in-colors, my free JavaScript app for children aged 6 to 12, goes further: no accounts, no analytics, no cookies and no third-party scripts. Its AI helper blocks names, addresses, schools, emails and phone numbers before a question ever reaches an AI model. If a child says they’re sad or being bullied, it replies with a fixed, caring message that suggests talking to a trusted grown-up, and conversations are never stored or logged.",
        link: { href: "https://daisylaflamme.github.io/js-in-colors/", label: "Try js-in-colors" },
      },
      { type: "h2", text: "Do analytics see people, or AI?" },
      {
        type: "p",
        text: "Most analytics tools count a visit when a browser runs their script. Many AI crawlers, the bots that read pages for AI assistants and search, download the page but don’t run scripts, so they usually don’t appear in tools like Google Analytics or Vercel Web Analytics. They show up in server logs instead. Major tools also filter known bots. But some AI agents browse with a real browser, and those can look like a person. Analytics numbers are good estimates, not an exact count of humans.",
      },
      { type: "h2", text: "The takeaway" },
      {
        type: "p",
        text: "Analytics helps build better websites, and visitors’ trust is part of a better website. Ask clearly, make “no” as easy as “yes,” connect the consent tool to the analytics it controls, and collect only what you need.",
      },
    ],
  },
  {
    slug: "webflow-through-a-react-angular-developers-eyes",
    title: "Webflow through a React/Angular developer’s eyes",
    description:
      "A React and Angular developer’s notes on learning Webflow: classes, components, CMS, variables, and adapting to desktop-first breakpoints.",
    summary:
      "Observations and takeaways from moving from component-driven React and Angular codebases to Webflow’s visual layout engine.",
    date: "2026-11-15",
    kicker: "Learning",
    tags: ["webflow", "react", "angular", "css", "accessibility"],
    source: {
      label: "Learning Webflow – Adapting our design for mobile (LinkedIn Learning)",
      href: "https://www.linkedin.com/learning/learning-webflow-23115084/adapting-our-design-for-mobile",
    },
    body: [
      {
        type: "p",
        text: "I spent nearly a decade building Angular and TypeScript interfaces: shared UI libraries and configuration-driven layouts for many brands on one platform. Lately I’ve been working in React and Next.js. To learn Webflow properly, I built a blog in it. Here’s how its mental model mapped to mine, and where it didn’t.",
      },
      {
        type: "figure",
        src: "/images/blog/webflow-designer-pages.webp",
        width: 1486,
        height: 956,
        alt: "Webflow Designer showing the blog’s home page: a mint-green navigation bar (daisy.laflamme, Blog, About, Portfolio, Contact), a dark hero with the label “// frontend field notes,” the heading “Practical notes on building accessible, fast interfaces” and a “read the latest posts” button, and three post cards. The Pages panel on the left lists Home, About, Posts, Post, a Style guide page and a Blog Posts Template CMS collection page.",
        caption: "The Webflow version of the blog in the Designer, with its pages, style guide and CMS template on the left.",
      },
      { type: "h2", text: "What felt familiar" },
      {
        type: "p",
        lead: "Classes are a design system in disguise.",
        text: "A Webflow class works like a utility or BEM class. Combo classes work like modifiers: .card plus .is-featured. Name them with intent and you get a reusable system. Skip that and you end up with div-block-47.",
      },
      {
        type: "p",
        lead: "Components are components.",
        text: "Webflow Components with properties and slots feel close to React props and children, or Angular @Input() and <ng-content>. Build one once, use it everywhere, and change it in one place.",
      },
      {
        type: "p",
        lead: "The CMS is your data layer.",
        text: "A Collection works like a typed data source. A Collection List is basically .map() in React or @for in Angular, with fields bound to elements instead of passed as props or inputs.",
      },
      {
        type: "p",
        lead: "Variables are design tokens.",
        text: "Color, spacing, and type variables, with modes for light and dark, felt like the CSS custom properties and theme files I already maintain.",
      },
      { type: "h2", text: "What took adjusting" },
      {
        type: "p",
        lead: "Breakpoints cascade down, not up.",
        text: "I design mobile first. Webflow’s base breakpoint is desktop, and styles cascade down to tablet and phone, while larger breakpoints cascade up. Once I stopped fighting it and checked every element at each breakpoint, it clicked. It also made me more deliberate about what each screen size really needs.",
      },
      {
        type: "figure",
        src: "/images/blog/webflow-designer-breakpoints.webp",
        width: 1600,
        height: 743,
        alt: "Webflow Designer showing the same home page at four breakpoints side by side: desktop, tablet, mobile landscape and mobile portrait. The navigation collapses to a menu button and the three post cards stack into fewer columns as the screen narrows. The right panel shows the “Daisy Hero” component’s properties: hero heading, hero label, hero subtext, primary button text and link, and a show-button visibility toggle.",
        caption: "One page at four breakpoints, with the hero component’s editable properties on the right.",
      },
      {
        type: "p",
        lead: "No state, just interactions.",
        text: "There’s no useState, no signals, no services, no RxJS streams. Interactions handle the visual states, such as hover, scroll, and open or closed. That’s enough for marketing sites, and anything more complex is where custom code or DevLink comes in.",
      },
      {
        type: "p",
        lead: "The visual editor is the source of truth.",
        text: "In React or Angular, the code is the design. In Webflow, the canvas is. My habits still apply: semantic tags, one H1, labelled links, alt text, and checking contrast. I just set them in a panel instead of writing them in code.",
      },
      { type: "h2", text: "Same look, two design systems" },
      {
        type: "p",
        text: "The Webflow blog and this Next.js blog look alike, but their design systems live in different places. Here, the system is code: colors are CSS custom properties in one stylesheet, exposed as Tailwind classes, with a dark theme by default and a light theme behind a toggle. Fonts load through next/font, and components are React files that go through pull requests and tests. In Webflow, the same ideas live in the Designer: classes hold the styles, a style guide page shows them in one place, and the hero is a Component whose heading, label, text and button are properties anyone can edit in the side panel. Changing a color is a commit here and a few clicks there. Code gives me version history and automated checks; Webflow gives non-developers a safe way to update content without breaking the layout.",
      },
      { type: "h2", text: "Takeaway" },
      {
        type: "p",
        text: "Webflow doesn’t replace engineering thinking. It rewards it. The same principles that keep a React or Angular codebase maintainable keep a Webflow site maintainable: reusable components, consistent naming, tokens over hard-coded values, and accessibility from the start.",
      },
    ],
  },
  {
    slug: "angular-and-react-same-ui-two-runtimes",
    title: "Angular and React: the same ideas with different wiring",
    description:
      "A plain-language map between Angular and React: where the HTML and CSS live, how components and data work, how flexible each one is, and when to choose which.",
    date: "2026-06-10",
    kicker: "Angular and React",
    coverGlyph: "A ⇄ R",
    tags: ["angular", "react", "typescript", "css", "architecture"],
    body: [
      {
        type: "p",
        text: "Angular and React look different on the surface, but they solve the same problem: turn data into a screen, and update the screen when the data or the user changes something. Once you see the shared ideas, moving between them is mostly learning where each one puts things.",
      },
      { type: "h2", text: "Where the HTML lives" },
      {
        type: "p",
        text: "In Angular, the HTML is a template: usually its own .html file next to the component, or a short inline template. It looks like regular HTML with a few extras, such as @if and @for for conditions and lists, and {{ }} to show a value. In React, the HTML is JSX, written inside the component function itself. Conditions and lists are plain JavaScript: a ternary or && for “show this if,” and .map() for lists.",
      },
      {
        type: "p",
        text: "Both end up as the same HTML in the browser, so the same rules apply: real buttons and links, headings in order, labels on form fields.",
      },
      { type: "h2", text: "Where the CSS can live" },
      {
        type: "ul",
        items: [
          "Angular: each component can have its own stylesheet (CSS or SCSS), and Angular scopes it to that component by default, so a .title class in one component doesn’t leak into another. Global styles and design tokens sit in a shared stylesheet.",
          "React: there’s no built-in rule. Teams choose plain CSS files, CSS Modules (scoped class names), utility classes like Tailwind, or CSS-in-JS.",
          "Both: design tokens as CSS custom properties, SCSS, and Tailwind all work. The choice is about the team’s conventions, not the framework.",
        ],
      },
      { type: "h2", text: "Components: data in, events out" },
      {
        type: "p",
        text: "In both, a component receives data from its parent and tells the parent when the user does something. Angular calls these inputs and outputs. React calls them props, with functions passed in for events. The idea is identical: the child draws, and the parent decides.",
      },
      {
        type: "code",
        caption: "Angular: a product card with an input and an output",
        code: `@Component({
  selector: "app-product-card",
  template: \`
    <h3>{{ product().name }}</h3>
    <button type="button" (click)="add.emit(product())">Add to cart</button>
  \`,
})
export class ProductCard {
  product = input.required<Product>();
  add = output<Product>();
}`,
      },
      {
        type: "code",
        caption: "React: the same card with props",
        code: `function ProductCard({ product, onAdd }: Props) {
  return (
    <>
      <h3>{product.name}</h3>
      <button type="button" onClick={() => onAdd(product)}>Add to cart</button>
    </>
  );
}`,
      },
      { type: "h2", text: "Data and state" },
      {
        type: "p",
        text: "Angular shares data through services: a class that loads data once and hands it to any component that asks, using RxJS streams or Signals. React keeps state inside components with hooks (useState, useEffect), shares it with context, and often uses a data library such as TanStack Query to fetch, cache and refresh server data. Different tools, same goals: load it once, keep it in sync, and clean up when the screen goes away.",
      },
      { type: "h2", text: "Updating the screen" },
      {
        type: "p",
        text: "Angular checks components for changes and updates only the parts of the page that changed. Signals make that more precise. React runs the component function again when its state or props change, then updates only what’s different in the page. In both, the habit that matters is the same: replace data with new values instead of changing it in place, so the framework can tell something changed.",
      },
      { type: "h2", text: "How flexible is each one?" },
      {
        type: "ul",
        items: [
          "Angular is a full framework. Routing, forms, HTTP, dependency injection, testing and a command-line tool are included and work the same way in every Angular project. Less to decide, more consistency across teams.",
          "React is a UI library. You choose the router, data fetching, forms and styling, or pick a framework such as Next.js that makes those choices and adds server rendering. More freedom, more decisions.",
          "Both support lazy loading (download code only when a page needs it), server rendering, TypeScript, and large monorepos.",
        ],
      },
      { type: "h2", text: "When to use which" },
      {
        type: "ul",
        items: [
          "Angular fits large, long-lived apps built by several teams: dashboards, admin tools, ecommerce platforms and form-heavy flows, where shared conventions matter more than freedom.",
          "React fits when flexibility and ecosystem matter: content and marketing sites with Next.js, products that change fast, and teams that want to share skills with React Native for mobile apps.",
          "Either one: the team’s existing skills and the code already in place usually decide more than the framework’s features.",
        ],
      },
    ],
  },
  {
    slug: "frontend-of-a-cloud-app",
    title: "What the frontend actually does in a cloud app",
    description:
      "A plain-language look at how a web page talks to the services behind it, keeps people informed while it waits, and keeps their data safe.",
    date: "2026-04-13",
    kicker: "APIs and hosted services",
    tags: ["rest", "auth", "payments", "security", "ux"],
    body: [
      {
        type: "p",
        text: "When you tap “Add to cart” or “Pay now,” the page in your browser doesn’t do the work itself. It sends a short message to a server somewhere (“add this item,” “charge this card”) and waits for an answer. The frontend’s job is to ask clearly, keep you informed while it waits, show the answer well, and protect what it touches along the way.",
      },
      {
        type: "figure",
        src: "/images/blog/frontend-cloud-app.webp",
        srcLight: "/images/blog/frontend-cloud-app-light.webp",
        width: 1600,
        height: 900,
        alt: "Diagram: the page in your browser asks the server to make a greeting and shows progress steps (uploading image, generating motion, finalizing) while it waits. The server checks who you are, decides prices and payments, keeps the secret keys and talks to trusted services for sign-in (Auth0, Supabase), payments (TokenEx, Stripe) and AI. The browser holds only a short-lived token.",
        caption: "The browser asks, the server decides, and the screen keeps people informed in between.",
      },
      { type: "h2", text: "The browser asks, the server decides" },
      {
        type: "p",
        text: "On the ecommerce platform I worked on, the website never decided prices, stock, or whether a payment went through. It asked a server and displayed the reply. The same is true in GifSpark, my AI greeting app. That keeps the important decisions in one trusted place, and it means the screen shows the real answer, not a guess.",
        link: { href: "https://gifspark.lovable.app/", label: "Try GifSpark" },
      },
      { type: "h2", text: "Waiting is part of the design" },
      {
        type: "p",
        text: "Asking a server takes time: a fraction of a second for a product list, a minute or more for an AI animation. Without feedback, people wonder whether their click worked, click again, or leave. A spinner, a progress bar or a step list all say the same thing: your request is on its way and the page is waiting for an answer.",
      },
      {
        type: "p",
        text: "In GifSpark, creating a greeting shows named steps instead of a blank screen, so people can see how far along it is. If a step fails, the same panel says something went wrong instead of spinning forever.",
      },
      {
        type: "code",
        caption: "GifSpark: the steps people see while their greeting is made",
        code: `const STATUS_STEPS = [
  { key: "uploading", label: "Uploading image" },
  { key: "generating_video", label: "Generating motion" },
  { key: "finalizing", label: "Finalizing greeting" },
  { key: "ready", label: "Ready!" },
];`,
      },
      {
        type: "p",
        text: "Payments need the same care. After checkout, the payment provider confirms the purchase to the server a moment later, so the page says “Processing your purchase… your credits are being added” and checks back until the credits appear. If it takes longer than expected, it says the payment was received and the credits may take a moment, rather than leaving people to worry they were charged for nothing.",
      },
      {
        type: "p",
        text: "On my online retail dashboard, “Summarize this view” asks an AI model for a short summary. While it writes, the button turns into “stop,” the panel says “Writing…,” and if the request fails, the button becomes “retry” with a plain message. Screen readers hear the finished summary, so the update is clear to everyone, not only to people who can see the screen.",
        link: { href: ONLINE_RETAIL_PATH, label: "See the dashboard" },
      },
      {
        type: "ul",
        items: [
          "Waiting: show that something is happening, and how far along it is when you know.",
          "Success: show the result, and confirm what changed.",
          "Error: say what went wrong in plain words and offer a way to try again.",
          "Empty: when there’s nothing to show, say so instead of leaving a blank space.",
        ],
      },
      { type: "h2", text: "Secrets never ship to the browser" },
      {
        type: "p",
        text: "Anything in a web page can be viewed by anyone who opens it. So passwords, payment keys and AI service keys stay on the server. Sign-in runs through a dedicated service such as Auth0 or Supabase, and the browser only holds a short-lived pass that proves who you are. On the dashboard, the browser sends only the tab and the filters; the server works out the numbers and holds the AI key.",
      },
      { type: "h2", text: "Card numbers never touch our code" },
      {
        type: "p",
        text: "At checkout on the ecommerce platform, the card fields came from TokenEx, a secure payment service. When you typed your card number, our code never saw it. It got back a token, a stand-in that is useless to anyone else. In GifSpark, Stripe works the same way: Stripe’s checkout handles the card, and the app only learns that the purchase went through. The provider handles the sensitive part, and the site handles the experience around it.",
      },
      { type: "h2", text: "The takeaway" },
      {
        type: "p",
        text: "The cloud does the heavy lifting. The frontend is where people meet it. My job is to make that moment clear, fast and safe: keep people informed while they wait, explain what happened when something goes wrong, keep secrets off the page, and let trusted services handle what they do best.",
      },
    ],
  },
  {
    slug: "accessible-forms-tests-and-data-you-can-trust",
    title: "Accessible forms: the rules, the tests, and where your data goes",
    description:
      "A plain-language guide to accessibility terms (a11y, WCAG 2.2 AA, Section 508, ADA), what makes a form easy for everyone, how cypress-axe tests it, and what happens to what you type.",
    date: "2026-11-05",
    kicker: "Accessibility",
    tags: ["accessibility", "wcag", "forms", "testing", "privacy"],
    body: [
      {
        type: "p",
        text: "Forms are where a website asks you for something: your name, your email, your card. If a form is hard to use, some people can’t finish it at all. And once you press “Send,” it’s fair to ask where your information goes. This note covers both.",
      },
      {
        type: "figure",
        src: "/images/blog/accessible-forms.webp",
        srcLight: "/images/blog/accessible-forms-light.webp",
        width: 1600,
        height: 900,
        alt: "Diagram of what happens when you press send. 1, the form: an Email field with a visible label, an error message in words (“Enter an email like name@example.com”) and a focused send button; every field has a label, errors are not shown by color alone, and it works with a keyboard and screen reader. The message travels over encrypted HTTPS to 2, the server, which checks again: required fields, a real-looking email, length limits, a spam trap and making any code in the text harmless. Only if it passes, it goes to 3, an email service that delivers it to the site owner’s inbox; on this site it is not saved in a database. A strip at the bottom explains the rules: a11y is short for accessibility, WCAG 2.2 AA is the usual target checklist, Section 508 covers US federal websites, and the ADA is a US civil rights law.",
        caption: "A form that everyone can use, checked again on the server, and delivered to one inbox.",
      },
      { type: "h2", text: "The words, in plain English" },
      {
        type: "ul",
        items: [
          "a11y: short for “accessibility” (an a, 11 letters, then a y). It means people with disabilities can use a site: with a screen reader, a keyboard only, zoomed in, or with low vision or color blindness.",
          "WCAG: the Web Content Accessibility Guidelines from the W3C, the group that sets web standards. It’s a checklist of testable rules, in three levels: A (basic), AA and AAA (strictest).",
          "WCAG 2.2 AA: the current version (2.2) at the middle level (AA), the one most organizations aim for. Examples: text has enough contrast, everything works with a keyboard, you can see where the focus is, and buttons are big enough to tap.",
          "Section 508: a US law that requires federal agencies’ websites and software to be accessible. It uses WCAG 2.0 AA as its standard.",
          "ADA: the Americans with Disabilities Act, a US civil rights law. Courts have applied it to websites, and a Justice Department rule names WCAG 2.1 AA for state and local government sites.",
        ],
      },
      {
        type: "p",
        text: "That’s a summary, not legal advice. For everyday building, the practical target is WCAG 2.2 AA.",
      },
      { type: "h2", text: "What makes a form easy for everyone" },
      {
        type: "p",
        text: "A visible label on every field, errors written in words (not just a red border), and an error that’s connected to its field so a screen reader announces it. This is the email field from my contact form, simplified:",
      },
      {
        type: "code",
        caption: "A label, an error in words, and the link between them",
        code: `<label htmlFor="email">Email</label>
<input
  id="email"
  type="email"
  aria-invalid={hasError}
  aria-describedby={hasError ? "email-error" : undefined}
/>
{hasError && (
  <p id="email-error" role="alert">
    Enter an email like name@example.com
  </p>
)}`,
      },
      {
        type: "p",
        text: "htmlFor ties the label to the field, so tapping the word “Email” focuses the box. aria-invalid tells assistive technology the value is wrong. aria-describedby points to the message, and role=\"alert\" reads it out as soon as it appears.",
      },
      { type: "h2", text: "Testing it automatically: cypress-axe" },
      {
        type: "p",
        text: "Cypress is a tool that opens a real browser and clicks through a site like a person would. axe is an accessibility checker. cypress-axe joins them, so every test run also checks the page for problems such as missing labels or low contrast, and the build fails if it finds a serious one. I use it in js-in-colors, a free app that teaches JavaScript through colors.",
        link: { href: "https://daisylaflamme.github.io/js-in-colors/", label: "Try js-in-colors" },
      },
      {
        type: "code",
        caption: "cypress-axe: open the page, then fail on serious accessibility problems",
        code: `cy.visit("/lesson/variables/");
cy.injectAxe();
cy.checkA11y(undefined, { includedImpacts: ["critical", "serious"] });`,
      },
      {
        type: "p",
        text: "Automated checks catch many common problems, but not all of them. A person still needs to try the page with a keyboard and a screen reader.",
      },
      { type: "h2", text: "Where your form data goes" },
      {
        type: "p",
        text: "Here’s what happens with the contact form on this site. Your message travels encrypted (HTTPS). The server checks it again, because anything sent from a browser can be faked: required fields, a real-looking email, length limits, and a hidden spam-trap field that only bots fill in. It makes any code in the text harmless, then an email service delivers it to my inbox, with your email as the reply address. It isn’t saved in a database on this site.",
        link: { href: "/contact", label: "See the contact form" },
      },
      {
        type: "p",
        text: "Other sites may do much more with the same form: save it to a database, add you to a mailing list, or send it to a sales system. That’s allowed, but they should tell you in a privacy policy.",
      },
      { type: "h2", text: "Can you assume a form is safe?" },
      {
        type: "p",
        text: "Not automatically. A few quick checks help:",
      },
      {
        type: "ul",
        items: [
          "The address starts with https:// and the browser shows no warning.",
          "You know who runs the site, and it has a privacy policy that says what happens to your data.",
          "It only asks for what it needs. A contact form doesn’t need your birthday or your card.",
          "Card details are typed into the payment provider’s secure fields, not a plain text box.",
          "When in doubt, share less, or contact the company another way.",
        ],
      },
    ],
  },
];

/** Every note, newest first. */
export const blogPosts: readonly BlogPost[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function blogPath(slug: string): string {
  return `/blog/${slug}`;
}

/** True for an https:// link to another site (it opens in a new tab); site paths start with "/". */
export function isExternal(href: string): boolean {
  return href.startsWith("https://");
}

/** The card image: the figure named by coverSrc, else the first figure; undefined when the post has none. */
export function postCover(post: BlogPost): BlogCover | undefined {
  const figures = post.body.filter(
    (block): block is Extract<BlogBlock, { type: "figure" }> => block.type === "figure",
  );
  const figure = post.coverSrc ? figures.find((f) => f.src === post.coverSrc) : figures[0];
  if (!figure) return undefined;
  const { src, srcLight, alt, width, height } = figure;
  return srcLight ? { src, srcLight, alt, width, height } : { src, alt, width, height };
}

export function blogCard(post: BlogPost): BlogCard {
  const cover = postCover(post);
  return {
    slug: post.slug,
    href: blogPath(post.slug),
    title: post.title,
    kicker: post.kicker,
    date: post.date,
    dateLabel: formatPostDate(post.date),
    summary: post.summary ?? post.description,
    ...(cover ? { cover } : {}),
    ...(post.coverGlyph ? { coverGlyph: post.coverGlyph } : {}),
  };
}

/** Topics for the index filter: each kicker once, A to Z, with its post count. */
export function blogTopics(posts: readonly BlogPost[] = blogPosts): { topic: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) counts.set(post.kicker, (counts.get(post.kicker) ?? 0) + 1);
  return [...counts]
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => a.topic.localeCompare(b.topic));
}

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** "November 17, 2026": one format for the index and the post pages. */
export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/**
 * Anchor ids for a post's h2 blocks, keyed by block index. Ids are slugs of the heading text,
 * never empty ("section" when the text has no letters or digits) and unique within the post
 * (a repeat gets "-2", "-3"…).
 */
export function headingIds(blocks: readonly BlogBlock[]): Map<number, string> {
  const ids = new Map<number, string>();
  const used = new Set<string>();
  blocks.forEach((block, index) => {
    if (block.type !== "h2") return;
    const base =
      block.text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    ids.set(index, id);
  });
  return ids;
}
