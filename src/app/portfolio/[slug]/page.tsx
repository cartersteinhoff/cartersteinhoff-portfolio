import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRightGlyph } from "@/components/arrow-up-right-glyph";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { JsonLd } from "@/components/json-ld";
import { ProjectCrossSection } from "@/components/project-cross-section";
import { TechnologyStack } from "@/components/technology-stack";
import { projectToneStyle, projectTones } from "@/data/project-tones";
import { getAbsoluteUrl, getSiteUrl, portfolioProjects } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import styles from "./case-study.module.css";
import { CaseStudyGallery } from "./case-study-gallery";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const cover = project.caseStudy.screens[0];

  return createPageMetadata({
    title: `${project.title} Case Study`,
    description: project.seoDescription,
    path: `/portfolio/${project.slug}`,
    type: "article",
    image: {
      url: project.image,
      width: ("width" in cover && cover.width) || 1440,
      height: ("height" in cover && cover.height) || 1000,
      alt: project.imageAlt,
    },
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const projectIndex = portfolioProjects.findIndex((item) => item.slug === project.slug);
  const nextProject = portfolioProjects[(projectIndex + 1) % portfolioProjects.length];
  const comparison = "comparison" in project.caseStudy ? project.caseStudy.comparison : null;
  const decisions = "decisions" in project.caseStudy ? project.caseStudy.decisions : null;
  const responsiveProof =
    "responsiveProof" in project.caseStudy ? project.caseStudy.responsiveProof : null;
  /* Decisions are the strongest evidence a project has. Projects without
   * recorded ones fall back to the constraints that shaped the work. */
  const reasons = decisions ?? project.caseStudy.story;
  /* The cover already opens the page in cross-section; the two curated
   * screens lead what remains. */
  const [, ...remainingScreens] = project.caseStudy.screens;
  const leadIndexes: readonly number[] = project.caseStudy.proofScreenIndexes;
  const galleryScreens = [
    ...remainingScreens.filter((_, index) => leadIndexes.includes(index + 1)),
    ...remainingScreens.filter((_, index) => !leadIndexes.includes(index + 1)),
  ];
  const siteUrl = getSiteUrl();
  const caseStudyUrl = getAbsoluteUrl(`/portfolio/${project.slug}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${caseStudyUrl}#creative-work`,
    name: `${project.title} case study`,
    headline: project.caseStudy.headline,
    description: project.seoDescription,
    url: caseStudyUrl,
    image: getAbsoluteUrl(project.image),
    creator: {
      "@id": `${siteUrl}/#person`,
    },
    author: {
      "@id": `${siteUrl}/#person`,
    },
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    mainEntityOfPage: caseStudyUrl,
    keywords: project.services,
    about: {
      "@type": "WebSite",
      name: project.title,
      url: project.url,
    },
  };

  return (
    <main className="case-study" data-project={project.slug} style={projectToneStyle(project.slug)}>
      <JsonLd id="case-study-structured-data" data={structuredData} />

      <section
        className={styles.hero}
        data-case-section="hero"
        data-header={projectTones[project.slug].light ? "dark" : undefined}
        aria-labelledby="case-title"
      >
        <div className={`shell ${styles.heroGrid}`}>
          <div>
            <Link className={styles.backLink} href="/portfolio">
              All work
            </Link>
            <h1 id="case-title" className="display-1">
              {project.title}
            </h1>
          </div>
          <div className={styles.heroSummary}>
            <p className="lead">{project.summary}</p>
            <p className="narrow">
              {project.caseStudy.role}. {project.year}. {project.statusDetail}.
            </p>
            <div className={styles.heroLinks}>
              <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
                {project.externalLabel}
                <span aria-hidden="true" className="cta-icon">
                  <ArrowUpRightGlyph />
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {comparison ? (
                <a
                  className="text-link"
                  href={comparison.before.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View original
                  <span aria-hidden="true" className="cta-icon">
                    <ArrowUpRightGlyph />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section data-case-section="architecture" aria-labelledby="case-architecture-title">
        <ProjectCrossSection project={project} eager />
        <div className={styles.architectureNote}>
          <div className={`shell ${styles.split}`}>
            <h2 id="case-architecture-title" className="display-3">
              {project.caseStudy.architecture.headline}
            </h2>
            <p>{project.caseStudy.architecture.summary}</p>
          </div>
        </div>
      </section>

      <section
        className={styles.story}
        data-case-section="story"
        aria-labelledby="case-story-title"
      >
        <div className="shell">
          <h2 id="case-story-title" className={`display-2 ${styles.storyTitle}`}>
            {project.caseStudy.headline}
          </h2>
          <div className={`${styles.split} ${styles.storyCopy}`}>
            <p className="lead">{project.caseStudy.overview}</p>
            <p>{project.caseStudy.detail}</p>
          </div>
          <ul
            className={`${styles.reasons} ${decisions ? "case-decisions-section" : ""}`}
            aria-label={decisions ? "Decisions" : "Constraints and response"}
          >
            {reasons.map((reason) => (
              <li className={decisions ? "case-decision" : undefined} key={reason.title}>
                <h3 className="display-4">{reason.title}</h3>
                <p>{reason.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {comparison ? (
        <section
          className={`${styles.comparison} case-comparison-section`}
          aria-labelledby="case-comparison-title"
        >
          <div className="shell">
            <div className={styles.split}>
              <h2 id="case-comparison-title" className="display-2">
                {comparison.headline}
              </h2>
              <p>{comparison.summary}</p>
            </div>
            <figure className={styles.comparisonStage}>
              <BeforeAfterSlider
                before={{ src: comparison.before.image, label: comparison.before.label }}
                after={{ src: comparison.after.image, label: comparison.after.label }}
                ariaLabel={`${comparison.before.alt}. Compared with ${comparison.after.alt}.`}
              />
              <figcaption className={`narrow ${styles.comparisonCaption}`}>
                {[comparison.before, comparison.after].map((state) => (
                  <p key={state.label}>
                    <a href={state.url} target="_blank" rel="noreferrer">
                      {state.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <br />
                    {state.technology}
                  </p>
                ))}
              </figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      <section
        className={styles.screens}
        data-case-section="screens"
        aria-labelledby="case-gallery-title"
      >
        <div className="shell">
          <h2 id="case-gallery-title" className="display-2">
            The system, seen in practice.
          </h2>
          <CaseStudyGallery screens={galleryScreens} />

          {responsiveProof ? (
            <div className={styles.responsive}>
              <div>
                <h3 className="display-3">{responsiveProof.headline}</h3>
                <p>{responsiveProof.summary}</p>
              </div>
              <ul>
                {responsiveProof.screens.map((screen) => (
                  <li key={screen.image}>
                    <Image
                      src={screen.image}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      sizes="(max-width: 767px) 70vw, 280px"
                    />
                    <p className="narrow">{screen.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section
        className={styles.build}
        data-case-section="build"
        aria-labelledby="case-build-title"
      >
        <div className="shell">
          <div className={styles.split}>
            <h2 id="case-build-title" className="display-2">
              {project.caseStudy.technologyStack.headline}
            </h2>
            <p>{project.caseStudy.technologyStack.summary}</p>
          </div>
          <div className={styles.buildGrid}>
            <div>
              <h3 className="display-4">What I owned</h3>
              <ul className={styles.owned}>
                {project.caseStudy.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </div>
            <TechnologyStack stack={project.caseStudy.technologyStack} />
          </div>
        </div>
      </section>

      <section
        className={styles.closing}
        data-case-section="closing"
        aria-labelledby="next-case"
        style={projectToneStyle(nextProject.slug)}
      >
        <Link
          className={styles.nextLink}
          data-next-project={nextProject.slug}
          href={`/portfolio/${nextProject.slug}`}
        >
          <div className={styles.nextCopy}>
            <p>Next case study</p>
            <h2 id="next-case" className="display-2">
              {nextProject.title}
            </h2>
          </div>
          <div className={styles.nextMedia} aria-hidden="true">
            <Image src={nextProject.image} alt="" fill sizes="(max-width: 767px) 100vw, 60vw" />
          </div>
        </Link>
        <div className={styles.discuss}>
          <div className={`shell ${styles.discussInner}`}>
            <p className="display-3">Working on something similar?</p>
            <Link className="button" href="/contact">
              Tell me about it
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
