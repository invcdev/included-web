/** The site's pages, in the order the admin lists them. */
export const PAGES = [
  { slug: "home", label: "Ascend", path: "/" },
  { slug: "ascend-africa", label: "Ascend Africa", path: "/ascend-africa" },
  { slug: "programme", label: "The programme", path: "/programme" },
  { slug: "investor", label: "Investor Fellowship", path: "/investor" },
  { slug: "about", label: "About", path: "/about" },
  { slug: "letter", label: "Founder’s letter", path: "/letter" },
  { slug: "alumni", label: "Alumni & Community", path: "/alumni" },
  { slug: "instructors", label: "Instructors & Mentors", path: "/instructors" },
  { slug: "resources", label: "Resources", path: "/resources" },
  { slug: "faq", label: "FAQs", path: "/faq" },
  { slug: "partners", label: "Partners", path: "/partners" },
  { slug: "save-the-date", label: "Save the date", path: "/save-the-date" },
  { slug: "shared", label: "On every page", path: null },
] as const;

export type PageSlug = (typeof PAGES)[number]["slug"];
