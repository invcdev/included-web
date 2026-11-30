"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComicChapter } from "@/content/pages/resources";
import { siteConfig } from "@/config/site";
import { ComicBlock } from "./ComicBlock";
import { ComicCover } from "./ComicCover";
import { chapterHref, comicPageCount, coverNo, pageCount, pdfDownloadUrl, pdfPageUrl, type ChapterLink } from "./chapter";

const MODE_KEY = "ivc-comic-mode";

const Chevron = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);
const LEFT = "M15 18l-6-6 6-6";

/** A Cloudinary image at most w wide (other images are used as they are). */
function sizedPage(url: string, w: number) {
  return url.includes("res.cloudinary.com/") && url.includes("/image/upload/")
    ? url.replace("/image/upload/", `/image/upload/w_${w},c_limit,f_auto,q_auto/`)
    : url;
}

/** Scroll so an element sits just below the sticky site header and chapter bar. */
function scrollBelowBar(bar: HTMLElement | null, el: Element | null, behavior: ScrollBehavior = "auto", extra = 0) {
  if (!el) return;
  const room = bar ? (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight : 128;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - room - extra, behavior });
}
const RIGHT = "M9 18l6-6-6-6";

/**
 * The interactive part of an issue page: the sticky chapter and mode bar, the
 * comic in Scroll or Pages mode (or the coming-soon card), the outro banner
 * and the end-of-episode controls.
 */
export function ComicReader({
  chapter,
  index,
  chapters,
  eyebrow,
  endNote,
  art,
}: {
  chapter: ComicChapter;
  index: number;
  chapters: ChapterLink[];
  eyebrow: string;
  endNote: string;
  art: string[];
}) {
  const router = useRouter();
  const n = pageCount(chapter);
  const live = n > 0;
  const pdf = chapter.pdf;
  // The comic's pages: uploaded page images, or (with none) the pages of its PDF.
  const usePdfPages = !chapter.pages.length && Boolean(pdf);
  const comicPages = comicPageCount(chapter);
  const [mode, setMode] = useState<"strip" | "page">("strip");
  const [page, setPage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Neighbouring chapters: any (for the arrows) and readable ones (for the end card).
  const prevAny = index > 0 ? index - 1 : -1;
  const nextAny = index < chapters.length - 1 ? index + 1 : -1;
  const findLive = (d: -1 | 1) => {
    for (let i = index + d; i >= 0 && i < chapters.length; i += d) if (chapters[i].live) return i;
    return -1;
  };
  const prevLive = findLive(-1);
  const nextLive = findLive(1);
  // "Read Episode 1" on a coming-soon page goes to the latest readable chapter.
  const latestLive = chapters.map((c) => c.live).lastIndexOf(true);

  const go = useCallback((i: number) => i >= 0 && router.push(chapterHref(chapters[i])), [router, chapters]);

  // Remember the reading mode between visits.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the browser after hydration
      if (localStorage.getItem(MODE_KEY) === "page") setMode("page");
    } catch {}
  }, []);

  const scrollToEl = (el: Element | null, behavior: ScrollBehavior = "auto", extra = 0) =>
    scrollBelowBar(barRef.current, el, behavior, extra);

  // Scroll mode: the page counter and progress bar follow the reader down the comic.
  useEffect(() => {
    if (!live || mode !== "strip") return;
    const onScroll = () => {
      const wrap = blocksRef.current;
      if (!wrap) return;
      const y = window.innerHeight * 0.35;
      let p = 0;
      Array.from(wrap.children).forEach((k, i) => {
        if (k.getBoundingClientRect().top < y) p = i;
      });
      const r = wrap.getBoundingClientRect();
      setPage(p);
      setProgress(Math.min(1, Math.max(0, (y - r.top) / r.height)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [live, mode]);

  const turn = useCallback(
    (d: -1 | 1) => {
      if (page + d >= n) {
        scrollBelowBar(barRef.current, endRef.current, "smooth", 40);
        return;
      }
      if (page + d < 0) return;
      setPage(page + d);
      scrollBelowBar(barRef.current, stageRef.current);
    },
    [page, n],
  );

  const switchMode = (m: "strip" | "page") => {
    setMode(m);
    try {
      localStorage.setItem(MODE_KEY, m);
    } catch {}
    if (m === "page") scrollToEl(stageRef.current);
    else requestAnimationFrame(() => scrollToEl(blocksRef.current?.children[page] ?? null));
  };

  // Keys: ← → or A D. In Pages mode they turn the page; otherwise they change chapter.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = (e.target as HTMLElement).tagName;
      if (t === "SELECT" || t === "INPUT" || t === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const fwd = k === "arrowright" || k === "d";
      const back = k === "arrowleft" || k === "a";
      if (!fwd && !back) return;
      if (mode === "page" && live) {
        e.preventDefault();
        turn(fwd ? 1 : -1);
      } else go(fwd ? nextAny : prevAny);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mode, live, turn, go, nextAny, prevAny]);

  const pct = live ? (mode === "page" ? ((page + 1) / n) * 100 : progress * 100) : 0;
  const url = siteConfig.url + chapterHref(chapter);
  const shareText = encodeURIComponent(`Included VC comic universe: ${chapter.title}`);
  const copy = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    navigator.clipboard?.writeText(url).then(done, () => {});
  };

  return (
    <>
      <div className="bar" ref={barRef}>
        <div className="cw">
          <button className="ib" type="button" aria-label="Previous chapter" disabled={prevAny < 0} onClick={() => go(prevAny)}>
            <Chevron d={LEFT} />
          </button>
          <div className="sel">
            <label htmlFor="cu-chapter" className="vh">
              Choose a chapter
            </label>
            <select
              id="cu-chapter"
              value={chapter.id}
              onChange={(e) => router.push(chapterHref({ id: e.target.value }))}
            >
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}: {c.title}
                  {c.live ? "" : " (coming soon)"}
                </option>
              ))}
            </select>
          </div>
          <button className="ib" type="button" aria-label="Next chapter" disabled={nextAny < 0} onClick={() => go(nextAny)}>
            <Chevron d={RIGHT} />
          </button>
          <span className="count" aria-live="polite">
            {live ? `Page ${page + 1} of ${n}` : chapter.label}
          </span>
          <div className="seg" role="group" aria-label="Reading mode" hidden={!live}>
            <button type="button" aria-pressed={mode === "strip"} onClick={() => switchMode("strip")}>
              Scroll
            </button>
            <button type="button" aria-pressed={mode === "page"} onClick={() => switchMode("page")}>
              Pages
            </button>
          </div>
          <div className="prog" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="stage" data-mode={live ? mode : "strip"} ref={stageRef}>
        {live ? (
          <>
            <div className="pagezone">
              <button className="tap l" type="button" aria-label="Previous page" onClick={() => turn(-1)} />
              <button className="tap r" type="button" aria-label="Next page" onClick={() => turn(1)} />
              <div className="blocks" ref={blocksRef}>
                {chapter.pages.map((img, i) => (
                  <figure key={`pg${i}`} className={`panel pdfpage${i === page ? " cur" : ""}`} data-i={i}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary sizes each page */}
                    <img
                      src={sizedPage(img.url, 1200)}
                      srcSet={[800, 1200, 1600].map((w) => `${sizedPage(img.url, w)} ${w}w`).join(", ")}
                      sizes="(max-width: 760px) 100vw, 760px"
                      width={img.width}
                      height={img.height}
                      alt={img.alt && !/^Page \d+$/.test(img.alt) ? img.alt : `${chapter.title}, page ${i + 1} of ${comicPages}`}
                      loading={i < 2 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </figure>
                ))}
                {usePdfPages &&
                  pdf &&
                  Array.from({ length: pdf.pages }, (_, i) => (
                    <figure key={`pdf${i}`} className={`panel pdfpage${i === page ? " cur" : ""}`} data-i={i}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary renders and sizes each PDF page */}
                      <img
                        src={pdfPageUrl(pdf, i + 1, 1200)}
                        srcSet={[800, 1200, 1600].map((w) => `${pdfPageUrl(pdf, i + 1, w)} ${w}w`).join(", ")}
                        sizes="(max-width: 760px) 100vw, 760px"
                        width={pdf.width}
                        height={pdf.height}
                        alt={`${chapter.title}, page ${i + 1} of ${pdf.pages}`}
                        loading={i < 2 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </figure>
                  ))}
                {chapter.blocks.map((b, i) => (
                  <ComicBlock
                    key={i}
                    block={b}
                    index={comicPages + i}
                    className={comicPages + i === page ? "cur" : undefined}
                  />
                ))}
              </div>
            </div>
            <div className="flip">
              <button className="ib" type="button" aria-label="Previous page" disabled={page === 0} onClick={() => turn(-1)}>
                <Chevron d={LEFT} />
              </button>
              <span>
                {page + 1} / {n}
              </span>
              <button className="ib" type="button" aria-label="Next page" onClick={() => turn(1)}>
                <Chevron d={RIGHT} />
              </button>
            </div>

            <section className="outro" aria-label={chapter.outro.label}>
              <small>{chapter.outro.label}</small>
              <h3>{chapter.outro.heading}</h3>
              <a className="pill" href={chapter.outro.cta.href}>
                {chapter.outro.cta.label}
              </a>
            </section>

            <div className="end" ref={endRef}>
              <span className="dash" />
              <h2>End of {chapter.label}</h2>
              <p>{nextLive >= 0 ? `Up next: ${chapters[nextLive].label}, ${chapters[nextLive].title}.` : endNote}</p>
              <div className="nav2">
                <button className="ghost" type="button" disabled={prevLive < 0} onClick={() => go(prevLive)}>
                  Previous
                </button>
                <button
                  className="ghost"
                  type="button"
                  onClick={() => {
                    setPage(0);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Back to top
                </button>
                {pdf && (
                  <a className="ghost" href={pdfDownloadUrl(pdf)}>
                    Download PDF
                  </a>
                )}
                {(nextLive >= 0 || nextAny >= 0) && (
                  <button className="pill" type="button" onClick={() => go(nextLive >= 0 ? nextLive : nextAny)}>
                    {nextLive >= 0 ? "Next chapter" : "See what is coming"}
                  </button>
                )}
              </div>
              <div className="share">
                <span>Share this chapter</span>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${shareText}`} target="_blank" rel="noopener noreferrer">
                  X
                </a>
                <a href={`https://wa.me/?text=${shareText}%20${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <button type="button" onClick={copy} aria-live="polite">
                  {copied ? "Copied" : "Copy link"}
                </button>
              </div>
              <p className="tip">
                Tip: use <kbd>←</kbd> <kbd>→</kbd> or <kbd>A</kbd> <kbd>D</kbd> to move between chapters. In Pages mode they turn the page.
              </p>
            </div>
          </>
        ) : (
          <div className="soon">
            <div className="cv">
              <ComicCover chapter={chapter} art={art} />
              {!chapter.coverImage && <div className="n">{coverNo(chapter.label)}</div>}
            </div>
            <div>
              <span className="badge">Coming soon</span>
              <br />
              <small>
                {eyebrow} &middot; {chapter.label}
              </small>
              <h2>{chapter.title}</h2>
              <p>{chapter.long}</p>
              <dl>
                <dt>Format</dt>
                <dd>{chapter.format}</dd>
                <dt>Written by</dt>
                <dd>{chapter.writtenBy}</dd>
                <dt>Handed out</dt>
                <dd>{chapter.handedOut}</dd>
              </dl>
              <div className="nav2">
                {latestLive >= 0 && (
                  <Link className="pill" href={chapterHref(chapters[latestLive])}>
                    Read {chapters[latestLive].label}
                  </Link>
                )}
                <Link className="ghost" href="/resources#comic-universe">
                  Back to resources
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
