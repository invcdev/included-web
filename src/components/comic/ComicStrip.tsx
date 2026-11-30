import React from "react";
import Link from "next/link";
import type { ComicChapter } from "@/content/pages/resources";
import { ComicCover, hasPictureCover } from "./ComicCover";
import { chapterHref, coverNo, isLive } from "./chapter";

/** The strip of every chapter at the end of an issue page; the one being read is outlined in white. */
export function ComicStrip({
  chapters,
  current,
  heading,
  art,
}: {
  chapters: ComicChapter[];
  current: number;
  heading: string;
  art: string[];
}) {
  return (
    <section className="more" aria-labelledby="cu-strip">
      <div className="cw">
        <div className="hd">
          <h2 id="cu-strip">{heading}</h2>
          <Link className="ghost" href="/resources#comic-universe">
            Back to resources
          </Link>
        </div>
        <div className="grid">
          {chapters.map((c, i) => (
            <Link key={c.id} className="card" href={chapterHref(c)} aria-current={i === current ? "page" : undefined}>
              <div className="cv">
                <ComicCover chapter={c} art={art} />
                {!hasPictureCover(c) && <div className="n">{coverNo(c.label)}</div>}
                <span className={`st${isLive(c) ? " live" : ""}`}>{isLive(c) ? "Read now" : "Coming soon"}</span>
              </div>
              <small>{c.label}</small>
              <h4>{c.title}</h4>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
