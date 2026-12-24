"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import styles from "./horizon-view.module.css";

type HorizonImage = { readonly src: string; readonly alt: string };

type HorizonViewProps = {
  readonly title: string;
  readonly image: HorizonImage;
  /** Swapped in on narrow screens, where a desktop capture is unreadable. */
  readonly portrait?: HorizonImage;
  readonly eager?: boolean;
  /** The layers under the line. Always in the document, whatever is showing. */
  readonly children: ReactNode;
};

/* Percent of the frame given to the system. */
const MIN = 6;
const MAX = 90;
const REST = 42;
const BURIED = 6;
const STEP = 6;

const clamp = (value: number) => Math.min(MAX, Math.max(MIN, value));

export function HorizonView({ title, image, portrait, eager, children }: HorizonViewProps) {
  const [depth, setDepth] = useState(REST);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const controlRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<{ startY: number; startDepth: number; moved: boolean } | null>(null);
  const touchedRef = useRef(false);
  const id = useId();

  /* One scroll response: the ground rises to its resting height the first
   * time a frame is properly in view, which also shows that the line moves.
   * Without script, or with reduced motion, it simply starts there. */
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (frame.getBoundingClientRect().top < window.innerHeight * 0.75) return;

    setDepth(BURIED);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!touchedRef.current) setDepth(REST);
      },
      { threshold: 0.45 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    controlRef.current?.focus({ preventScroll: true });
    touchedRef.current = true;
    dragRef.current = { startY: event.clientY, startDepth: depth, moved: false };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const height = frameRef.current?.clientHeight;
    if (!drag || !height) return;

    const travelled = drag.startY - event.clientY;
    if (!drag.moved && Math.abs(travelled) < 4) return;
    drag.moved = true;
    setIsDragging(true);
    setDepth(clamp(drag.startDepth + (travelled / height) * 100));
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setIsDragging(false);
    /* A tap without a drag opens the ground fully, or closes it again. */
    if (!drag.moved && event.type === "pointerup") {
      setDepth(depth > (REST + MAX) / 2 ? REST : MAX);
    }
  }

  const system = Math.round(depth);

  return (
    <div
      ref={frameRef}
      className={`${styles.frame} ${portrait ? styles.hasPortrait : ""}`}
      style={{ "--line": `${100 - depth}%` } as CSSProperties}
      data-dragging={isDragging}
      data-horizon
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        sizes="(max-width: 767px) 945px, 100vw"
        className={`${styles.interface} ${styles.landscape}`}
      />
      {portrait ? (
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          loading="lazy"
          sizes="(max-width: 767px) 100vw, 1px"
          className={`${styles.interface} ${styles.portrait}`}
        />
      ) : null}

      <label className="sr-only" htmlFor={id}>
        Show the system behind {title}
      </label>
      <input
        ref={controlRef}
        id={id}
        className={styles.control}
        type="range"
        min={MIN}
        max={MAX}
        step={STEP}
        value={system}
        onChange={(event) => {
          touchedRef.current = true;
          setDepth(clamp(Number(event.currentTarget.value)));
        }}
        aria-valuetext={`${system}% system, ${100 - system}% interface`}
      />

      <div className={styles.ground}>{children}</div>

      <div
        className={styles.line}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        aria-hidden="true"
        data-horizon-line
      >
        <span className={styles.grip}>
          <svg viewBox="0 0 12 20" aria-hidden="true">
            <path d="M6 0l5 7H1zM6 20l5-7H1z" fill="currentColor" />
          </svg>
          Drag to see underneath
        </span>
      </div>
    </div>
  );
}
