import { pageMetadata } from "@/components/site/pageMetadata";
import styles from "./page.module.css";

/**
 * The privacy policy. A standalone page: the text lives here rather than in the
 * admin, so editing it means editing this file.
 */
export const metadata = pageMetadata(
  {
    title: "Privacy Policy",
    description: "How Included VC Limited collects and uses personal information.",
  },
  "/privacy",
);

const UPDATED = "Last updated: Dec 2026";

type Block =
  | { k: "h2" | "sub" | "p"; t: string }
  | { k: "ul"; items: string[] };

const POLICY: Block[] = [
  { k: "h2", t: "1. Who we are" },
  { k: "p", t: "This policy explains how Included VC Limited (“Included VC”, “we”, “us”) collects and uses personal information." },
  { k: "p", t: "Included VC Limited is a company registered in England and Wales, company number 13256621, registered office c/o Notion Capital Managers LLP, 91 Wimpole Street, London, W1G 0EF, United Kingdom." },
  { k: "p", t: "We are the controller of your information. This means we decide why and how it is used." },
  { k: "p", t: "For any privacy question or request, email apply@included.vc." },
  { k: "h2", t: "2. Who this policy covers" },
  { k: "p", t: "This policy applies to everyone whose information we hold, including:" },
  { k: "ul", items: [
      "people who register interest in, enrol on or take part in our programmes, including Ascend by Included VC, the Included VC Fellowship, Included VC Africa and the Included VC Africa Investor Fellowship",
      "alumni of our programmes",
      "people who sign up to our newsletter or mailing list",
      "speakers, partners, funders and their contacts",
      "visitors to our website",
    ] },
  { k: "h2", t: "3. The information we collect" },
  { k: "sub", t: "Information you give us" },
  { k: "ul", items: [
      "Contact and identity details: your name, email address, country, and postal or billing address.",
      "Enrolment and application details: your answers on our forms, such as where you work, your background, courses or fellowships you have done, and the time you have available.",
      "Payment details: the amount paid, the date, and your billing details. Payments are handled by our payment providers. We do not see or store your full card number.",
      "Programme information: attendance, the work you submit, feedback you give and receive, survey and check-in answers, and certificate status.",
      "Messages: emails and other messages you send us.",
      "Optional background information: for example your gender, and other diversity information if you choose to give it (see section 5).",
    ] },
  { k: "sub", t: "Information we collect when you take part" },
  { k: "ul", items: [
      "Live sessions: your name, image and voice may appear in live online sessions. Live captions are produced during sessions. Sessions may be recorded, for example to prepare notes or run watch parties for people who missed a session. We do not send recordings out to participants.",
      "Community spaces: what you post in our online community spaces is visible to other participants.",
    ] },
  { k: "sub", t: "Information collected automatically" },
  { k: "ul", items: [
      "Website and email data: basic technical information such as your device, browser and pages visited, and whether you open our emails or click their links. See section 12 on cookies.",
    ] },
  { k: "h2", t: "4. Why we use your information, and our legal reasons" },
  { k: "p", t: "UK data protection law requires us to have a legal reason (called a “lawful basis”) for each use of your information." },
  { k: "ul", items: [
      "To enrol you, take payment and run the programme you signed up for. This includes sending joining details, running sessions, giving feedback and issuing certificates. Legal reason: contract. We need this information to provide what you paid for.",
      "To keep financial and tax records. Legal reason: legal obligation.",
      "To improve our programmes, understand who takes part and measure our impact. For example, analysing check-in answers and attendance. Legal reason: legitimate interests. We usually share impact findings with funding partners as combined figures that do not identify you (see section 6).",
      "To run our alumni community and share opportunities that reach us, such as job openings. Legal reason: legitimate interests. You can leave at any time.",
      "To prevent fraud and keep our services secure. Legal reason: legitimate interests.",
      "To record live sessions for notes, watch parties and our programme archive. Legal reason: legitimate interests.",
      "To send you news about future programmes and events. Legal reason: consent, or, where the law allows, our legitimate interests in contacting past participants about similar programmes. You can unsubscribe at any time.",
      "To use your testimonial, photo or quote publicly. Legal reason: consent. We will ask you first.",
      "To use optional diversity information (see section 5). Legal reason: consent.",
    ] },
  { k: "h2", t: "5. Optional background and diversity information" },
  { k: "p", t: "Included VC exists to widen who works in investment. To track whether we are doing that, we may ask about your background, such as gender, ethnicity, disability, or educational and socio-economic background." },
  { k: "p", t: "Answering is always optional. Choosing not to answer never affects your place." },
  { k: "p", t: "Some of this information (for example ethnicity, health or disability) is “special category” information under the law. We only use it with your explicit consent, and you can withdraw that consent at any time." },
  { k: "p", t: "We only report it as combined figures that do not identify you." },
  { k: "p", t: "The exact questions may change between programmes. The same rules apply to all of them." },
  { k: "h2", t: "6. Who we share your information with" },
  { k: "p", t: "We do not sell your personal information." },
  { k: "p", t: "We share it only with:" },
  { k: "ul", items: [
      "Service providers who help us run Included VC and only act on our instructions. These include providers of payments, online forms and surveys, email, video calls, online community spaces, cloud storage, accounting, and website hosting and analytics.",
      "Our professional advisers, such as accountants and lawyers, where needed.",
      "Other participants, limited to what you choose to share in sessions and community spaces.",
      "Partners, such as our funding and programme partners. We usually share combined figures that do not identify you. If we share your personal details with a partner for a particular purpose, such as an opportunity, we will tell you first and ask for your consent where the law requires it.",
      "Authorities, where the law requires it.",
    ] },
  { k: "h2", t: "7. Sending information outside the UK" },
  { k: "p", t: "Our participants and some of our service providers are based outside the UK. This means your information may be stored or accessed in other countries, including the United States." },
  { k: "p", t: "When this happens, we use the safeguards that UK law requires. Examples include UK adequacy regulations (including the UK–US data bridge) and the UK’s approved contract terms." },
  { k: "h2", t: "8. How long we keep your information" },
  { k: "ul", items: [
      "Payment and financial records: for at least 6 years, as UK tax law requires.",
      "Enrolment and programme records: for the length of the programme, then 5 years, so we can answer questions and issue certificates.",
      "Alumni records (name, programme, year, contact details): for as long as you stay part of our alumni community. Ask us to remove you at any time.",
      "Optional diversity information: in identifiable form for 5 years after the programme ends, then kept only as combined figures.",
      "Mailing list: until you unsubscribe.",
      "Session recordings: indefinitely, as part of our programme archive.",
    ] },
  { k: "h2", t: "9. Your rights" },
  { k: "p", t: "Under UK data protection law, you have the right to:" },
  { k: "ul", items: [
      "access the information we hold about you",
      "correct information that is wrong or incomplete",
      "delete your information in some situations",
      "restrict how we use it in some situations",
      "object to our use of it, including for marketing at any time",
      "move your information to another organisation in some situations",
      "withdraw consent at any time, where we rely on consent",
    ] },
  { k: "p", t: "To use any of these rights, email apply@included.vc. We will reply within one month. There is usually no charge." },
  { k: "h2", t: "10. Marketing emails" },
  { k: "p", t: "We only send marketing emails where the law allows it." },
  { k: "p", t: "Every email has an unsubscribe link. You can also email us to unsubscribe." },
  { k: "p", t: "Unsubscribing from marketing does not stop programme emails you need while taking part, such as joining details." },
  { k: "h2", t: "11. Age" },
  { k: "p", t: "Our programmes are for people aged 18 and over. We do not knowingly collect information about anyone under 18." },
  { k: "h2", t: "12. Cookies" },
  { k: "p", t: "Our website uses cookies and similar technologies. Some are needed for the site to work. Others, such as analytics, help us understand how the site is used. Where the law requires it, we ask for your agreement first." },
  { k: "p", t: "You can change your choices at any time. You can do this through the cookie settings on our website or in your browser settings." },
  { k: "h2", t: "13. Keeping your information secure" },
  { k: "p", t: "We limit access to people who need it and use reputable service providers." },
  { k: "p", t: "If a data breach is likely to put you at risk, we will tell you and the regulator as the law requires." },
  { k: "h2", t: "14. Questions and complaints" },
  { k: "p", t: "If you are unhappy with how we have handled your information, please contact us first at apply@included.vc. We will acknowledge your complaint within 30 days and respond without undue delay." },
  { k: "p", t: "You can also complain to the UK regulator, the Information Commissioner’s Office (ICO), at ico.org.uk or on 0303 123 1113." },
  { k: "h2", t: "15. Changes to this policy" },
  { k: "p", t: "We may update this policy from time to time. The date at the top shows when it last changed. If we make important changes, we will tell participants by email." },
];

/** Turns email addresses and ico.org.uk into links; everything else is plain text. */
function withLinks(text: string) {
  const parts = text.split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+|ico\.org\.uk)/g);
  return parts.map((part, i) => {
    if (/^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(part)) {
      return (
        <a key={i} href={"mailto:" + part}>
          {part}
        </a>
      );
    }
    if (part === "ico.org.uk") {
      return (
        <a key={i} href="https://ico.org.uk" rel="noopener noreferrer" target="_blank">
          {part}
        </a>
      );
    }
    return part;
  });
}

export default function PrivacyPage() {
  return (
    <article className={styles.doc} aria-labelledby="privacy-title">
      <header className={styles.head}>
        <p className={styles.eyebrow}>Legal</p>
        <h1 id="privacy-title" className={styles.title}>
          Included VC Privacy Policy
        </h1>
        <p className={styles.updated}>{UPDATED}</p>
      </header>

      <div className={styles.body}>
        {POLICY.map((b, i) => {
          if (b.k === "h2") {
            return (
              <h2 key={i} className={styles.h2}>
                {b.t}
              </h2>
            );
          }
          if (b.k === "sub") {
            return (
              <h3 key={i} className={styles.sub}>
                {b.t}
              </h3>
            );
          }
          if (b.k === "ul") {
            return (
              <ul key={i} className={styles.list}>
                {b.items.map((item, j) => (
                  <li key={j}>{withLinks(item)}</li>
                ))}
              </ul>
            );
          }
          return <p key={i}>{withLinks(b.t)}</p>;
        })}
      </div>
    </article>
  );
}
