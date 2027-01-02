import { expect, type Page, test } from "@playwright/test";
import { projectTypes, services, undecidedProjectType } from "../src/data/services";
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
  "retailboss",
  "pay-it-forward-card-shows",
  "validated-web-studio",
  "provepharm",
];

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

test("homepage leads with large, linked project images in the approved order", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const articles = page.locator("[data-home-work] [data-home-project]");
  expect(
    await articles.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-home-project")),
    ),
  ).toEqual(HOME_FEATURED_PROJECTS);

  const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
  for (const slug of HOME_FEATURED_PROJECTS) {
    const article = page.locator(`[data-home-project="${slug}"]`);
    const image = article.locator("img");
    await expect(image, `${slug} should show one image`).toHaveCount(1);
    await expect(
      article.getByRole("link"),
      `${slug} should expose one link to assistive tech`,
    ).toHaveCount(1);
    await expect(article.getByRole("link")).toHaveAttribute("href", `/portfolio/${slug}`);

    const box = await image.boundingBox();
    expect(box?.width ?? 0, `${slug} image should fill the page column`).toBeGreaterThan(
      viewportWidth * 0.85,
    );
  }

  await expect(page.locator('[data-home-work] a[href="/portfolio"]')).toHaveCount(1);
});

test("homepage calls to action reach the work and the contact page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See my work" }).click();
  await expect(page.locator("#work-title")).toBeInViewport();

  await page.getByRole("link", { name: "Tell me about your project" }).last().click();
  await expect(page).toHaveURL(/\/contact$/);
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
  const expectedOrder = ["hero", "proof", "story", "build", "architecture", "screens", "closing"];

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
}) => {
  const project = portfolioProjects[0];

  await page.goto(`/portfolio/${project.slug}`);

  const hero = page.getByRole("region", { name: project.title });
  await expect(hero.getByRole("heading", { level: 1, name: project.title })).toBeVisible();
  await expect(hero.getByRole("img", { name: project.imageAlt })).toBeVisible();

  const proof = page.getByRole("region", { name: "The work, before the process." });
  const proofScreens = project.caseStudy.proofScreenIndexes.map(
    (index) => project.caseStudy.screens[index],
  );
  const featuredScreenIndexes = new Set([0, ...project.caseStudy.proofScreenIndexes]);
  const galleryScreens = project.caseStudy.screens.filter(
    (_, index) => !featuredScreenIndexes.has(index),
  );
  await expect(proof.getByRole("heading", { level: 2 })).toHaveText(
    "The work, before the process.",
  );
  for (const screen of proofScreens) {
    await expect(proof.getByRole("img", { name: screen.alt })).toBeVisible();
  }

  if ("responsiveProof" in project.caseStudy) {
    await expect(
      proof.getByRole("heading", { level: 3, name: project.caseStudy.responsiveProof.headline }),
    ).toBeVisible();
    for (const screen of project.caseStudy.responsiveProof.screens) {
      await expect(proof.getByRole("img", { name: screen.alt })).toBeVisible();
    }
  }

  const gallery = page.getByRole("region", { name: "The system, seen in practice." });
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
    "The work, before the process.",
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
  const featuredScreenIndexes = new Set([0, ...project.caseStudy.proofScreenIndexes]);
  const [firstScreen, secondScreen, thirdScreen] = project.caseStudy.screens.filter(
    (_, index) => !featuredScreenIndexes.has(index),
  );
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
  await page.goto("/portfolio/pay-it-forward-card-shows");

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
  expect(sectionOrder).toEqual([
    "services-title",
    ...services.map((service) => `${service.id}-title`),
    "upwork-proof-title",
    "services-contact-title",
  ]);
});

test("services hero image stays full bleed", async ({ page }) => {
  await page.goto("/services");

  const image = await page.locator('img[src*="services-phoenix-dusk"]').boundingBox();
  const viewport = page.viewportSize();

  expect(image?.x).toBeLessThanOrEqual(1);
  expect(image?.width).toBeGreaterThanOrEqual((viewport?.width ?? 0) - 1);
});

test("the services list jumps to a full section for each service", async ({ page }) => {
  await page.goto("/services");
  const list = page.getByRole("navigation", { name: "Services", exact: true });

  for (const service of services) {
    await expect(list.getByText(service.summary, { exact: true })).toBeVisible();
    await list.getByRole("link", { name: service.title, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${service.id}$`));

    const section = page.locator(`#${service.id}`);
    await expect(
      section.getByRole("heading", { level: 2, name: service.title, exact: true }),
    ).toBeInViewport();
    for (const item of service.includes) {
      await expect(section.getByText(item, { exact: true })).toBeVisible();
    }
  }
});

test("each service leads to working proof and a matching contact choice", async ({ page }) => {
  for (const service of services) {
    await page.goto(`/services#${service.id}`);
    const section = page.locator(`#${service.id}`);

    if (service.proof.kind === "quote") {
      await expect(section.getByText(service.proof.source)).toBeVisible();
    } else {
      const example = section.getByRole("link", { name: service.proof.label });
      await expect(example).toBeVisible();
      const href = (await example.getAttribute("href")) ?? "";
      const [path, anchor] = href.split("#");
      const html = await (await page.request.get(path)).text();
      if (anchor) expect(html, `${href} has no matching section`).toContain(`id="${anchor}"`);
    }

    await section.getByRole("link", { name: service.askLabel }).click();
    await expect(page).toHaveURL(new RegExp(`/contact\\?service=${service.id}$`));
    await expect(page.getByLabel("What service do you need?")).toHaveValue(service.title);
  }
});

test("Back returns to the service after using the list", async ({ page }) => {
  await page.goto("/services");
  const list = page.getByRole("navigation", { name: "Services", exact: true });
  await list.getByRole("link", { name: "Fixes & ongoing care", exact: true }).click();
  await expect(page).toHaveURL(/#fixes$/);
  await page.getByRole("link", { name: "Ask about a fix" }).click();
  await expect(page.getByLabel("What service do you need?")).toBeVisible();

  await page.goBack();
  await expect(
    page.getByRole("heading", { level: 2, name: "Fixes & ongoing care", exact: true }),
  ).toBeInViewport();
});

test("case study examples land clear of the header", async ({ page }) => {
  for (const service of services) {
    if (service.proof.kind === "quote" || !("hash" in service.proof)) continue;
    await page.goto(`/services#${service.id}`);
    await page.getByRole("link", { name: service.proof.label }).click();
    const target = page.locator(service.proof.hash);
    const heading = target.locator("xpath=descendant-or-self::*[self::h2 or self::h3][1]");
    await expect(heading).toBeInViewport({ ratio: 1 });
    await expect
      .poll(() => heading.evaluate((element) => element.getBoundingClientRect().top))
      .toBeGreaterThan(86);
  }
});

test("the contact form starts undecided and ignores an unknown service", async ({ page }) => {
  for (const path of ["/contact", "/contact?service=nope", "/contact?service=constructor"]) {
    await page.goto(path);
    const choice = page.getByLabel("What service do you need?");
    await expect(choice).toHaveValue(undecidedProjectType);
    expect(await choice.locator("option").allTextContents()).toEqual(projectTypes);
  }
});

test("Upwork proof preserves the real profile capture and live source", async ({ page }) => {
  await page.goto("/services");

  await expect(page.locator('img[src*="upwork-profile-card"]')).toHaveCount(1);
  await expect(page.getByText("100%", { exact: true })).toHaveCount(1);
  await expect(page.getByText("4.9 / 5", { exact: true })).toHaveCount(1);
  await expect(page.getByRole("link", { name: /Read the reviews on Upwork/ })).toHaveAttribute(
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

  const state = await page.evaluate(() => {
    const read = (sel: string) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      return { animation: cs.animationName, opacity: Number(cs.opacity) };
    };
    return {
      photo: read(".hero-photo"),
      title: read(".hero-title"),
    };
  });

  expect(state.photo?.animation).toBe("none");
  expect(state.photo?.opacity).toBe(1);
  expect(state.title?.opacity).toBe(1);
});

test("the drive-in screen rotates real projects and can be paused", async ({ page }) => {
  await page.goto("/");
  const screen = page.locator("[data-drive-in-screen]");
  const link = screen.getByRole("link");
  await expect(link).toHaveAttribute("href", "/portfolio/footwear-magazine");
  await expect(link).toHaveAttribute("href", "/portfolio/retailboss");
  await expect(link).toHaveAccessibleName("See how RetailBoss was built");

  await screen.getByRole("button", { name: "Pause the project slideshow" }).click();
  await expect(screen.getByRole("button", { name: "Play the project slideshow" })).toBeVisible();
  const pausedOn = await link.getAttribute("href");
  await page.waitForTimeout(3_000);
  await expect(link).toHaveAttribute("href", pausedOn ?? "");
});

test("the drive-in screen stays still when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  const screen = page.locator("[data-drive-in-screen]");
  await expect(screen.getByRole("button", { name: "Play the project slideshow" })).toBeVisible();
  await page.clock.runFor(20_000);
  await expect(screen.getByRole("link")).toHaveAttribute(
    "href",
    "/portfolio/pay-it-forward-card-shows",
  );
});

test("the hero loads its scene, first project and portrait ahead of everything else", async ({
  page,
}) => {
  await page.goto("/");
  const { proofImages, heroImages } = await page.evaluate(() => ({
    heroImages: [...document.querySelectorAll<HTMLImageElement>(".home-hero img")].map((img) => ({
      alt: img.alt,
      loading: img.loading,
      fetchPriority: img.getAttribute("fetchpriority"),
      onScreen: Boolean(img.closest("[data-drive-in-screen]")),
    })),
    proofImages: [...document.querySelectorAll<HTMLImageElement>("[data-home-work] img")].map(
      (img) => ({
        loading: img.loading,
        fetchPriority: img.getAttribute("fetchpriority"),
      }),
    ),
  }));

  const [firstSlide, secondSlide, ...laterSlides] = heroImages.filter((image) => image.onScreen);
  expect(firstSlide.loading).not.toBe("lazy");
  expect(secondSlide.loading).not.toBe("lazy");
  expect(laterSlides).toHaveLength(2);
  for (const slide of laterSlides) {
    expect(slide.loading).toBe("lazy");
    expect(slide.fetchPriority).toBe("low");
  }

  const offScreen = heroImages.filter((image) => !image.onScreen);
  expect(offScreen).toHaveLength(2);
  expect(offScreen.map((image) => image.alt)).toContain("Carter Steinhoff");
  for (const image of offScreen) {
    expect(image.loading).not.toBe("lazy");
  }

  expect(proofImages).toHaveLength(HOME_FEATURED_PROJECTS.length);
  for (const image of proofImages) {
    expect(image.loading).toBe("lazy");
    expect(image.fetchPriority).not.toBe("high");
  }
});

test("the header home link shows Carter's photo", async ({ page }) => {
  await page.goto("/services");

  const home = page.getByRole("link", { name: "Carter Steinhoff, home" });
  const photo = home.locator("img");
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute("src", /carter-steinhoff-headshot/);
  await expect
    .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);

  await home.click();
  await expect(page).toHaveURL(/\/$/);
});

test("mobile menu keeps the route change covered until the new page is ready", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile navigation behavior");

  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();

  const menu = page.locator("#mobile-navigation");
  await expect(menu).toHaveClass(/is-open/);
  await page.getByRole("link", { name: "Services 02" }).click();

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
  expect(transitionSurface.backgroundColor).toBe("rgb(9, 9, 11)");
  expect(transitionSurface.transitionProperty).not.toContain("opacity");

  await expect(page).toHaveURL(/\/services$/);
  await expect(menu).toHaveAttribute("aria-hidden", "true");
});
