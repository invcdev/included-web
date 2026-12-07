"use client";

/* eslint-disable @next/next/no-img-element -- photos may be Cloudinary or /public */

export type VoiceCard = { quote: string; name: string; role: string; photo: string; storyId: string };

/**
 * "In their own words" on phones: the Fellows as two columns of quote cards,
 * like the landing page's section, in place of the rotating wall (which stays
 * on larger screens). "Read the full story" opens the same story card as the
 * wall, set up by the page script.
 */
export function AlumniVoiceCards({ cards, moreLabel }: { cards: VoiceCard[]; moreLabel: string }) {
  const open = (id: string) => {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add("open");
    // Locks the page behind the story card, as the wall does (the page script unlocks it on close).
    document.body.style.setProperty("overflow", "hidden");
  };
  return (
    <div className="al-voicem">
      {cards.map((c, i) => (
        // A checkerboard of dark and light cards, two to a row.
        <div className={`vc${(i % 4 === 0 || i % 4 === 3) ? " dark" : ""}`} key={i} onClick={() => open(c.storyId)}>
          <p className="vq">{c.quote}</p>
          <button
            type="button"
            className="vmore"
            onClick={(e) => {
              e.stopPropagation();
              open(c.storyId);
            }}
          >
            {moreLabel}
            <span className="sr-only">: {c.name}</span>
          </button>
          <div className="vwho">
            <img src={c.photo} alt="" loading="lazy" decoding="async" />
            <div>
              <b>{c.name}</b>
              <span>{c.role}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
