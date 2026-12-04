/** The founder's letter (/letter): the full text behind "Read the full letter". */
import { z } from "zod";
import { pageMetaSchema } from "./shared";

export const letterSchemas = {
  letterMeta: pageMetaSchema,
  letter: z.object({
    eyebrow: z.string(),
    title: z.string(),
    date: z.string().optional().describe("Shown under the title, e.g. December 2026. Leave empty to hide it."),
    body: z
      .string()
      .describe(
        "The letter. Leave a blank line between paragraphs. **Bold** a whole paragraph to make it stand out, e.g. **Introducing Ascend by Included VC, our Global Investment Academy.**",
      ),
    signoff: z.string().describe("The line before the name at the end, e.g. With love,"),
    cta: z
      .object({ label: z.string(), href: z.string() })
      .describe("The button at the end of the letter."),
  }),
};

type Content = { [K in keyof typeof letterSchemas]: z.infer<(typeof letterSchemas)[K]> };

export const LETTER_BODY = [
  "One of the hardest things about building an organisation around representation is knowing there are always more brilliant people outside the room than you can fit inside it.",
  "This year, we’re doing something we’ve never done before. We’re opening up much more of what we’ve learned, built and obsessed over for seven years to more people around the world.",
  "Apparently, the sensible thing would have been to wait until our tenth anniversary to do something big. 10 is neat. 10 is impressive. 10 looks excellent on a brand deck. But we’re seven years in, and “because 10 looks better in a press release” didn’t feel like a particularly compelling reason to wait another three.",
  "**Introducing Ascend by Included VC, our Global Investment Academy.**",
  "But before I tell you what Ascend is, I should probably tell you how we got here. It’s quite the story. Let’s go.",
  "When we started, this world looked quite different.",
  "Today, there are Fellowships, academies, courses and programmes everywhere you look. Seven years ago, there wasn’t a playbook for what we were trying to do. We wanted to build something completely funded by partners, open it to people who might never otherwise find their way into venture capital, teach them how the industry actually worked and, rather importantly, help them get paid jobs in it.",
  "That sounds much less unusual now than it did then.",
  "Our first partners took a bet on the idea. If I’m being completely accurate, they took a bet on me. Some of them are still taking that bet seven years later, which I don’t take lightly.",
  "And then the thing grew.",
  "We started with the Global Fellowship, then created a dedicated Africa Fellowship, and more recently launched the Africa Investor Fellowship. Fellows came together in Berlin. More than a hundred of us descended on Spain, which remains one of the more ambitious logistical decisions I’ve made. Forty went to India. We created RiseINVC, bringing together Black VCs, and Africa Reimagined, our first African investment summit.",
  "Somewhere along the way, Included VC stopped being just a Fellowship.",
  "At some point, I probably should have stopped and written all of this down.",
  "Apparently, I’m doing that now.",
  "The formats changed and the ambitions grew, but the thing underneath them never really did: talent is everywhere. Opportunity, rather less so.",
  "And they’ve brought together a rather unlikely group of people from around the world.",
  "An opera singer. A dentist. A former footballer. PhD students. Armed Forces. Musicians. New mothers. People changing careers in their 40s and 50s. Someone who grew up in a slum. A wheelchair user. Someone who is deaf. People who started with no network, no introduction and no obvious way into venture capital. And one person who sat under a tree just to get enough internet to join our sessions.",
  "All of them ended up in the same room.",
  "People use the word *community* so much now that I sometimes wonder whether it means anything at all. But annoyingly, it is still the best word I have for what happened.",
  "They’ve gone on to paid roles across the investment industry in countries all over the world. They’ve become investors and scouts, invested alongside each other, shared deals and started funds.",
  "Five have gone on to become Partners. All five happen to be women. A coincidence I’m perfectly happy to take some credit for.",
  "Some became founders themselves and have collectively raised tens of millions in funding. Together, they’ve published more than 500 pieces of research. Someone called us the “baby a16z of content” when we started. I’ve chosen never to forget this.",
  "We never talk about any of this. Which, now that I’ve written it all down, seems slightly ridiculous.",
  "And while I’m finally writing some of this history down, Included VC’s earliest chapter belongs to more than just me. My co-founders, Chris Tottman & Stephen Millard, were there at Day 0 alongside the Partners who were there before it was even a thing, who helped turn an idea into something much bigger than any of us expected.",
  "We don’t have TikTok. We don’t have Instagram. We don’t post on the Included VC LinkedIn page. We don’t send marketing emails. For most of the last seven years, we’ve been far better at doing the work than telling anyone we’ve done it.",
  "And yet people from more than 140 countries have found us and applied to be part of Included VC. Turns out, word of mouth has a pretty good passport. No marketing strategy. 140+ countries. Make of that what you will.",
  "Sometimes I tell someone the full list of what’s happened and somewhere around halfway through, their mouth is usually open. This is generally when I realise we may have taken “quietly getting on with it” slightly too far.",
  "What I’m probably proudest of has very little to do with the numbers.",
  "People have gone to each other’s weddings. They’ve helped each other move house. They’ve travelled across countries to see one another and shown up when life has been considerably less fun. Included VC gave me my goddaughter, which was definitely not in the original business plan.",
  "I never really sat down and invented a set of Included VC values. I just put a lot of my own into it: be kind, don’t compete, pay it forward and sparkle. Somewhere along the way, they stopped being mine and became ours.",
  "Somewhere along the way, the Fellows started calling themselves the #INVCMafia. Their name, not mine, before anyone asks. Two Fellows who have never met can discover they’re both Included VC and basically become best friends on the spot. I’d love to pretend that was accidental, but I did actually design that bit.",
  "Fellows literally tell me, “No offence, but you’ll never understand what it feels like to be an Included VC Fellow.”",
  "And I’m like, excuse me?! I literally created Included VC. It is MY BABY.",
  "But they’re right. I’ve somehow created a club I can never actually join. I get to watch what it means to people, hear the stories, see the friendships, get the video calls when someone gets the job and watch the tears and complete disbelief on their face. And every so often, I watch someone get emotional just trying to explain what Included VC has meant to them.",
  "I get to see all of it. I’ll just never know what it feels like from the inside.",
  "Which feels incredibly special, slightly unfair and strangely beautiful all at once.",
  "Last year, we took 40 alumni to India for eight days. Read: it was wild. We somehow packed in 2 cities, 30 speakers: VCs, founders, government officials, billionaires and some of the smartest people we could convince to spend time with us. We learned, debated, travelled, ate exceptionally well, slept considerably less well and somehow fitted an entire investment education into what several people described as one of the best holidays of their lives.",
  "One Fellow went further and called it the best experience of their year. Extremely flattering when you consider that the same person also managed to graduate from Included VC, get married, have a child and complete a PhD that year.",
  "I’m choosing to take that literally.",
  "I’m enormously proud of what we’ve built. There aren’t millions of Included VC Fellows. And yet I can turn up in an extraordinary number of places and find someone who knows one, has worked with one, invested with one, hired one or wants to hire one.",
  "And there have always been many more people wanting to come in.",
  "So this year, we’re opening the doors wider.",
  "**Ascend by Included VC is our Global Investment Academy**, bringing together existing and aspiring investors, founders, operators and people who are simply very curious about how the investment world actually works.",
  "For a long time, we’ve believed that you shouldn’t need the right job, network or introduction to understand how capital gets allocated.",
  "And yes, AI has something to do with it. Apparently AI now has something to do with everything, so we may as well admit it. Technology is changing who can build, how quickly they can build and what a very small number of people can suddenly create. If the possibilities for building are expanding, we think the knowledge around investment should travel further too.",
  "We want more people to understand how funds actually work. How investors find companies. How deals are sourced and evaluated. How investment decisions get made. How ownership works. What happens when things go brilliantly, what happens when they don’t, and how an exit actually happens.",
  "Because once you understand how the machinery works, you can take part in it. You can question it. You can bring your own experience to it. And, over time, maybe that changes some of what gets funded, and who gets to fund it.",
  "Ascend will have two tracks, **Ascend Global** and **Ascend Africa**, combining live learning with people and perspectives from venture and investment across different markets.",
  "Before announcing any of this, we tried a small experiment. We put a link in my LinkedIn bio and on the Included VC website. No campaign. No big launch. I genuinely wanted to see what would happen.",
  "Unfortunately, nobody told the Alumni it was an experiment.",
  "A few of them found the link, assumed we had simply forgotten to tell them registrations were open and took matters into their own hands. Canva was opened. Graphics were made. Posts started appearing.",
  "So much for the controlled experiment.",
  "I was told perhaps a couple of hundred people would register.",
  "**5,446 pressed submit.**",
  "**From 127 countries.**",
  "Before we’d even properly told anyone Ascend existed.",
  "Which, given that our entire marketing strategy at that point consisted of one link, some rogue Alumni and apparently Canva, felt like a fairly good reason to stop experimenting quietly and actually tell you what we’re doing.",
  "There is another group of people I want to mention here: our Partners.",
  "The Included VC Fellowship has been fully funded by Global Partners from across the venture ecosystem, some of whom have backed us for seven years. There is plenty written about what the investment industry gets wrong. Much less seems to get written about the firms that have quietly spent years putting money, time and people behind trying to make it better.",
  "Some of ours are almost irritatingly quiet about it. I’ve actually asked them to post about what they support and had versions of, “No, that’s not why we’re doing it.”",
  "Fine. I’ll say it for them.",
  "Our Global Partners now joined by our Africa partners will continue to fund the cost of the Ascend experience. Participants will only pay a £197 Commitment Fee.",
  "Seven years of fully funded Fellowships have taught us something: having a little skin in the game changes how people show up.",
  "The fee isn’t the cost of Ascend. Our Partners are funding that. It’s a commitment to yourself, to the people learning alongside you, and to actually showing up.",
  "Seven years of Included VC have taught me that you can design the curriculum, choose brilliant speakers, organise trips and give people reasons to meet.",
  "You can’t design who someone happens to sit next to. The person who changes their career. The friend they’re still visiting five years later. The person they end up investing alongside. The company two people decide to start. The introduction that arrives at exactly the right moment.",
  "We certainly didn’t plan the weddings. Or my goddaughter. Or the #INVCMafia. And we have absolutely no idea what people will do with Ascend. That’s the bit I’m most excited about. We know what we’re putting into it. Everything we’ve learned over the last seven years.",
  "What people do with that is up to them. I genuinely can’t wait to find out.",
  "**Welcome to Ascend by Included VC.**",
].join("\n\n");

export const letterDefaults: Content = {
  letterMeta: {
    title: "Introducing Ascend by Included VC",
    description:
      "A letter from Nikita Thakrar, Founder and CEO of Included VC, on seven years of Included VC and why we are opening the doors with Ascend.",
  },
  letter: {
    eyebrow: "A letter from the founder",
    title: "Introducing Ascend by Included VC",
    body: LETTER_BODY,
    signoff: "",
    cta: { label: "Apply for Ascend", href: "/save-the-date" },
  },
};

export const letterSections = [
  { key: "letterMeta", label: "Search & sharing", description: "Page title and description." },
  { key: "letter", label: "The letter", description: "Title, the letter's text, and the button at the end." },
] as const;
