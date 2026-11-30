import React from "react";
import Image from "next/image";
import type { ComicBlock as Block } from "@/content/pages/resources";

const OPS = new Set(["×", "x", "+", "−", "-", "÷", "/", "=", "→"]);

/**
 * One block of a comic: an illustrated panel (with an optional timestamp pill
 * and speech bubbles), a caption bar, or an infographic card (flow, 5 x 4
 * grid, checklist, equation). All text is rendered as text, never as HTML.
 */
export function ComicBlock({ block: b, className, index }: { block: Block; className?: string; index: number }) {
  switch (b.kind) {
    case "panel":
      return (
        <figure className={`panel ${className ?? ""}`} data-i={index}>
          <Image
            src={b.image.url}
            alt={b.image.alt}
            width={b.image.width}
            height={b.image.height}
            sizes="(max-width: 760px) 100vw, 760px"
            priority={index < 2}
          />
          {b.timestamp && <span className="stamp">{b.timestamp}</span>}
          {b.bubbles.map((bb, i) => (
            <span key={i} className={`bubble ${bb.tail}`} style={{ left: `${bb.x}%`, top: `${bb.y}%` }}>
              {bb.speaker && <b>{bb.speaker}</b>}
              {bb.text}
            </span>
          ))}
        </figure>
      );
    case "caption":
      return (
        <div className={`caption ${className ?? ""}`} data-i={index}>
          <p>{b.text}</p>
        </div>
      );
    case "flow":
      return (
        <section className={`info ${className ?? ""}`} data-i={index}>
          <h3>{b.title}</h3>
          <ol className="flow">
            {b.steps.map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="arrow" aria-hidden="true" />}
                <li>
                  <small>Step {i + 1}</small>
                  {s}
                </li>
              </React.Fragment>
            ))}
          </ol>
          {b.note && <p className="note">{b.note}</p>}
        </section>
      );
    case "grid":
      return (
        <section className={`info ${className ?? ""}`} data-i={index}>
          <h3>{b.title}</h3>
          <div className="squares" role="img" aria-label={`${b.highlighted} of 20: ${b.highlightLabel}`}>
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i} className={i < b.highlighted ? "on" : undefined} />
            ))}
          </div>
          <div className="legend">
            <span>
              <i className="on" /> {b.highlightLabel}
            </span>
            <span>
              <i /> {b.otherLabel}
            </span>
          </div>
          {b.note && <p className="note">{b.note}</p>}
        </section>
      );
    case "checklist":
      return (
        <section className={`info ${className ?? ""}`} data-i={index}>
          <h3>{b.title}</h3>
          <ul className="checks">
            {b.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </section>
      );
    case "equation": {
      const lastTerm = b.terms.reduce((at, t, i) => (OPS.has(t.trim()) ? at : i), -1);
      return (
        <section className={`info ${className ?? ""}`} data-i={index}>
          <h3>{b.title}</h3>
          <div className="eq">
            {b.terms.map((t, i) =>
              OPS.has(t.trim()) ? (
                <span key={i} className="op" aria-hidden={t.trim() === "→" || undefined}>
                  {t.trim()}
                </span>
              ) : (
                <span key={i} className={`t${i === lastTerm && b.terms.some((x) => x.trim() === "=") ? " last" : ""}`}>
                  {t}
                </span>
              ),
            )}
          </div>
          {b.note && <p className="note">{b.note}</p>}
        </section>
      );
    }
  }
}
