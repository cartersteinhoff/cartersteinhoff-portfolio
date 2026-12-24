import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { PhoenixTime } from "@/components/phoenix-time";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import styles from "./contact.module.css";

const description =
  "Contact Carter Steinhoff about website design, Next.js or WordPress development, custom CMS work, AI automation, and cloud delivery.";

export const metadata = createPageMetadata({
  title: "Contact",
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <div className={styles.scene} aria-hidden="true">
        <Image
          src="/images/phoenix-night.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
        />
      </div>
      <div className={`shell ${styles.grid}`}>
        <header className={styles.copy}>
          <h1 className="display-1">Bring me the hard part.</h1>
          <p className="lead">
            Tell me what you’re thinking, even if it is still rough. I’ll ask the useful questions
            and reply directly.
          </p>
          <aside className={styles.details} aria-label="Direct contact details">
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <nav aria-label="Professional profiles">
              <a className="text-link" href={site.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a className="text-link" href={site.upworkUrl} target="_blank" rel="noreferrer">
                Upwork<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </nav>
            <PhoenixTime />
          </aside>
        </header>

        <section className={styles.panel} aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="display-3">
            Tell me what you’re making.
          </h2>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
