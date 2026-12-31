import { getImageProps } from "next/image";
import styles from "./drive-in.module.css";
import { DriveInScreen, type DriveInSlide } from "./drive-in-screen";

/* Two framings of one place. The upright one keeps the whole screen in view
 * above the copy; cropping the wide frame would cut it in half. */
const wide = getImageProps({
  src: "/images/drive-in-wide.webp",
  alt: "",
  width: 3344,
  height: 1882,
  sizes: "(max-aspect-ratio: 16/9) 125vw, 100vw",
}).props;
const tall = getImageProps({
  src: "/images/drive-in-tall.webp",
  alt: "",
  width: 1882,
  height: 3344,
  sizes: "100vw",
}).props;

export function DriveInScene({ slides }: { slides: DriveInSlide[] }) {
  return (
    <div className={`hero-photo ${styles.stage}`}>
      <div className={styles.scene}>
        <picture>
          <source
            media="(max-width: 767px), (max-width: 1100px) and (orientation: portrait)"
            srcSet={tall.srcSet}
            sizes={tall.sizes}
          />
          <img {...wide} alt="" loading="eager" fetchPriority="high" className={styles.backdrop} />
        </picture>
        <DriveInScreen slides={slides} />
      </div>
    </div>
  );
}
