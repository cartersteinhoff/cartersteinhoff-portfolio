import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightGlyph } from "@/components/arrow-up-right-glyph";
import { ContactInvite } from "@/components/contact-invite";
import { services } from "@/data/services";
import { site, upwork } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import { ServiceSection } from "./service-section";
import styles from "./services.module.css";

const description =
  "Website design and redesign, WordPress and CMS development, web apps, fixes and ongoing care, site moves, and AI automation from a Phoenix designer and developer.";

export const metadata = createPageMetadata({
  title: "Web Design, WordPress & Next.js Services",
  description,
  path: "/services",
});

/* The second testimonial is about fixing sites, so it sits inside that
 * service as its proof. */
const [leadTestimonial] = upwork.testimonials;

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      <section className={styles.offer} aria-labelledby="services-title">
        <div className={styles.offerImage} aria-hidden="true">
          <Image
            src="/images/services-phoenix-dusk.webp"
            alt=""
            fill
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            className={styles.offerImageAsset}
          />
        </div>

        <div className={`${styles.shell} ${styles.offerGrid}`}>
          <div className={styles.offerIntro}>
            <div className={styles.offerIntroContent}>
              <p className="eyebrow">Web design & development</p>
              <h1 id="services-title" className="display-2">
                Choose the help you need.
              </h1>
              <p>
                I’m a designer and developer in Phoenix, and you work with me from the first sketch
                to the live site. Not sure which one you need? Tell me what’s going on and I’ll help
                you work it out.
              </p>
              <Link href="/contact" className={styles.offerCta}>
                Tell me about your project
              </Link>
            </div>
          </div>

          <nav className={styles.index} aria-label="Services">
            <ol>
              {services.map((service) => (
                <li key={service.id} className={styles.indexItem}>
                  <span className={styles.indexNumber} aria-hidden="true">
                    {service.number}
                  </span>
                  <div className={styles.indexText}>
                    {/* Link, not <a>: after a plain anchor jump, Next ignores
                     * the Back button and leaves the next page on screen. */}
                    <Link href={`#${service.id}`} className={styles.indexLink}>
                      {service.title}
                    </Link>
                    <p>{service.summary}</p>
                  </div>
                  <span className={styles.indexArrow} aria-hidden="true">
                    <ArrowUpRightGlyph />
                  </span>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {services.map((service) => (
        <ServiceSection key={service.id} service={service} />
      ))}

      <section className={styles.proofBand} aria-labelledby="upwork-proof-title">
        <div className={styles.shell}>
          <div className={styles.proofBandHead}>
            <div>
              <p className="eyebrow">Verified on Upwork</p>
              <h2 id="upwork-proof-title" className={`display-3 ${styles.proofBandTitle}`}>
                {upwork.badge} on Upwork, with a {upwork.jobSuccess} job success score.
              </h2>
            </div>
            <a
              className={styles.proofBandLink}
              href={site.upworkUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read the reviews on Upwork<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className={styles.proofEvidence}>
            <a
              className={styles.proofProfile}
              href={site.upworkUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Carter's Upwork profile (opens in a new tab)"
            >
              <Image
                src={upwork.profileScreenshot.src}
                alt={upwork.profileScreenshot.alt}
                width={upwork.profileScreenshot.width}
                height={upwork.profileScreenshot.height}
                sizes="(max-width: 767px) 100vw, 576px"
                className={styles.proofProfileImage}
              />
            </a>

            <dl className={styles.proofStats}>
              {upwork.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className={styles.proofQuote}>
            <blockquote>
              <p className="display-4">“{leadTestimonial.quote.replaceAll("'", "’")}”</p>
            </blockquote>
            <figcaption>
              {leadTestimonial.context} · {leadTestimonial.date}
            </figcaption>
          </figure>

          <p className={styles.proofFootnote}>
            {upwork.totalJobs} jobs and {upwork.totalHours} hours on Upwork as of {upwork.asOf}.
          </p>
        </div>
      </section>

      <ContactInvite
        compact
        id="services-contact-title"
        title="Tell me what you need help with."
        text="A few rough sentences are enough. I’ll read them and reply directly."
      />
    </main>
  );
}
