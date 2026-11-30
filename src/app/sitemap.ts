import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getSiteContent } from "@/content";
import { PAGES } from "@/content/pages";

/**
 * Every public page (the list the admin also uses), plus each comic universe
 * chapter. The landing page and the two Ascend tracks rank highest.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const currentDate = new Date().toISOString();
  const top = new Set(["/", "/ascend-africa", "/programme"]);
  const { resourcesComic } = await getSiteContent();

  const pages = PAGES.flatMap((p) => (p.path ? [p.path] : [])).map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified: currentDate,
    changeFrequency: top.has(path) ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1.0 : top.has(path) ? 0.9 : 0.7,
  }));
  const chapters = resourcesComic.chapters.map((c) => ({
    url: `${siteConfig.url}/resources/comic-universe/${c.id}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...pages, ...chapters];
}
