import { type portfolioProjects, upwork } from "@/data/site";

type ProjectSlug = (typeof portfolioProjects)[number]["slug"];

type CaseStudyLink = {
  readonly slug: ProjectSlug;
  /** Jumps to the part of the case study the label describes. */
  readonly hash?: `#${string}`;
  readonly label: string;
};

/** What fills the large picture beside a service: always something checkable. */
export type ServiceProof =
  /** The project's own before-and-after pictures, with a slider. */
  | ({ readonly kind: "comparison" } & CaseStudyLink)
  | ({ readonly kind: "image"; readonly image: string; readonly alt: string } & CaseStudyLink)
  /** For work with no picture of its own: how the project really runs. */
  | ({ readonly kind: "steps"; readonly steps: readonly string[] } & CaseStudyLink)
  | { readonly kind: "quote"; readonly quote: string; readonly source: string };

export type ServiceOffering = {
  readonly number: string;
  /** Also the page anchor and the `service` value in contact links. */
  readonly id: string;
  readonly title: string;
  /** One line, for the list at the top of the page. */
  readonly summary: string;
  /** Two or three sentences, for the service's own section. */
  readonly detail: string;
  readonly includes: readonly string[];
  readonly proof: ServiceProof;
  readonly askLabel: string;
};

const [, careTestimonial] = upwork.testimonials;

/**
 * The one list of services. The services page, the contact form and its
 * validation, the structured data, and the Markdown pages all read it, so
 * a renamed service cannot leave the form offering a choice the server
 * rejects.
 */
export const services = [
  {
    number: "01",
    id: "website-design",
    title: "Website design & redesign",
    summary: "A new website, or a better version of the one you have.",
    detail:
      "I plan the pages, design how they look, and build them. If you already have a site, we start from what’s working and fix what isn’t.",
    includes: [
      "Page planning and navigation",
      "Visual design",
      "Layouts for phones and computers",
      "Build and launch",
    ],
    proof: {
      kind: "comparison",
      slug: "anne-ross",
      hash: "#comparison",
      label: "See Anne Ross Creative, before and after",
    },
    askLabel: "Ask about a website",
  },
  {
    number: "02",
    id: "wordpress",
    title: "WordPress & CMS development",
    summary: "A site your team can update without calling a developer.",
    detail:
      "Your team gets editing tools built around what you publish. At RetailBoss, jobs, events, brands, and rankings each have their own place in the same WordPress site.",
    includes: [
      "Custom WordPress themes and plugins",
      "Editing tools built for your team",
      "Headless WordPress with Next.js",
      "Moving content from an old site",
    ],
    proof: {
      kind: "image",
      slug: "retailboss",
      image: "/images/retailboss-events-v2.webp",
      alt: "RetailBoss Upcoming Retail Events calendar with filters above pop-ups from Ralph Lauren, Chanel, and Guerlain",
      label: "See RetailBoss, a custom WordPress newsroom",
    },
    askLabel: "Ask about WordPress",
  },
  {
    number: "03",
    id: "web-apps",
    title: "Web apps & custom tools",
    summary: "Accounts, dashboards, and tools people sign in to use.",
    detail:
      "For when people need to log in, see their own information, and get something done. I design the screens and build the database behind them.",
    includes: [
      "Next.js and React apps",
      "Sign-in, accounts, and admin areas",
      "Databases and connected services",
      "Hosting and launch",
    ],
    proof: {
      kind: "image",
      slug: "local-city-places",
      image: "/images/local-city-places-marketplace.webp",
      alt: "Mesa City Marketplace with an illustrated map, business search, category list, and local business listings",
      hash: "#story",
      label: "See Local City Places, with sign-in areas for merchants, members, and staff",
    },
    askLabel: "Ask about a web app",
  },
  {
    number: "04",
    id: "fixes",
    title: "Fixes & ongoing care",
    summary: "Something broken, slow, or out of date on a site you already have.",
    detail:
      "You don’t need a new website to work with me. Send the link, tell me what’s wrong, and I’ll start by finding the cause.",
    includes: [
      "WordPress and Elementor fixes",
      "Finding out why something broke",
      "Updates and small changes",
      "Ongoing care after launch",
    ],
    proof: {
      kind: "quote",
      quote: careTestimonial.quote,
      source: `Upwork client, ${careTestimonial.date}`,
    },
    askLabel: "Ask about a fix",
  },
  {
    number: "05",
    id: "seo",
    title: "Technical SEO & site moves",
    summary: "Easier for Google to read, with old links still working after a move.",
    detail:
      "Moving to a new site can break links that people and Google already use. I match the old addresses to their new pages, then check that they work.",
    includes: [
      "Old links sent to the right new pages",
      "Page titles, sitemaps, and structured data",
      "Faster page loading",
      "Checks before and after launch",
    ],
    proof: {
      kind: "image",
      slug: "footwear-magazine",
      image: "/images/footwear-magazine-project.webp",
      alt: "Footwear Magazine homepage with a featured Reebok sneaker story beside four recent stories",
      hash: "#migration",
      label: "See how Footwear Magazine left WordPress and kept its old links working",
    },
    askLabel: "Ask about a site move",
  },
  {
    number: "06",
    id: "ai",
    title: "AI & automation",
    summary: "Connect AI to your tools, with a person approving the result.",
    detail:
      "AI can prepare a draft and send it to your site from an app you already use. A person still decides what gets published.",
    includes: [
      "AI apps connected to your site",
      "Drafts a person approves",
      "Limits on what AI can see and change",
      "Links between the tools you already use",
    ],
    proof: {
      kind: "steps",
      slug: "footwear-magazine",
      steps: [
        "A writer works in their own AI app.",
        "The draft is saved to the site, but it can’t publish itself.",
        "An editor decides what goes live.",
      ],
      hash: "#writer-drafts",
      label: "See how Footwear Magazine’s writers save drafts from their own AI apps",
    },
    askLabel: "Ask about AI",
  },
] as const satisfies readonly ServiceOffering[];

export const undecidedProjectType = "Not sure yet";

/** Every choice the contact form offers, and the only ones the server accepts. */
export const projectTypes: readonly string[] = [
  ...services.map((service) => service.title),
  undecidedProjectType,
];
