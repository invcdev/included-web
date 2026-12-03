/**
 * Pages switched off in the admin ("Pages"): a switched-off page answers
 * "page not found", and links to it are left out of the header, footer and
 * sitemap. The landing page is always on.
 */
import { notFound } from "next/navigation";
import { getSiteContent, type SiteContent } from "./index";
import { PAGES } from "./pages/list";
import type { SwitchableSlug } from "./pages/visibility";

export { SWITCHABLE, type SwitchableSlug } from "./pages/visibility";

export function isPageOff(c: SiteContent, slug: SwitchableSlug) {
  return c.pageVisibility.hidden.includes(slug);
}

/** For a page's route: its content, or "page not found" when the page is switched off. */
export async function requirePageOn(slug: SwitchableSlug): Promise<SiteContent> {
  const c = await getSiteContent();
  if (isPageOff(c, slug)) notFound();
  return c;
}

/** The paths of the pages that are switched off, e.g. ["/partners"]. */
export function offPaths(c: SiteContent): string[] {
  return PAGES.filter((p) => p.path && p.path !== "/" && (c.pageVisibility.hidden as string[]).includes(p.slug)).map(
    (p) => p.path as string,
  );
}

/**
 * Whether a link goes to a switched-off page (or anything under it, such as
 * /resources/comic-universe/…). Links to other sites and to sections of the
 * current page are never affected.
 */
export function linksToOffPage(href: string, off: string[]) {
  if (!href.startsWith("/")) return false;
  const path = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  return off.some((p) => path === p || path.startsWith(`${p}/`));
}
