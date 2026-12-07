"use client";

/* eslint-disable @next/next/no-img-element -- YouTube's own thumbnails */
import React, { useState } from "react";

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
 * More videos and podcasts in Impact stories, after the Vimeo stories, as cards
 * of the same row. A YouTube video plays in place when its card is clicked
 * (YouTube is only contacted then); other links open in a new tab.
 */
export function ImpactWatch({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState<number | null>(null);
  return (
    <>
      {videos.map((v, i) => {
        const id = youtubeId(v.url);
        return (
          <div className="v w" key={i}>
            <div className="frame">
              {id && playing === i ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : id ? (
                <button type="button" className="play" onClick={() => setPlaying(i)} aria-label={`Play: ${v.title}`}>
                  <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
                  <span className="icon" aria-hidden="true" />
                </button>
              ) : (
                <a className="ext" href={v.url} target="_blank" rel="noopener noreferrer">
                  <span className={`art a${(i % 6) + 2}`} aria-hidden="true" />
                  <span className="lbl">{linkLabel(v.url)}</span>
                </a>
              )}
            </div>
            <b>{v.title}</b>
            <span>{v.by}</span>
          </div>
        );
      })}
    </>
  );
}
