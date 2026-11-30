/**
 * Turns a PDF into screen-sized page images, in the browser. Used by the admin
 * so a print-size comic (100 MB and more) never has to be uploaded: only its
 * pages, as JPEGs of a few hundred KB each, go to Cloudinary.
 *
 * pdf.js is loaded on demand, so it only reaches the admin, and only when a
 * PDF is converted.
 */

/** Pages are rendered this wide: sharp on phones and on a 760px reading column at 2x. */
export const PAGE_WIDTH = 1600;
/** Very tall pages (webtoon strips) are scaled down to stay under this many pixels. */
const MAX_PIXELS = 20_000_000;
const JPEG_QUALITY = 0.85;

export type PageImage = { blob: Blob; width: number; height: number };

export async function pdfPageCount(file: File) {
  const task = await open(file);
  try {
    return (await task.promise).numPages;
  } finally {
    await task.destroy();
  }
}

/**
 * Renders every page in order, calling onPage with each finished image. The
 * caller uploads it before the next page is rendered, so memory stays low.
 */
export async function renderPdfPages(
  file: File,
  onPage: (page: PageImage, index: number, total: number) => Promise<void>,
  signal?: AbortSignal,
) {
  const task = await open(file);
  try {
    const doc = await task.promise;
    for (let i = 1; i <= doc.numPages; i++) {
      if (signal?.aborted) throw new DOMException("Stopped", "AbortError");
      const page = await doc.getPage(i);
      const base = page.getViewport({ scale: 1 });
      const scale = Math.min(PAGE_WIDTH / base.width, Math.sqrt(MAX_PIXELS / (base.width * base.height)));
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#fff"; // transparent PDF backgrounds become white, not black, in a JPEG
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvas, canvasContext: ctx, viewport }).promise;
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error(`Could not render page ${i}`))), "image/jpeg", JPEG_QUALITY),
      );
      page.cleanup();
      canvas.width = canvas.height = 0; // free the canvas memory now
      await onPage({ blob, width: Math.round(viewport.width), height: Math.round(viewport.height) }, i - 1, doc.numPages);
    }
  } finally {
    await task.destroy(); // frees the document and its worker
  }
}

/** Starts loading the PDF; the caller destroys the returned task when done. */
async function open(file: File) {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  return pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
}
