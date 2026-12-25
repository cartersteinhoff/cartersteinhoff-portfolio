import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/home";
import { portfolioProjects, site, upwork } from "@/data/site";
import styles from "./home.module.css";

const featuredProjects = homeContent.featuredProjects.map(({ slug, summary }) => {
  const project = portfolioProjects.find((candidate) => candidate.slug === slug);

  if (!project) {
    throw new Error(`Unknown featured homepage project: ${slug}`);
  }

  return { project, summary };
});

const [testimonial] = upwork.testimonials;

export default function Home() {
  return (
    <main className={styles.home}>
      <section className="home-hero">
        <div className="hero-scenes" aria-hidden="true">
          <Image
            src="/images/studio-hero-v3.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="hero-scene hero-scene-studio"
            data-hero-scene="studio"
          />
          {/* The desk now owns the second cut, but both later scenes remain
           * lazy and low priority behind the preloaded LCP image. Because the
           * stacked frames overlap the viewport, the browser still discovers
           * them early enough for the fast sequence. */}
          <Image
            src="/images/desk-night-hero.webp"
            alt=""
            fill
            loading="lazy"
            fetchPriority="low"
            sizes="100vw"
            className="hero-scene hero-scene-desk"
            data-hero-scene="desk"
          />
          <Image
            src="/images/phoenix-moonrise-hero.webp"
            alt=""
            fill
            loading="lazy"
            fetchPriority="low"
            sizes="100vw"
            className="hero-scene hero-scene-moonrise"
            data-hero-scene="moonrise"
          />
          <div className="hero-light-shift" />
        </div>
        <div className="hero-scrim" />

        <div className={styles.heroInner}>
          <h1 className={`hero-title ${styles.heroTitle}`}>
            <span className="sr-only">{site.name}. </span>
            {homeContent.heroTitle}
          </h1>
          <div className="hero-bottom">
            <p className={styles.heroText}>{homeContent.heroSummary}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href="/contact">
                Tell me about your project
              </Link>
              <a className={styles.textLink} href="#work">
                See my work
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.shell} ${styles.proof}`} aria-label="Client feedback">
        <figure className={styles.quote}>
          <blockquote>“{testimonial.quote.replaceAll("'", "’")}”</blockquote>
          <figcaption>Upwork client, {testimonial.date}</figcaption>
        </figure>
        <div className={styles.rating}>
          <p className={styles.ratingLead}>
            {upwork.jobSuccess} job success and a {upwork.rating} out of 5 rating on Upwork
          </p>
          <p>
            From {upwork.totalJobs} jobs and {upwork.reviewCount} reviews, as of {upwork.asOf}.
          </p>
          <a className={styles.textLink} href={site.upworkUrl} target="_blank" rel="noreferrer">
            Read the reviews<span className="sr-only"> on Upwork (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section
        id="work"
        className={`${styles.shell} ${styles.work}`}
        aria-labelledby="work-title"
        data-home-work
      >
        <h2 id="work-title" className={styles.workTitle}>
          Recent work
        </h2>
        {featuredProjects.map(({ project, summary }) => (
          <article
            key={project.slug}
            className={styles.project}
            aria-labelledby={`home-project-${project.slug}`}
            data-home-project={project.slug}
          >
            <Link
              className={styles.shot}
              href={`/portfolio/${project.slug}`}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1500px) calc(100vw - 4rem), 1436px"
              />
            </Link>
            <div className={styles.projectCopy}>
              <h3 id={`home-project-${project.slug}`} className={styles.projectTitle}>
                {project.title}
              </h3>
              <div>
                <p className={styles.projectText}>{summary}</p>
                <Link className={styles.textLink} href={`/portfolio/${project.slug}`}>
                  See how it was built<span className="sr-only">: {project.title}</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
        <p className={styles.allWork}>
          <Link className={styles.textLink} href="/portfolio">
            See all {portfolioProjects.length} projects
          </Link>
        </p>
      </section>

      <section className={styles.contact} aria-labelledby="home-contact-title">
        <Image
          src="/images/phoenix-night.webp"
          alt=""
          fill
          sizes="100vw"
          className={styles.contactImage}
        />
        <div className={`${styles.shell} ${styles.contactInner}`}>
          <h2 id="home-contact-title" className={styles.contactTitle}>
            What do you need built?
          </h2>
          <p className={styles.heroText}>
            Send me a few lines about it, even if the idea is still rough.
          </p>
          <div className={styles.actions}>
            <Link className={styles.button} href="/contact">
              Tell me about your project
            </Link>
            <a className={styles.textLink} href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
