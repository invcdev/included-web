import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { isDatabaseConfigured } from "@/lib/mongodb";
import { CALENDAR_TARGETS, TARGET_LABELS, TRACKED, analyticsEnv, getSummary, type AnalyticsSummary } from "@/lib/analytics";
import styles from "../../admin.module.css";
import a from "./analytics.module.css";
import { FLAG_CODES } from "./flagCodes";

export const instant = false;

const RANGES = [
  { id: "7", label: "Last 7 days", days: 7 },
  { id: "30", label: "Last 30 days", days: 30 },
  { id: "all", label: "All time", days: null },
] as const;

const fmt = (n: number) => n.toLocaleString("en-GB");
const pct = (part: number, whole: number) => (whole ? `${Math.round((part / whole) * 100)}%` : "–");
const ukDay = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(d);
const regions = new Intl.DisplayNames(["en-GB"], { type: "region" });
const countryName = (code: string) => {
  if (code === "XX") return "Unknown";
  try {
    return regions.of(code) ?? code;
  } catch {
    return code;
  }
};
const shortDate = (day: string) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** The UK day that starts a range of this many days ending today. */
const firstDay = (days: number) => ukDay(new Date(Date.now() - (days - 1) * 86_400_000));

/** Every day in the range (days with no visits count as zero), oldest first. */
function fillDays(days: AnalyticsSummary["days"], range: number | null) {
  const byDay = new Map(days.map((d) => [d.day, d]));
  const today = ukDay(new Date());
  const first = range ? firstDay(range) : (days[0]?.day ?? today);
  const out: AnalyticsSummary["days"] = [];
  for (let t = Date.parse(`${first}T12:00:00Z`); ; t += 86_400_000) {
    const day = new Date(t).toISOString().slice(0, 10);
    out.push(byDay.get(day) ?? { day, views: 0, visitors: 0 });
    if (day >= today || out.length > 800) break;
  }
  return out;
}

/** Visitors per day as bars; hover (or a screen reader) gives each day's numbers. */
function DailyChart({ days }: { days: AnalyticsSummary["days"] }) {
  const max = Math.max(1, ...days.map((d) => d.visitors));
  const W = 760;
  const H = 180;
  const gap = days.length > 40 ? 1 : 3;
  const bw = W / days.length;
  return (
    <figure className={a.chart}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Unique visitors per day">
        <line x1="0" y1={H - 0.5} x2={W} y2={H - 0.5} className={a.axis} />
        {days.map((d, i) => {
          const h = (d.visitors / max) * (H - 8);
          return (
            <rect key={d.day} x={i * bw + gap / 2} y={H - h} width={Math.max(1, bw - gap)} height={h} className={a.bar}>
              <title>{`${shortDate(d.day)}: ${fmt(d.visitors)} unique visitors, ${fmt(d.views)} views`}</title>
            </rect>
          );
        })}
      </svg>
      <figcaption className={a.chartAxis}>
        <span>{shortDate(days[0].day)}</span>
        <span>Busiest day: {fmt(max)} visitors</span>
        <span>{shortDate(days[days.length - 1].day)}</span>
      </figcaption>
    </figure>
  );
}

export default async function Analytics({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  await requireAdmin();
  const { range: rangeParam } = await searchParams;
  const range = RANGES.find((r) => r.id === rangeParam) ?? RANGES[1];
  const path = "/save-the-date" as const;

  const head = (
    <header className={styles.pageHead}>
      <h1 className={styles.title}>Analytics</h1>
      <p className={styles.lead}>
        Who opens the {TRACKED[path].label.toLowerCase()} page, what they click and where they are. No cookies are used and
        nothing identifies a person: a visitor is counted once per day.
      </p>
    </header>
  );

  if (!isDatabaseConfigured()) {
    return (
      <>
        {head}
        <p className={a.empty}>Analytics needs the database, which isn’t connected here.</p>
      </>
    );
  }

  const sinceDay = range.days ? firstDay(range.days) : null;
  const s = await getSummary(path, sinceDay);
  const calendarClicks = s.targets.filter((t) => CALENDAR_TARGETS.includes(t.target)).reduce((n, t) => n + t.clicks, 0);
  const days = fillDays(s.days, range.days);
  const maxCountry = Math.max(1, ...s.countries.map((c) => c.visitors));

  return (
    <>
      {head}

      <div className={a.toolbar}>
        <p className={a.page}>
          Page: <a href={path} target="_blank" rel="noopener noreferrer">{path}</a>
          {analyticsEnv() !== "production" && (
            <span className={a.envNote}> · visits to this {analyticsEnv()} copy only, not the live site</span>
          )}
        </p>
        <nav className={a.ranges} aria-label="Period">
          {RANGES.map((r) => (
            <Link
              key={r.id}
              href={`/admin/analytics?range=${r.id}`}
              className={a.range}
              aria-current={r.id === range.id ? "page" : undefined}
            >
              {r.label}
            </Link>
          ))}
        </nav>
      </div>

      {s.views === 0 ? (
        <p className={a.empty}>
          No visits recorded {range.days ? `in the ${range.label.toLowerCase()}` : "yet"}. A visit shows here a few seconds
          after someone opens the page.
        </p>
      ) : (
        <>
          <dl className={a.stats}>
            <div>
              <dt>Unique visitors</dt>
              <dd>{fmt(s.visitors)}</dd>
            </div>
            <div>
              <dt>Page views</dt>
              <dd>{fmt(s.views)}</dd>
            </div>
            <div>
              <dt>Calendar clicks</dt>
              <dd>{fmt(calendarClicks)}</dd>
            </div>
            <div>
              <dt>Visitors who added it</dt>
              <dd>{pct(s.calendarVisitors, s.visitors)}</dd>
              <span className={a.sub}>
                {fmt(s.calendarVisitors)} of {fmt(s.visitors)} clicked a calendar button
              </span>
            </div>
          </dl>

          <section className={a.block} aria-labelledby="an-days">
            <h2 id="an-days" className={styles.sectionTitle}>
              Unique visitors per day
            </h2>
            <DailyChart days={days} />
          </section>

          <section className={a.block} aria-labelledby="an-clicks">
            <h2 id="an-clicks" className={styles.sectionTitle}>
              Clicks
            </h2>
            <table className={a.table}>
              <thead>
                <tr>
                  <th scope="col">Button</th>
                  <th scope="col" className={a.num}>
                    Clicks
                  </th>
                  <th scope="col" className={a.num}>
                    Visitors
                  </th>
                </tr>
              </thead>
              <tbody>
                {TRACKED[path].targets.map((t) => {
                  const row = s.targets.find((x) => x.target === t);
                  return (
                    <tr key={t}>
                      <th scope="row">{TARGET_LABELS[t] ?? t}</th>
                      <td className={a.num}>{fmt(row?.clicks ?? 0)}</td>
                      <td className={a.num}>{fmt(row?.visitors ?? 0)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <section className={a.block} aria-labelledby="an-countries">
            <h2 id="an-countries" className={styles.sectionTitle}>
              Countries
            </h2>
            <table className={a.table}>
              <thead>
                <tr>
                  <th scope="col">Country</th>
                  <th scope="col" className={a.barCol}>
                    <span className="sr-only">Share of visitors</span>
                  </th>
                  <th scope="col" className={a.num}>
                    Visitors
                  </th>
                  <th scope="col" className={a.num}>
                    Views
                  </th>
                </tr>
              </thead>
              <tbody>
                {s.countries.map((c) => (
                  <tr key={c.country}>
                    <th scope="row">
                      <span className={a.country}>
                        {FLAG_CODES.has(c.country.toLowerCase()) ? (
                          // eslint-disable-next-line @next/next/no-img-element -- tiny fixed flag images
                          <img className={a.flag} src={`/flags/iso/${c.country.toLowerCase()}.png`} alt="" width={24} height={18} />
                        ) : (
                          <span className={a.flag} aria-hidden="true" />
                        )}
                        {countryName(c.country)}
                      </span>
                    </th>
                    <td className={a.barCol}>
                      <span className={a.share} style={{ width: `${(c.visitors / maxCountry) * 100}%` }} />
                    </td>
                    <td className={a.num}>
                      {fmt(c.visitors)} <span className={a.muted}>({pct(c.visitors, s.visitors)})</span>
                    </td>
                    <td className={a.num}>{fmt(c.views)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      <p className={`${styles.hint} ${a.foot}`}>
        A visitor is counted once per day, so someone who comes back on three days counts three times. Visits from search
        engines and other robots are left out. Records are deleted after about 13 months.
      </p>
    </>
  );
}
