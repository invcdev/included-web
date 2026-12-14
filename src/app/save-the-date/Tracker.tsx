"use client";

import { useEffect } from "react";

/** When this page load last reported a view (development mounts the page twice). */
let lastView = 0;

/**
 * Reports a view of this page, and clicks on anything marked data-track="…",
 * to the site's own analytics (no cookies; see src/lib/analytics.ts).
 * sendBeacon still delivers when a click leaves the page.
 */
export function Tracker({ path }: { path: string }) {
  useEffect(() => {
    const send = (event: Record<string, string>) => {
      const body = JSON.stringify({ path, ...event });
      try {
        if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "text/plain" }))) return;
      } catch {
        /* fall back below */
      }
      fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {});
    };
    if (Date.now() - lastView > 2000) send({ type: "view" });
    lastView = Date.now();
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-track]");
      const target = el?.getAttribute("data-track");
      if (target) send({ type: "click", target });
    };
    // Capture, so the click is seen even if the link takes the visitor away.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [path]);
  return null;
}
