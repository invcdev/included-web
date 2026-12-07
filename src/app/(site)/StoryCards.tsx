"use client";

/* eslint-disable @next/next/no-img-element -- photos may be Cloudinary or /public */
import { useEffect, useRef, useState } from "react";

export type StoryCard = {
  quote: string;
  name: string;
  role: string;
  /** A second line under the role, e.g. Alumni. */
  note?: string;
  /** The photo in the circle; the gradient circle shows without one. */
  avatar?: string;
  big: boolean;
  /** The full story (from the Alumni page's Fellows), one entry per paragraph. */
  story?: string[];
};

/**
 * "In their own words" on Ascend and Ascend Africa: the quote cards, each
 * opening the person's full story in a card over the page, as on the Alumni
 * page. A card without a full story just shows its quote.
 */
export function StoryCards({ items, moreLabel }: { items: StoryCard[]; moreLabel: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const shown = open === null ? null : items[open];

  const show = (i: number) => {
    if (items[i].story) setOpen(i);
  };
  // Opened once its contents are on the page, so focus lands on the close button.
  useEffect(() => {
    const d = dialog.current;
    if (open !== null && d && !d.open) d.showModal();
  }, [open]);
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="grid">
      {items.map((s, i) => (
        <div
          className={`c${s.big ? " big" : ""}${s.story ? " has-story" : ""}`}
          key={i}
          onClick={s.story ? () => show(i) : undefined}
        >
          <p>{s.quote}</p>
          {s.story && (
            <button
              type="button"
              className="story-more"
              onClick={(e) => {
                e.stopPropagation();
                show(i);
              }}
            >
              {moreLabel}
              <span className="sr-only">: {s.name}</span>
            </button>
          )}
          <div className="who">
            {s.avatar ? <img className="av" src={s.avatar} alt="" loading="lazy" decoding="async" /> : <i />}
            <div>
              <b>{s.name}</b>
              <span>{s.role}</span>
              {s.note && <span>{s.note}</span>}
            </div>
          </div>
        </div>
      ))}
      </div>

      {/* Closes with Esc, the button, or a click outside the card. */}
      <dialog
        ref={dialog}
        className="story-dialog"
        aria-labelledby="story-dialog-name"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {shown && (
          <div className="story-box">
            <button type="button" className="story-close" onClick={close} aria-label="Close">
              ×
            </button>
            <div className="story-who">
              {shown.avatar ? <img src={shown.avatar} alt="" /> : <i aria-hidden="true" />}
              <div>
                <b id="story-dialog-name">{shown.name}</b>
                <span>{shown.role}</span>
                {shown.note && <span>{shown.note}</span>}
              </div>
            </div>
            {shown.story!.map((p, k) => (
              <p key={k}>{p}</p>
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
