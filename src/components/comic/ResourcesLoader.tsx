"use client";

/* eslint-disable @next/next/no-img-element -- a small static logo on the loading screen */
import React, { useEffect, useRef, useState } from "react";

const COUNT_MS = 1100;

/**
 * The loading screen when /resources opens: the logo, a counter from 000 to
 * 100 and a line under it, then a 400ms fade. It covers a page that is already
 * rendered (search engines and screen readers get the page). If the script
 * never runs, a CSS animation fades it out anyway (comic.css).
 */
export function ResourcesLoader({ line }: { line: string }) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const total = still ? 0 : COUNT_MS;
    const tick = (t: number) => {
      const p = total ? Math.min(1, (t - start) / total) : 1;
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3)))); // ease out
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 420);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;
  return (
    <div className={`cu-loader${done ? " done" : ""}`} aria-hidden="true">
      <img src="/site/invc-logo-rev.png" alt="" width={150} height={44} />
      <div className="n">{String(n).padStart(3, "0")}</div>
      <small>{line}</small>
    </div>
  );
}
