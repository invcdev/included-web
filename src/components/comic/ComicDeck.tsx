"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { ComicChapter } from "@/content/pages/resources";
import { ComicCover, hasPictureCover } from "./ComicCover";
import { chapterHref, coverNo } from "./chapter";

/**
 * The comic universe cards on /resources. They share the row equally; the
 * first tap on a card opens it out (its full cover, a line about it and "Tap
 * again to read"), and a second tap goes to its page. With a mouse, hovering
 * opens a card, so one click reads it.
 */
export function ComicDeck({ chapters, tapAgain, art }: { chapters: ComicChapter[]; tapAgain: string; art: string[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="cu-deck" onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}>
      {chapters.map((c, i) => (
        <Link
          key={c.id}
          href={chapterHref(c)}
          className="dk"
          data-open={open === i}
          aria-label={`${c.label}: ${c.title}. ${c.sub}`}
          onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
          // Keyboard focus opens a card (Enter then reads it). A tap also focuses the link, so
          // only focus that the browser shows as keyboard focus counts, or the first tap would read.
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOpen(i)}
          onClick={(e) => {
            // First tap opens the card; the second (on the open card) follows the link.
            if (open !== i) {
              e.preventDefault();
              setOpen(i);
            }
          }}
        >
          <ComicCover chapter={c} art={art} />
          {!hasPictureCover(c) && <span className="num">{coverNo(c.label)}</span>}
          <span className="tag">{c.category}</span>
          <span className="b">
            <span className="t">{c.title}</span>
            <span className="d">{c.sub}</span>
            <span className="again">{tapAgain}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
