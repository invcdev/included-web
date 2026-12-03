/**
 * Which pages are switched off. Saved like any content section, so a change
 * keeps its history in the admin and refreshes the site at once. It is edited
 * on the admin's "Pages" screen, not as a section.
 *
 * The landing page can't be switched off, so it is not in the list.
 */
import { z } from "zod";
import { PAGES, type PageSlug } from "./list";

/** Every page except the landing page (and "shared", which isn't a page). */
export const SWITCHABLE = PAGES.filter((p) => p.path && p.slug !== "home").map((p) => p.slug) as Exclude<
  PageSlug,
  "home" | "shared"
>[];
export type SwitchableSlug = (typeof SWITCHABLE)[number];

export const pageVisibilitySchema = z.object({
  hidden: z
    .array(z.enum(SWITCHABLE as [SwitchableSlug, ...SwitchableSlug[]]))
    .default([])
    .describe("Pages that are switched off. Visitors get “page not found”, and links to them leave the menu, footer and sitemap."),
});

export const visibilitySchemas = { pageVisibility: pageVisibilitySchema };
export const visibilityDefaults: { pageVisibility: z.infer<typeof pageVisibilitySchema> } = {
  pageVisibility: { hidden: [] },
};
