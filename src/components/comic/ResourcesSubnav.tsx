"use client";

import React, { useEffect, useState } from "react";

/**
 * The section links on /resources, sticking under the site header and
 * scrolling sideways on small screens. The link for the section in view is
 * marked.
 */
export function ResourcesSubnav({ links }: { links: { label: string; href: string }[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const ids = links.map((l) => l.href).filter((h) => h.startsWith("#")).map((h) => h.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    const onScroll = () => {
      const y = 160; // below the header and this bar
      let at: string | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= y) at = el.id;
      setCurrent(at);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [links]);

  return (
    <nav className="cu-subnav" aria-label="On this page">
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} aria-current={current !== null && l.href === `#${current}` ? "true" : undefined}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
