"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./drive-in.module.css";

export type DriveInSlide = {
  slug: string;
  title: string;
  label: string;
  image: string;
  glow: string;
};

const SLIDE_DURATION = 2_000;
/* The first project has already been on screen while the page loaded. */
const FIRST_SLIDE_DURATION = 1_000;
const LOAD_CHECK_INTERVAL = 100;

export function DriveInScreen({ slides }: { slides: DriveInSlide[] }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const hasAdvanced = useRef(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  /* Holding under keyboard focus keeps the link from changing destination
   * just before it is used. */
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing || held) return;

    const next = (index + 1) % slides.length;
    let timeoutId: number;
    const advance = () => {
      /* On a slow connection, wait only as long as the next project needs. */
      if (linkRef.current?.querySelectorAll("img")[next]?.complete) {
        hasAdvanced.current = true;
        setIndex(next);
      } else {
        timeoutId = window.setTimeout(advance, LOAD_CHECK_INTERVAL);
      }
    };
    timeoutId = window.setTimeout(
      advance,
      hasAdvanced.current ? SLIDE_DURATION : FIRST_SLIDE_DURATION,
    );
    return () => window.clearTimeout(timeoutId);
  }, [playing, held, index, slides.length]);

  const current = slides[index];

  return (
    <div className={styles.light} style={{ "--glow": current.glow } as CSSProperties}>
      <div className={styles.spill} />
      <div className={styles.screen} data-drive-in-screen>
        <Link
          ref={linkRef}
          href={`/portfolio/${current.slug}`}
          className={styles.screenLink}
          aria-label={`See how ${current.title} was built`}
          onFocus={(event) => setHeld(event.currentTarget.matches(":focus-visible"))}
          onBlur={() => setHeld(false)}
        >
          <span className={styles.picture}>
            {slides.map((slide, slideIndex) => (
              <Image
                key={slide.slug}
                src={slide.image}
                alt=""
                fill
                preload={slideIndex === 0}
                loading={slideIndex === 0 ? undefined : slideIndex === 1 ? "eager" : "lazy"}
                fetchPriority={slideIndex < 2 ? undefined : "low"}
                sizes="(max-width: 767px) 84vw, (max-width: 1100px) and (orientation: portrait) 84vw, 54vw"
                className={styles.slide}
                data-active={slideIndex === index}
              />
            ))}
          </span>
          <span className={styles.caption}>
            <span className={styles.captionTitle}>{current.title}</span>
            <span className={styles.captionLabel}>{current.label}</span>
          </span>
        </Link>
        <button
          type="button"
          className={styles.toggle}
          aria-label={playing ? "Pause the project slideshow" : "Play the project slideshow"}
          onClick={() => setPlaying((value) => !value)}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <path d={playing ? "M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z" : "M3 1.2v9.6L10.6 6z"} />
          </svg>
        </button>
      </div>
    </div>
  );
}
