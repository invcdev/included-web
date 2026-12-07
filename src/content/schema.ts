/**
 * Content schema for the Ascend landing page.
 *
 * Every piece of text, every link and every image on the page is described
 * here. The same schema is used to:
 *   - type the default content (src/content/defaults.ts),
 *   - validate whatever comes back from the database before the page uses it,
 *   - drive the forms of the admin portal (one form per section).
 *
 * Text fields support a small inline format (see src/components/site/Txt.tsx):
 *   **bold**   *italic*   [link text](https://example.com)
 *
 * Fields marked "fixed length" back a design that only works with that many
 * items (for example the 5 x 3 jigsaw); the admin should edit, not add/remove.
 */
import { z } from "zod";

export * from "./blocks";
import { pageSchemas } from "./pages";
import { pageMetaSchema } from "./pages/shared";
import { imageSchema, linkSchema, kickerSchema, statSchema, testimonialSchema, intro, globeLogoSchema, logoList } from "./blocks";

/* ---------- Sections ---------- */

export const metaSchema = z.object({
  title: z.string(),
  description: z.string(),
  ogImage: imageSchema.optional(),
});

export const headerSchema = z.object({
  logo: imageSchema,
  nav: z.array(linkSchema),
  cta: linkSchema,
});

/** The opening of the landing page: a door of light that opens onto the world. */
export const openDoorSchema = z.object({
  brand: z.string().describe("The word at the top left, e.g. ASCEND."),
  brandSub: z.string().describe("The smaller words beside it (hidden on phones)."),
  replayLabel: z.string().describe("The button that plays the door opening again."),
  eyebrow: z.string(),
  messages: z
    .array(
      z.object({
        heading: z.string().describe("Put the words in the colour gradient between ** and **, e.g. The door is **open.**"),
        lede: z.string(),
      }),
    )
    .min(1)
    .describe("The headline and intro take turns, fading from one to the next. The first is the one search engines read."),
  rotateSeconds: z.number().min(5).describe("How long each message stays before the next one fades in."),
  primaryCta: linkSchema,
  secondaryCta: linkSchema.describe("Ascend Africa only: the link beside the button."),
});

/** Ascend page: the mission, on a night sky. */
export const missionSchema = z.object({
  label: z.string(),
  heading: z
    .array(z.string())
    .describe("Each entry is one line of the heading. Put words in *stars* to show them in the colour gradient."),
  intro: z.string(),
  question: z.string().describe("The large question in the middle."),
  body: z.string(),
});

export const heroSchema = z.object({
  kicker: kickerSchema,
  eyebrow: z.string(),
  heading: z.string(),
  lede: z.string(),
  callout: z.string(),
  primaryCta: linkSchema,
  secondaryCta: linkSchema,
  glanceTitle: z.string(),
  glance: z.array(z.object({ label: z.string(), value: z.string() })),
  fee: z.object({ label: z.string(), value: z.string() }),
  stats: z.array(statSchema),
  note: z.object({ text: z.string(), link: linkSchema }),
});

export const pressSchema = z.object({
  label: z.string(),
  outlets: z.array(
    z.object({
      name: z.string(),
      /** Grey version shown at rest. */
      logo: imageSchema,
      /** Full-colour version that fades in on hover. */
      colorLogo: imageSchema.optional(),
    }),
  ),
});

export const networkSchema = z.object({
  ...intro,
  groups: z.array(z.object({ id: z.enum(["global", "africa"]), eyebrow: z.string(), heading: z.string() })),
  partners: logoList(globeLogoSchema.extend({ group: z.enum(["global", "africa"]) })).describe(
    "Each slug must be unique. Known slugs keep their place on the globe; new ones get a spot automatically.",
  ),
});

export const founderLetterSchema = z.object({
  photo: imageSchema,
  name: z.string(),
  role: z.string(),
  eyebrow: z.string(),
  quote: z.string(),
  body: z.string(),
  kicker: z.string(),
  primaryCta: linkSchema,
  secondaryCta: linkSchema,
});

export const introducingSchema = z.object({
  eyebrow: z.string(),
  logo: imageSchema,
  byline: imageSchema,
  /** Optional paragraph under the logo (the Ascend Africa page has one). */
  body: z.string().optional(),
  stats: z.array(z.object({ value: z.string(), title: z.string(), text: z.string() })),
  illustration: imageSchema,
  tracksLabel: z.string(),
  /** Fixed length (2): purple dot, then lime dot. */
  tracks: z.array(z.string()).describe("Two tracks: the first gets the purple dot, the second the lime dot."),
  /* Ascend page */
  mark: imageSchema.optional().describe("Ascend page: the Ascend logo shown under Introducing."),
  definition: z.string().optional().describe("Ascend page: the paragraph under the logo."),
  definition2: z.string().optional().describe("Ascend page: the shorter line under it."),
  trackCards: z
    .array(z.object({ label: z.string(), title: z.string(), text: z.string(), link: linkSchema.optional() }))
    .optional()
    .describe("Two cards. On Ascend: Global (globe drawing) then Africa (continent drawing); on Ascend Africa the other way round."),
  trackNote: z.string().optional().describe("Ascend page: the line under the two cards."),
});

export const seatCtaSchema = z.object({
  testimonial: testimonialSchema.optional(),
  /** Each entry is one line on desktop. */
  heading: z.array(z.string()).describe("Each line is its own line on desktop; they run together on phones."),
  note: z.string(),
  button: linkSchema,
});

export const climbSchema = z.object({
  kicker: kickerSchema,
  ...intro,
  stages: z.array(
    z.object({
      n: z.string(),
      title: z.string(),
      text: z.string(),
      note: z.string().optional(),
      highlight: z.boolean().optional(),
    }),
  ),
});

export const curriculumSchema = z.object({
  ...intro,
  hint: z.string(),
  blocks: z.array(
    z.object({
      label: z.string(),
      title: z.string(),
      weeks: z.array(z.object({ n: z.number().int(), title: z.string(), details: z.string() })),
    }),
  ),
  africa: z.object({ title: z.string(), text: z.string(), cta: linkSchema }),
});

export const outcomesSchema = z.object({
  heading: z.string(),
  /** Top-edge colours follow the order: purple, sky, mint, lime. */
  cards: z
    .array(z.object({ title: z.string(), text: z.string() }))
    .describe("Top-edge colours go purple, sky, mint, lime, in order."),
  testimonial: testimonialSchema,
});

export const monthSchema = z.object({
  ...intro,
  weeks: z.array(
    z.object({
      label: z.string(),
      events: z.array(
        z.object({
          day: z.string(),
          kind: z.enum(["masterclass", "task", "africa", "office"]),
          title: z.string(),
          meta: z.string().optional(),
        }),
      ),
    }),
  ),
  stats: z
    .array(statSchema.extend({ note: z.string().optional().describe("Ascend page: the smaller line under the label.") }))
    .describe('Shown in rings on the Ascend page: the value\'s last word is the unit, e.g. "2.5 hrs".'),
  footnote: z.string(),
});

export const tuesdaysSchema = z.object({
  /** Followed by the visitor's local time, e.g. "Your Tuesdays: 5 PM to 7:30 PM." Read out by screen readers only. */
  headingPrefix: z
    .string()
    .describe('The section\'s heading for screen readers, before the visitor\'s local time, e.g. "Your Tuesdays:" 5 PM to 7:30 PM.'),
  pillLabel: z.string().describe("In the pill under the orbit, before the visitor's local time, e.g. Your Tuesday:"),
  sphereLabel: z.string().describe("Above the time in the centre of the orbit, which shows the visitor's own time, e.g. Your time."),
  sphereTime: z.string().describe("Shown in the centre only if the visitor's time can't be worked out, e.g. 16:00–18:30."),
  sphereNote: z.string().describe("Under the time; the visitor's city is added in front, e.g. Lagos · every Tuesday."),
});

export const facultySchema = z.object({
  kicker: kickerSchema,
  eyebrow: z.string(),
  heading: z.string(),
  button: linkSchema,
  people: z.array(
    z.object({
      name: z.string(),
      role: z.string().describe("Title · Organisation (the Instructors & Mentors page splits it at the ·)."),
      photo: imageSchema,
      fields: z
        .array(z.string())
        .optional()
        .describe("Fields of expertise, e.g. Fintech, Deep Tech. Shown and filterable on the Instructors & Mentors page."),
      linkedin: z
        .string()
        .regex(/^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/\S+$/i, "Paste a LinkedIn address, e.g. https://www.linkedin.com/in/…")
        .optional()
        .describe("Their LinkedIn profile, e.g. https://www.linkedin.com/in/…. Linked from their card on the Instructors & Mentors page."),
    }),
  ),
});

export const everyoneIncludedSchema = z.object({
  ...intro,
  /** Fixed length (14): the jigsaw is 5 x 3 with "You" in the middle. */
  people: z
    .array(z.string())
    .length(14)
    .describe('The 14 jigsaw pieces, left to right, top to bottom. "You" sits in the middle.'),
  you: z.object({ title: z.string(), text: z.string() }),
  hint: z.string().default("Watch the last piece land, or drag it yourself.").describe("Ascend page: under the jigsaw before it is complete."),
  autoLabel: z.string().default("Place it for me").describe("Ascend page: the button that places the last piece."),
  note: z.string(),
  noteLink: linkSchema,
  quote: z.string(),
});

export const audienceSchema = z.object({
  ...intro,
  groups: z.array(z.object({ title: z.string(), text: z.string(), tags: z.array(z.string()) })),
});

export const storiesSchema = z.object({
  ...intro,
  /** Fixed length (6): the grid layout places them feature, card, card, feature, wide, card. */
  stories: z
    .array(testimonialSchema)
    .length(6)
    .describe("Six stories. Their places: large, card, card, large, wide, card."),
  /** Values support *italic* for the slanted parts ("*7 years*", "500*+*"). */
  stats: z.array(statSchema).describe('Wrap the slanted part of a value in *stars*, e.g. "500*+*".'),
  note: z.string(),
  ps: z.string().optional().describe("Ascend page: the P.S. under the stats."),
  more: z
    .string()
    .default("Read the full story")
    .describe("The link on each card that opens the person's full story (taken from the Alumni page's Fellows, matched by name)."),
  link: linkSchema,
});

/** Ascend page: the alumni globe (its cities are the Alumni page's, under "Where our alumni are"). */
export const alumniGlobeSchema = z.object({
  eyebrow: z.string(),
  heading: z.string().describe("Put the part to emphasise in *stars*."),
  lede: z.string(),
  stats: z.array(statSchema),
  hint: z.string().describe("Under the globe, e.g. Drag to spin · hover a city."),
});

/** Ascend page: a carousel of the Alumni page's Fellows (their photo, year, quote, name and role). */
export const notableAlumniSchema = z.object({
  eyebrow: z.string(),
  heading: z.string().describe("Put the part to emphasise in *stars*."),
  lede: z.string(),
});

export const alumniSchema = z.object({
  ...intro,
  firms: logoList(globeLogoSchema).describe(
    "Each slug must be unique. Known slugs keep their place on the globe; new ones get a spot automatically.",
  ),
});

export const countriesSchema = z.object({
  ...intro,
  caption: z.string().describe("The line under the flags. Leave empty for none."),
  flags: logoList(globeLogoSchema).describe(
    "Each slug must be unique. Known slugs keep their place on the sphere; new ones get a spot automatically.",
  ),
});

export const dealSchema = z.object({
  kicker: kickerSchema,
  heading: z.string(),
  body: z.string(),
  /** Bar colours follow the order: purple, cyan, lime. */
  terms: z
    .array(z.object({ title: z.string(), text: z.string() }))
    .describe("Bar colours go purple, cyan, lime, in order."),
});

export const ticketSchema = z.object({
  ...intro,
  admit: z.string(),
  price: z.string(),
  priceSuffix: z.string(),
  text: z.string(),
  details: z.array(z.object({ label: z.string(), value: z.string() })),
  cta: linkSchema,
  note: z.string(),
  tracksLabel: z.string(),
  /** Fixed length (2): Global then Africa. `ticketLabel` replaces the track on the ticket. */
  tracks: z
    .array(
      z.object({
        name: z.string(),
        ticketLabel: z.string(),
        sessions: z.string().optional().describe("Ascend page: what the ticket's Sessions shows for this track, e.g. 14 live, plus 6."),
      }),
    )
    .describe("Two tracks. The ticket label is what the ticket shows when that track is picked."),
  features: z.array(z.object({ title: z.string(), text: z.string() })),
});

export const promiseSchema = z.object({
  ...intro,
  promiseTitle: z.string(),
  /** Each item: "**Lead phrase** rest of the sentence". */
  promises: z.array(z.string()).describe("Bold the lead phrase with **stars**."),
  cannotTitle: z.string(),
  cannot: z.array(z.string()).describe("Bold the lead phrase with **stars**."),
});

export const employersSchema = z.object({
  ...intro,
  cardTitle: z.string(),
  cardText: z.string(),
  button: linkSchema,
});

export const valuesSchema = z.object({
  eyebrow: z.string(),
  heading: z.string(),
  body: z.string(),
  /** Fixed length (4): one per point of the star. */
  values: z
    .array(z.object({ n: z.string(), title: z.string(), short: z.string(), text: z.string() }))
    .length(4)
    .describe("Four values, one per point of the star. The short name is the label on the star."),
  links: z.array(linkSchema),
});

export const joinSchema = z.object({
  kicker: kickerSchema,
  ...intro,
  /** Fixed length (3), followed by the final panel. */
  steps: z
    .array(z.object({ n: z.string(), title: z.string(), text: z.string() }))
    .length(3)
    .describe("Three steps, followed by the final panel."),
  final: z.object({ title: z.string(), text: z.string(), cta: linkSchema }),
  payments: z.array(z.string()),
  question: z.object({ title: z.string(), text: z.string(), cta: linkSchema }),
});

export const tldrSchema = z.object({
  eyebrow: z.string(),
  heading: z.string(),
  lede: z.string(),
  /** `at` is the star's position on the map, in % [x, y]. Stars are joined in list order. */
  facts: z.array(
    z.object({
      k: z.string(),
      v: z.string(),
      b: z.string(),
      at: z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]),
    }),
  ).describe("Stars are joined in list order. Position is across and down the map, in %."),
});

export const faqSchema = z.object({
  eyebrow: z.string(),
  heading: z.string(),
  groups: z.array(z.object({ title: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })) })),
});

export const finalCtaSchema = z.object({
  eyebrow: z.string(),
  heading: z.string(),
  body: z.string(),
  cta: linkSchema,
});

export const footerSchema = z.object({
  logo: imageSchema,
  byline: imageSchema,
  tagline: z.string(),
  columns: z.array(z.object({ title: z.string(), links: z.array(linkSchema) })),
  copyright: z.string(),
  legal: z.array(linkSchema),
});

/* ---------- Ascend Africa (/ascend-africa) ----------
 * The Africa page uses the landing page's sections. Sections that read the same
 * on both pages share the landing page's content; these are the ones that differ,
 * plus two of its own. */

export const africaSessionsSchema = z.object({
  kicker: kickerSchema.describe("Step label above the section. Leave both empty to hide it."),
  ...intro,
  sessions: z.array(z.object({ title: z.string(), details: z.string() })).describe("Each session opens to show its details."),
});

export const africaBuiltSchema = z.object({
  ...intro,
  cards: z.array(z.object({ title: z.string(), text: z.string() })),
});

export const africaSchemas = {
  africaMeta: pageMetaSchema,
  africaOpenDoor: openDoorSchema,
  africaHero: heroSchema,
  africaNetwork: networkSchema,
  africaIntroducing: introducingSchema,
  africaClimb: climbSchema,
  africaCurriculum: curriculumSchema,
  africaMonth: monthSchema,
  africaTuesdays: tuesdaysSchema,
  africaSessions: africaSessionsSchema,
  africaFaculty: facultySchema,
  africaMission: missionSchema,
  africaTldr: tldrSchema,
  africaBuilt: africaBuiltSchema,
  africaCountries: countriesSchema,
  africaTicket: ticketSchema,
  africaJoin: joinSchema,
  africaFinalCta: finalCtaSchema,
};

/* ---------- The whole page ---------- */

export const siteContentSchema = z.object({
  meta: metaSchema,
  header: headerSchema,
  openDoor: openDoorSchema,
  hero: heroSchema,
  press: pressSchema,
  network: networkSchema,
  founderLetter: founderLetterSchema,
  mission: missionSchema,
  introducing: introducingSchema,
  seatCtas: z.object({
    afterIntroducing: seatCtaSchema,
    afterTuesdays: seatCtaSchema,
    afterCountries: seatCtaSchema,
    afterValues: seatCtaSchema,
  }),
  climb: climbSchema,
  curriculum: curriculumSchema,
  outcomes: outcomesSchema,
  month: monthSchema,
  tuesdays: tuesdaysSchema,
  faculty: facultySchema,
  everyoneIncluded: everyoneIncludedSchema,
  audience: audienceSchema,
  alumniGlobe: alumniGlobeSchema,
  notableAlumni: notableAlumniSchema,
  stories: storiesSchema,
  alumni: alumniSchema,
  countries: countriesSchema,
  deal: dealSchema,
  ticket: ticketSchema,
  promise: promiseSchema,
  employers: employersSchema,
  values: valuesSchema,
  join: joinSchema,
  tldr: tldrSchema,
  faq: faqSchema,
  finalCta: finalCtaSchema,
  footer: footerSchema,
  // Ascend Africa
  ...africaSchemas,
  // The other pages (src/content/pages)
  ...pageSchemas,
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type SectionKey = keyof SiteContent;
export type ImageContent = z.infer<typeof imageSchema>;
export type LinkContent = z.infer<typeof linkSchema>;
export type TestimonialContent = z.infer<typeof testimonialSchema>;
export type GlobeLogoContent = z.infer<typeof globeLogoSchema>;

/** Per-section schemas, for validating one section at a time (admin saves, partial DB rows). */
export const sectionSchemas = siteContentSchema.shape;
