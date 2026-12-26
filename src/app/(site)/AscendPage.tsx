/* eslint-disable @next/next/no-img-element -- images may be Cloudinary or /public; sizes come from the content */
import type { getSiteContent } from "@/content";
import { AnimatedMark } from "@/components/home/AnimatedMark";
import { ASCEND_MARKS } from "@/components/home/ascendMarks";
import { PageRoot } from "@/components/site/PageRoot";
import { Txt, safeHref } from "@/components/site/Txt";
import { TuesdaySlot, AFRICA_CITIES } from "@/components/home/TuesdaySlot";
import { FinalCta } from "@/components/home/FinalCta";
import { StoryCards, type StoryCard } from "./StoryCards";
import { NotableAlumni, type NotableCard } from "./NotableAlumni";
import { linksToOffPage, offPaths } from "@/content/visibility";
import { MONTH_KIND, SESSION_COLORS, WEEK_ICONS, palette } from "./homeFixed";

type Content = Awaited<ReturnType<typeof getSiteContent>>;

/** Sessions are at 16:00 GMT on Ascend Africa ("UK time" on Ascend), for text shared by both pages. */
const gmt = <T,>(v: T): T => JSON.parse(JSON.stringify(v).replaceAll("UK time", "GMT"));

/**
 * Ascend's faculty: the global faculty, then the Ascend Africa faculty
 * (from the Ascend Africa tab), skipping anyone already listed. Names are shown
 * in capitals to match the global cards.
 */
function allFaculty(c: Content) {
  const key = (n: string) => n.trim().toLowerCase().replace(/\s+/g, " ");
  const seen = new Set(c.faculty.people.map((p) => key(p.name)));
  const africa = c.africaFaculty.people
    .filter((p) => !seen.has(key(p.name)))
    .map((p) => ({ ...p, name: p.name.toUpperCase() }));
  return [...c.faculty.people, ...africa];
}

/** A Cloudinary image at the width it is shown (at most), in the best format the browser takes. */
function sized(url: string, width: number) {
  return url.startsWith("https://res.cloudinary.com/") && url.includes("/image/upload/")
    ? url.replace("/image/upload/", `/image/upload/w_${width},c_limit,f_auto,q_auto/`)
    : url;
}

/** A two-tone heading: the part in *stars* is the lighter, slanted half. */
const H = ({ text }: { text: string }) => <Txt text={text} emTag="em" emClass="" />;

/**
 * The company in a Fellow's title, for cards that show the company then "Alumni":
 * "Analyst @ Pale Blue Dot" -> "Pale Blue Dot", "Investor - Beacon Capital" -> "Beacon Capital",
 * "Managing Director ForsVC" -> "ForsVC", "Included VC Alumni" -> "" (no company).
 */
function companyOf(role: string) {
  const r = role.trim();
  if (!r || /^included\s*vc\s+alumni$/i.test(r)) return "";
  if (r.includes("@")) return r.slice(r.lastIndexOf("@") + 1).trim();
  if (r.includes(" - ")) return r.slice(r.lastIndexOf(" - ") + 3).trim();
  return r
    .replace(/^(managing director|managing partner|general partner|venture partner|partner|principal|director|analyst|investor|associate|investment (?:associate|manager|lead))\s+/i, "")
    .trim();
}

/** The heading row most sections open with: heading on the left, intro on the right. */
function Head({
  eyebrow,
  heading,
  lede,
  width = 440,
  children,
}: {
  eyebrow?: string;
  heading: string;
  lede?: string;
  width?: number;
  children?: React.ReactNode;
}) {
  return (
    <div className="head">
      <div>
        {eyebrow && <div className="eb">{eyebrow}</div>}
        <h2>
          <H text={heading} />
        </h2>
      </div>
      {lede && (
        <p className="lede" style={{ margin: 0, maxWidth: width }}>
          <Txt text={lede} />
        </p>
      )}
      {children}
    </div>
  );
}

/** The person's photo in the circle beside a quote (the gradient circle shows until one is added). */
function Avatar({ t }: { t: Content["outcomes"]["testimonial"] }) {
  if (!t.avatar?.url) return null;
  return <img className="av" src={sized(t.avatar.url, 120)} alt={t.avatar.alt || t.name} loading="lazy" decoding="async" />;
}

/** A quote between sections. */
function Breath({ t, brk }: { t?: Content["outcomes"]["testimonial"]; brk?: boolean }) {
  if (!t) return null;
  return (
    <section className={`breath${brk ? " brk" : ""}`}>
      <div className="w">
        <figure className="qc">
          <blockquote>{t.quote}</blockquote>
          <p className={t.avatar?.url ? "has-av" : undefined}>
            <Avatar t={t} />
            <b>{t.name}</b>
            <span>{t.role}</span>
            {t.note && <span>{t.note}</span>}
          </p>
        </figure>
      </div>
    </section>
  );
}

/** A "Take your seat" band. */
function Band({ c }: { c: Content["seatCtas"]["afterIntroducing"] }) {
  return (
    <section className="cband">
      <div className="w">
        <div className="bx">
          <div>
            <h3>{c.heading.join(" ")}</h3>
            {c.note && <p>{c.note}</p>}
          </div>
          <a className="btn" href={safeHref(c.button.href)}>
            {c.button.label}
          </a>
        </div>
      </div>
    </section>
  );
}

/** "2.5 hrs" → ["2.5", "hrs"]: the number in the ring and its unit under it. */
function ring(value: string) {
  const i = value.trim().lastIndexOf(" ");
  return i < 0 ? [value, ""] : [value.slice(0, i), value.slice(i + 1)];
}

/**
 * The Ascend page (/) and the Ascend Africa page (/ascend-africa): one design,
 * section by section from the design files, with the Africa wording, two
 * Africa-only sections and the green styles on Ascend Africa. Your Tuesdays is
 * its own component, kept as it was. All text comes from the admin; what is
 * fixed in code (colours, icons) is in homeFixed.ts.
 */
export function AscendPage({ c, africa: A = false }: { c: Content; africa?: boolean }) {
  const door = A ? c.africaOpenDoor : c.openDoor;
  const mission = A ? c.africaMission : c.mission;
  const network = A ? c.africaNetwork : c.network;
  const intro = A ? c.africaIntroducing : c.introducing;
  const curriculum = A ? c.africaCurriculum : c.curriculum;
  const month = A ? c.africaMonth : c.month;
  const faculty = A ? c.africaFaculty : c.faculty;
  const countries = A ? c.africaCountries : c.countries;
  const join = A ? c.africaJoin : c.join;
  const tldr = A ? c.africaTldr : c.tldr;
  const faq = A ? gmt(c.faq) : c.faq;
  const finalCta = A ? c.africaFinalCta : c.finalCta;
  const weeks = curriculum.blocks.flatMap((b) => b.weeks);
  const people = A ? c.africaFaculty.people : allFaculty(c);
  const room = c.everyoneIncluded;
  // The office hours card under the FAQs reads the FAQ page's card, so the office hours
  // message is written once, under FAQs in /admin, and both pages follow it.
  const officeHours = c.faqPageOfficeHours;
  const ticket = A ? c.africaTicket : c.ticket;
  const pal = palette(A);
  // The alumni globe and Notable alumni (Ascend only) use the Alumni page's cities and Fellows.
  const globeData = { hubs: c.alumniMap.hubs.map((h) => [h.city, h.lat, h.lng, h.country]), green: A };
  const notableCards: NotableCard[] = c.alumniFellows.fellows.map((f) => ({
    name: f.name,
    company: companyOf(f.role),
    year: f.year,
    quote: `\u201c${f.quote}\u201d`,
    photo: sized(f.photo.url, 400),
  }));
  // "In their own words": each card opens the person's full story from the Alumni page's Fellows.
  const fellowKey = (n: string) => n.normalize("NFC").trim().toLowerCase();
  const fellows = new Map(c.alumniFellows.fellows.map((f) => [fellowKey(f.name), f]));
  const storyCards: StoryCard[] = c.stories.stories.map((s, i) => {
    const f = fellows.get(fellowKey(s.name));
    return {
      quote: s.quote,
      name: s.name,
      role: s.role,
      note: s.note,
      avatar: s.avatar?.url ? sized(s.avatar.url, 120) : undefined,
      big: i === 0 || i === 2,
      story: f?.story
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    };
  });
  // Links to pages switched off in the admin are left out.
  const off = offPaths(c);
  const on = (href: string) => !linksToOffPage(href, off);
  const valueLinks = c.values.links.filter((l) => on(l.href));
  const sessions = ticket.details.find((d) => d.label === "Sessions")?.value ?? "";
  const values = c.values.values;
  const data = {
    door: { rotate: door.rotateSeconds },
    values: values.map((v) => [v.title, v.text]),
    tldr: tldr.facts.map((f) => [f.k, f.v, f.b, f.at[0], f.at[1]]),
    tracks: ticket.tracks.map((t) => ({ lab: t.ticketLabel, ses: t.sessions ?? sessions })),
    room: { note: room.note, label: room.noteLink.label, href: safeHref(room.noteLink.href) },
  };
  const v0 = values[0];

  return (
    <PageRoot page={A ? "africa" : "home"} data={data}>
        {/* ---------- The door ---------- */}
        <div className="dhpin" id="dhpin">
          <section className="dh" id="dhero" aria-labelledby="dh-heading">
            <canvas id="dhcv" aria-hidden="true" />
            <div className="dh-wrap">
              {/* The headline, with the button right under it */}
              <div className="dh-main">
                <div className="dh-beats" id="dhbeats">
                  {door.messages.map((m, i) => {
                    const Tag = i === 0 ? "h1" : "p";
                    return (
                      <div className={`dh-beat${i === 0 ? " on" : ""}`} key={i} aria-hidden={i === 0 ? undefined : true}>
                        <Tag className="dh-h" id={i === 0 ? "dh-heading" : undefined}>
                          <Txt text={m.heading} />
                        </Tag>
                      </div>
                    );
                  })}
                </div>
                <div className="dh-go">
                  <a className="dh-btn" href={safeHref(door.primaryCta.href)}>
                    {door.primaryCta.label}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ---------- Featured in ---------- */}
        <section className="sec feat" id="featured">
          <div className="w">
            <span className="eb">{c.press.label}</span>
            <div className="featrow">
              {c.press.outlets.map((o, i) => (
                <img key={i} src={sized(o.logo.url, 440)} alt={o.logo.alt || o.name} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Mission ---------- */}
        <section className="mission" id="mission" data-stars="0.9">
          <div className="w">
            <p className="ml">{mission.label}</p>
            <h2>
              {mission.heading.map((line, i) => (
                <span key={i}>
                  <H text={line} />{" "}
                </span>
              ))}
            </h2>
            <p className="ms">{mission.intro}</p>
            <p className="mq">{mission.question}</p>
            <p className="ms ms2">{mission.body}</p>
          </div>
        </section>

        {/* ---------- Partners ---------- */}
        <section className="orb" id="partners">
          <div className="w">
            <Head heading={network.heading} lede={network.body} width={420} />
          </div>
          <div className="stage">
            <div className="pin" id="orbpin-p">
              <canvas id="orbcv-p" />
              {network.partners.map((l, i) => (
                <div className={`chip ${l.group === "global" ? "gl" : "af"}`} title={l.name} key={i}>
                  <img src={sized(l.logo.url, 400)} alt={l.logo.alt || l.name} />
                </div>
              ))}
              {network.groups.map((g) => (
                <div className="lbl" id={g.id === "global" ? "lblG-p" : "lblA-p"} key={g.id}>
                  <h3>{g.eyebrow}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Founder ---------- */}
        <section className="whyband" id="founder-letter">
          <div className="w">
            <div className="g">
              <figure>
                <div className="frame">
                  <div className="ph">
                    <img src={sized(c.founderLetter.photo.url, 560)} alt={c.founderLetter.photo.alt} loading="lazy" decoding="async" />
                  </div>
                </div>
                <figcaption>
                  <b>{c.founderLetter.name}</b>
                  <span>{c.founderLetter.role}</span>
                </figcaption>
              </figure>
              <div>
                <span className="eb">{c.founderLetter.eyebrow}</span>
                <blockquote>{c.founderLetter.quote}</blockquote>
                <p className="after">{c.founderLetter.body}</p>
                <p className="doors">{c.founderLetter.kicker}</p>
                <div className="whycta">
                  <a className="btn" href={safeHref(c.founderLetter.primaryCta.href)}>
                    {c.founderLetter.primaryCta.label}
                  </a>
                  {on(c.founderLetter.secondaryCta.href) && (
                    <a className="btn lineb" href={safeHref(c.founderLetter.secondaryCta.href)}>
                      {c.founderLetter.secondaryCta.label}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Introducing ---------- */}
        <section className="ivcintro" id="introducing">
          <div className="w">
            <div className="ig">
              <div>
                <div className="eb">{intro.eyebrow}</div>
                {intro.mark && (
                  // Animated once when it scrolls into view (the plain image if the admin picks another file).
                  <AnimatedMark
                    className="mark"
                    svg={ASCEND_MARKS[intro.mark.url]}
                    url={intro.mark.url}
                    alt={intro.mark.alt}
                    width={intro.mark.width ?? 260}
                    height={intro.mark.height ?? 83}
                  />
                )}
                {intro.definition && <p className="idef">{intro.definition}</p>}
                {intro.definition2 && <p className="idef2">{intro.definition2}</p>}
              </div>
            </div>
            {intro.trackCards && (
              <div className="trk2x">
                {intro.trackCards.slice(0, 2).map((t, i) => {
                  const kind = (i === 0) !== A ? "g" : "a";
                  return (
                    <div className={`tp ${kind}`} key={i}>
                      <div className="tv" id={kind === "g" ? "tvG" : "tvA"} aria-hidden="true" />
                      <div className="tt">
                        <small>{t.label}</small>
                        <h3>{t.title}</h3>
                        <p>{t.text}</p>
                        {t.link && on(t.link.href) && (
                          <a className="tplink" href={safeHref(t.link.href)}>
                            {t.link.label}
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            {intro.trackNote && <p className="trknote2">{intro.trackNote}</p>}
          </div>
        </section>

        <Breath t={c.seatCtas.afterIntroducing.testimonial} brk />
        <Band c={c.seatCtas.afterIntroducing} />

        {/* ---------- Office hours, directly under the "Ascend starts" band ---------- */}
        <section className="ohband">
          <div className="w">
            <div className="ohbox">
              <div>
                <b>{join.question.title}</b>
                <p>{join.question.text}</p>
              </div>
              {join.question.cta.href.trim() && join.question.cta.href.trim() !== "#" ? (
                <a className="btn ghost" href={safeHref(join.question.cta.href)}>
                  {join.question.cta.label}
                </a>
              ) : (
                <span className="btn ghost nolink">{join.question.cta.label}</span>
              )}
            </div>
          </div>
        </section>

        {/* ---------- Curriculum ---------- */}
        <section className="sec cur" id="curriculum">
          <div className="w">
            <div className="head">
              <div>
                <h2>
                  <H text={curriculum.eyebrow} />
                </h2>
              </div>
            </div>
            <div className="list">
              {curriculum.blocks.map((b, bi) => (
                <div className="curg" key={bi}>
                  <div className="curgh">
                    <span>{b.label}</span>
                    <b>{b.title}</b>
                  </div>
                  {b.weeks.map((w) => {
                    const n = weeks.indexOf(w);
                    const st = { color: pal.weeks[n % pal.weeks.length], icon: WEEK_ICONS[n % WEEK_ICONS.length] };
                    return (
                      <div className="it" style={{ "--c": st.color } as React.CSSProperties} key={n}>
                        <span className="n ic" aria-hidden="true">
                          <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: st.icon }} />
                        </span>
                        <div>
                          <h4>{w.title}</h4>
                          <p>{w.details}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="leave">
              <h3>{c.outcomes.heading}</h3>
              <div className="g4" data-collapse>
                {c.outcomes.cards.map((o, i) => (
                  <details className="cdet" style={{ "--c": pal.leave[i % pal.leave.length] } as React.CSSProperties} open key={i}>
                    <summary>
                      <span>{o.title}</span>
                      <i className="cchev" />
                    </summary>
                    <div className="cbody">
                      <p>{o.text}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {A && (
          <section className="sec cur" id="africa-sessions">
            <div className="w">
              <Head eyebrow={c.africaSessions.eyebrow} heading={c.africaSessions.heading} lede={c.africaSessions.body} />
              <div className="list">
                {c.africaSessions.sessions.map((s, i) => (
                  <div className="curg" key={i}>
                    <div className="it" style={{ "--c": SESSION_COLORS[i % SESSION_COLORS.length] } as React.CSSProperties}>
                      <span className="n">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h4>{s.title}</h4>
                        <p>{s.details}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <Breath t={c.outcomes.testimonial} />

        {/* ---------- A sample month ---------- */}
        <section className="sec cream month" id="month">
          <div className="w">
            <Head heading={month.heading} lede={month.body} />
            <p className="mnote">
              <i />
              <MonthNote text={month.footnote} />
            </p>
            <div className="weeks">
              {month.weeks.map((w, i) => (
                <div className="wcard" key={i}>
                  <div className="wtop">
                    <b>{i + 1}</b>
                    <span>{w.label.toUpperCase()}</span>
                  </div>
                  <div className="wlist">
                    {w.events.map((e, k) => (
                      <span className={`wpill ${MONTH_KIND[e.kind]}`} key={k}>
                        <em>{e.day.toUpperCase()}</em>
                        <b>{e.title}</b>
                        {e.meta && <small>{e.meta}</small>}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mtime">
              {month.stats.map((s, i) => {
                const [num, unit] = ring(s.value);
                return (
                  <div key={i}>
                    <span className="ring">
                      <b>{num}</b>
                      <small>{unit}</small>
                    </span>
                    <span className="mt">
                      <strong>{s.label}</strong>
                      {s.note && <em>{s.note}</em>}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Your Tuesdays: kept as it was. Nothing in home.css reaches inside .pg-keep. ---------- */}
        <div className="pg-keep">
          {A ? <TuesdaySlot content={c.africaTuesdays} cities={AFRICA_CITIES} /> : <TuesdaySlot content={c.tuesdays} />}
        </div>

        <Breath t={c.seatCtas.afterTuesdays.testimonial} />
        <Band c={c.seatCtas.afterTuesdays} />

        {/* ---------- Faculty ---------- */}
        <section className="sec fac" id="faculty">
          <div className="w">
            <Head heading={faculty.heading}>
              {on(faculty.button.href) && (
                <a className="btn ghost" href={safeHref(faculty.button.href)}>
                  {faculty.button.label}
                </a>
              )}
            </Head>
            <div className="grid">
              {people.map((p, i) => (
                <div className="p" key={i}>
                  <img src={sized(p.photo.url, 480)} alt={p.photo.alt || p.name} loading="lazy" decoding="async" />
                  <div className="t">
                    <b>{p.name}</b>
                    {A && <span>{p.role}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {A && (
          <section className="sec cream who" id="built-for-africa">
            <div className="w">
              <Head eyebrow={c.africaBuilt.eyebrow} heading={c.africaBuilt.heading} lede={c.africaBuilt.body} />
              <div className="grid">
                {c.africaBuilt.cards.map((card, i) => (
                  <div className="card" key={i}>
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h4>{card.title}</h4>
                      <p>{card.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ---------- Everyone is included ---------- */}
        <section className="sec room" id="who-its-for">
          <div className="w">
            <Head heading={room.heading} lede={room.body} />
            <div className="jigwrap" data-stars="0.8">
              <div className="jig" id="jig" role="list" aria-label="Who has been in the room">
                {[...room.people.slice(0, 7), null, ...room.people.slice(7)].map((p, i) => {
                  const id = p === null ? "pgyou" : `pg${i < 7 ? i : i - 1}`;
                  const grad = (
                    <defs>
                      <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0" stopColor={pal.grad[0]} />
                        <stop offset=".52" stopColor={pal.grad[1]} />
                        <stop offset="1" stopColor={pal.grad[2]} />
                      </linearGradient>
                    </defs>
                  );
                  return p === null ? (
                    <a className="pc you" href={safeHref(room.noteLink.href)} role="listitem" key={i}>
                      <svg aria-hidden="true">
                        {grad}
                        <path fill={`url(#${id})`} />
                      </svg>
                      <span>
                        <b>{room.you.title}</b>
                        <small>{room.you.text}</small>
                      </span>
                    </a>
                  ) : (
                    <div className="pc" role="listitem" key={i}>
                      <svg aria-hidden="true">
                        {grad}
                        <path fill="rgba(255,255,255,.07)" />
                      </svg>
                      <span>{p}</span>
                    </div>
                  );
                })}
              </div>
              <div className="jighint" id="jighint">
                <span className="t" id="jigmsg">
                  {room.hint}
                </span>
                <button type="button" className="jigauto" id="jigauto">
                  {room.autoLabel}
                </button>
              </div>
              <p className="tree">{room.quote}</p>
            </div>
          </div>
        </section>

        {/* ---------- In their own words ---------- */}
        <section className="sec cream voice" id="stories">
          <div className="w">
            <Head heading={c.stories.heading} lede={c.stories.body} />
            <StoryCards items={storyCards} moreLabel={c.stories.more} />
            <div className="stats">
              {c.stories.stats.map((s, i) => (
                <div key={i}>
                  <b>
                    <H text={s.value} />
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            {c.stories.ps && (
              <p className="ps">
                <b>P.S.</b> {c.stories.ps}
              </p>
            )}
            <p style={{ marginTop: 22, fontSize: 13.5, color: "var(--mute)" }}>{c.stories.note}</p>
            {on(c.stories.link.href) && (
              <div style={{ marginTop: 24 }}>
                <a className="link" href={safeHref(c.stories.link.href)}>
                  {c.stories.link.label}
                </a>
              </div>
            )}
          </div>
        </section>

        {/* ---------- Where Fellows work ---------- */}
        <section className="orb small" id="destinations">
          <div className="w">
            <Head heading={c.alumni.heading} lede={c.alumni.body} width={460} />
          </div>
          <div className="stage">
            <div className="pin" id="orbpin-d">
              <canvas id="orbcv-d" />
              {c.alumni.firms.map((l, i) => (
                <div className="chip gl" title={l.name} key={i}>
                  <img src={sized(l.logo.url, 400)} alt={l.logo.alt || l.name} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- No borders ---------- */}
        <section className="fl" id="borders">
          <div className="pinwrap">
            <div className="stick">
              <div className="w">
                <div className="hd">
                  {A && <div className="eb">{countries.eyebrow}</div>}
                  <h2>
                    <H text={countries.heading} />
                  </h2>
                  <p>{countries.body}</p>
                </div>
                <div className="stage">
                  <canvas className="gl" aria-hidden="true" />
                  {countries.flags.map((f, i) => (
                    <div className="f" key={i}>
                      <img className="fimg" src={sized(f.logo.url, 160)} alt={f.logo.alt || f.name} title={f.name} loading="lazy" decoding="async" />
                    </div>
                  ))}
                </div>
                {countries.caption && <div className="cnt">{countries.caption}</div>}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- What Ascend asks ---------- */}
        <section className="sec who asksec" id="asks">
          <div className="w">
            <div className="asks">
              <div>
                <h3>{c.deal.heading}</h3>
                <p className="lede" style={{ marginTop: 12 }}>
                  {c.deal.body}
                </p>
              </div>
              <div className="g3" data-collapse>
                {c.deal.terms.map((t, i) => (
                  <details className="cdet" style={{ "--c": pal.asks[i % pal.asks.length] } as React.CSSProperties} open key={i}>
                    <summary>
                      <span>{t.title}</span>
                      <i className="cchev" />
                    </summary>
                    <div className="cbody">
                      <p>{t.text}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Your ticket ---------- */}
        <section className="sec seat" id="what-you-get">
          <div className="w">
            <Head heading={ticket.heading} lede={ticket.body} />
            <div className="g">
              <div className="tktcol">
                <div className="ticket tkt">
                  <div className="tkt-main">
                    <div className="tkt-head">
                      <small>{ticket.admit}</small>
                      <span className="tkt-cls" id="tktTrack">
                        {ticket.tracks[0]?.ticketLabel}
                      </span>
                    </div>
                    <div className="tkt-price">
                      <span className="amt">{ticket.price}</span>
                      <span className="vat">{ticket.priceSuffix}</span>
                    </div>
                    <p className="why">
                      <Txt text={ticket.text} />
                    </p>
                  </div>
                  <div className="tkt-rip" aria-hidden="true" />
                  <div className="tkt-stub">
                    <div className="meta">
                      {ticket.details.map((d, i) => (
                        <div key={i}>
                          <b>{d.label}</b>
                          <span id={d.label === "Sessions" ? "tktSessions" : undefined}>
                            {d.label === "Sessions" ? (ticket.tracks[0]?.sessions ?? d.value) : d.value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="tkt-code" aria-hidden="true" />
                  </div>
                </div>
                <a className="btn tkt-go" href={safeHref(ticket.cta.href)}>
                  {ticket.cta.label}
                </a>
                <p className="fine">{ticket.note}</p>
              </div>
              <div>
                <ul className="inc">
                  {ticket.features.map((f, i) => (
                    <li key={i}>
                      <i />
                      <div>
                        <b>{f.title}</b>
                        <p>{f.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="tracks2 trkpick" role="group" aria-label="Choose your track">
              <span className="trk2lab">{ticket.tracksLabel}</span>
              {ticket.tracks.slice(0, 2).map((t, i) => (
                <button
                  type="button"
                  className={`trk2b${i === 0 ? " on" : ""}`}
                  style={{ "--dot": /africa/i.test(t.name) ? "var(--lime)" : "var(--purple)" } as React.CSSProperties}
                  data-track={i}
                  aria-pressed={i === 0}
                  key={i}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Our promise ---------- */}
        <section className="sec promise" id="promise">
          <div className="w">
            <Head heading={c.promise.heading} lede={c.promise.body} />
            <div className="g2">
              <div className="pcol yes">
                <h3>{c.promise.promiseTitle}</h3>
                <ul>
                  {c.promise.promises.map((p, i) => (
                    <li key={i}>
                      <span>
                        <Txt text={p} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pcol maybe">
                <h3>{c.promise.cannotTitle}</h3>
                <ul>
                  {c.promise.cannot.map((p, i) => (
                    <li key={i}>
                      <span>
                        <Txt text={p} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Our values ---------- */}
        <section className="sec spark" id="values">
          <div className="w">
            <div className="sg">
              <div className="stext">
                <h2>
                  <H text={c.values.heading} />
                </h2>
                <p className="lede">{c.values.body}</p>
                <div className="v4">
                  {values.map((v, i) => (
                    <div key={i}>
                      <small>{v.n}</small>
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </div>
                  ))}
                </div>
                {v0 && (
                  <div className="vcard" id="vcard" hidden>
                    <small>
                      {v0.n} / {String(values.length).padStart(2, "0")}
                    </small>
                    <h3>{v0.title}</h3>
                    <p>{v0.text}</p>
                  </div>
                )}
                <div className="vlinks">
                  {valueLinks[0] && (
                    <a className="link lt" href={safeHref(valueLinks[0].href)}>
                      {valueLinks[0].label}
                    </a>
                  )}
                  {valueLinks.slice(1).map((l, i) => (
                    <a className="btn lineb" href={safeHref(l.href)} key={i}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="star" id="star">
                <svg viewBox="-40 -40 480 480" aria-hidden="true">
                  <defs>
                    <linearGradient id="sparkg" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0" stopColor={pal.grad[0]} />
                      <stop offset=".52" stopColor={pal.grad[1]} />
                      <stop offset="1" stopColor={pal.grad[2]} />
                    </linearGradient>
                    <radialGradient id="sparkglow">
                      <stop offset="0" stopColor={pal.glow[0]} stopOpacity=".55" />
                      <stop offset=".5" stopColor={pal.glow[1]} stopOpacity=".18" />
                      <stop offset="1" stopColor={pal.glow[2]} stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="200" cy="200" r="230" fill="url(#sparkglow)" />
                  <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,.1)" />
                  <circle cx="200" cy="200" r="205" fill="none" stroke="rgba(255,255,255,.06)" strokeDasharray="3 7" />
                  <g className="rot">
                    <path
                      className="body"
                      d="M200 0 C214 150 250 186 400 200 C250 214 214 250 200 400 C186 250 150 214 0 200 C150 186 186 150 200 0 Z"
                      fill="url(#sparkg)"
                    />
                    <path
                      d="M200 70 C206 160 240 194 330 200 C240 206 206 240 200 330 C194 240 160 206 70 200 C160 194 194 160 200 70 Z"
                      fill="rgba(255,255,255,.22)"
                    />
                  </g>
                  <circle cx="200" cy="200" r="9" fill="#fff" />
                </svg>
                {values.slice(0, 4).map((v, i) => (
                  <button type="button" className={`tip ${["n", "e", "s", "w"][i]}${i === 0 ? " on" : ""}`} data-i={i} key={i}>
                    <i>{v.n}</i>
                    {v.short}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Breath t={c.seatCtas.afterValues.testimonial} />

        {/* ---------- How to join ---------- */}
        <section className="sec cream join" id="how-to-join">
          <div className="w">
            <Head heading={join.heading} lede={join.body} />
            <div className="steps">
              {join.steps.map((s, i) => (
                <div className="card" key={i}>
                  <span className="num">{s.n}</span>
                  <h4 style={{ "--c": pal.steps[i % pal.steps.length] } as React.CSSProperties}>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              ))}
              <div className="card go" style={{ "--c": pal.go } as React.CSSProperties}>
                <span className="num">→</span>
                <h4 style={{ color: "#fff" }}>{join.final.title}</h4>
                <p style={{ color: pal.goText }}>{join.final.text}</p>
                <a className="btn lt" href={safeHref(join.final.cta.href)} style={{ marginTop: 18 }}>
                  {join.final.cta.label}
                </a>
              </div>
            </div>
            <div className="pay">
              {join.payments.map((p, i) => (
                <span key={i}>{p}</span>
              ))}
            </div>
            <div className="oh">
              <div>
                <b>{join.question.title}</b>
                <p>{join.question.text}</p>
              </div>
              <a className="btn ghost" href={safeHref(join.question.cta.href)}>
                {join.question.cta.label}
              </a>
            </div>
          </div>
        </section>

        {/* ---------- TLDR ---------- */}
        <section className="gx" id="glance">
          <canvas aria-hidden="true" />
          <div className="w">
            <h2>
              <H text={tldr.heading} />
            </h2>
            <p className="gxl">{tldr.lede}</p>
            <div className="gxmap" id="gxmap" role="group" aria-label={tldr.eyebrow}>
              <svg aria-hidden="true" />
            </div>
            <div className="gxdet" aria-live="polite">
              <div>
                <small id="gxk">{tldr.facts[0]?.k}</small>
                <h3 id="gxv">{tldr.facts[0]?.v}</h3>
              </div>
              <p id="gxb">{tldr.facts[0]?.b}</p>
              <div className="nx">
                <button type="button" id="gxp" aria-label="Previous">
                  ←
                </button>
                <button type="button" id="gxn" aria-label="Next">
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- The alumni globe (its script is the Alumni page's globe; green on Ascend Africa) ---------- */}
        <section className="al-map" id="alumni-map">
          <PageRoot page="alumniGlobe" data={globeData}>
            <div className="w">
              <div className="almap-grid">
                <div>
                  <div className="eb almap-eb">{c.alumniGlobe.eyebrow}</div>
                  <h2>
                    <H text={c.alumniGlobe.heading} />
                  </h2>
                  <p className="almap-lede">{c.alumniGlobe.lede}</p>
                  <div className="almap-stats">
                    {c.alumniGlobe.stats.map((st, i) => (
                      <div key={i}>
                        <b>{st.value}</b>
                        <span>{st.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="hubs">
                    {c.alumniMap.hubs.map((h, i) => (
                      <button type="button" data-h={i} key={i}>
                        {h.city}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="almap-stage">
                    <canvas id="globe2" aria-label="A globe of where Included VC alumni are" role="img" />
                    <div className="tip" id="gtip" />
                  </div>
                </div>
              </div>
            </div>
          </PageRoot>
        </section>

        {/* ---------- Notable alumni ---------- */}
        <section className="sec notable" id="notable-alumni">
          <div className="w">
            <Head eyebrow={c.notableAlumni.eyebrow} heading={c.notableAlumni.heading} lede={c.notableAlumni.lede} />
            <NotableAlumni cards={notableCards} />
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="sec cream faq" id="faqs">
          <div className="w">
            <Head heading={faq.heading} />
            <div className="cols">
              <div className="side" id="faqside">
                {faq.groups.map((g, i) => (
                  <button type="button" data-g={i} className={i === 0 ? "on" : ""} key={i}>
                    {g.title}
                  </button>
                ))}
              </div>
              <div id="faqgroups">
                {faq.groups.map((g, i) => (
                  <div className={`grp${i === 0 ? " on" : ""}`} data-g={i} key={i}>
                    {g.items.map((it, k) => (
                      <details key={k}>
                        <summary>{it.q}</summary>
                        <p>
                          <Txt text={it.a} />
                        </p>
                      </details>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Office hours card, under the FAQs (the FAQ page's card) ---------- */}
        <section className="ohfaq" id="office-hours">
          <div className="w">
            <div className="card">
              <div>
                <div className="eb">{officeHours.eyebrow}</div>
                <h3>
                  <Txt text={officeHours.heading} />
                </h3>
                <p>
                  <Txt text={officeHours.body} />
                </p>
                <div className="when">
                  {officeHours.tags.map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="act">
                {officeHours.cta.href.trim() && officeHours.cta.href.trim() !== "#" ? (
                  <a className="btn" href={safeHref(officeHours.cta.href)}>
                    {officeHours.cta.label}
                  </a>
                ) : (
                  <span className="btn nolink">{officeHours.cta.label}</span>
                )}
                {officeHours.note && (
                  <small>
                    <Txt text={officeHours.note} />
                  </small>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Closing band: kept from before the redesign (its own component and
             styles, out of reach of the design's stylesheet like Your Tuesdays). Green on
             Ascend Africa through the site's Africa theme. ---------- */}
        <div className="pg-keep">
          <FinalCta content={finalCta} />
        </div>
    </PageRoot>
  );
}

/** "Illustrative month. The live timetable…": the first sentence in bold. */
function MonthNote({ text }: { text: string }) {
  const i = text.indexOf(". ");
  if (i < 0) return <>{text}</>;
  return (
    <>
      <b>{text.slice(0, i + 1)}</b>
      {text.slice(i + 1)}
    </>
  );
}
