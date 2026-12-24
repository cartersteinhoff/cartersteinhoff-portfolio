import Image from "next/image";
import Link from "next/link";
import { ProjectCrossSection } from "@/components/project-cross-section";
import { homeContent } from "@/data/home";
import { projectToneStyle } from "@/data/project-tones";
import { portfolioProjects, site, upwork } from "@/data/site";
import styles from "./home.module.css";

const featuredProjects = homeContent.featuredProjectSlugs.map((slug) => {
  const project = portfolioProjects.find((candidate) => candidate.slug === slug);
  if (!project) throw new Error(`Unknown featured homepage project: ${slug}`);

  /* Lead with the hardest decision in the build. Where a project has no
   * recorded decisions, its opening constraint says the same kind of thing. */
  const thesis =
    "decisions" in project.caseStudy
      ? project.caseStudy.decisions[0]
      : { title: project.caseStudy.story[0].title, body: project.caseStudy.story[0].body };

  return { project, thesis };
});

const [quote] = upwork.testimonials;

export default function Home() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="home-title" data-home-hero>
        <div className={styles.scene} aria-hidden="true">
          <Image
            src="/images/horizon-dusk.webp"
            alt=""
            fill
            preload
            sizes="(max-width: 767px) 180vw, 100vw"
            className={styles.sceneImage}
          />
        </div>

        <h1 id="home-title" className={styles.title}>
          <span className={styles.nameWindow}>
            <span className={styles.name}>
              <span>Carter </span>
              <span>Steinhoff</span>
            </span>
            <span className="sr-only">. </span>
          </span>
          <span className={styles.statement}>Products from interface to infrastructure.</span>
        </h1>

        <div className={styles.below}>
          <p className="lead">{homeContent.heroSummary}</p>
          <div className={styles.actions}>
            <Link className="button" href="/portfolio">
              See the work
            </Link>
            <Link className="text-link" href="/contact">
              Start a project
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Selected work" data-home-proof>
        {featuredProjects.map(({ project, thesis }) => (
          <article
            key={project.slug}
            className={styles.project}
            style={projectToneStyle(project.slug)}
            aria-labelledby={`home-project-${project.slug}`}
            data-home-project={project.slug}
          >
            <div className={`shell ${styles.projectCopy}`} data-project-copy>
              <h2 id={`home-project-${project.slug}`} className="display-1">
                {project.title}
              </h2>
              <div className={styles.thesis}>
                <p className="display-4">{thesis.title}</p>
                <p>{thesis.body}</p>
                <Link className="text-link" href={`/portfolio/${project.slug}`}>
                  Read the case study<span className="sr-only">: {project.title}</span>
                </Link>
              </div>
            </div>
            <ProjectCrossSection project={project} />
          </article>
        ))}
      </section>

      <section className={styles.closing} aria-label="Working together">
        <div className={`shell ${styles.closingGrid}`}>
          <figure className={styles.quote}>
            <blockquote>
              <p className="display-2">“{quote.quote}”</p>
            </blockquote>
            <figcaption>
              Client review,{" "}
              <a href={site.upworkUrl} target="_blank" rel="noreferrer">
                Upwork<span className="sr-only"> (opens in a new tab)</span>
              </a>
              , {quote.date}
            </figcaption>
          </figure>
          <div className={styles.closingActions}>
            <Link className="button" href="/contact">
              Start a project
            </Link>
            <Link className="text-link" href="/portfolio">
              See all {portfolioProjects.length} projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
