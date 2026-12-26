"use client";

/* eslint-disable @next/next/no-img-element -- falls back to the plain logo image */
import { useEffect, useRef } from "react";
import styles from "./AnimatedMark.module.css";

/** One loop: about 5.4s of animation, the finished logo held, then a short fade before it starts again. */
const CYCLE_MS = 9000;
const FADE_MS = 450;

/**
 * The Ascend logo in "Introducing Ascend", animated on a loop while it is on
 * screen: the underline draws in, the chart rises, the A sweeps in, the letters
 * rise behind a spark, the E's colour block lights up, "By Included VC" writes
 * in and a shine runs along the underline. The finished logo holds for a few
 * seconds, fades out and the animation starts again.
 *
 * `svg` is the logo drawn inline (see ascendMarks.ts). Without it (a different
 * image chosen in the admin) the plain image shows. Visitors who ask for less
 * motion, and browsers without JavaScript, see the finished logo straight away.
 */
export function AnimatedMark({
  svg,
  url,
  alt,
  width,
  height,
  className,
}: {
  svg?: string;
  url: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Hide the parts (until now the finished logo showed), then play on a loop while in view.
    el.classList.add(styles.ready);
    const timers: number[] = [];
    const clear = () => timers.splice(0).forEach((t) => window.clearTimeout(t));
    const cycle = () => {
      el.classList.remove(styles.fade, styles.play);
      void el.offsetWidth; // restart the CSS animations
      el.classList.add(styles.play);
      timers.push(window.setTimeout(() => el.classList.add(styles.fade), CYCLE_MS - FADE_MS));
      timers.push(window.setTimeout(cycle, CYCLE_MS));
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        clear();
        if (entry.isIntersecting) cycle();
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, [svg]);

  if (!svg) return <img className={className} src={url} alt={alt} width={width} height={height} />;
  return (
    <span
      ref={ref}
      className={`${className ?? ""} ${styles.mark}`}
      role="img"
      aria-label={alt}
      // The drawing itself is decoration; the label above names it.
      dangerouslySetInnerHTML={{ __html: svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ') }}
    />
  );
}
