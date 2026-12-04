/* eslint-disable @next/next/no-img-element -- the photo may be Cloudinary or /public */
import { requirePageOn } from "@/content/visibility";
import { pageMetadata } from "@/components/site/pageMetadata";
import { Txt, safeHref } from "@/components/site/Txt";
import styles from "./page.module.css";

export async function generateMetadata() {
  return pageMetadata((await requirePageOn("letter")).letterMeta, "/letter");
}

/** A paragraph that is bold from start to end stands on its own line, larger. */
const standout = (p: string) => /^\*\*[^*]+\*\*$/.test(p.trim());

/**
 * The founder's letter: where "Read the full letter" leads. The text is edited
 * in the admin ("Founder's letter"); the photo, name and role are the founder
 * section's on the landing page.
 */
export default async function LetterPage() {
  const c = await requirePageOn("letter");
  const { letter, founderLetter: f } = c;
  const paragraphs = letter.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className={styles.letter} aria-labelledby="letter-title">
      <header className={styles.head}>
        <p className={styles.eyebrow}>{letter.eyebrow}</p>
        <h1 id="letter-title" className={styles.title}>
          {letter.title}
        </h1>
        <div className={styles.byline}>
          <img className={styles.photo} src={f.photo.url} alt="" />
          <span>
            <b>{f.name}</b>
            <span>{f.role}</span>
            {letter.date && <span className={styles.date}>{letter.date}</span>}
          </span>
        </div>
      </header>

      <div className={styles.body}>
        {paragraphs.map((p, i) =>
          standout(p) ? (
            <p key={i} className={styles.standout}>
              {p.trim().slice(2, -2)}
            </p>
          ) : (
            <p key={i}>
              <Txt text={p} emTag="em" emClass="" />
            </p>
          ),
        )}
      </div>

      <footer className={styles.end}>
        {letter.signoff && <p className={styles.signoff}>{letter.signoff}</p>}
        <p className={styles.sign}>
          <b>{f.name}</b>
          <span>{f.role}</span>
        </p>
        <a className={styles.cta} href={safeHref(letter.cta.href)}>
          {letter.cta.label}
        </a>
      </footer>
    </article>
  );
}
