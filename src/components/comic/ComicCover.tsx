/* eslint-disable @next/next/no-img-element -- covers fill a frame with object-fit; sizes vary by place */
import React from "react";
import type { ComicChapter } from "@/content/pages/resources";
import { pdfPageUrl } from "./chapter";

/**
 * A chapter's cover: its uploaded cover, else the first page of its PDF, else
 * the first panel of a live chapter, else one of the four cover designs (the art strings come from
 * src/app/(site)/resources/fixed.ts).
 */
export function ComicCover({ chapter, art }: { chapter: ComicChapter; art: string[] }) {
  const firstPanel = chapter.blocks.find((b) => b.kind === "panel");
  const pdf = chapter.pdf;
  const image =
    chapter.coverImage ??
    (pdf ? { url: pdfPageUrl(pdf, 1, 600), width: pdf.width, height: pdf.height } : undefined) ??
    (firstPanel?.kind === "panel" ? firstPanel.image : undefined);
  return (
    <span className="cu-cover" aria-hidden="true">
      {image ? (
        <img src={image.url} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
      ) : (
        <svg
          viewBox="0 0 200 330"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          dangerouslySetInnerHTML={{ __html: art[(chapter.cover - 1) % art.length] }}
        />
      )}
    </span>
  );
}

/** Whether the cover is a picture (an upload or a panel) rather than a design that needs its number on top. */
export const hasPictureCover = (c: ComicChapter) => Boolean(c.coverImage || c.pdf || c.blocks.some((b) => b.kind === "panel"));
