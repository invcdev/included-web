import React from "react";
import type { SiteContent } from "@/content/schema";
import { StarSky } from "./StarSky";
import styles from "./FinalCta.module.css";

/**
 * The closing band of the Ascend landing page, as it was before the redesign:
 * a full-width spectrum field with twinkling stars. Text from "Final call to
 * action" in the admin.
 */
export function FinalCta({ content: c }: { content: SiteContent["finalCta"] }) {
  return (
    <section id="final" className={styles.final} aria-labelledby="final-heading">
      <StarSky density={0.6} />
      <div className={`container ${styles.inner}`}>
        <p className={styles.eyebrow}>{c.eyebrow}</p>
        <h2 id="final-heading" className={styles.heading}>
          {c.heading.replace(/\*/g, "")}
        </h2>
        <p className={styles.body}>{c.body}</p>
        <a href={c.cta.href} className={styles.button}>
          {c.cta.label}
        </a>
      </div>
    </section>
  );
}
