import Link from "next/link";
import styles from "./NotFound.module.css";

/**
 * "Page not found": for addresses that don't exist, and for pages switched off
 * in the admin (Pages on the site).
 */
export function NotFound() {
  return (
    <section className={styles.wrap} aria-labelledby="nf-heading">
      <p className={styles.code}>404</p>
      <h1 id="nf-heading" className={styles.heading}>
        This page isn&rsquo;t available.
      </h1>
      <p className={styles.text}>It may have moved, or it may be offline for now.</p>
      <Link href="/" className={styles.btn}>
        Go to Ascend
      </Link>
    </section>
  );
}
