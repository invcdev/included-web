"use client";

/* eslint-disable @next/next/no-img-element -- photos may be Cloudinary or /public */
import { useCallback, useEffect, useRef, useState } from "react";

/** company: shown above \u201cAlumni\u201d; empty for Fellows with no company. */
export type NotableCard = { name: string; company: string; year: string; quote: string; photo: string };

/**
 * "Notable alumni" on the Ascend page: the Alumni page's Fellows as a row of
 * cards that scrolls sideways (swipe, trackpad or the arrows), with a bar
 * showing how far along you are. Each photo fills its box.
 */
export function NotableAlumni({ cards }: { cards: NotableCard[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ atStart: true, atEnd: false, seen: 0 });

  const update = useCallback(() => {
    const r = row.current;
    if (!r) return;
    const max = r.scrollWidth - r.clientWidth;
    setState({
      atStart: r.scrollLeft <= 6,
      atEnd: r.scrollLeft >= max - 6,
      seen: r.scrollWidth ? Math.min(1, (r.scrollLeft + r.clientWidth) / r.scrollWidth) : 1,
    });
  }, []);

  useEffect(() => {
    const r = row.current;
    if (!r) return;
    update();
    r.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      r.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const move = (dir: 1 | -1) => {
    const r = row.current;
    const card = r?.querySelector<HTMLElement>(".na-card");
    if (!r || !card) return;
    const gap = parseFloat(getComputedStyle(r).columnGap) || 0;
    r.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <div className="na">
      <div className="na-arrows">
        <button type="button" onClick={() => move(-1)} disabled={state.atStart} aria-label="Previous alumni">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" onClick={() => move(1)} disabled={state.atEnd} aria-label="Next alumni">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="na-row" ref={row} role="list" aria-label="Notable alumni">
        {cards.map((c, i) => (
          <article className="na-card" role="listitem" key={i}>
            <div className="na-photo">
              <img className="na-face" src={c.photo} alt={c.name} loading="lazy" decoding="async" />
              {c.year && <span className="na-year">{c.year}</span>}
            </div>
            <blockquote className="na-quote">{c.quote}</blockquote>
            <div className="na-who">
              <b>{c.name}</b>
              {/* The company, then "Alumni" under it. With no company, "Alumni" then a blank line, so every card's footer lines up. */}
              {c.company && <span>{c.company}</span>}
              <span>Alumni</span>
              {!c.company && <span aria-hidden="true">{"\u00a0"}</span>}
            </div>
          </article>
        ))}
      </div>

      <div className="na-progress" aria-hidden="true">
        <i style={{ width: `${Math.round(state.seen * 100)}%` }} />
      </div>
    </div>
  );
}
