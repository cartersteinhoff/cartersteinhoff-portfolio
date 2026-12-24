import { expect, type Page, test } from "@playwright/test";
import { portfolioProjects } from "../src/data/site";
import { technologies } from "../src/data/technologies";

/**
 * These assert the classes of defect this site actually shipped, rather
 * than generic "page loads" checks:
 *
 *  - horizontal overflow at narrow widths
 *  - headings collapsing to the wrong rank when a type token is missed
 *  - links pointing at anchors or routes that no longer exist
 *  - console errors
 *
 * Every one of those reached main at least once and was caught by hand.
 */

/* Case study routes come from the data rather than a hand-kept list, so
 * adding a project cannot silently leave its page untested. */
const ROUTES = [
  "/",
  "/portfolio",
  "/services",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  ...portfolioProjects.map((project) => `/portfolio/${project.slug}`),
];

const HOME_FEATURED_PROJECTS = [
  "local-city-places",
  "retailboss",
  "pay-it-forward-card-shows",
] as const;

/** The gallery shows every screen but the cover, curated pair first. */
function galleryScreensOf(project: (typeof portfolioProjects)[number]) {
  const lead: readonly number[] = project.caseStudy.proofScreenIndexes;
  const indexes = project.caseStudy.screens.map((_, index) => index).slice(1);
  return [
    ...indexes.filter((index) => lead.includes(index)),
    ...indexes.filter((index) => !lead.includes(index)),
  ].map((index) => project.caseStudy.screens[index]);
}

function wordCount(value: string) {
  return value.trim().match(/\S+/gu)?.length ?? 0;
}

function expectWordRange(value: string, min: number, max: number, label: string) {
  const count = wordCount(value);
  expect(count, `${label} should be ${min}–${max} words; received ${count}`).toBeGreaterThanOrEqual(
    min,
  );
  expect(count, `${label} should be ${min}–${max} words; received ${count}`).toBeLessThanOrEqual(
    max,
  );
}

/** Console errors, minus noise from browser extensions we do not control. */
function collectConsoleErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (/darkreader|hydrat/i.test(text)) return; // extension-induced, not ours
    errors.push(text);
  });
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}

for (const route of ROUTES) {
  test(`${route} renders cleanly`, async ({ page }) => {
    const errors = collectConsoleErrors(page);
    const response = await page.goto(route, { waitUntil: "networkidle" });

    expect(response?.status(), `${route} should return 200`).toBe(200);

    // Exactly one h1, and it is not empty.
    const h1 = page.locator("h1");
    await expect(h1, `${route} should have exactly one h1`).toHaveCount(1);
    expect((await h1.innerText()).trim().length).toBeGreaterThan(0);

    // No horizontal overflow — the defect that keeps recurring.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `${route} must not scroll horizontally`).toBe(false);

    // Every image has an alt attribute (empty is fine for decorative).
    const missingAlt = await page.locator("img:not([alt])").count();
    expect(missingAlt, `${route} has images without alt`).toBe(0);

    expect(errors, `${route} logged console errors`).toEqual([]);
  });
}

test("homepage shows each featured project in cross-section", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const articles = page.locator("[data-home-proof] [data-home-project]");
  expect(
    await articles.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-home-project")),
    ),
    "featured projects should stay in the approved order",
  ).toEqual([...HOME_FEATURED_PROJECTS]);

  const viewportWidth = page.viewportSize()?.width ?? 0;
  for (const slug of HOME_FEATURED_PROJECTS) {
    const project = portfolioProjects.find((candidate) => candidate.slug === slug);
    if (!project) throw new Error(`Unknown featured project: ${slug}`);
    const article = page.locator(`[data-home-project="${slug}"]`);

    await expect(article.getByRole("heading", { level: 2, name: project.title })).toHaveCount(1);
    await expect(article.locator(`a[href="/portfolio/${slug}"]`)).toHaveCount(1);
    await expect(article.locator("[data-horizon] ol > li")).toHaveCount(4);

    const frame = await article.locator("[data-horizon]").boundingBox();
    expect(frame?.width, `${slug} cross-section should be full bleed`).toBeGreaterThanOrEqual(
      viewportWidth - 1,
    );
  }

  await expect(page.locator('main a[href="/portfolio"]').last()).toBeVisible();
});

test("the horizon line opens by keyboard and by dragging", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/portfolio/local-city-places", { waitUntil: "networkidle" });

  const frame = page.locator("[data-horizon]").first();
  const control = frame.getByRole("slider", { name: "Show the system behind Local City Places" });
  await expect(control).toHaveAttribute("aria-valuetext", "42% system, 58% interface");

  await control.focus();
  await page.keyboard.press("End");
  await expect(control).toHaveAttribute("aria-valuetext", "90% system, 10% interface");

  // Fully open, nothing under the line may be clipped by the frame.
  const clipped = await frame.evaluate((element) => {
    const bottom = element.getBoundingClientRect().bottom;
    return [...element.querySelectorAll("li")].filter(
      (item) => item.getBoundingClientRect().bottom > bottom + 1,
    ).length;
  });
  expect(clipped, "layers cut off when fully open").toBe(0);

  await page.keyboard.press("Home");
  await expect(control).toHaveAttribute("aria-valuetext", "6% system, 94% interface");

  const line = frame.locator("[data-horizon-line]");
  await line.evaluate((element) => element.scrollIntoView({ block: "center" }));
  const box = await line.boundingBox();
  if (!box) throw new Error("The horizon line has no box");
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - 200, { steps: 8 });
  await page.mouse.up();
  expect(Number(await control.inputValue())).toBeGreaterThan(20);
});

test("every image referenced in project data resolves", async ({ request }) => {
  // Screens get deleted and replaced as projects change -- three were
  // swapped out in one sitting -- and a stale path renders as a broken
  // image rather than failing the build.
  const paths = new Set<string>();
  for (const project of portfolioProjects) {
    paths.add(project.image);
    for (const screen of project.caseStudy.screens) {
      paths.add(screen.image);
    }
    if ("responsiveProof" in project.caseStudy) {
      for (const screen of project.caseStudy.responsiveProof.screens) {
        paths.add(screen.image);
      }
    }
    if ("comparison" in project.caseStudy) {
      paths.add(project.caseStudy.comparison.before.image);
      paths.add(project.caseStudy.comparison.after.image);
    }
  }

  for (const path of paths) {
    const res = await request.get(path);
    expect(res.status(), `${path} is referenced in site data but 404s`).toBe(200);
  }
});

test("every case study has a concise story, a complete screen set, and a verified stack", () => {
  for (const project of portfolioProjects) {
    const { caseStudy } = project;

    expect(
      caseStudy.screens.length,
      `${project.slug} needs at least six screens`,
    ).toBeGreaterThanOrEqual(6);
    expect(caseStudy.screens[0].image, `${project.slug} cover should lead its gallery`).toBe(
      project.image,
    );
    expect(
      new Set(caseStudy.screens.map((screen) => screen.image)).size,
      `${project.slug} screen images should be unique`,
    ).toBe(caseStudy.screens.length);

    expect(
      caseStudy.proofScreenIndexes,
      `${project.slug} needs two curated proof screens`,
    ).toHaveLength(2);
    expect(
      new Set(caseStudy.proofScreenIndexes).size,
      `${project.slug} proof screens should be unique`,
    ).toBe(caseStudy.proofScreenIndexes.length);
    for (const index of caseStudy.proofScreenIndexes) {
      expect(index, `${project.slug} proof screen indexes must be integers`).toBe(
        Math.floor(index),
      );
      expect(index, `${project.slug} should reserve screen zero for the hero`).toBeGreaterThan(0);
      expect(index, `${project.slug} proof screen index must exist`).toBeLessThan(
        caseStudy.screens.length,
      );
    }

    const featuredScreenIndexes = new Set([0, ...caseStudy.proofScreenIndexes]);
    const galleryScreens = caseStudy.screens.filter(
      (_, index) => !featuredScreenIndexes.has(index),
    );
    const templateImages = [
      caseStudy.screens[0].image,
      ...caseStudy.proofScreenIndexes.map((index) => caseStudy.screens[index].image),
      ...galleryScreens.map((screen) => screen.image),
    ];
    expect(
      templateImages,
      `${project.slug} should place every screen once across hero, proof, and gallery`,
    ).toHaveLength(caseStudy.screens.length);
    expect(
      new Set(templateImages).size,
      `${project.slug} should not repeat screens across template chapters`,
    ).toBe(templateImages.length);
    expect(
      galleryScreens.length,
      `${project.slug} needs at least three gallery screens`,
    ).toBeGreaterThanOrEqual(3);

    expectWordRange(caseStudy.headline, 6, 12, `${project.slug} headline`);
    expectWordRange(caseStudy.overview, 25, 45, `${project.slug} overview`);
    expectWordRange(caseStudy.detail, 15, 35, `${project.slug} detail`);

    expect(caseStudy.story, `${project.slug} needs three story chapters`).toHaveLength(3);
    for (const [index, chapter] of caseStudy.story.entries()) {
      const chapterName = `${project.slug} chapter ${index + 1}`;
      expect(chapter.label.trim(), `${chapterName} needs a label`).not.toBe("");
      expectWordRange(chapter.title, 6, 12, `${chapterName} title`);
      expectWordRange(chapter.body, 20, 45, `${chapterName} body`);
    }

    const stackIds = caseStudy.technologyStack.groups.flatMap((group) =>
      group.technologies.map((technology) => technology.id),
    );
    expect(caseStudy.technologyStack.groups.length).toBeGreaterThanOrEqual(2);
    expect(caseStudy.technologyStack.groups.length).toBeLessThanOrEqual(3);
    expect(new Set(stackIds).size, `${project.slug} stack technologies should be unique`).toBe(
      stackIds.length,
    );
    for (const id of stackIds) {
      expect(
        technologies[id],
        `${project.slug} uses an unknown technology id: ${id}`,
      ).toBeDefined();
    }

    for (const group of caseStudy.technologyStack.groups) {
      for (const technology of group.technologies) {
        expect(
          technology.role.trim(),
          `${project.slug} ${technology.id} needs a visible role`,
        ).not.toBe("");
      }
    }

    expect(
      caseStudy.architecture.items,
      `${project.slug} needs a four-step system map`,
    ).toHaveLength(4);
    expect(
      new Set(caseStudy.architecture.items.map((item) => item.label)).size,
      `${project.slug} system-map labels should be unique`,
    ).toBe(caseStudy.architecture.items.length);
    for (const item of caseStudy.architecture.items) {
      expect(item.label.trim(), `${project.slug} has an empty system-map label`).not.toBe("");
      expect(item.value.trim(), `${project.slug} has an empty system-map value`).not.toBe("");
    }
  }
});

test("Anne Ross selected screens cover every public page", () => {
  const anneRoss = portfolioProjects.find((project) => project.slug === "anne-ross");

  expect(anneRoss?.caseStudy.screens.map((screen) => screen.title)).toEqual([
    "Home & Garden",
    "Lifestyle",
    "Still Life",
    "Sets",
    "Motion",
    "Bio",
    "Client List",
    "Contact",
  ]);
});

test("architecture and technology roles are visible in separate labelled regions", async ({
  page,
}) => {
  const project = portfolioProjects[0];
  const expectedCount = project.caseStudy.technologyStack.groups.reduce(
    (total, group) => total + group.technologies.length,
    0,
  );

  await page.goto(`/portfolio/${project.slug}`);
  const stack = page.getByRole("region", { name: "Technology stack" });
  const architecture = page.getByRole("region", {
    name: project.caseStudy.architecture.headline,
  });

  await expect(stack).toBeVisible();
  await expect(
    architecture.getByRole("heading", {
      level: 2,
      name: project.caseStudy.architecture.headline,
    }),
  ).toBeVisible();
  await expect(
    stack.getByText(project.caseStudy.architecture.headline, { exact: true }),
  ).toHaveCount(0);

  for (const item of project.caseStudy.architecture.items) {
    await expect(architecture.getByText(item.label, { exact: true })).toBeVisible();
    await expect(architecture.getByText(item.value, { exact: true })).toBeVisible();
  }
  await expect(architecture.locator("ol > li")).toHaveCount(4);

  for (const group of project.caseStudy.technologyStack.groups) {
    await expect(stack.getByRole("heading", { level: 3, name: group.label })).toBeVisible();

    for (const item of group.technologies) {
      await expect(stack.getByText(technologies[item.id].name, { exact: true })).toBeVisible();
      await expect(stack.getByText(item.role, { exact: true })).toBeVisible();
    }
  }

  await expect(stack.locator('svg[aria-hidden="true"]')).toHaveCount(expectedCount);
});

test("every case study follows the approved website chapter order", async ({ page }) => {
  const expectedOrder = ["hero", "architecture", "story", "screens", "build", "closing"];

  for (const project of portfolioProjects) {
    await page.goto(`/portfolio/${project.slug}`);
    const order = await page
      .locator("main > [data-case-section]")
      .evaluateAll((sections) =>
        sections.map((section) => section.getAttribute("data-case-section")),
      );

    expect(order, `${project.slug} chapter order`).toEqual(expectedOrder);
  }
});

test("case-study hero and selected screens expose inspectable visual evidence", async ({
  page,
}, testInfo) => {
  const project = portfolioProjects.find((candidate) => candidate.slug === "retailboss");
  if (!project || !("responsiveProof" in project.caseStudy)) {
    throw new Error("RetailBoss needs responsive screens for its case-study contract");
  }

  await page.goto(`/portfolio/${project.slug}`);

  const hero = page.getByRole("region", { name: project.title });
  await expect(hero.getByRole("heading", { level: 1, name: project.title })).toBeVisible();
  const architecture = page.getByRole("region", {
    name: project.caseStudy.architecture.headline,
  });
  // A phone gets the phone capture; a shrunken desktop one is unreadable.
  const cover =
    testInfo.project.name === "mobile"
      ? project.caseStudy.responsiveProof.screens[0].alt
      : project.imageAlt;
  await expect(architecture.getByRole("img", { name: cover })).toHaveCount(1);

  const gallery = page.getByRole("region", { name: "The system, seen in practice." });
  const galleryScreens = galleryScreensOf(project);
  await expect(
    gallery.getByRole("heading", { level: 3, name: project.caseStudy.responsiveProof.headline }),
  ).toBeVisible();
  for (const screen of project.caseStudy.responsiveProof.screens) {
    await expect(gallery.getByRole("img", { name: screen.alt })).toHaveCount(1);
  }

  const enlargeButtons = gallery.getByRole("button", { name: /^Enlarge /u });
  await expect(enlargeButtons).toHaveCount(galleryScreens.length);

  for (const screen of galleryScreens) {
    const trigger = gallery.getByRole("button", { name: `Enlarge ${screen.title}` });
    await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
    await expect(trigger.getByRole("img", { name: screen.alt })).toHaveCount(1);
  }
});

test("case-study narrative sections are exposed as labelled regions", async ({ page }) => {
  const project = portfolioProjects.find((candidate) => candidate.slug === "anne-newgarden");
  expect(project).toBeDefined();
  if (!project || !("comparison" in project.caseStudy)) {
    throw new Error("Anne Newgarden needs comparison data for its case-study contract");
  }

  await page.goto("/portfolio/anne-newgarden");

  for (const heading of [
    project.caseStudy.comparison.headline,
    project.caseStudy.headline,
    project.caseStudy.technologyStack.headline,
    project.caseStudy.architecture.headline,
    "The system, seen in practice.",
  ]) {
    const region = page.getByRole("region", { name: heading });
    await expect(region, `${heading} should label its section`).toHaveCount(1);
    await expect(region.getByRole("heading", { level: 2, name: heading })).toHaveCount(1);
  }
});

test("the before-and-after comparison is keyboard operable", async ({ page }) => {
  const project = portfolioProjects.find((candidate) => candidate.slug === "anne-ross");
  expect(project).toBeDefined();
  if (!project || !("comparison" in project.caseStudy)) {
    throw new Error("Anne Ross needs comparison data for its case-study contract");
  }

  await page.goto("/portfolio/anne-ross");

  const { before, after } = project.caseStudy.comparison;
  const comparison = page.getByRole("region", { name: project.caseStudy.comparison.headline });
  const slider = comparison.getByRole("slider", {
    name: `Compare ${before.label} with ${after.label}`,
  });

  await expect(slider).toHaveAttribute(
    "aria-valuetext",
    `50% of ${before.label} visible; 50% of ${after.label} visible`,
  );
  await slider.focus();
  await slider.press("End");
  await expect(slider).toHaveAttribute(
    "aria-valuetext",
    `100% of ${before.label} visible; 0% of ${after.label} visible`,
  );
});

test("mobile gallery opens a labelled dialog and supports screen navigation", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile gallery interaction");

  const project = portfolioProjects[0];
  const [firstScreen, secondScreen, thirdScreen] = galleryScreensOf(project);
  await page.goto(`/portfolio/${project.slug}`);

  const gallery = page.getByRole("region", { name: "The system, seen in practice." });
  const firstTrigger = gallery.getByRole("button", { name: `Enlarge ${firstScreen.title}` });
  await firstTrigger.click();

  const firstDialog = page.getByRole("dialog", { name: firstScreen.title });
  await expect(firstDialog).toBeVisible();
  await expect(firstDialog.getByRole("img", { name: firstScreen.alt })).toBeVisible();
  await expect(firstDialog.getByText(firstScreen.caption, { exact: true })).toBeVisible();

  await firstDialog.getByRole("button", { name: "Next", exact: true }).click();
  const secondDialog = page.getByRole("dialog", { name: secondScreen.title });
  await expect(secondDialog).toBeVisible();
  await expect(secondDialog.getByText(secondScreen.caption, { exact: true })).toBeVisible();

  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog", { name: thirdScreen.title })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(firstTrigger).toBeFocused();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow, "the closed mobile gallery must not create horizontal overflow").toBe(false);
});

test("case study headings descend h1 to h2 to h3", async ({ page }) => {
  // The Decisions section introduced the first h3 on these pages. If its
  // styling ever outgrows the h2 above it, the visual hierarchy inverts
  // while the markup still looks correct.
  await page.goto("/portfolio/local-city-places");

  const ranks = await page.evaluate(() =>
    [...document.querySelectorAll("main h1, main h2, main h3")].map((el) => ({
      level: Number(el.tagName[1]),
      size: Math.round(Number.parseFloat(getComputedStyle(el).fontSize)),
    })),
  );

  const smallestOf = (level: number) =>
    Math.min(...ranks.filter((r) => r.level === level).map((r) => r.size));
  const largestOf = (level: number) =>
    Math.max(...ranks.filter((r) => r.level === level).map((r) => r.size));

  expect(ranks.filter((r) => r.level === 3).length).toBeGreaterThan(0);
  expect(smallestOf(1)).toBeGreaterThanOrEqual(largestOf(2));
  expect(smallestOf(2)).toBeGreaterThanOrEqual(largestOf(3));
});

test("the decisions section appears only where the data has one", async ({ page }) => {
  // `decisions` is optional so a project without recoverable reasoning
  // gets no section at all. An empty heading with nothing under it would
  // be worse than the omission it is meant to represent.
  for (const project of portfolioProjects) {
    await page.goto(`/portfolio/${project.slug}`);
    const section = page.locator(".case-decisions-section");
    const hasData = "decisions" in project.caseStudy;

    await expect(section, `${project.slug} decisions section presence`).toHaveCount(
      hasData ? 1 : 0,
    );

    if (hasData) {
      await expect(page.locator(".case-decision")).toHaveCount(project.caseStudy.decisions.length);
    }
  }
});

test("the card screenshot links to the case study without a second tab stop", async ({ page }) => {
  // The screenshot is a redundant click target: it must go to the case
  // study for a mouse, and be invisible to the keyboard and to assistive
  // tech, because the "Case study" link below already goes there.
  await page.goto("/portfolio");

  const cards = page.locator("main article[id^='work-']");
  await expect(cards).toHaveCount(portfolioProjects.length);

  for (const project of portfolioProjects) {
    const href = `/portfolio/${project.slug}`;
    const card = page.locator(`#work-${project.slug}`);

    // The plate wraps the screenshot in a link to the case study...
    const plateLink = card.locator(`a[href="${href}"][aria-hidden="true"]`);
    await expect(plateLink, `${project.slug} screenshot should link to its case study`).toHaveCount(
      1,
    );
    await expect(plateLink.locator("img")).toHaveCount(1);
    await expect(plateLink).toHaveAttribute("tabindex", "-1");

    // ...and exactly one link to that case study is reachable by keyboard.
    const focusable = await card
      .locator(`a[href="${href}"]:not([tabindex="-1"]):not([aria-hidden="true"])`)
      .count();
    expect(focusable, `${project.slug} should have one focusable case study link`).toBe(1);
  }
});

test("clicking a card screenshot opens its case study", async ({ page }) => {
  await page.goto("/portfolio");
  const [first] = portfolioProjects;
  await page.locator(`#work-${first.slug} a[aria-hidden="true"] img`).click();
  await page.waitForURL(`**/portfolio/${first.slug}`);
  await expect(page.locator("h1")).toHaveCount(1);
});

test("the preview iframe feature is fully removed", async ({ page }) => {
  // Deleting a feature means deleting its markup and its styles, not
  // leaving dead classes behind for the next person to puzzle over.
  await page.goto("/portfolio");
  expect(await page.locator("iframe").count()).toBe(0);
  expect(await page.locator("[class*='live-preview']").count()).toBe(0);
  expect(await page.getByRole("button", { name: /preview/i }).count()).toBe(0);
});

test("headings descend in rank on a content page", async ({ page }) => {
  await page.goto("/services");

  const sizes = await page.evaluate(() =>
    [...document.querySelectorAll("main h1, main h2")].map((el) =>
      Math.round(Number.parseFloat(getComputedStyle(el).fontSize)),
    ),
  );

  expect(sizes.length).toBeGreaterThan(2);
  // The h1 must outrank every h2. A missed display-* class silently
  // flattened this once already.
  const [h1Size, ...rest] = sizes;
  for (const size of rest) {
    expect(h1Size).toBeGreaterThanOrEqual(size);
  }
});

test("services opens with the catalog and omits retired sections", async ({ page }) => {
  await page.goto("/services");

  await expect(
    page.getByRole("heading", { level: 1, name: "Choose the help you need." }),
  ).toHaveCount(1);

  for (const retiredCopy of [
    "Design, development, automation, and cloud.",
    "Engagement options",
    "Nucamp web development instructor",
  ]) {
    await expect(page.getByText(retiredCopy, { exact: true })).toHaveCount(0);
  }

  const sectionOrder = await page
    .locator("main > section")
    .evaluateAll((sections) => sections.map((section) => section.getAttribute("aria-labelledby")));
  expect(sectionOrder).toEqual(["services-title", "upwork-proof-title", "proof-title"]);
});

test("service bands stay full bleed", async ({ page }) => {
  await page.goto("/services");

  const viewport = page.viewportSize();
  const bands = page.locator('main > section[aria-labelledby="services-title"] article');
  await expect(bands).toHaveCount(6);
  for (const band of await bands.all()) {
    const box = await band.boundingBox();
    expect(box?.x).toBeLessThanOrEqual(1);
    expect(box?.width).toBeGreaterThanOrEqual((viewport?.width ?? 0) - 1);
  }
});

test("service catalog opens one offering at a time and allows collapse", async ({ page }) => {
  await page.goto("/services");

  const design = page.getByRole("button", { name: "Website & product design" });
  const development = page.getByRole("button", { name: "Full-stack web development" });

  await expect(design).toHaveAttribute("aria-expanded", "true");
  await expect(development).toHaveAttribute("aria-expanded", "false");

  await development.click();

  await expect(design).toHaveAttribute("aria-expanded", "false");
  await expect(development).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('[aria-expanded="true"]')).toHaveCount(1);

  await development.click();

  await expect(development).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator('[aria-expanded="true"]')).toHaveCount(0);
});

test("Upwork proof states its figures and links to the live source", async ({ page }) => {
  await page.goto("/services");

  await expect(page.getByText("100%", { exact: true })).toHaveCount(1);
  await expect(page.getByText("4.9 / 5", { exact: true })).toHaveCount(1);
  await expect(page.getByRole("link", { name: /View Upwork profile/ })).toHaveAttribute(
    "href",
    "https://www.upwork.com/freelancers/cartersteinhoff",
  );
});

test("project numbers match their position in the data", () => {
  // The index, the "next case study" link, and the sitemap all walk
  // portfolioProjects in array order, so a stored number that disagrees
  // with position means the cards are labelled wrong somewhere.
  for (const [index, project] of portfolioProjects.entries()) {
    const expected = String(index + 1).padStart(2, "0");
    expect(project.number, `${project.slug} is at position ${index + 1}`).toBe(expected);
  }
});

test("the portfolio index lists projects in data order", async ({ page }) => {
  await page.goto("/portfolio");
  const rendered = await page.evaluate(() =>
    [...document.querySelectorAll("main article h2[id^='project-']")].map((h) =>
      h.id.replace("project-", ""),
    ),
  );
  expect(rendered).toEqual(portfolioProjects.map((project) => project.slug));
});

test("internal links all resolve", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href") ?? ""),
  );

  for (const href of new Set(hrefs)) {
    const res = await request.get(href);
    expect(res.status(), `${href} is linked but does not resolve`).toBeLessThan(400);
  }
});

test("hero honours reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const moving = await page.evaluate(
    () =>
      [...document.querySelectorAll("main *")].filter((element) => {
        const style = getComputedStyle(element);
        return style.animationName !== "none" || Number.parseFloat(style.transitionDuration) > 0;
      }).length,
  );
  expect(moving, "elements still animating with reduced motion").toBe(0);

  // What is left is a legible still. The name's line box is trimmed to its
  // baseline, so the empty descender space below it is cut off by design.
  const name = page.getByText("Steinhoff", { exact: true }).first();
  await expect(name).toBeInViewport({ ratio: 0.75 });

  // Projects start at their resting depth instead of waiting for a scroll.
  for (const control of await page.locator("[data-horizon] input").all()) {
    await expect(control).toHaveAttribute("aria-valuetext", "42% system, 58% interface");
  }
});

test("homepage hero copy never collides on the smallest phones", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 360, height: 640 },
    { width: 430, height: 932 },
  ]) {
    // Resize on a blank page. Resizing a loaded one starts an image request
    // that the next navigation cancels, and Next 16.3's local image server
    // never answers that size again.
    await page.goto("about:blank");
    await page.setViewportSize(viewport);
    await page.goto("/");
    const hero = page.locator("[data-home-hero]");
    const statement = await hero
      .getByText("Products from interface to infrastructure.", { exact: true })
      .boundingBox();
    const summary = await hero.locator("p").boundingBox();
    if (!statement || !summary) throw new Error("Homepage hero copy is missing");
    expect(summary.y, `${viewport.width}px summary clears the statement`).toBeGreaterThanOrEqual(
      statement.y + statement.height,
    );
  }
});

test("only the hero scene loads ahead of the projects", async ({ page }) => {
  await page.goto("/");
  const heroImages = page.locator("[data-home-hero] img");
  await expect(heroImages).toHaveCount(1);
  await expect(heroImages).not.toHaveAttribute("loading", "lazy");

  const proofImages = await page.locator("[data-home-proof] img").evaluateAll((images) =>
    images.map((image) => ({
      loading: (image as HTMLImageElement).loading,
      fetchPriority: image.getAttribute("fetchpriority"),
    })),
  );
  expect(proofImages.length).toBeGreaterThanOrEqual(HOME_FEATURED_PROJECTS.length);
  for (const image of proofImages) {
    expect(image.loading).toBe("lazy");
    expect(image.fetchPriority).not.toBe("high");
  }
});

test("mobile menu keeps the route change covered until the new page is ready", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile navigation behavior");

  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();

  const menu = page.locator("#mobile-navigation");
  await expect(menu).toHaveClass(/is-open/);
  await menu.getByRole("link", { name: "Services" }).click();

  await expect(menu).toHaveAttribute("aria-busy", "true");
  await expect(menu).toHaveClass(/is-navigating/);

  const transitionSurface = await menu.evaluate((element) => {
    const style = window.getComputedStyle(element);
    return {
      opacity: style.opacity,
      visibility: style.visibility,
      backgroundColor: style.backgroundColor,
      transitionProperty: style.transitionProperty,
    };
  });

  expect(transitionSurface.opacity).toBe("1");
  expect(transitionSurface.visibility).toBe("visible");
  expect(transitionSurface.backgroundColor).toBe("rgb(33, 21, 29)");
  expect(transitionSurface.transitionProperty).not.toContain("opacity");

  await expect(page).toHaveURL(/\/services$/);
  await expect(menu).toHaveAttribute("aria-hidden", "true");
});
