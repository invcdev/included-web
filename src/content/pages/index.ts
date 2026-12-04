/**
 * The site's pages and the content sections that belong to each.
 *
 * The landing page's sections are described in ../schema.ts. Every other page
 * has a module here exporting its schemas (one per section), the default
 * content and the section list the admin shows. They are merged into the one
 * site content object, so saving, caching and the admin work the same for all.
 */
import { sharedDefaults, sharedSchemas, sharedSections } from "./shared";
import { investorDefaults, investorSchemas, investorSections } from "./investor";
import { faqPageDefaults, faqPageSchemas, faqPageSections } from "./faq";
import { instructorsDefaults, instructorsSchemas, instructorsSections } from "./instructors";
import { partnersDefaults, partnersSchemas, partnersSections } from "./partners";
import { programmeDefaults, programmeSchemas, programmeSections } from "./programme";
import { aboutDefaults, aboutSchemas, aboutSections } from "./about";
import { alumniDefaults, alumniSchemas, alumniSections } from "./alumni";
import { resourcesDefaults, resourcesSchemas, resourcesSections } from "./resources";
import { saveTheDateDefaults, saveTheDateSchemas, saveTheDateSections } from "./saveTheDate";
import { visibilityDefaults, visibilitySchemas } from "./visibility";
import { letterDefaults, letterSchemas, letterSections } from "./letter";

export { PAGES, type PageSlug } from "./list";
import type { PageSlug } from "./list";


export const pageSchemas = {
  ...sharedSchemas,
  ...investorSchemas,
  ...faqPageSchemas,
  ...instructorsSchemas,
  ...partnersSchemas,
  ...programmeSchemas,
  ...aboutSchemas,
  ...alumniSchemas,
  ...resourcesSchemas,
  ...saveTheDateSchemas,
  ...visibilitySchemas,
  ...letterSchemas,
};

export const pageDefaults = {
  ...sharedDefaults,
  ...investorDefaults,
  ...faqPageDefaults,
  ...instructorsDefaults,
  ...partnersDefaults,
  ...programmeDefaults,
  ...aboutDefaults,
  ...alumniDefaults,
  ...resourcesDefaults,
  ...saveTheDateDefaults,
  ...visibilityDefaults,
  ...letterDefaults,
};

type Entry = { key: keyof typeof pageSchemas; label: string; description: string };
const on = (page: PageSlug, list: readonly Entry[]) => list.map((s) => ({ ...s, page }));

export const pageSections = [
  ...on("programme", programmeSections),
  ...on("investor", investorSections), ...on("faq", faqPageSections), ...on("about", aboutSections),
  ...on("alumni", alumniSections),
  ...on("instructors", instructorsSections),
  ...on("resources", resourcesSections), ...on("partners", partnersSections),
  ...on("save-the-date", saveTheDateSections), ...on("letter", letterSections), ...on("shared", sharedSections)];
