export const homeContent = {
  heroTitle: "I design and build websites and web apps, start to finish.",
  heroSummary:
    "I’m Carter, a designer and developer in Phoenix. You work with one person from the first sketch to the live site.",
  /* Played in order on the drive-in screen. `glow` is the light each site
   * throws on the desert, taken from its dominant colour. */
  heroSlides: [
    {
      slug: "pay-it-forward-card-shows",
      label: "Card show dates and dealer tables",
      image: "/images/drive-in-pay-it-forward.webp",
      glow: "#a878ff",
    },
    {
      slug: "footwear-magazine",
      label: "Footwear news and release dates",
      image: "/images/drive-in-footwear-magazine.webp",
      glow: "#fff0e0",
    },
    {
      slug: "retailboss",
      label: "Retail news, jobs and research",
      image: "/images/drive-in-retailboss.webp",
      glow: "#ffc78a",
    },
    {
      slug: "local-city-places",
      label: "Local businesses and city stories",
      image: "/images/drive-in-local-city-places.webp",
      glow: "#8db8ff",
    },
  ],
  overviewTitle: "Carter Steinhoff designs the interface and builds what runs behind it.",
  overviewParagraphs: [
    "Based in Phoenix, Carter works across product and website design, full-stack application development, WordPress and custom CMS platforms, technical SEO, AI automation, and cloud architecture. The practice is intentionally end to end: product direction, interface design, application code, content systems, infrastructure, testing, and production delivery can be handled as one connected system.",
    "The portfolio documents shipped work with current screenshots, project status, responsibilities, technology choices, constraints, and the decisions behind the build. Use the services page to match a specific problem to the available work, the about page for professional background, and the contact page when you are ready to discuss a concrete project directly with Carter.",
  ],
  proofEyebrow: "Selected work",
  featuredProjects: [
    {
      slug: "retailboss",
      summary:
        "RetailBoss publishes retail news, jobs, events, and brand research. I built one WordPress site, with custom tools, so its editors can run all of it in one place.",
    },
    {
      slug: "pay-it-forward-card-shows",
      summary:
        "Collectors need to know when and where to show up. Dealers need to book a table. I built one site that does both, plus the tools to manage every show.",
    },
    {
      slug: "validated-web-studio",
      summary:
        "This is the agency where I’m a partner. We build websites for life science companies. Kevin Lopez led this site. I reworked its contact and team pages and built a 3D product shelf you can turn by hand.",
    },
    {
      slug: "provepharm",
      summary:
        "Provepharm’s editors kept working in WordPress while I built the public site around it, covering products, news, and required safety information. This was their former site.",
    },
  ],
} as const;
