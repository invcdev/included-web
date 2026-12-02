import { getSiteContent } from "@/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { courseData } from "@/components/seo/structuredData";
import { AscendPage } from "./AscendPage";
import "./home.css";
import "./home-extra.css";

/* The landing page: the Ascend design (see AscendPage). */
export default async function Home() {
  const c = await getSiteContent();
  return (
    <>
      <JsonLd data={courseData({ name: "Ascend by Included VC", description: c.meta.description, path: "/" })} />
      <AscendPage c={c} />
    </>
  );
}
