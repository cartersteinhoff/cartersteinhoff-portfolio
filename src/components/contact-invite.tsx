import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import actions from "./actions.module.css";
import styles from "./contact-invite.module.css";

type ContactInviteProps = {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  /** Shorter, with a heading that stays below the page's own h1. */
  readonly compact?: boolean;
};

/** The closing section that hands a reader over to the contact page. */
export function ContactInvite({ id, title, text, compact = false }: ContactInviteProps) {
  return (
    <section
      className={`${styles.invite} ${compact ? styles.compact : ""}`}
      aria-labelledby={id}
      data-contact-invite
    >
      <Image src="/images/phoenix-night.webp" alt="" fill sizes="100vw" className={styles.image} />
      <div className={styles.inner}>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        <p className={styles.text}>{text}</p>
        <div className={actions.actions}>
          <Link className={actions.button} href="/contact">
            Tell me about your project
          </Link>
          <a className={actions.textLink} href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
