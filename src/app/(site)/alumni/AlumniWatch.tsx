"use client";

/* eslint-disable @next/next/no-img-element -- YouTube's own thumbnails */
import { useState } from "react";

type Video = { title: string; by: string; url: string };

/** The YouTube id of a watch, share or embed link, or null for any other link. */
function youtubeId(url: string) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

/** What the card's button says for a link that leaves the site. */
function linkLabel(url: string) {
  if (/linkedin\.com/.test(url)) return "Watch on LinkedIn ↗";
  if (/podcast|acast|spotify|apple\.com\/.*podcast/.test(url)) return "Listen ↗";
  return "Open ↗";
}

/**
 * The picture area of one video or podcast card. A YouTube video plays in place
 * when clicked (YouTube is only contacted then); other links open in a new tab.
 */
export function WatchFrame({ title, url, art }: { title: string; url: string; art: number }) {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(url);
  if (id && playing)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  if (id)
    return (
      <button type="button" className="play" onClick={() => setPlaying(true)} aria-label={`Play: ${title}`}>
        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
        <span className="icon" aria-hidden="true" />
      </button>
    );
  return (
    <a className="ext" href={url} target="_blank" rel="noopener noreferrer">
      <span className={`art a${art}`} aria-hidden="true" />
      <span className="lbl">{linkLabel(url)}</span>
    </a>
  );
}

/** Videos and podcasts from the alumni and partners, under the articles. */
export function AlumniWatch({ heading, videos }: { heading: string; videos: Video[] }) {
  if (!videos.length) return null;
  return (
    <div className="al-watch">
      <h3 className="al-watch-h">{heading}</h3>
      <ul className="al-watch-grid">
        {videos.map((v, i) => (
          <li key={i} className="al-watch-card">
            <div className="frame">
              <WatchFrame title={v.title} url={v.url} art={(i % 6) + 2} />
            </div>
            <b>{v.title}</b>
            <span>{v.by}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
