import Image from "next/image";
import Link from "next/link";
import { DriveInScene } from "@/components/drive-in-scene";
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

const heroSlides = homeContent.heroSlides.map((slide) => {
  const project = portfolioProjects.find((candidate) => candidate.slug === slide.slug);

  if (!project) {
    throw new Error(`Unknown homepage hero project: ${slide.slug}`);
  }

  return { ...slide, title: project.title };
});

const [testimonial] = upwork.testimonials;

export default function Home() {
  return (
    <main className={styles.home}>
      <section className="home-hero">
        <div className="hero-scrim" />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 className={`hero-title ${styles.heroTitle}`}>
              <span className="sr-only">{site.name}. </span>
              {homeContent.heroTitle}
            </h1>
            <div className="hero-bottom">
              <div className={styles.intro}>
                <Image
                  src="/images/carter-steinhoff-headshot.webp"
                  alt="Carter Steinhoff"
                  width={88}
                  height={88}
                  loading="eager"
                  className={styles.headshot}
                />
                <p className={styles.heroText}>{homeContent.heroSummary}</p>
              </div>
              <div className={styles.actions}>
                <Link className={styles.button} href="/contact">
                  Tell me about your project
                </Link>
                <a className={styles.textLink} href="#work">
                  See my work
                </a>
              </div>
              <p className={styles.heroRating}>
                {upwork.rating} out of 5 on Upwork, from {upwork.reviewCount} reviews
              </p>
            </div>
          </div>
        </div>

        {/* Last in the section so the headline and buttons come first for
         * keyboards and screen readers; the scene is stacked behind them. */}
        <DriveInScene slides={heroSlides} />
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
