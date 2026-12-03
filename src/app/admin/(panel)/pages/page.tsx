import { requireAdmin } from "@/lib/auth/session";
import { getContentStore } from "@/content/store";
import { PAGES } from "@/content/pages";
import { pageVisibilitySchema, SWITCHABLE } from "@/content/pages/visibility";
import { PageSwitch } from "@/components/admin/PageSwitch";
import styles from "../../admin.module.css";

export const instant = false;

/** What happens on the site when a page has a reason to be handled with care. */
const NOTES: Partial<Record<string, string>> = {
  "save-the-date": "Every “Take your seat” button leads here. Point them somewhere else before switching it off.",
  resources: "Switching it off also switches off the comic universe chapters.",
};

/**
 * Pages on the site: switch any page off and on, except the landing page.
 * A switched-off page answers "page not found", and links to it leave the
 * header, footer, sitemap and the Ascend pages.
 */
export default async function PagesScreen() {
  await requireAdmin();
  let hidden: string[] = [];
  let dbError = false;
  try {
    // Read what is saved now, not the site's cached copy.
    const stored = await getContentStore().load();
    const parsed = pageVisibilitySchema.safeParse(stored?.pageVisibility ?? {});
    if (parsed.success) hidden = parsed.data.hidden;
  } catch (err) {
    console.error("[admin] could not read page switches", err);
    dbError = true;
  }
  const switchable = PAGES.filter((p) => (SWITCHABLE as string[]).includes(p.slug));
  const landing = PAGES.find((p) => p.slug === "home")!;

  return (
    <>
      <header className={styles.pageHead}>
        <h1 className={styles.title}>Pages on the site</h1>
        <p className={styles.lead}>
          Switch a page off to take it down. Visitors who go to it see “page not found”, and links to it leave the menu,
          the footer and the sitemap. Its content stays saved: switch it back on and it returns as it was. Changes
          publish straight away.
        </p>
      </header>

      {dbError ? (
        <p className={styles.notice}>The database didn&rsquo;t respond, so the switches can&rsquo;t be shown. Try again in a moment.</p>
      ) : (
        <ul className={styles.switchList}>
          <li className={styles.switchRow}>
            <span className={styles.switchText}>
              <span className={styles.mapName}>{landing.label}</span>
              <span className={styles.mapDesc}>The landing page, {landing.path}</span>
            </span>
            <span className={styles.switchAlways}>Always on</span>
          </li>
          {switchable.map((p) => (
            <li className={styles.switchRow} key={p.slug}>
              <span className={styles.switchText}>
                <span className={styles.mapName}>{p.label}</span>
                <span className={styles.mapDesc}>
                  <a href={p.path!} target="_blank" rel="noopener noreferrer" className={styles.viewLink}>
                    {p.path}
                  </a>
                  {NOTES[p.slug] && <span className={styles.switchNote}>{NOTES[p.slug]}</span>}
                </span>
              </span>
              <PageSwitch slug={p.slug} label={p.label} initialOn={!hidden.includes(p.slug)} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
