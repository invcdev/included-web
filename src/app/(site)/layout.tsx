import { getSiteContent } from "@/content";
import { linksToOffPage, offPaths } from "@/content/visibility";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";

/**
 * The public site: header and footer around the page, all from editable content.
 * Links to pages switched off in the admin are left out of both.
 */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getSiteContent();
  const off = offPaths(content);
  const on = (l: { href: string }) => !linksToOffPage(l.href, off);
  const header = { ...content.header, nav: content.header.nav.filter(on) };
  const footer = {
    ...content.footer,
    columns: content.footer.columns
      .map((col) => ({ ...col, links: col.links.filter(on) }))
      .filter((col) => col.links.length > 0),
  };
  return (
    <>
      <SkipLink targetId="main-content" />
      <Header content={header} />
      <main id="main-content" role="main" tabIndex={-1}>
        {children}
      </main>
      <Footer content={footer} />
    </>
  );
}
