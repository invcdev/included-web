/* eslint-disable @next/next/no-img-element -- images may be Cloudinary or /public; sizes come from the content */
import { getSiteContent } from "@/content";
import { PageRoot } from "@/components/site/PageRoot";
import { Txt, safeHref } from "@/components/site/Txt";
import { TuesdaySlot } from "@/components/home/TuesdaySlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { courseData } from "@/components/seo/structuredData";
import { ASK_COLORS, LEAVE_COLORS, MONTH_KIND, STEP_COLORS, WEEK_STYLE } from "./homeFixed";
import "./home.css";
import "./home-extra.css";

type Content = Awaited<ReturnType<typeof getSiteContent>>;

/**
 * The landing page's faculty: the global faculty, then the Ascend Africa faculty
 * (from the Ascend Africa tab), skipping anyone already listed.
 */
function allFaculty(c: Content) {
  const key = (n: string) => n.trim().toLowerCase().replace(/\s+/g, " ");
  const seen = new Set(c.faculty.people.map((p) => key(p.name)));
  return [...c.faculty.people, ...c.africaFaculty.people.filter((p) => !seen.has(key(p.name)))];
}

/** A Cloudinary image at the width it is shown (at most), in the best format the browser takes. */
function sized(url: string, width: number) {
  return url.startsWith("https://res.cloudinary.com/") && url.includes("/image/upload/")
    ? url.replace("/image/upload/", `/image/upload/w_${width},c_limit,f_auto,q_auto/`)
    : url;
}

/** A two-tone heading: the part in *stars* is the lighter, slanted half. */
const H = ({ text }: { text: string }) => <Txt text={text} emTag="em" emClass="" />;

/** The heading row most sections open with: heading on the left, intro on the right. */
function Head({ heading, lede, width = 440, children }: { heading: string; lede?: string; width?: number; children?: React.ReactNode }) {
  return (
    <div className="head">
      <div>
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

/** A quote between sections. */
function Breath({ t, brk }: { t?: Content["outcomes"]["testimonial"]; brk?: boolean }) {
  if (!t) return null;
  return (
    <section className={`breath${brk ? " brk" : ""}`}>
      <div className="w">
        <figure className="qc">
          <blockquote>{t.quote}</blockquote>
          <p>
            <b>{t.name}</b>
            <span>{t.role}</span>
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

export default async function Home() {
  const c = await getSiteContent();
  const door = c.openDoor;
  const intro = c.introducing;
  const weeks = c.curriculum.blocks.flatMap((b) => b.weeks);
  const people = allFaculty(c);
  const room = c.everyoneIncluded;
  const ticket = c.ticket;
  const sessions = ticket.details.find((d) => d.label === "Sessions")?.value ?? "";
  const values = c.values.values;
  const data = {
    door: { rotate: door.rotateSeconds, pause: door.pauseLabel, play: door.playLabel },
    values: values.map((v) => [v.title, v.text]),
    tldr: c.tldr.facts.map((f) => [f.k, f.v, f.b, f.at[0], f.at[1]]),
    tracks: ticket.tracks.map((t) => ({ lab: t.ticketLabel, ses: t.sessions ?? sessions })),
    room: { note: room.note, label: room.noteLink.label, href: safeHref(room.noteLink.href) },
  };
  const v0 = values[0];

  return (
    <>
      <JsonLd data={courseData({ name: "Ascend by Included VC", description: c.meta.description, path: "/" })} />
      <PageRoot page="home" data={data}>
        {/* ---------- The door ---------- */}
        <div className="dhpin" id="dhpin">
          <section className="dh" id="dhero" aria-labelledby="dh-heading">
            <canvas id="dhcv" aria-hidden="true" />
            <div className="dh-wrap">
              <div className="dh-top">
                <div className="dh-brand">
                  {door.brand} <span>{door.brandSub}</span>
                </div>
                <button className="dh-pause" id="dhpause" type="button" aria-pressed="false">
                  {door.pauseLabel}
                </button>
              </div>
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
              <div className="dh-cue" id="dhcue" aria-hidden="true">
                {door.cue}
              </div>
              <div className="dh-go">
                <a className="dh-btn" href={safeHref(door.primaryCta.href)}>
                  {door.primaryCta.label}
                </a>
              </div>
            </div>
          </section>
        </div>

        {door.facts.length > 0 && (
          <section className="hfacts" aria-label="Ascend at a glance">
            <div className="w">
              <ul>
                {door.facts.map((f, i) => (
                  <li key={i}>
                    <b>{f.value}</b>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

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
            <p className="ml">{c.mission.label}</p>
            <h2>
              {c.mission.heading.map((line, i) => (
                <span key={i}>
                  <H text={line} />{" "}
                </span>
              ))}
            </h2>
            <p className="ms">{c.mission.intro}</p>
            <p className="mq">{c.mission.question}</p>
            <p className="ms ms2">{c.mission.body}</p>
          </div>
        </section>

        {/* ---------- Partners ---------- */}
        <section className="orb" id="partners">
          <div className="w">
            <Head heading={c.network.heading} lede={c.network.body} width={420} />
          </div>
          <div className="stage">
            <div className="pin" id="orbpin-p">
              <canvas id="orbcv-p" />
              {c.network.partners.map((l, i) => (
                <div className={`chip ${l.group === "global" ? "gl" : "af"}`} title={l.name} key={i}>
                  <img src={sized(l.logo.url, 400)} alt={l.logo.alt || l.name} />
                </div>
              ))}
              {c.network.groups.map((g) => (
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
                  <a className="btn lineb" href={safeHref(c.founderLetter.secondaryCta.href)}>
                    {c.founderLetter.secondaryCta.label}
                  </a>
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
                  <img className="mark" src={intro.mark.url} alt={intro.mark.alt} width={intro.mark.width ?? 260} height={intro.mark.height ?? 83} />
                )}
                {intro.definition && <p className="idef">{intro.definition}</p>}
                {intro.definition2 && <p className="idef2">{intro.definition2}</p>}
              </div>
            </div>
            {intro.trackCards && (
              <div className="trk2x">
                {intro.trackCards.slice(0, 2).map((t, i) => (
                  <div className={`tp ${i === 0 ? "g" : "a"}`} key={i}>
                    <div className="tv" id={i === 0 ? "tvG" : "tvA"} aria-hidden="true" />
                    <div className="tt">
                      <small>{t.label}</small>
                      <h3>{t.title}</h3>
                      <p>{t.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {intro.trackNote && <p className="trknote2">{intro.trackNote}</p>}
          </div>
        </section>

        <Breath t={c.seatCtas.afterIntroducing.testimonial} brk />
        <Band c={c.seatCtas.afterIntroducing} />

        {/* ---------- Curriculum ---------- */}
        <section className="sec cur" id="curriculum">
          <div className="w">
            <div className="head">
              <div>
                <h2>
                  <H text={c.curriculum.eyebrow} />
                </h2>
              </div>
            </div>
            <div className="list">
              {c.curriculum.blocks.map((b, bi) => (
                <div className="curg" key={bi}>
                  <div className="curgh">
                    <span>{b.label}</span>
                    <b>{b.title}</b>
                  </div>
                  {b.weeks.map((w) => {
                    const n = weeks.indexOf(w);
                    const st = WEEK_STYLE[n % WEEK_STYLE.length];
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
                  <details className="cdet" style={{ "--c": LEAVE_COLORS[i % LEAVE_COLORS.length] } as React.CSSProperties} open key={i}>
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

        <Breath t={c.outcomes.testimonial} />

        {/* ---------- A sample month ---------- */}
        <section className="sec cream month" id="month">
          <div className="w">
            <Head heading={c.month.heading} lede={c.month.body} />
            <p className="mnote">
              <i />
              <MonthNote text={c.month.footnote} />
            </p>
            <div className="weeks">
              {c.month.weeks.map((w, i) => (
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
              {c.month.stats.map((s, i) => {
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
          <TuesdaySlot content={c.tuesdays} />
        </div>

        <Breath t={c.seatCtas.afterTuesdays.testimonial} />
        <Band c={c.seatCtas.afterTuesdays} />

        {/* ---------- Faculty ---------- */}
        <section className="sec fac" id="faculty">
          <div className="w">
            <Head heading={c.faculty.heading}>
              <a className="btn ghost" href={safeHref(c.faculty.button.href)}>
                {c.faculty.button.label}
              </a>
            </Head>
            <div className="grid">
              {people.map((p, i) => (
                <div className="p" key={i}>
                  <img src={sized(p.photo.url, 480)} alt={p.photo.alt || p.name} loading="lazy" decoding="async" />
                  <div className="t">
                    <b>{p.name}</b>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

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
                        <stop offset="0" stopColor="#5533eb" />
                        <stop offset=".52" stopColor="#00f2ff" />
                        <stop offset="1" stopColor="#b0ff05" />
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
            <div className="grid">
              {c.stories.stories.map((s, i) => (
                <div className={`c${i === 0 || i === 2 ? " big" : ""}`} key={i}>
                  <p>{s.quote}</p>
                  <div className="who">
                    <i />
                    <div>
                      <b>{s.name}</b>
                      <span>{s.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
            <div style={{ marginTop: 24 }}>
              <a className="link" href={safeHref(c.stories.link.href)}>
                {c.stories.link.label}
              </a>
            </div>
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
                  <h2>
                    <H text={c.countries.heading} />
                  </h2>
                  <p>{c.countries.body}</p>
                </div>
                <div className="stage">
                  <canvas className="gl" aria-hidden="true" />
                  {c.countries.flags.map((f, i) => (
                    <div className="f" key={i}>
                      <img className="fimg" src={sized(f.logo.url, 160)} alt={f.logo.alt || f.name} title={f.name} loading="lazy" decoding="async" />
                    </div>
                  ))}
                </div>
                <div className="cnt">{c.countries.caption}</div>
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
                  <details className="cdet" style={{ "--c": ASK_COLORS[i % ASK_COLORS.length] } as React.CSSProperties} open key={i}>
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
                  style={{ "--dot": i === 0 ? "var(--purple)" : "var(--lime)" } as React.CSSProperties}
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
            <p className="sign">
              {c.promise.quote} <span>{c.promise.attribution}</span>
            </p>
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
                  {c.values.links[0] && (
                    <a className="link lt" href={safeHref(c.values.links[0].href)}>
                      {c.values.links[0].label}
                    </a>
                  )}
                  {c.values.links.slice(1).map((l, i) => (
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
                      <stop offset="0" stopColor="#5533eb" />
                      <stop offset=".52" stopColor="#00f2ff" />
                      <stop offset="1" stopColor="#b0ff05" />
                    </linearGradient>
                    <radialGradient id="sparkglow">
                      <stop offset="0" stopColor="#00f2ff" stopOpacity=".55" />
                      <stop offset=".5" stopColor="#5533eb" stopOpacity=".18" />
                      <stop offset="1" stopColor="#5533eb" stopOpacity="0" />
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
            <Head heading={c.join.heading} lede={c.join.body} />
            <div className="steps">
              {c.join.steps.map((s, i) => (
                <div className="card" key={i}>
                  <span className="num">{s.n}</span>
                  <h4 style={{ "--c": STEP_COLORS[i % STEP_COLORS.length] } as React.CSSProperties}>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              ))}
              <div className="card go" style={{ "--c": "#b0ff05" } as React.CSSProperties}>
                <span className="num">→</span>
                <h4 style={{ color: "#fff" }}>{c.join.final.title}</h4>
                <p style={{ color: "#b7bdd1" }}>{c.join.final.text}</p>
                <a className="btn lt" href={safeHref(c.join.final.cta.href)} style={{ marginTop: 18 }}>
                  {c.join.final.cta.label}
                </a>
              </div>
            </div>
            <div className="pay">
              {c.join.payments.map((p, i) => (
                <span key={i}>{p}</span>
              ))}
            </div>
            <div className="oh">
              <div>
                <b>{c.join.question.title}</b>
                <p>{c.join.question.text}</p>
              </div>
              <a className="btn ghost" href={safeHref(c.join.question.cta.href)}>
                {c.join.question.cta.label}
              </a>
            </div>
          </div>
        </section>

        {/* ---------- TLDR ---------- */}
        <section className="gx" id="glance">
          <canvas aria-hidden="true" />
          <div className="w">
            <h2>
              <H text={c.tldr.heading} />
            </h2>
            <p className="gxl">{c.tldr.lede}</p>
            <div className="gxmap" id="gxmap" role="group" aria-label={c.tldr.eyebrow}>
              <svg aria-hidden="true" />
            </div>
            <div className="gxdet" aria-live="polite">
              <div>
                <small id="gxk">{c.tldr.facts[0]?.k}</small>
                <h3 id="gxv">{c.tldr.facts[0]?.v}</h3>
              </div>
              <p id="gxb">{c.tldr.facts[0]?.b}</p>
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

        {/* ---------- FAQ ---------- */}
        <section className="sec cream faq" id="faqs">
          <div className="w">
            <Head heading={c.faq.heading} />
            <div className="cols">
              <div className="side" id="faqside">
                {c.faq.groups.map((g, i) => (
                  <button type="button" data-g={i} className={i === 0 ? "on" : ""} key={i}>
                    {g.title}
                  </button>
                ))}
              </div>
              <div id="faqgroups">
                {c.faq.groups.map((g, i) => (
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

        {/* ---------- The door is open ---------- */}
        <section className="end" id="final" data-stars="1.1">
          <div className="w">
            <div className="eb">{c.finalCta.eyebrow}</div>
            <h2>
              <H text={c.finalCta.heading} />
            </h2>
            <p>{c.finalCta.body}</p>
            <a className="btn lt" href={safeHref(c.finalCta.cta.href)}>
              {c.finalCta.cta.label}
            </a>
          </div>
        </section>
      </PageRoot>
    </>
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
