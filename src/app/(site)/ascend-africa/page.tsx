import { requirePageOn } from "@/content/visibility";
import { pageMetadata } from "@/components/site/pageMetadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { courseData } from "@/components/seo/structuredData";
import { AscendPage } from "../AscendPage";
import "./africa.css";
import "./africa-extra.css";

export async function generateMetadata() {
  return pageMetadata((await requirePageOn("ascend-africa")).africaMeta, "/ascend-africa");
}

/*
 * Ascend Africa: the Ascend design in green (africa.css is generated from the
 * Ascend Africa design file), with the Africa wording and its two extra
 * sections. Sections that read the same on both pages use the landing page's
 * content (edited once, under "Ascend"). The .theme-africa wrapper turns the
 * site header, footer and Your Tuesdays green (src/app/globals.css).
 */
export default async function AscendAfricaPage() {
  const c = await requirePageOn("ascend-africa");
  return (
    <div className="theme-africa">
      <JsonLd data={courseData({ name: "Ascend Africa by Included VC", description: c.africaMeta.description, path: "/ascend-africa" })} />
      <AscendPage c={c} africa />
    </div>
  );
}
