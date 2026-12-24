import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightGlyph } from "@/components/arrow-up-right-glyph";
import { projectToneStyle } from "@/data/project-tones";
import { portfolioProjects } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import styles from "./portfolio-index.module.css";

const description =
  "Explore digital products Carter Steinhoff designed and built across WordPress, Next.js, custom CMS platforms, backend systems, and cloud architecture.";

/* No `image`: the route's own opengraph-image.tsx supplies the card. */
export const metadata = createPageMetadata({
  title: "Portfolio",
  description,
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <main>
      <header className={styles.intro}>
        <div className={`shell ${styles.introGrid}`}>
          <h1 id="portfolio-title" className="display-1">
            Selected work
          </h1>
          <p className="lead">
            Publishing platforms, a merchant directory, event software and quieter portfolios. Each
            case study says exactly what I owned.
          </p>
        </div>
      </header>

      <div className={styles.grid}>
        {portfolioProjects.map((project, index) => (
          <article
            key={project.slug}
            id={`work-${project.slug}`}
            className={styles.card}
            style={projectToneStyle(project.slug)}
            aria-labelledby={`project-${project.slug}`}
          >
            <div className={styles.copy}>
              <h2 id={`project-${project.slug}`} className="display-2">
                {project.title}
              </h2>
              <p className={styles.headline}>{project.caseStudy.headline}</p>
              <p className={`narrow ${styles.facts}`}>
                {project.status}, {project.year}. {project.shortPlatform.replaceAll(" · ", ", ")}.
              </p>
              <div className={styles.links}>
                <Link className="text-link" href={`/portfolio/${project.slug}`}>
                  Case study
                  <span className="sr-only">: {project.title}</span>
                </Link>
                <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
                  Visit site
                  <span aria-hidden="true" className="cta-icon">
                    <ArrowUpRightGlyph />
                  </span>
                  <span className="sr-only"> ({project.domain}, opens in a new tab)</span>
                </a>
              </div>
            </div>

            {/* A redundant click target for the case study, so it is hidden
             * from assistive tech and skipped by the keyboard. */}
            <Link
              href={`/portfolio/${project.slug}`}
              className={styles.shot}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                sizes={
                  index === 0 ? "(max-width: 899px) 100vw, 60vw" : "(max-width: 899px) 100vw, 50vw"
                }
                className={styles.shotImage}
              />
            </Link>
          </article>
        ))}
      </div>

      <section className={styles.closing} aria-labelledby="portfolio-cta-title">
        <div className={`shell ${styles.closingInner}`}>
          <h2 id="portfolio-cta-title" className="display-2">
            Have something that needs building?
          </h2>
          <Link className="button" href="/contact">
            Tell me about it
          </Link>
        </div>
      </section>
    </main>
  );
}
