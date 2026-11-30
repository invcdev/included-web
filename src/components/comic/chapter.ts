import type { ComicChapter, ComicPdf } from "@/content/pages/resources";

/** The comic's own pages: the uploaded page images, or else the pages of its PDF. */
export const comicPageCount = (c: ComicChapter) => (c.pages.length ? c.pages.length : (c.pdf?.pages ?? 0));

/** A chapter is live (readable) once it has pages, a PDF or blocks; until then it shows as coming soon. */
export const isLive = (c: ComicChapter) => comicPageCount(c) > 0 || c.blocks.length > 0;

/** How many pages the reader shows: the comic's pages, then the blocks. */
export const pageCount = (c: ComicChapter) => comicPageCount(c) + c.blocks.length;

/** Page n (from 1) of an uploaded PDF as an image, at most w wide (Cloudinary renders it). */
export const pdfPageUrl = (pdf: ComicPdf, n: number, w: number) =>
  pdf.url.replace("/image/upload/", `/image/upload/pg_${n},w_${w},c_limit,f_auto,q_auto/`).replace(/\.pdf$/i, ".jpg");

/** The PDF itself, sent as a download. */
export const pdfDownloadUrl = (pdf: ComicPdf) => pdf.url.replace("/image/upload/", "/image/upload/fl_attachment/");

/** "Issue 01" -> "01", "Episode 1" -> "01": the big number on a cover. */
export const coverNo = (label: string) => (label.match(/\d+/)?.[0] ?? "").padStart(2, "0");

/** Pages and minutes: a live chapter counts its blocks; a coming-soon one reads its format ("..., 24 pages"). */
export function chapterStats(c: ComicChapter) {
  const pages = isLive(c) ? pageCount(c) : Number(c.format.match(/(\d+)\s*pages?/i)?.[1] ?? 24);
  return { pages, minutes: Math.max(1, Math.round(pages * 0.4)) };
}

export const chapterHref = (c: Pick<ComicChapter, "id">) => `/resources/comic-universe/${c.id}`;

/** What the client components need of each chapter, to link and label it. */
export type ChapterLink = { id: string; label: string; title: string; live: boolean };
export const toLink = (c: ComicChapter): ChapterLink => ({ id: c.id, label: c.label, title: c.title, live: isLive(c) });
