import type { TechnologyStackData } from "@/data/technologies";

export const site = {
  name: "Carter Steinhoff",
  shortName: "CS",
  defaultUrl: "https://cartersteinhoff.co",
  role: "Product designer & full-stack developer",
  seoTitle: "Web Designer & Developer in Phoenix",
  location: "Phoenix, Arizona",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "cartersteinhoff@gmail.com",
  upworkUrl: "https://www.upwork.com/freelancers/cartersteinhoff",
  linkedinUrl: "https://www.linkedin.com/in/cartersteinhoff",
  description:
    "Carter Steinhoff is a Phoenix product designer and full-stack developer who builds websites, custom WordPress and CMS platforms, Next.js web apps, and AI automation.",
  socialImageAlt: "Carter Steinhoff, Phoenix product designer and full-stack developer",
};

/**
 * Verified Upwork standing, transcribed from the public profile at
 * site.upworkUrl. Every figure here must match that page — nothing is
 * rounded, estimated, or inferred. The profile is the source of truth,
 * so re-check these when `asOf` starts looking old and update both
 * together.
 *
 * Testimonials are excerpts. Upwork truncates feedback for logged-out
 * visitors, so each quote is the complete opening sentence of a longer
 * review rather than an abridged version of the whole thing. Clients are
 * attributed by project type rather than name.
 */
export const upwork = {
  asOf: "January 2027",
  jobSuccess: "100%",
  badge: "Top Rated",
  rating: "4.9",
  reviewCount: 28,
  totalJobs: 37,
  totalHours: 600,
  profileScreenshot: {
    src: "/images/upwork-profile-card-2027-01.webp",
    width: 992,
    height: 669,
    alt: "Carter S.'s public Upwork profile card showing a verified badge, 100% job success, Top Rated status, a 4.9 rating from 28 reviews, 37 jobs, and 600 hours.",
  },
  stats: [
    { label: "Job success", value: "100%" },
    { label: "Rating", value: "4.9 / 5" },
    { label: "Reviews", value: "28" },
    { label: "Hours", value: "600" },
  ],
  testimonials: [
    {
      quote: "Working with Carter has been one of the best decisions we've made for BrandLift.",
      context: "Platform maintenance & model validation",
      date: "June 2026",
    },
    {
      quote: "Carter has become my go-to for any website and CMS troubleshooting.",
      context: "WordPress & Elementor troubleshooting",
      date: "May 2026",
    },
  ],
} as const;

function normalizeSiteUrl(value: string) {
  const url =
    value.startsWith("http://") || value.startsWith("https://")
      ? new URL(value)
      : new URL(`https://${value}`);

  return url.origin;
}

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  }

  if (process.env.VERCEL_URL) {
    return normalizeSiteUrl(process.env.VERCEL_URL);
  }

  return site.defaultUrl;
}

export function getAbsoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

export type ProjectArchitecture = {
  readonly headline: string;
  readonly summary: string;
  readonly items: readonly {
    readonly label: string;
    readonly value: string;
  }[];
};

export type ProjectProofSelection = readonly [number, number];

export type ProjectResponsiveProof = {
  readonly headline: string;
  readonly summary: string;
  readonly screens: readonly {
    readonly image: string;
    readonly alt: string;
    readonly title: string;
    readonly caption: string;
    readonly width: number;
    readonly height: number;
  }[];
};

/**
 * The reasoning behind a build — the one thing screenshots can't carry.
 * `title` states the decision; `body` gives the constraint that forced it
 * and what it bought, rather than restating the feature.
 *
 * Optional on purpose. An entry belongs here only when the reasoning is
 * genuinely recoverable from the work; a plausible rationale invented
 * afterwards is worse than no section at all.
 */
export type ProjectDecision = {
  /** Anchor, for a decision another page links to. */
  readonly id?: string;
  readonly title: string;
  readonly body: string;
};

/**
 * The editorial arc of a case study. The headline states the project's
 * distinctive thesis; the overview names the product, audience, and ownership;
 * and the detail introduces the decisive constraint. The three chapters then
 * move through situation, constraint, and response without repeating the build
 * inventory, architecture, status, or screenshot captions.
 */
export type ProjectStory = readonly [
  {
    readonly id?: string;
    readonly label: string;
    readonly title: string;
    readonly body: string;
  },
  {
    readonly id?: string;
    readonly label: string;
    readonly title: string;
    readonly body: string;
  },
  {
    readonly id?: string;
    readonly label: string;
    readonly title: string;
    readonly body: string;
  },
];

export const portfolioProjects = [
  {
    number: "01",
    slug: "retailboss",
    year: "2026",
    title: "RetailBoss",
    url: "https://retailboss.co/",
    domain: "retailboss.co",
    platform: "WordPress · Custom plugins",
    shortPlatform: "WordPress · Custom plugins",
    externalLabel: "Live site",
    status: "Live",
    statusDetail: "Live and in production",
    summary: "An editorial and intelligence platform powered by custom WordPress systems.",
    seoTitle: "Custom WordPress Newsroom: RetailBoss",
    seoDescription:
      "RetailBoss case study: a custom WordPress publishing platform with purpose-built plugins for editorial, research, jobs, events, and brands.",
    description:
      "I designed and developed RetailBoss in WordPress, including its editorial experience, custom plugins, brand and research tools, jobs, events, and the systems supporting publication.",
    services: ["Web design", "WordPress", "Custom plugins", "Platform systems"],
    image: "/images/retailboss-project-v2.webp",
    imageAlt:
      "RetailBoss homepage with a retail stock tracker, The Daily Brief, a featured Guerlain story, and a Retail Intelligence panel",
    caseStudy: {
      role: "Design, development & platform systems",
      system: "WordPress · Custom plugins · Editorial backend",
      headline: "One newsroom for fast-moving stories and durable retail intelligence.",
      overview:
        "I designed and built RetailBoss as a custom WordPress platform for daily publishing and structured destinations for brands, research, jobs, and events. The public experience and editorial tools had to support both without turning each new format into a separate product.",
      detail:
        "The defining challenge was content structure: fast-moving articles and durable intelligence need different fields, filters, archives, and editorial workflows.",
      story: [
        {
          label: "Publishing model",
          title: "News and intelligence do not behave like the same content.",
          body: "Stories move through a chronological newsroom. Brand profiles, jobs, events, rankings, and reports remain useful as structured records. RetailBoss needed both publishing models without forcing durable information into article templates.",
        },
        {
          label: "Product expansion",
          title: "Every new destination adds structure without adding another CMS.",
          body: "Each content product needs focused fields, archives, and discovery paths. Shared navigation and backend conventions keep the publication recognizable as reports, reader accounts, and market data join the same WordPress environment.",
        },
        {
          label: "Response",
          title: "Custom tools make recurring editorial work reusable.",
          body: "I built the public templates and custom plugins behind the jobs board, event directory, brand records, research, and rankings, so each format has a defined workflow instead of a single page.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "A publishing stack shaped around the newsroom.",
        summary:
          "WordPress is the editorial core; custom PHP, JavaScript, and CSS support the platform-specific workflows and interface.",
        groups: [
          {
            label: "Publishing system",
            technologies: [
              { id: "wordpress", role: "Editorial CMS and reusable content model" },
              { id: "php", role: "Custom theme, plugins, and backend workflows" },
            ],
          },
          {
            label: "Experience & delivery",
            technologies: [
              { id: "javascript", role: "Search, filtering, and progressive interactions" },
              { id: "css", role: "Responsive editorial and intelligence layouts" },
              { id: "apache", role: "Production web delivery for the WordPress application" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "End-to-end platform design and WordPress development",
        "Custom plugins for platform-specific editorial and operational workflows",
        "Backend content systems for brands, research, jobs, and events",
        "Responsive frontend, technical SEO, deployment, and production stewardship",
      ],
      statusCopy:
        "Live in production; these screens were captured from the public site in December 2026.",
      architecture: {
        headline: "A custom WordPress publishing architecture.",
        summary:
          "The public editorial experience and its backend tools live in one custom WordPress platform, extended with purpose-built plugins for the work RetailBoss actually needs to do.",
        items: [
          {
            label: "Experience",
            value: "Responsive WordPress frontend and reusable editorial templates",
          },
          {
            label: "Application layer",
            value: "Purpose-built WordPress plugins for publishing and platform workflows",
          },
          {
            label: "Content system",
            value: "Structured backend models for stories, brands, research, jobs, and events",
          },
          {
            label: "Operations",
            value: "Technical SEO, deployment, integrations, and production stewardship",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [2, 5] satisfies ProjectProofSelection,
      responsiveProof: {
        headline: "Built for full-width reading and inspection on smaller screens.",
        summary:
          "Current mobile captures show the editorial front page, events calendar, and ranking filters adapting without collapsing the interface into thumbnails.",
        screens: [
          {
            image: "/images/retailboss-home-mobile-v2.webp",
            title: "Editorial front page",
            caption: "The stock tracker, navigation, and lead story stack into one column.",
            alt: "RetailBoss mobile homepage with a stock tracker, navigation, subscription banner, and featured Guerlain story",
            width: 1082,
            height: 2202,
          },
          {
            image: "/images/retailboss-events-mobile-v2.webp",
            title: "Events calendar",
            caption: "Upcoming and past events split into two full-width tabs.",
            alt: "RetailBoss mobile events page with the calendar heading, description, and upcoming and past event tabs",
            width: 1082,
            height: 2202,
          },
          {
            image: "/images/retailboss-rankings-mobile-v2.webp",
            title: "Ranking filters",
            caption: "Search and filters become touch-sized controls before the ranking entries.",
            alt: "RetailBoss mobile rankings page with navigation, search, topic, year, and metric filters above a ranking entry",
            width: 1082,
            height: 2202,
          },
        ],
      } satisfies ProjectResponsiveProof,
      screens: [
        {
          image: "/images/retailboss-project-v2.webp",
          title: "Editorial homepage",
          caption:
            "The Daily Brief, lead story, and Retail Intelligence panel share the opening view.",
          alt: "RetailBoss homepage with The Daily Brief beside a featured Guerlain story and a Retail Intelligence panel",
        },
        {
          image: "/images/retailboss-jobs-v2.webp",
          title: "Retail jobs",
          caption: "Readers filter open roles by brand, location, workplace, and employment type.",
          alt: "RetailBoss Retail Jobs page with search filters above featured employers including Chanel and Dior",
        },
        {
          image: "/images/retailboss-events-v2.webp",
          title: "Industry events",
          caption:
            "A structured calendar turns conferences, trade shows, and industry gatherings into a useful planning tool.",
          alt: "RetailBoss Upcoming Retail Events calendar with filters above pop-ups from Ralph Lauren, Chanel, and Guerlain",
        },
        {
          image: "/images/retailboss-reports-v2.webp",
          title: "Reports library",
          caption:
            "Report types and visual covers extend the newsroom into long-form market intelligence.",
          alt: "RetailBoss reports library with report-type tabs above Pantone, Dior, and Chanel color reports",
        },
        {
          image: "/images/retailboss-brands-v2.webp",
          title: "Brand directory",
          caption:
            "An alphabetized directory gives structured brand records a direct discovery path.",
          alt: "RetailBoss All brands directory with search, type, sector, and country filters, alphabet navigation, and brand entries",
        },
        {
          image: "/images/retailboss-rankings-v2.webp",
          title: "All rankings",
          caption:
            "Filters and equal-format entries turn recurring market data into a browsable intelligence product.",
          alt: "RetailBoss All rankings page with topic, year, and metric filters above four ranking cards",
        },
      ],
    },
  },
  {
    number: "02",
    slug: "footwear-magazine",
    year: "2026",
    title: "Footwear Magazine",
    url: "https://footwearmagazine.com/",
    domain: "footwearmagazine.com",
    platform: "Next.js · Neon Postgres · Vercel",
    shortPlatform: "Next.js · Neon",
    externalLabel: "Live site",
    status: "Live",
    statusDetail: "Live and in production",
    summary: "A footwear newsroom with a release calendar, brand directory, and sizing tools.",
    seoTitle: "Next.js News Site: Footwear Magazine",
    seoDescription:
      "Footwear Magazine case study: a Next.js and Neon Postgres publication with a release calendar, brand directory, size converters, and on-demand publishing.",
    description:
      "I designed and developed Footwear Magazine in Next.js, moving the publication off WordPress and building its Postgres publishing system, release calendar, brand directory, video hub, and shoe-size tools.",
    services: ["Web design", "Next.js", "Publishing systems", "Technical SEO"],
    image: "/images/footwear-magazine-project.webp",
    imageAlt:
      "Footwear Magazine homepage with a black masthead, red news ticker, featured Reebok sneaker story, and a grid of the latest stories",
    caseStudy: {
      role: "Design, full-stack development & publishing systems",
      system: "Next.js 16 · React 19 · Neon Postgres · Vercel Blob",
      headline: "A footwear newsroom where every story also feeds a reference.",
      overview:
        "I designed and built Footwear Magazine as a Next.js publication for daily news, reviews, and campaign films, alongside tools readers return to: a release calendar, a brand directory, and shoe-size converters. The work included moving the existing publication off WordPress.",
      detail:
        "The challenge was keeping a large archive fast and correct while the newsroom publishes daily. One new story can change the homepage, a brand profile, search, and the feeds without a deployment.",
      story: [
        {
          label: "Readers",
          title: "Some readers want the news. Others want an answer.",
          body: "A visitor may arrive for today’s story, a launch date in their market, everything on one brand, or a size conversion. The site gives each question its own destination and links them back to the reporting.",
        },
        {
          id: "migration",
          label: "Migration",
          title: "The archive had to move without losing its addresses.",
          body: "Years of WordPress articles moved into structured Postgres records. Legacy routes are mapped to their new destinations and checked by script, so established links keep reaching the right story.",
        },
        {
          label: "Publishing",
          title: "Editors publish stories without waiting for deployments.",
          body: "Drafts, revisions, and published stories live in the database. Publishing refreshes the affected pages directly, which keeps the public site prerendered while the newsroom works at its own pace.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "A publishing stack without an off-the-shelf CMS.",
        summary:
          "Next.js renders the publication from Postgres, Vercel stores and delivers its media, and typed validation sits between editorial data and every public page.",
        groups: [
          {
            label: "Experience",
            technologies: [
              { id: "nextjs", role: "Prerendered stories, archives, and reader tools" },
              { id: "react", role: "Server-first editorial components" },
              { id: "typescript", role: "Typed article, release, and brand models" },
              { id: "tailwind", role: "Responsive editorial design system" },
            ],
          },
          {
            label: "Publishing & delivery",
            technologies: [
              { id: "neon", role: "Managed PostgreSQL for stories, revisions, and releases" },
              { id: "vercel", role: "Hosting, media storage, and scheduled refreshes" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Responsive editorial design and Next.js development",
        "WordPress migration, legacy redirects, and technical SEO",
        "Postgres publishing system with drafts, revisions, and on-demand page refreshes",
        "Release calendar, brand directory, and shoe-size converters",
      ],
      statusCopy:
        "Live in production; these screens were captured from the public site in December 2026.",
      decisions: [
        {
          title: "Pages rebuild when a story changes, not on a timer",
          body: "Short timers rebuilt pages that had not changed. Each publish now queues a refresh for the affected story and lists, with a daily pass as the safety net.",
        },
        {
          title: "A release date is never inferred",
          body: "Exact days, release windows, and unannounced dates are stored separately. A launch is marked confirmed only with an exact day, and an article’s publication date never stands in for one.",
        },
        {
          title: "Brand pages assemble themselves",
          body: "A new story joins a brand profile when its tag or title matches a reviewed name or alias. Ambiguous names such as On follow stricter rules, and excerpts are ignored to avoid passing mentions.",
        },
        {
          id: "writer-drafts",
          title: "Writers can draft. Editors publish.",
          body: "Writers can save drafts from their own AI apps through a private connection. It reaches only their own work and cannot publish, so an editor still decides what goes live.",
        },
      ] satisfies readonly ProjectDecision[],
      architecture: {
        headline: "One database behind every public page.",
        summary:
          "Articles and releases are validated on the server, rendered ahead of time, and refreshed when the newsroom publishes, so readers and editors work from the same records.",
        items: [
          {
            label: "Experience",
            value: "Next.js App Router with prerendered stories, archives, and tools",
          },
          {
            label: "Content",
            value: "Revisioned articles and a separate release calendar in Neon Postgres",
          },
          {
            label: "Publishing",
            value: "A database refresh queue that updates affected pages after each publish",
          },
          {
            label: "Media & delivery",
            value: "Vercel Blob images, optimized delivery, feeds, and sitemaps",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [1, 2] satisfies ProjectProofSelection,
      responsiveProof: {
        headline: "Reading and reference both work one-handed.",
        summary:
          "Current mobile captures show the front page, release filters, and size converter with full-width controls and readable type.",
        screens: [
          {
            image: "/images/footwear-magazine-home-mobile.webp",
            title: "Front page",
            caption: "The lead story keeps its image, headline, and summary in the first view.",
            alt: "Footwear Magazine mobile homepage with a featured Reebok sneaker story below the navigation",
            width: 780,
            height: 1588,
          },
          {
            image: "/images/footwear-magazine-releases-mobile.webp",
            title: "Release filters",
            caption: "Brand, market, and month filters sit directly above the calendar.",
            alt: "Footwear Magazine mobile release calendar with search, brand, market, and month filters above the first release",
            width: 780,
            height: 1588,
          },
          {
            image: "/images/footwear-magazine-size-converter-mobile.webp",
            title: "Size converter",
            caption: "The answer appears directly under the control, above the full chart.",
            alt: "Footwear Magazine mobile Nike size converter showing men's US 9 converted to women's US 10.5 above a conversion table",
            width: 780,
            height: 1588,
          },
        ],
      } satisfies ProjectResponsiveProof,
      screens: [
        {
          image: "/images/footwear-magazine-project.webp",
          title: "Front page",
          caption: "A five-story lead slider sits beside a running column of the latest coverage.",
          alt: "Footwear Magazine homepage with a featured Reebok sneaker story beside four recent stories",
        },
        {
          image: "/images/footwear-magazine-releases.webp",
          title: "Release calendar",
          caption: "Launches are filtered by brand, market, and month, each with its source.",
          alt: "Footwear Magazine release calendar with filters above confirmed January 2027 sneaker releases",
        },
        {
          image: "/images/footwear-magazine-brand.webp",
          title: "Brand profile",
          caption: "Collaborations, releases, and coverage gather on one page for each brand.",
          alt: "Footwear Magazine Nike profile with a row of collaborators including LEGO, Hyperice, and Palace",
        },
        {
          image: "/images/footwear-magazine-videos.webp",
          title: "Campaign films",
          caption: "Official brand films play alongside the stories that cover them.",
          alt: "Footwear Magazine videos page with a featured Vans skate film and a list of more campaign films",
        },
        {
          image: "/images/footwear-magazine-size-converter.webp",
          title: "Size converter",
          caption: "A direct answer comes first, followed by the complete conversion chart.",
          alt: "Footwear Magazine Nike men's to women's size converter with a result and conversion table",
        },
        {
          image: "/images/footwear-magazine-article.webp",
          title: "Article",
          caption: "A narrow reading column gives the headline, summary, and photography room.",
          alt: "Footwear Magazine article about a KEEN, mita, and Herringbone shoe with headline, summary, and lead photograph",
        },
      ],
    },
  },
  {
    number: "03",
    slug: "pay-it-forward-card-shows",
    year: "2026",
    title: "Pay It Forward Card Shows",
    url: "https://www.payitforwardcardshows.com/",
    domain: "payitforwardcardshows.com",
    platform: "Next.js · Vercel",
    shortPlatform: "Next.js · Vercel",
    externalLabel: "Live site",
    status: "Live",
    statusDetail: "Live and in production",
    summary:
      "A community event platform with a custom CMS and serverless backend for shows and dealers.",
    seoTitle: "Event Website: Pay It Forward Card Shows",
    seoDescription:
      "Pay It Forward Card Shows case study: a Next.js event platform for show discovery, dealer information, and table reservations.",
    description:
      "I designed and developed Pay It Forward Card Shows as a Next.js platform, with a custom CMS, Vercel Serverless Functions, and Neon Postgres supporting shows, dealer workflows, reservations, and community content.",
    services: ["Web design", "Next.js", "Custom CMS", "Serverless backend"],
    image: "/images/pay-it-forward-project.webp",
    imageAlt:
      "Pay It Forward Card Shows homepage featuring trading-card artwork and upcoming show links",
    caseStudy: {
      role: "Design, full-stack development & CMS",
      system: "Next.js · Vercel Functions · Neon",
      headline: "One event platform for collectors, dealers, and show operations.",
      overview:
        "I designed and built the public Next.js experience, custom CMS, serverless actions, and Neon data layer behind show discovery, venue details, dealer guidance, table reservations, and community content.",
      detail:
        "Each show appears across public pages and operational workflows. Dates, venues, reservation paths, email, and structured data have to stay aligned while collectors and dealers receive different routes through the same event.",
      story: [
        {
          label: "Audiences",
          title: "One show begins with two different questions.",
          body: "Collectors need to know when to arrive, where to go, and what to expect. Dealers need table options, operating guidance, and a reservation path. The site serves both journeys without separating them from the event they share.",
        },
        {
          label: "Event data",
          title: "A date change is an operational change, not a copy edit.",
          body: "Show records drive the homepage, upcoming-show archive, dealer paths, email, and JSON-LD. A shared date model keeps same-day events, daylight-saving offsets, and public Eastern Time labels consistent across those surfaces.",
        },
        {
          label: "Reliability",
          title: "Persistence and delivery need separate failure boundaries.",
          body: "Serverless workflows confirm a reservation in the database before attempting transactional email. A delivery problem is logged separately, so saved data is not presented to the visitor as a failed submission.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "A full-stack event platform in one deployable system.",
        summary:
          "The public experience, custom administration, event data, and communication workflows share a typed Next.js codebase and managed serverless infrastructure.",
        groups: [
          {
            label: "Experience",
            technologies: [
              { id: "nextjs", role: "Public site, custom CMS, and server routes" },
              { id: "react", role: "Show, dealer, and community interfaces" },
              { id: "typescript", role: "Typed content and application contracts" },
              { id: "tailwind", role: "Responsive visual system" },
            ],
          },
          {
            label: "Data & operations",
            technologies: [
              { id: "drizzle", role: "Typed schema and queries for the custom CMS" },
              { id: "neon", role: "Managed serverless PostgreSQL" },
              { id: "resend", role: "Transactional form and account email" },
              { id: "vercel", role: "Application and serverless deployment" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Responsive visual direction and frontend development",
        "Custom CMS for shows, venues, dealer guidance, and community content",
        "Vercel Serverless Functions for backend and reservation workflows",
        "Neon Postgres data layer and Vercel deployment",
      ],
      statusCopy:
        "Available in production today; the live experience reflects the system shown throughout this case study.",
      decisions: [
        {
          title: "A saved form is a success, even if the email fails",
          body: "A completed database write no longer becomes an apparent failure when email delivery fails. Persistence is confirmed first; delivery is attempted separately and logged if it fails.",
        },
        {
          title: "Every event time is one timezone, in one place",
          body: "Homepage, archive, and JSON-LD now use one America/New_York date utility. Same-day events and DST offsets resolve consistently, and public copy labels times as ET.",
        },
        {
          title: "Reset links expire when the password changes",
          body: "Reset tokens are tied to the current password hash, so changing the password immediately invalidates older links without another table or expiry system.",
        },
        {
          title: "User text is escaped before it reaches email HTML",
          body: "Public form values are escaped before entering email HTML, including subjects and link attributes. Login and recovery rate limits use durable storage rather than a process-local map.",
        },
      ] satisfies readonly ProjectDecision[],
      architecture: {
        headline: "A custom event stack from page to database.",
        summary:
          "The Next.js experience is backed by a purpose-built CMS and serverless application layer, keeping event content and operational workflows in one deployable system.",
        items: [
          {
            label: "Frontend",
            value: "Next.js experience deployed through Vercel",
          },
          {
            label: "Content",
            value: "Custom CMS for shows, venues, dealers, and community information",
          },
          {
            label: "Backend",
            value: "Vercel Serverless Functions for application and reservation workflows",
          },
          {
            label: "Database",
            value: "Neon Postgres",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [1, 2] satisfies ProjectProofSelection,
      screens: [
        {
          image: "/images/pay-it-forward-project.webp",
          title: "Show-first homepage",
          caption:
            "The next event and the strongest visitor actions stay visible from the first screen.",
          alt: "Pay It Forward Card Shows homepage with event navigation and trading-card artwork",
        },
        {
          image: "/images/pay-it-forward-shows.webp",
          title: "Upcoming shows",
          caption:
            "Dates, venue details, and show information are organized around the next visit.",
          alt: "Pay It Forward Card Shows upcoming shows page",
        },
        {
          image: "/images/pay-it-forward-dealers.webp",
          title: "Dealer information",
          caption:
            "Practical guidance and reservation paths give dealers a clear way to participate.",
          alt: "Pay It Forward Card Shows dealer information and table reservation page",
        },
        {
          image: "/images/pay-it-forward-about.webp",
          title: "Community story",
          caption:
            "The organization’s purpose and pay-it-forward mission have a dedicated place in the experience.",
          alt: "Pay It Forward Card Shows about page describing its community mission",
        },
        {
          image: "/images/pay-it-forward-contact.webp",
          title: "Contact",
          caption:
            "A direct contact path separates general questions from the structured dealer workflow.",
          alt: "Pay It Forward Card Shows contact page with message form and organization contact details",
        },
        {
          image: "/images/pay-it-forward-ebook.webp",
          title: "Collector guide",
          caption:
            "A focused guide signup extends the community content beyond event dates and logistics.",
          alt: "Pay It Forward Card Shows free ebook page with guide cover and signup form",
        },
      ],
    },
  },
  {
    number: "04",
    slug: "validated-web-studio",
    year: "2026",
    title: "Validated Web Studio",
    url: "https://validatedwebstudio.com/",
    domain: "validatedwebstudio.com",
    platform: "Next.js · React · Vercel",
    shortPlatform: "Next.js · Vercel",
    externalLabel: "Live site",
    status: "Live",
    statusDetail: "Live and in production",
    summary: "The website for the life sciences web studio where I am a partner.",
    seoTitle: "Agency Website: Validated Web Studio",
    seoDescription:
      "Validated Web Studio case study: the Next.js website of a small agency for regulated life science companies, where Carter Steinhoff is a partner.",
    description:
      "Validated Web Studio is the agency where I am a partner. Kevin Lopez, its co-founder, led the website build. I reworked the contact and team pages, put together the homepage overview of what the studio makes, and built the interactive 3D product shelf.",
    services: ["Web design", "Next.js", "Interactive 3D", "Agency partner"],
    image: "/images/validated-web-studio-project.webp",
    imageAlt:
      "Validated Web Studio homepage headed Websites for regulated life science operations, above a product website demonstration with three dye ampules",
    caseStudy: {
      role: "Partner, design & front-end development",
      system: "Next.js · React · Tailwind CSS · Vercel",
      headline: "An agency website for clients who check every fact.",
      overview:
        "Validated Web Studio builds websites for regulated life science companies. I am a partner there. Kevin Lopez led the build of the studio’s own site, and I worked on several of its main sections with him.",
      detail:
        "The site has to explain careful, review-heavy work to manufacturers, labs, and distributors without reading like a compliance manual.",
      story: [
        {
          label: "Audience",
          title: "Visitors need to see the work, not just read about it.",
          body: "The studio makes websites, mobile apps, content systems, and 3D. I put together the homepage section that shows each one as a small working screen, so a visitor can tell what they would get.",
        },
        {
          label: "Inquiry",
          title: "A first message should be easy to write.",
          body: "I reworked the contact page around a short project brief. Visitors can tick what applies or just write a message, and the page explains what happens after they send it.",
        },
        {
          label: "Demonstration",
          title: "A product shelf you can turn by hand.",
          body: "I built an interactive 3D shelf of ten products for a fictional dye maker. Visitors pick a vial, ampule, or bottle, turn it, and read its label from every side.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "Pages built ahead of time, with one small server task.",
        summary:
          "Next.js renders the pages at build time and Vercel serves them. The contact form is the one part that runs on request.",
        groups: [
          {
            label: "Experience",
            technologies: [
              { id: "nextjs", role: "Pages rendered at build time" },
              { id: "react", role: "Interface components and interactive demonstrations" },
              { id: "tailwind", role: "Shared visual system" },
              { id: "typescript", role: "Typed content and components" },
            ],
          },
          {
            label: "Delivery",
            technologies: [
              { id: "vercel", role: "Hosting and the contact form function" },
              { id: "resend", role: "Contact form email" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Homepage section showing the studio’s websites, apps, content systems, and 3D",
        "Contact page with a project brief, next steps, and a confirmation screen",
        "Interactive 3D product shelf for a fictional dye maker",
        "Team page layout, navigation menus, and legal page improvements",
      ],
      statusCopy:
        "The site is live at validatedwebstudio.com. Kevin Lopez leads its development and I continue to contribute as a partner.",
      architecture: {
        headline: "A fast public site with very little running behind it.",
        summary:
          "Pages are prepared in advance, so the only work done per visit is sending a contact message.",
        items: [
          { label: "Experience", value: "Next.js pages with interactive product demonstrations" },
          { label: "Content", value: "Typed content files kept apart from the page layouts" },
          { label: "Contact", value: "One Vercel Function that sends messages through Resend" },
          { label: "Delivery", value: "Production hosting on Vercel" },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [1, 3] satisfies ProjectProofSelection,
      screens: [
        {
          image: "/images/validated-web-studio-project.webp",
          title: "Homepage",
          caption:
            "The opening states who the studio works for and shows a product site in motion.",
          alt: "Validated Web Studio homepage with a headline about regulated life science operations above a product website demonstration",
        },
        {
          image: "/images/validated-web-studio-platforms.webp",
          title: "What the studio builds",
          caption: "Each service appears as a small screen a visitor can recognize at a glance.",
          alt: "Validated Web Studio More than websites section with panels for websites, mobile apps, content systems, integrations, and 3D",
        },
        {
          image: "/images/validated-web-studio-contact.webp",
          title: "Project brief",
          caption: "The contact page offers simple choices beside an open message field.",
          alt: "Validated Web Studio contact page headed Tell us about your site beside a project brief form",
        },
        {
          image: "/images/validated-web-studio-3d-shelf.webp",
          title: "3D product shelf",
          caption: "Ten modelled products for a fictional company can be picked, turned, and read.",
          alt: "Interactive 3D product shelf showing a labelled blue vial and ampule beside a list of ten fictional products",
        },
        {
          image: "/images/validated-web-studio-team.webp",
          title: "Team",
          caption: "The people behind the studio are introduced by role and experience.",
          alt: "Validated Web Studio team section with profiles of Kevin Lopez, John Lopez, Carter Steinhoff, and Gregg Miller",
        },
        {
          image: "/images/validated-web-studio-work.webp",
          title: "Work",
          caption: "Client work leads, with demonstrations labelled separately.",
          alt: "Validated Web Studio Work page featuring the Provepharm USA case study on desktop and phone screens",
        },
      ],
    },
  },
  {
    number: "05",
    slug: "anne-newgarden",
    year: "2026",
    title: "Anne Newgarden",
    url: "https://annenewgarden.vercel.app/",
    domain: "annenewgarden.vercel.app",
    platform: "Next.js 16 · Static export · Vercel",
    shortPlatform: "Next.js · Static",
    externalLabel: "View redesign",
    status: "Redesign preview",
    statusDetail:
      "The redesign is deployed on Vercel; the original WordPress site remains on annenewgarden.com",
    summary: "A legacy author site rebuilt as a static-first editorial platform.",
    seoTitle: "Author Website Redesign: Anne Newgarden",
    seoDescription:
      "Anne Newgarden case study: an author website redesigned and rebuilt with Next.js, React, TypeScript, static editorial content, and Vercel.",
    description:
      "I redesigned and rebuilt Anne Newgarden’s author site, migrating books, essays, news, events, and resources into a versioned Next.js experience with a clearer editorial hierarchy and a static-first delivery model.",
    services: ["Product design", "Next.js", "Content migration", "Static architecture"],
    image: "/images/anne-newgarden-project.webp",
    imageAlt:
      "Rebuilt Anne Newgarden homepage with an editorial lavender hero, large author name, portrait, book and Soul Salon actions, and simplified navigation",
    caseStudy: {
      role: "Product design, content migration & development",
      system: "Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Vercel",
      headline: "A long-running author archive reorganized around the work readers need now.",
      overview:
        "Anne Newgarden’s WordPress site held books, essays, appearances, Soul Salon material, news, events, and resources without a clear path through them. I redesigned the information architecture and visual system, then migrated the reviewed content into a version-controlled Next.js site.",
      detail:
        "The central challenge was editorial: make current work easy to find while preserving years of published material, familiar URLs, and the distinction between verified source material and unresolved claims.",
      story: [
        {
          label: "Archive",
          title: "Readers needed a clearer way into years of work.",
          body: "Readers arriving for a book, current event, Soul Salon, or practitioner resource met many years of material at once. The site needed a clearer front door without treating older work as disposable.",
        },
        {
          label: "Integrity",
          title: "A redesign could not rewrite the record.",
          body: "Books, essays, events, and health-related accounts had to stay faithful to reviewed sources. Familiar paths and search value mattered; inactive features could not return as empty controls.",
        },
        {
          label: "Rebuild",
          title: "Organize the archive first, then simplify the system.",
          body: "I grouped the archive around current work, books, writing, events, and the directory, then gave each collection a clearer destination while preserving legacy paths into the new structure.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "A static publishing stack with one deliberate exception.",
        summary:
          "Next.js turns version-controlled editorial content into a complete static site; Vercel delivers it, while the contact path alone uses a server-side email service.",
        groups: [
          {
            label: "Editorial experience",
            technologies: [
              { id: "nextjs", role: "Static App Router pages and metadata" },
              { id: "react", role: "Reusable editorial components" },
              { id: "typescript", role: "Typed books, articles, events, and directory data" },
              { id: "tailwind", role: "Responsive visual and typography system" },
            ],
          },
          {
            label: "Delivery",
            technologies: [
              { id: "vercel", role: "Static hosting, redirects, and deployment" },
              { id: "resend", role: "Server-side delivery for the contact exception" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Editorial product direction, information architecture, and responsive visual system",
        "Migration of books, long-form articles, news, events, and directory content",
        "Next.js App Router architecture with version-controlled static publishing",
        "Metadata, structured data, legacy redirects, accessibility testing, and Vercel delivery",
      ],
      statusCopy:
        "The redesigned experience is publicly available on Vercel while annenewgarden.com continues to serve the original WordPress site pending domain cutover.",
      decisions: [
        {
          title: "Authentic source material stays distinct from generated art",
          body: "Portraits, book covers, and documentary images use reviewed source material. A disclosed paper-sculpture motif appears only where no authentic image exists, including site-level share cards, and never depicts a named person or reported event as evidence.",
        },
        {
          title: "Conflicting sources stayed conflicted",
          body: "Conflicting source claims remained unresolved rather than being averaged into false certainty. Personal and health-related accounts stay attributed to the speaker.",
        },
        {
          title: "Static by default, with one authorized exception",
          body: "The inactive newsletter was removed rather than reproduced as a false control. Contact remains the single server-side path and reports success only after the delivery service accepts the message.",
        },
      ] satisfies readonly ProjectDecision[],
      comparison: {
        headline: "Same body of work. A clearer way into it.",
        summary:
          "The redesign replaces a dense, theme-led WordPress homepage with a deliberate editorial hierarchy for the author, books, writing archive, and Soul Salon. Drag the divider to compare the same opening viewport.",
        before: {
          image: "/images/anne-newgarden-before.webp",
          label: "Before · WordPress",
          alt: "Original Anne Newgarden WordPress homepage with a purple masthead, book promotion, Soul Salon panel, and multi-column layout",
          url: "https://annenewgarden.com/",
          technology: "Apache · WordPress · Theme and plugin stack",
        },
        after: {
          image: "/images/anne-newgarden-project.webp",
          label: "After · Next.js",
          alt: "Rebuilt Anne Newgarden homepage with an editorial lavender hero, large author name, portrait, book and Soul Salon actions, and simplified navigation",
          url: "https://annenewgarden.vercel.app/",
          technology: "Next.js 16 · React 19 · Static Vercel export",
        },
      },
      architecture: {
        headline: "A static editorial system with no runtime CMS.",
        summary:
          "The rebuild turns migrated publishing content into pre-generated pages, keeping the public experience fast, portable, and easy to reason about while preserving the depth of the archive.",
        items: [
          {
            label: "Experience",
            value: "Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4",
          },
          {
            label: "Publishing",
            value: "Version-controlled books, blog, news, events, and directory content",
          },
          {
            label: "Delivery",
            value: "Static Vercel export with metadata, sitemap, robots, redirects, and headers",
          },
          {
            label: "Quality",
            value: "Biome, Vitest, Playwright, and Axe accessibility checks",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [1, 4] satisfies ProjectProofSelection,
      screens: [
        {
          image: "/images/anne-newgarden-project.webp",
          title: "Editorial homepage",
          caption:
            "A simplified opening frame gives Anne’s voice, portrait, books, and Soul Salon a clear hierarchy.",
          alt: "Anne Newgarden redesign homepage with author portrait, editorial headline, and book and Soul Salon actions",
        },
        {
          image: "/images/anne-newgarden-books.webp",
          title: "Books",
          caption:
            "A visual books destination separates the catalog from the author story and gives each title room to lead.",
          alt: "Anne Newgarden books page with an editorial headline and two book covers",
        },
        {
          image: "/images/anne-newgarden-directory.webp",
          title: "Resource directory",
          caption:
            "Migrated recommendations become a concise, scannable directory instead of another long-form page.",
          alt: "Anne Newgarden directory page listing practitioners, specialties, and websites in a structured table",
        },
        {
          image: "/images/anne-newgarden-soul-salon.webp",
          title: "Soul Salon",
          caption:
            "The recurring gathering receives its own focused story, invitation, and visual identity.",
          alt: "Anne Newgarden Soul Salon page with an editorial introduction and online gathering artwork",
        },
        {
          image: "/images/anne-newgarden-about.webp",
          title: "Author story",
          caption:
            "A quieter biography page connects Anne’s curiosity, writing, and lived experience.",
          alt: "Anne Newgarden About page headed A writer led by curiosity with author photograph and biographical sections",
        },
        {
          image: "/images/anne-newgarden-blog.webp",
          title: "Writing archive",
          caption:
            "The migrated journal receives an editorial index with a direct path into long-form entries.",
          alt: "Anne Newgarden Blog page headed Notes from an unfinished conversation with featured article imagery",
        },
      ],
    },
  },
  {
    number: "06",
    slug: "local-city-places",
    year: "2026",
    title: "Local City Places",
    url: "https://www.localcityplaces.com/",
    domain: "localcityplaces.com",
    platform: "Next.js · Neon Postgres · Vercel",
    shortPlatform: "Next.js · Neon",
    externalLabel: "Live site",
    status: "Live",
    statusDetail: "Live and in production",
    summary: "A national platform for local businesses, city stories, and community membership.",
    seoTitle: "Business Directory: Local City Places",
    seoDescription:
      "Local City Places case study: one Next.js and Postgres platform serving local business directories, merchant pages, city stories, and memberships across the US.",
    description:
      "I designed and built Local City Places as a multi-state platform: city directories, free merchant pages, local stories, memberships, and the workspaces behind them, all served by one Next.js application.",
    services: ["Product design", "Full-stack development", "Multi-site architecture", "Custom CMS"],
    image: "/images/local-city-places-project-v2.webp",
    imageAlt:
      "Local City Places homepage headed LOCAL Starts Here with city marketplace selectors beside two people sharing coffee",
    caseStudy: {
      role: "Product design & full-stack development",
      system: "Next.js 16 · Drizzle · Neon Postgres · Vercel Blob",
      headline: "One application that still feels local in every state.",
      overview:
        "Local City Places helps residents find independent businesses and gives each business a free page. I designed and built the platform behind its city directories, merchant and member workspaces, local stories, and monthly sweepstakes, then carried it from separate state sites to one national address.",
      detail:
        "The hard part was growth. Every new state multiplied deployments, databases, and domains, while residents still needed to see only their own city and state.",
      story: [
        {
          label: "Audience",
          title: "Residents, merchants, and staff share the same city.",
          body: "Residents look for a nearby business or story. Merchants claim and manage a page. Staff review listings, articles, and agreements. Each group needs its own workspace, but all of them act on the same local records.",
        },
        {
          label: "Growth",
          title: "Every new state was becoming another website.",
          body: "The first states each had a project, a domain, and in some cases a database. One change meant building the same code several times, and administrators had to work across separate systems.",
        },
        {
          label: "Consolidation",
          title: "Combine the systems without losing the local addresses.",
          body: "I moved the network to one build and one database, then brought every state under the national domain. Each former state address redirects permanently to its matching page.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "One typed stack for the whole network.",
        summary:
          "Public directories, merchant and member workspaces, and administration run in one Next.js application over a shared PostgreSQL model.",
        groups: [
          {
            label: "Experience",
            technologies: [
              { id: "nextjs", role: "National, state, and city pages plus private workspaces" },
              { id: "react", role: "Resident, merchant, member, and admin interfaces" },
              { id: "typescript", role: "Typed contracts across UI, actions, and data" },
              { id: "tailwind", role: "Responsive product design system" },
            ],
          },
          {
            label: "Data & delivery",
            technologies: [
              { id: "drizzle", role: "Schema, reviewed migrations, and typed queries" },
              { id: "neon", role: "Managed PostgreSQL shared by every state" },
              { id: "vercel", role: "Hosting, media storage, and scheduled jobs" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Product design and full-stack development of the original directory and workspaces",
        "Consolidation of separate state sites into one build, database, and domain",
        "Membership, sweepstakes, and local-story publishing systems",
        "Permanent redirects, per-state caching, and reviewed database migrations",
      ],
      statusCopy:
        "Live in production, where I continue to build it with the rest of the team. These public screens were captured in December 2026.",
      decisions: [
        {
          title: "A new state is configuration, not a deployment",
          body: "Each state once built the same code in its own project. One build now serves the whole network and picks the state from the address, so a fix reaches every state at once.",
        },
        {
          title: "Every cached read names its state",
          body: "Public data is cached per state, and the state is a required input rather than a global setting. That keeps one state’s listings from appearing on another state’s pages.",
        },
        {
          title: "Old state addresses still work",
          body: "Moving to one domain could have broken links in search results, emails, and print. Each former state domain redirects permanently, path included, to the same page on the national site.",
        },
        {
          title: "The database enforces the daily entry",
          body: "Sweepstakes members get one entry per local day in their state’s time zone. Postgres enforces the limit as well as the application, so simultaneous requests cannot create a second entry.",
        },
      ] satisfies readonly ProjectDecision[],
      architecture: {
        headline: "One build, one database, every state.",
        summary:
          "The address selects the state, the state scopes the data, and every public page and private workspace draws on the same records.",
        items: [
          {
            label: "Experience",
            value: "National, state, city, and merchant pages in one Next.js App Router project",
          },
          {
            label: "Workspaces",
            value: "Role-based merchant, member, and admin areas with passwordless sign-in",
          },
          {
            label: "Data",
            value: "Drizzle over one Neon Postgres database, scoped by state",
          },
          {
            label: "Operations",
            value: "Listing and story review, service agreements, email, and Vercel delivery",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [1, 2] satisfies ProjectProofSelection,
      screens: [
        {
          image: "/images/local-city-places-project-v2.webp",
          title: "National homepage",
          caption: "Visitors choose a metro and city before anything else.",
          alt: "Local City Places homepage with metro and city selectors, a photograph of two people at a cafe, and a live activity bar",
        },
        {
          image: "/images/local-city-places-marketplace.webp",
          title: "City marketplace",
          caption:
            "Search, categories, business listings, and local stories share one page per city.",
          alt: "Mesa City Marketplace with an illustrated map, business search, category list, and local business listings",
        },
        {
          image: "/images/local-city-places-merchant-v2.webp",
          title: "Merchant page",
          caption: "Location, hours, and contact details give a small business its own page.",
          alt: "Merchant page for Elmer's Tacos in Chandler with a storefront photograph, map, address, and opening hours",
        },
        {
          image: "/images/local-city-places-states.webp",
          title: "Explore by state",
          caption: "State cards lead from the national site into metros and communities.",
          alt: "Explore LOCAL by State section with illustrated cards for Arizona, California, Colorado, and Florida",
        },
        {
          image: "/images/local-city-places-living.webp",
          title: "City LIVING",
          caption: "Local stories are reviewed before they publish and are organized by city.",
          alt: "City LIVING Arizona page with three illustrated Casa Grande stories about dining, family life, and the community",
        },
        {
          image: "/images/local-city-places-citywin.webp",
          title: "CITYWIN sweepstakes",
          caption:
            "Each state holds a monthly drawing, with rules and eligibility stated up front.",
          alt: "CITYWIN page offering a choice of a 1,000 dollar shop local gift card or 500 dollars cash",
        },
        {
          image: "/images/local-city-places-marketlock-v2.webp",
          title: "MarketLOCK360",
          caption: "The paid program offers one merchant exclusivity in a city and category.",
          alt: "MarketLOCK360 page headed Get DISCOVERED. Get CHOSEN. beside a photograph of a busy shopping street",
        },
        {
          image: "/images/local-city-places-signup.webp",
          title: "Merchant signup",
          caption: "Signup starts with location, so a business joins the right city.",
          alt: "Merchant signup page asking for the metro and city where a business is located",
        },
      ],
    },
  },
  {
    number: "07",
    slug: "cartersteinhoff",
    year: "2026",
    title: "Carter Steinhoff",
    url: "https://cartersteinhoff.co/",
    domain: "cartersteinhoff.co",
    platform: "Next.js · TypeScript · Tailwind CSS",
    shortPlatform: "Next.js · Tailwind",
    externalLabel: "Live site",
    status: "Live",
    statusDetail: "Live and in production",
    summary: "An independent studio site built to the standard of the work inside it.",
    seoTitle: "How I Built This Next.js Portfolio",
    seoDescription:
      "How Carter Steinhoff designed and built this portfolio with Next.js 16, React 19, and Tailwind CSS, tested with Playwright and hosted on Vercel.",
    description:
      "I designed and built this statically generated Next.js portfolio around shared project data, build-time social cards, and a small contact endpoint.",
    services: ["Product design", "Next.js", "Design systems", "Static architecture"],
    image: "/images/cartersteinhoff-home-v2.webp",
    imageAlt:
      "Carter Steinhoff homepage with a large headline beside a desert drive-in screen showing the Pay It Forward Card Shows website",
    caseStudy: {
      role: "Design, development & writing",
      system: "Next.js 16 · React 19 · TypeScript 7 · Tailwind CSS 4 · Biome · Playwright · Vercel",
      headline: "A portfolio that exposes both the work and the decisions behind it.",
      overview:
        "The site has to present a broad practice across design, full-stack development, WordPress, and automation without reading like a résumé or hiding behind surface polish. I built an editorial system where each case pairs the finished interface with its constraints and reasoning.",
      detail:
        "The design challenge is credibility: keep the identity unmistakable, let current screenshots lead, and make a sparse visual language support the evidence instead of competing with it.",
      story: [
        {
          label: "Proof",
          title: "The portfolio itself is part of the evidence.",
          body: "Prospective clients experience the typography, pacing, imagery, accessibility, and performance as evidence of the same skills the case studies describe. The site therefore has to act as proof, not merely as a wrapper around it.",
        },
        {
          label: "Range",
          title: "Different kinds of work still need one point of view.",
          body: "The projects differ in audience, operating model, and technical depth. One editorial structure had to make those differences legible without giving every project a different template or reducing all of them to thumbnails.",
        },
        {
          label: "Editorial system",
          title: "Give every case the same evidence hierarchy.",
          body: "A shared case structure lets readers compare context, constraints, decisions, architecture, and screens across very different projects. That consistency makes the work easier to judge without erasing what makes each project distinct.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "A static-first studio stack with very little running live.",
        summary:
          "Next.js and React generate the editorial site, Tailwind and shared tokens hold the visual system together, and Vercel runs the contact boundary without adding a database or CMS.",
        groups: [
          {
            label: "Experience",
            technologies: [
              { id: "nextjs", role: "App Router pages, metadata, and static case-study routes" },
              {
                id: "react",
                role: "Server-first component model with small interactive pieces",
              },
              { id: "typescript", role: "Typed project data and route contracts" },
              { id: "tailwind", role: "Fluid type tokens and responsive layout utilities" },
            ],
          },
          {
            label: "Delivery",
            technologies: [
              { id: "vercel", role: "Static pages, image optimization, and contact function" },
              { id: "resend", role: "Server-only contact delivery" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Product direction, editorial writing, and the full responsive visual system",
        "Data-driven App Router case studies and static route generation",
        "A shared fluid type scale as Tailwind v4 theme tokens, consumed by utilities and CSS Modules alike",
        "Build-time social cards, structured data, and production browser checks across desktop and mobile",
      ],
      statusCopy:
        "Live in production; the site you are reading is the system shown throughout this case study.",
      decisions: [
        {
          title: "The everyday type scale is shared",
          body: "Body text, labels, and most standard headings draw on one set of Tailwind theme tokens, available to utilities and CSS Modules. The homepage and case studies set their own larger headings.",
        },
        {
          title: "Very little runs on request",
          body: "Every page is built ahead of time. On request, the server checks whether a visitor wants a web page or plain text, writes the plain-text version for AI tools, and sends contact messages.",
        },
        {
          title: "Tests assert on structure, not on screenshots",
          body: "Playwright checks document hierarchy, links, image priority, reduced motion, project ordering, and overflow. Those contracts catch drift without coupling tests to pixels.",
        },
        {
          title: "The case studies say why, or say nothing",
          body: "Screenshots show what a thing does; prose explains why it is built that way. The Decisions section is optional because a plausible rationale reconstructed after the fact is worth less than an honest gap.",
        },
      ] satisfies readonly ProjectDecision[],
      architecture: {
        headline: "A build-time site with few moving parts.",
        summary:
          "The pages, the social cards, and the type scale are all resolved before a visitor arrives. Little runs on request: a format check, plain-text versions for AI tools, and the contact form. In the browser, only the components that genuinely need state run.",
        items: [
          {
            label: "Experience",
            value:
              "Next.js 16 App Router and React 19 Server Components, with client components only where needed",
          },
          {
            label: "Design system",
            value:
              "Tailwind CSS v4 theme tokens for a fluid type scale, with CSS Modules per route",
          },
          {
            label: "Build output",
            value: "Static prerendering for every route plus build-time OpenGraph cards",
          },
          {
            label: "Quality gates",
            value: "TypeScript 7, Biome, and Playwright checks on desktop and mobile",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [1, 3] satisfies ProjectProofSelection,
      screens: [
        {
          image: "/images/cartersteinhoff-home-v2.webp",
          width: 1440,
          height: 900,
          title: "Homepage",
          caption:
            "Real projects take turns on a desert drive-in screen. Visitors can pause it, and it stays still for anyone who prefers reduced motion.",
          alt: "Homepage hero with a large serif headline, a small portrait, and a contact button beside a desert drive-in screen showing the Pay It Forward Card Shows website",
        },
        {
          image: "/images/cartersteinhoff-gallery-v2.webp",
          width: 1440,
          height: 900,
          title: "The work gallery",
          caption:
            "Each project sits in browser chrome with its real domain, then links into a case study with a separate path to the live site.",
          alt: "Portfolio index showing project cards in browser chrome, each with a screenshot, title, platform, year, and one line of summary",
        },
        {
          image: "/images/cartersteinhoff-decisions.webp",
          width: 1440,
          height: 900,
          title: "Decisions",
          caption:
            "The section this whole site exists to carry: the reasoning behind a build, in short paragraphs rather than a bulleted feature list.",
          alt: "Pay It Forward Card Shows case study Decisions section with four numbered entries side by side",
        },
        {
          image: "/images/cartersteinhoff-services-v2.webp",
          width: 1440,
          height: 900,
          title: "Services",
          caption: "What I actually do, stated without the padding that usually surrounds it.",
          alt: "Services page with the heading Choose the help you need beside a list of six services, each with a one-line summary",
        },
        {
          image: "/images/cartersteinhoff-about-v2.webp",
          width: 1440,
          height: 900,
          title: "About",
          caption:
            "The career story as dated chapters, from a COBOL internship on a mainframe to an independent studio in Phoenix.",
          alt: "About page with the heading From mainframes to modern products above the first dated chapter, American Express, 2015",
        },
        {
          image: "/images/cartersteinhoff-contact-v2.webp",
          width: 1440,
          height: 900,
          title: "Contact",
          caption:
            "A short project brief, with email, LinkedIn, and Upwork beside it for anyone who would rather skip the form.",
          alt: "Carter Steinhoff contact page with project brief fields beside the heading Bring me the hard part",
        },
      ],
    },
  },
  {
    number: "08",
    slug: "provepharm",
    year: "2024",
    title: "Provepharm",
    url: "https://provepharm.vercel.app/",
    domain: "provepharm.vercel.app",
    platform: "Next.js · Faust.js · Headless WordPress",
    shortPlatform: "Next.js · Faust",
    externalLabel: "View archive",
    status: "Archived",
    statusDetail: "Archived reference deployment; no longer the company’s current website",
    summary: "A pharmaceutical microsite built on a headless WordPress publishing stack.",
    seoTitle: "Headless WordPress for Pharma: Provepharm",
    seoDescription:
      "Provepharm case study: a Next.js and Faust.js pharmaceutical microsite powered by headless WordPress on WP Engine.",
    description:
      "I built Provepharm’s former microsite with Next.js and Faust.js, backed by headless WordPress on WP Engine. The archived Vercel deployment remains available as an implementation reference.",
    services: ["Web development", "Next.js", "Faust.js", "Headless WordPress"],
    image: "/images/provepharm-project.webp",
    imageAlt:
      "Provepharm microsite homepage with a surgical scene and pharmaceutical company message",
    caseStudy: {
      role: "Microsite development & headless CMS integration",
      system: "Next.js/Vercel · Faust.js · WordPress/WP Engine",
      headline: "A focused pharmaceutical microsite with publishing kept behind the scenes.",
      overview:
        "I built Provepharm’s former microsite as a Next.js frontend for company, product, news, press-release, and event content, while the editorial team continued managing structured records in WordPress.",
      detail:
        "Faust.js and GraphQL connected the Vercel frontend to WordPress on WP Engine. The deployment shown here is an archived implementation reference, not Provepharm’s current website.",
      story: [
        {
          label: "Brief",
          title: "Corporate publishing and product detail shared one public experience.",
          body: "The microsite combined mission, history, pharmaceutical products, press releases, news, and events. Reusable page patterns kept those formats related while allowing product pages to carry deeper information and required safety content.",
        },
        {
          label: "Publishing",
          title: "Editors kept WordPress; visitors received a focused frontend.",
          body: "Company, product, and newsroom records remained in WordPress on WP Engine, preserving a familiar publishing environment while keeping the public presentation independent from the CMS.",
        },
        {
          label: "Frontend",
          title: "Treat the CMS as infrastructure, not the interface.",
          body: "Faust.js and GraphQL delivered structured records to Next.js on Vercel. Shared views shaped product, company, press, and event content into one visual system across the separately deployed frontend.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "A decoupled stack from WordPress to Vercel.",
        summary:
          "Faust.js and GraphQL bridged a managed WordPress backend to a separately deployed Next.js frontend.",
        groups: [
          {
            label: "Frontend",
            technologies: [
              { id: "nextjs", role: "Customer-facing microsite and generated content routes" },
              { id: "react", role: "Reusable corporate, product, and archive views" },
              { id: "vercel", role: "Frontend build and historical reference deployment" },
            ],
          },
          {
            label: "Publishing",
            technologies: [
              { id: "wordpress", role: "Editorial source for company and product content" },
              { id: "graphql", role: "Faust.js content bridge and query layer" },
              { id: "wpengine", role: "Managed hosting for the headless WordPress backend" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Next.js microsite development and Vercel deployment",
        "Faust.js integration between the frontend and headless WordPress",
        "WordPress editorial backend hosted on WP Engine",
        "Reusable views for corporate, product, news, press-release, and event content",
      ],
      statusCopy: "This is an archived implementation, not Provepharm’s current website.",
      architecture: {
        headline: "A decoupled frontend and publishing architecture.",
        summary:
          "The customer-facing Next.js application and the WordPress editorial system ran on purpose-built platforms, with Faust.js joining them into one publishing experience.",
        items: [
          {
            label: "Frontend",
            value: "Next.js application hosted on Vercel",
          },
          {
            label: "Headless bridge",
            value: "Faust.js connecting the frontend to WordPress content",
          },
          {
            label: "CMS",
            value: "Headless WordPress hosted on WP Engine",
          },
          {
            label: "Content",
            value: "Company pages, products, news, press releases, and events",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [2, 4] satisfies ProjectProofSelection,
      screens: [
        {
          image: "/images/provepharm-project.webp",
          title: "Corporate homepage",
          caption:
            "A focused opening statement established the company’s therapeutic and diagnostic mission.",
          alt: "Provepharm microsite homepage with a surgical scene and pharmaceutical company message",
        },
        {
          image: "/images/provepharm-products.webp",
          title: "Product catalog",
          caption:
            "Structured product content gave visitors a clear path into detailed pharmaceutical information.",
          alt: "Provepharm product catalog listing injectable pharmaceutical products",
        },
        {
          image: "/images/provepharm-bludigo.webp",
          title: "Bludigo product page",
          caption:
            "The product experience balanced brand imagery, product information, and required safety content.",
          alt: "Provepharm Bludigo product page with packaging, ampule, and safety information",
        },
        {
          image: "/images/provepharm-press-releases.webp",
          title: "Press releases",
          caption:
            "WordPress-managed announcements flowed into a focused archive on the decoupled frontend.",
          alt: "Provepharm press releases archive with a Bludigo FDA approval announcement",
        },
        {
          image: "/images/provepharm-about.webp",
          title: "Company story",
          caption:
            "Mission and company-history content used the same headless publishing model as the product catalog.",
          alt: "Archived Provepharm About page with surgical imagery and the message Connecting healthcare providers with patients to improve lives",
        },
        {
          image: "/images/provepharm-events.webp",
          title: "Events archive",
          caption:
            "Reusable event records extended the WordPress-fed editorial system beyond news.",
          alt: "Archived Provepharm Events page listing healthcare conferences and annual meetings",
        },
      ],
    },
  },
  {
    number: "09",
    slug: "anne-ross",
    year: "2024",
    title: "Anne Ross Creative",
    url: "https://anneross.com/",
    domain: "anneross.com",
    platform: "WordPress · Elementor · Hello theme",
    shortPlatform: "WordPress · Elementor",
    externalLabel: "Live site",
    status: "Live",
    statusDetail: "Live and in production",
    summary: "An image-first portfolio for a prop, set, and interior stylist.",
    seoTitle: "WordPress Portfolio: Anne Ross Creative",
    seoDescription:
      "Anne Ross Creative case study: a WordPress and Elementor portfolio redesigned around responsive galleries for prop, set, interior, lifestyle, and still-life work.",
    description:
      "I redesigned and rebuilt Anne Ross Creative as an image-first WordPress portfolio, replacing the former theme-led gallery with a restrained Elementor system for her prop, set, interior, lifestyle, and still-life work.",
    services: ["Web design", "WordPress", "Elementor", "Content architecture"],
    image: "/images/anne-ross-project.webp",
    imageAlt:
      "Anne Ross Creative homepage with fixed sage navigation beside a three-column gallery of styled interiors, bedding, and tabletop photography",
    caseStudy: {
      role: "Web design & WordPress development",
      system: "WordPress · Elementor · Hello theme",
      headline: "A quieter portfolio that lets the work establish the range.",
      overview:
        "I redesigned and rebuilt Anne Ross Creative around immediate access to Home & Garden, Lifestyle, Still Life, Sets, and Motion, with photography leading each route.",
      detail:
        "The design problem was navigation: five disciplines, plus biography, clients, and contact, had to stay findable without shrinking the photography into thumbnails or surrounding it with theme chrome.",
      story: [
        {
          label: "Audience",
          title: "Visitors often arrive looking for one kind of styling.",
          body: "The opening gallery establishes Anne’s range immediately, while named disciplines lead visitors toward relevant work. Biography and client information stay available without taking priority over the images.",
        },
        {
          label: "Content model",
          title: "Different media need a consistent frame, not identical layouts.",
          body: "Photography uses responsive masonry; Motion uses a dedicated video grid. Navigation and typography remain steady so Home & Garden, Lifestyle, Still Life, Sets, and Motion feel connected without being forced into the same display.",
        },
        {
          label: "Redesign",
          title: "Replace the portfolio theme with a quieter system.",
          body: "The rebuild moves from ePix and Visual Composer to Hello and Elementor, preserving WordPress management while reducing interface chrome and giving every gallery a reusable structure across desktop and mobile.",
        },
      ] satisfies ProjectStory,
      technologyStack: {
        headline: "A lightweight WordPress system built around visual work.",
        summary:
          "WordPress manages the galleries; Elementor and Hello provide the page system; Cloudflare supports delivery.",
        groups: [
          {
            label: "Publishing & delivery",
            technologies: [
              { id: "wordpress", role: "Portfolio content and page management" },
              { id: "php", role: "Theme and WordPress runtime" },
              { id: "cloudflare", role: "Edge proxy and cached asset delivery" },
            ],
          },
          {
            label: "Experience",
            technologies: [
              { id: "elementor", role: "Reusable gallery, motion, and information pages" },
              { id: "css", role: "Responsive masonry, navigation, and visual restraint" },
              { id: "javascript", role: "Menu and gallery interaction" },
            ],
          },
        ],
      } satisfies TechnologyStackData,
      contributions: [
        "Visual direction and responsive portfolio design",
        "WordPress and Elementor implementation with reusable gallery pages",
        "Content organization across Home & Garden, Lifestyle, Still Life, Sets, and Motion",
        "Responsive navigation plus dedicated bio, client-list, and contact paths",
      ],
      statusCopy:
        "The redesigned portfolio is live on anneross.com, with current work organized across focused visual galleries.",
      comparison: {
        headline: "From a theme-led gallery to a quieter frame.",
        summary:
          "The redesign replaces the former ePix portfolio shell with a restrained visual system, clearer disciplines, responsive navigation, and more direct paths to Anne’s biography, clients, and contact details.",
        before: {
          image: "/images/anne-ross-before.webp",
          label: "Before · ePix",
          alt: "Archived Anne Ross portfolio with a gray navigation rail, pale blue typography, and monochrome catalog gallery",
          url: "https://web.archive.org/web/20230320194455/https://anneross.com/",
          technology: "WordPress · ePix · Visual Composer",
        },
        after: {
          image: "/images/anne-ross-project.webp",
          label: "After · Elementor",
          alt: "Current Anne Ross Creative portfolio with a sage navigation rail and full-color masonry gallery of interiors and styled environments",
          url: "https://anneross.com/",
          technology: "WordPress · Elementor · Hello",
        },
      },
      architecture: {
        headline: "A WordPress portfolio organized around the work.",
        summary:
          "The site pairs a lightweight page system with visual category archives, keeping navigation steady while each discipline gets its own evolving gallery.",
        items: [
          {
            label: "Experience",
            value: "Responsive three-column galleries with persistent desktop navigation",
          },
          {
            label: "Publishing",
            value: "Elementor page system on the lightweight Hello theme",
          },
          {
            label: "Content",
            value: "Home & Garden, Lifestyle, Still Life, Sets, Motion, bio, clients, and contact",
          },
          {
            label: "Delivery",
            value: "Production WordPress site with Cloudflare edge caching",
          },
        ],
      } satisfies ProjectArchitecture,
      proofScreenIndexes: [1, 4] satisfies ProjectProofSelection,
      screens: [
        {
          image: "/images/anne-ross-project.webp",
          title: "Home & Garden",
          caption:
            "The portfolio opens directly on the work while a fixed desktop rail keeps every discipline close.",
          alt: "Anne Ross Creative Home and Garden gallery with styled interiors, bedrooms, linens, and tabletop scenes",
        },
        {
          image: "/images/anne-ross-lifestyle.webp",
          title: "Lifestyle",
          caption:
            "A dedicated gallery carries the same visual rhythm across fashion, food, home, and location work.",
          alt: "Anne Ross Creative Lifestyle gallery with colorful editorial photographs of models, flowers, food, and home scenes",
        },
        {
          image: "/images/anne-ross-still-life.webp",
          title: "Still Life",
          caption:
            "Product and tabletop compositions get a focused archive without changing the browsing model.",
          alt: "Anne Ross Creative Still Life gallery with styled products, apparel, glassware, textiles, and tabletop compositions",
        },
        {
          image: "/images/anne-ross-sets.webp",
          title: "Sets",
          caption:
            "Campaign environments and studio-built scenes sit inside the same restrained gallery system.",
          alt: "Anne Ross Creative Sets gallery with fashion campaigns, studio interiors, and winter landscape scenes",
        },
        {
          image: "/images/anne-ross-motion.webp",
          title: "Motion",
          caption: "A dedicated video grid adapts the portfolio system for moving-image work.",
          alt: "Anne Ross Creative Motion page with a three-column grid of video projects and campaign stills",
        },
        {
          image: "/images/anne-ross-bio.webp",
          title: "Bio",
          caption:
            "A concise biography adds professional context without interrupting the image-first galleries.",
          alt: "Anne Ross Creative biography page headed Creative Visions, Global Journeys with portrait and career text",
        },
        {
          image: "/images/anne-ross-client-list.webp",
          title: "Client List",
          caption:
            "A dedicated proof page separates client and photographer credits from the image-led galleries.",
          alt: "Anne Ross Creative Client List page with columns of client and photographer names beside a monochrome portrait",
        },
        {
          image: "/images/anne-ross-contact.webp",
          title: "Contact",
          caption:
            "Direct phone and email paths turn the portfolio into a clear route for project inquiries.",
          alt: "Anne Ross Creative Contact page with a Let’s Collaborate heading, phone and email links, and an introduction over a black-and-white location portrait",
        },
      ],
    },
  },
] as const;
