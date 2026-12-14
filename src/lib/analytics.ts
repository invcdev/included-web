/**
 * Page analytics (server only): views, unique visitors, clicks and countries.
 *
 * Privacy: no cookies and nothing that identifies a person is stored. A visitor
 * is an anonymous code made from their connection and browser plus a random
 * value that is replaced every day (and the old ones deleted), so the same
 * person gets a new code each day and codes can't be traced back. Unique
 * visitors are therefore counted once per day. Events are deleted after about
 * 13 months.
 *
 * Each event is labelled with where it happened (production, preview or
 * development), and the admin only counts its own, so test visits on a preview
 * or a developer's computer never mix with the live site's numbers.
 */
import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import { COLLECTIONS, getDb } from "./mongodb";

/** The pages that are tracked, and the things on each that count as clicks. */
export const TRACKED = {
  "/save-the-date": { label: "Save the date", targets: ["google", "apple", "outlook", "yahoo", "logo"] },
} as const;

export type TrackedPath = keyof typeof TRACKED;

/** How each click target reads in the admin. */
export const TARGET_LABELS: Record<string, string> = {
  google: "Google Calendar",
  apple: "Apple Calendar",
  outlook: "Outlook",
  yahoo: "Yahoo Calendar",
  logo: "Included VC logo",
};

/** Clicks that add the event to a calendar (the logo is a click, but not one of these). */
export const CALENDAR_TARGETS = ["google", "apple", "outlook", "yahoo"];

const paths = Object.keys(TRACKED) as [TrackedPath, ...TrackedPath[]];

/** What the browser sends: a view, or a click on one of the page's tracked things. */
export const eventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("view"), path: z.enum(paths) }),
  z.object({ type: z.literal("click"), path: z.enum(paths), target: z.string().max(32) }),
]);
export type TrackEvent = z.infer<typeof eventSchema>;

/** Where this copy of the site runs: "production" (the live site), "preview" or "development". */
export const analyticsEnv = () => process.env.VERCEL_ENV || "development";

export type AnalyticsEvent = {
  /** See analyticsEnv. */
  env: string;
  path: TrackedPath;
  type: "view" | "click";
  target?: string;
  /** Two-letter country code, or "XX" when unknown. */
  country: string;
  /** Anonymous code for the visitor on this day (see the note at the top). */
  visitor: string;
  /** The UK day, YYYY-MM-DD. */
  day: string;
  at: Date;
};

const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse|pingdom|monitor|curl|wget|python|axios|node-fetch/i;

const ukDay = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(d); // YYYY-MM-DD

/** Today's random value, made the first time it is needed and deleted after a few days. */
async function dailySalt(day: string) {
  const salts = (await getDb()).collection<{ _id: string; salt: string; at: Date }>(COLLECTIONS.analyticsSalts);
  const doc = await salts.findOneAndUpdate(
    { _id: day },
    { $setOnInsert: { salt: randomBytes(24).toString("hex"), at: new Date() } },
    { upsert: true, returnDocument: "after" },
  );
  return doc!.salt;
}

/** Records one event from a browser. Returns false when it is ignored (a bot, or a click on something not tracked). */
export async function recordEvent(event: TrackEvent, headers: Headers): Promise<boolean> {
  const ua = headers.get("user-agent") ?? "";
  if (!ua || BOTS.test(ua)) return false;
  const target = event.type === "click" ? event.target : undefined;
  if (target && !(TRACKED[event.path].targets as readonly string[]).includes(target)) return false;

  const ip = (headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || headers.get("x-real-ip") || "";
  const country = (headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  const at = new Date();
  const day = ukDay(at);
  const visitor = createHash("sha256")
    .update(`${await dailySalt(day)}|${ip}|${ua}`)
    .digest("base64url")
    .slice(0, 22);

  const doc: AnalyticsEvent = {
    env: analyticsEnv(),
    path: event.path,
    type: event.type,
    ...(target ? { target } : {}),
    country: /^[A-Z]{2}$/.test(country) ? country : "XX",
    visitor,
    day,
    at,
  };
  await (await getDb()).collection<AnalyticsEvent>(COLLECTIONS.analyticsEvents).insertOne(doc);
  return true;
}

export type AnalyticsSummary = {
  views: number;
  /** Visitors, each counted once per day. */
  visitors: number;
  clicks: number;
  /** Visitors (once per day) who clicked a calendar button. */
  calendarVisitors: number;
  targets: { target: string; clicks: number; visitors: number }[];
  countries: { country: string; views: number; visitors: number }[];
  days: { day: string; views: number; visitors: number }[];
};

/** Totals for one page from a UK day (YYYY-MM-DD) onwards, or ever. */
export async function getSummary(path: TrackedPath, sinceDay: string | null): Promise<AnalyticsSummary> {
  const match: Record<string, unknown> = { path, env: analyticsEnv() };
  if (sinceDay) match.day = { $gte: sinceDay };
  const visitorDay = { d: "$day", v: "$visitor" };
  const [r] = await (await getDb())
    .collection<AnalyticsEvent>(COLLECTIONS.analyticsEvents)
    .aggregate<{
      views: { n: number }[];
      visitors: { n: number }[];
      clicks: { n: number }[];
      calendarVisitors: { n: number }[];
      targets: { _id: string; clicks: number; visitors: unknown[] }[];
      countries: { _id: string; views: number; visitors: unknown[] }[];
      days: { _id: string; views: number; visitors: unknown[] }[];
    }>([
      { $match: match },
      {
        $facet: {
          views: [{ $match: { type: "view" } }, { $count: "n" }],
          visitors: [{ $match: { type: "view" } }, { $group: { _id: visitorDay } }, { $count: "n" }],
          clicks: [{ $match: { type: "click" } }, { $count: "n" }],
          calendarVisitors: [
            { $match: { type: "click", target: { $in: CALENDAR_TARGETS } } },
            { $group: { _id: visitorDay } },
            { $count: "n" },
          ],
          targets: [
            { $match: { type: "click" } },
            { $group: { _id: "$target", clicks: { $sum: 1 }, visitors: { $addToSet: visitorDay } } },
          ],
          countries: [
            { $match: { type: "view" } },
            { $group: { _id: "$country", views: { $sum: 1 }, visitors: { $addToSet: visitorDay } } },
          ],
          days: [
            { $match: { type: "view" } },
            { $group: { _id: "$day", views: { $sum: 1 }, visitors: { $addToSet: "$visitor" } } },
            { $sort: { _id: 1 } },
          ],
        },
      },
    ])
    .toArray();

  const n = (a: { n: number }[]) => a[0]?.n ?? 0;
  return {
    views: n(r.views),
    visitors: n(r.visitors),
    clicks: n(r.clicks),
    calendarVisitors: n(r.calendarVisitors),
    targets: r.targets
      .map((t) => ({ target: t._id, clicks: t.clicks, visitors: t.visitors.length }))
      .sort((a, b) => b.clicks - a.clicks),
    countries: r.countries
      .map((c) => ({ country: c._id, views: c.views, visitors: c.visitors.length }))
      .sort((a, b) => b.visitors - a.visitors || b.views - a.views),
    days: r.days.map((d) => ({ day: d._id, views: d.views, visitors: d.visitors.length })),
  };
}
