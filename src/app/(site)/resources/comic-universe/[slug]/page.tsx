import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteContent } from "@/content";
import { requirePageOn } from "@/content/visibility";
import { pageMetadata } from "@/components/site/pageMetadata";
import { ComicReader } from "@/components/comic/ComicReader";
import { ComicStrip } from "@/components/comic/ComicStrip";
import { chapterStats, pdfDownloadUrl, toLink } from "@/components/comic/chapter";
import { ZINE_ART } from "../../fixed";
import "@/components/comic/comic.css";

/*
 * One chapter of the comic universe: /resources/comic-universe/<slug>.
 * Every chapter is edited in the admin (Resources -> Comic universe). One with
 * blocks is readable; one without shows its coming-soon card.
 */

export async function generateStaticParams() {
  const { resourcesComic } = await getSiteContent();
  return resourcesComic.chapters.map((c) => ({ slug: c.id }));
}

async function find(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  // The chapters are part of Resources: switched off with it.
  const content = await requirePageOn("resources");
  const chapters = content.resourcesComic.chapters;
  const index = chapters.findIndex((c) => c.id === slug);
  return { content, chapters, index, chapter: chapters[index] };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { chapter } = await find(params);
  // Here, before the page streams, an unknown chapter still gets a real 404 status.
  if (!chapter) notFound();
  return pageMetadata(
    { title: `${chapter.label}: ${chapter.title}`, description: `${chapter.sub}. Part of the Included VC comic universe.` },
    `/resources/comic-universe/${chapter.id}`,
  );
}

/* The chapter depends on the address, so it streams in behind a placeholder the
   shape of the hero: moving between chapters shows the page at once. */
export default function ComicChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="cu">
      <Suspense fallback={<ChapterPlaceholder />}>
        <Chapter params={params} />
      </Suspense>
    </div>
  );
}

function ChapterPlaceholder() {
  return (
    <header className="head" aria-busy="true">
      <div className="cw">
        <div className="crumbs">Resources / Comic universe</div>
        <div className="title">
          <div>
            <h1>
              <small>&nbsp;</small>&nbsp;
            </h1>
            <p>&nbsp;</p>
          </div>
        </div>
      </div>
    </header>
  );
}

async function Chapter({ params }: { params: Promise<{ slug: string }> }) {
  const { content, chapters, index, chapter } = await find(params);
  if (!chapter) notFound();
  const comic = content.resourcesComic;
  const { pages, minutes } = chapterStats(chapter);

  return (
    <>
      <header className="head">
        <div className="cw">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/resources">Resources</Link>
            <span aria-hidden="true">/</span>
            <Link href="/resources#comic-universe">Comic universe</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{chapter.label}</span>
          </nav>
          <div className="eyebrow">{comic.eyebrow}</div>
          <div className="title">
            <div>
              <h1>
                <small>{chapter.label}</small>
                {chapter.title}
              </h1>
              <p>{chapter.sub}</p>
              {chapter.pdf && (
                <a className="pdfdl" href={pdfDownloadUrl(chapter.pdf)}>
                  Download the PDF ({chapter.pdf.pages} pages)
                </a>
              )}
              <span className="dash" />
            </div>
            <div className="meta">
              <div>
                <b>{pages}</b>pages
              </div>
              <span className="sep" aria-hidden="true" />
              <div>
                <b>{minutes}</b>min read
              </div>
              {chapter.cast && (
                <>
                  <span className="sep" aria-hidden="true" />
                  <div>
                    <b>{chapter.cast}</b>in this episode
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <ComicReader
        chapter={chapter}
        index={index}
        chapters={chapters.map(toLink)}
        eyebrow={comic.eyebrow}
        endNote={comic.endNote}
        art={ZINE_ART}
      />

      <ComicStrip chapters={chapters} current={index} heading={comic.stripHeading} art={ZINE_ART} />
    </>
  );
}
