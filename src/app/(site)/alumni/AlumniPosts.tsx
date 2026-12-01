"use client";

import React, { useState } from "react";

type Post = { kicker: string; title: string; text?: string; meta: string; href: string };
type Link = { label: string; href: string };

const SHOWN = 6;
const external = (href: string) => /^https?:\/\//.test(href);

/**
 * The alumni articles: six at first, the rest with "Show all". Links to other
 * sites open in a new tab. "Show all" and the optional button after the
 * articles (e.g. "More on Medium") share one row.
 */
export function AlumniPosts({ posts, cta }: { posts: Post[]; cta?: Link }) {
  const [all, setAll] = useState(false);
  const list = all ? posts : posts.slice(0, SHOWN);
  return (
    <>
      <div className="posts" id="alumni-posts">
        {list.map((p, i) => (
          <a
            className="post"
            href={p.href}
            key={i}
            {...(external(p.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <div className={`art a${(i % 6) + 2}`} />
            <div className="t">
              <small>{p.kicker}</small>
              <h3>{p.title}</h3>
              {p.text && <p>{p.text}</p>}
              <div className="meta">{p.meta}</div>
            </div>
          </a>
        ))}
      </div>
      {(posts.length > SHOWN || cta) && (
        <div className="al-actions">
          {posts.length > SHOWN && (
            <button type="button" className="btn white" aria-expanded={all} aria-controls="alumni-posts" onClick={() => setAll(!all)}>
              {all ? "Show fewer" : `Show all ${posts.length} articles`}
            </button>
          )}
          {cta && (
            <a className="btn ghost" href={cta.href} {...(external(cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {cta.label}
            </a>
          )}
        </div>
      )}
    </>
  );
}
