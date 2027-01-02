import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import type { ServiceOffering, ServiceProof } from "@/data/services";
import { portfolioProjects } from "@/data/site";
import styles from "./services.module.css";

/* Matches the picture column in services.module.css. */
const pictureSizes = "(max-width: 899px) 100vw, (max-width: 1500px) 56vw, 820px";

export function ServiceSection({ service }: { readonly service: ServiceOffering }) {
  const titleId = `${service.id}-title`;

  return (
    <section id={service.id} className={styles.service} aria-labelledby={titleId}>
      <div className={`${styles.shell} ${styles.serviceGrid}`}>
        <div className={styles.serviceHead}>
          <p className={styles.serviceNumber} aria-hidden="true">
            {service.number}
          </p>
          <h2 id={titleId} className={styles.serviceTitle}>
            {service.title}
          </h2>
          <p className={styles.serviceDetail}>{service.detail}</p>
        </div>

        <figure className={styles.serviceFigure}>
          <ServicePicture proof={service.proof} />
          <figcaption className={styles.serviceCaption}>
            {service.proof.kind === "quote" ? (
              service.proof.source
            ) : (
              <Link
                href={`/portfolio/${service.proof.slug}${service.proof.hash ?? ""}` as Route}
                className={styles.serviceExample}
              >
                {service.proof.label}
              </Link>
            )}
          </figcaption>
        </figure>

        <div className={styles.serviceBody}>
          <ul className={styles.serviceList} aria-label={`${service.title} includes`}>
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className={styles.serviceAsk} href={`/contact?service=${service.id}`}>
            {service.askLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServicePicture({ proof }: { readonly proof: ServiceProof }) {
  switch (proof.kind) {
    case "comparison": {
      const { before, after } = getComparison(proof.slug);
      return (
        <div className={styles.serviceFrame}>
          <BeforeAfterSlider
            before={{ src: before.image, label: "Before" }}
            after={{ src: after.image, label: "After" }}
            ariaLabel={`${before.alt}. Compared with ${after.alt}.`}
            sizes={pictureSizes}
          />
        </div>
      );
    }

    case "image":
      return (
        <div className={styles.serviceFrame}>
          <Image
            src={proof.image}
            alt={proof.alt}
            width={1440}
            height={1000}
            sizes={pictureSizes}
            className={styles.serviceImage}
          />
        </div>
      );

    case "quote":
      return (
        <div className={`${styles.serviceFrame} ${styles.servicePlane}`}>
          <Image
            src="/images/phoenix-moonrise-hero.webp"
            alt=""
            fill
            sizes={pictureSizes}
            className={styles.servicePlaneImage}
          />
          <blockquote className={styles.serviceQuote}>
            “
            {proof.quote
              .replaceAll("'", "’")
              .split(/(\S+-\S+)/)
              .map((part) =>
                part.includes("-") ? (
                  <span key={part} className={styles.unbroken}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            ”
          </blockquote>
        </div>
      );

    case "steps":
      return (
        <div className={`${styles.serviceFrame} ${styles.servicePlane}`}>
          <ol className={styles.serviceSteps}>
            {proof.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      );
  }
}

function getComparison(slug: string) {
  const project = portfolioProjects.find((item) => item.slug === slug);

  if (!project || !("comparison" in project.caseStudy)) {
    throw new Error(`No before-and-after pictures for: ${slug}`);
  }

  return project.caseStudy.comparison;
}
