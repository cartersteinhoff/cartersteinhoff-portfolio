import Link from "next/link";
import { projectToneStyle } from "@/data/project-tones";
import { services } from "@/data/services";
import { type PortfolioProject, portfolioProjects, site, upwork } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import { ServiceLedger } from "./service-ledger";
import styles from "./services.module.css";

const description =
  "Product and website design, full-stack development, custom CMS and WordPress work, technical SEO, AI automation, and cloud architecture from strategy through production.";

export const metadata = createPageMetadata({
  title: "Services",
  description,
  path: "/services",
});

const proofStories = [
  {
    slug: "retailboss",
    copy: "Custom publishing, plugins, structured content and technical SEO in one WordPress platform.",
  },
  {
    slug: "pay-it-forward-card-shows",
    copy: "A complete event system from page to database: Next.js, a custom CMS, Vercel Functions and Neon Postgres.",
  },
  {
    slug: "provepharm",
    copy: "A pharmaceutical microsite on headless WordPress, with editors publishing products, news and events.",
  },
] as const satisfies readonly { readonly slug: PortfolioProject["slug"]; readonly copy: string }[];

function getProject(slug: PortfolioProject["slug"]) {
  const project = portfolioProjects.find((item) => item.slug === slug);

  if (!project) {
    throw new Error(`Unknown portfolio project: ${slug}`);
  }

  return project;
}

export default function ServicesPage() {
  return (
    <main>
      <section aria-labelledby="services-title">
        <div className={styles.intro}>
          <div className={`shell ${styles.introGrid}`}>
            <h1 id="services-title" className="display-1">
              Choose the help you need.
            </h1>
            <div>
              <p className="lead">
                These run from the surface down: interface first, infrastructure last. Every service
                can stand on its own, so start with one or combine them when the scope calls for it.
              </p>
              <Link href="/contact" className="text-link">
                Start a conversation
              </Link>
            </div>
          </div>
        </div>
        <ServiceLedger services={services} />
      </section>

      <section className={styles.upwork} aria-labelledby="upwork-proof-title">
        <div className="shell">
          <h2 id="upwork-proof-title" className="display-2">
            {upwork.badge} on Upwork
          </h2>
          <dl className={styles.stats}>
            {upwork.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.quotes}>
            {upwork.testimonials.map((item) => (
              <figure key={item.quote}>
                <blockquote>
                  <p className="display-3">“{item.quote}”</p>
                </blockquote>
                <figcaption>
                  {item.context}, {item.date}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.footnote}>
            {upwork.totalJobs} jobs and {upwork.totalHours} hours as of {upwork.asOf}.{" "}
            <a href={site.upworkUrl} target="_blank" rel="noreferrer">
              View Upwork profile
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>

      <section aria-labelledby="proof-title">
        <div className={styles.proofHead}>
          <h2 id="proof-title" className="shell display-2">
            See the work behind the offer.
          </h2>
        </div>
        <div className={styles.proofGrid}>
          {proofStories.map(({ slug, copy }) => {
            const project = getProject(slug);

            return (
              <Link
                key={slug}
                href={`/portfolio/${slug}`}
                className={styles.proofStory}
                style={projectToneStyle(slug)}
              >
                <h3 className="display-3">{project.title}</h3>
                <p>{copy}</p>
                <span className="text-link">Read the case study</span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
