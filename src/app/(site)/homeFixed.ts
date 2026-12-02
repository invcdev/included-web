/* The Ascend page's design, fixed in code: what the content doesn't hold. */

/** The icons of the fourteen curriculum weeks, in order (SVG markup, 24 x 24). */
export const WEEK_ICONS = [
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
  '<path d="M11 4a8.5 8.5 0 1 0 9 9h-9z"/><path d="M15 3.6A8.5 8.5 0 0 1 20.4 9H15z"/>',
  '<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
  '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>',
  '<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7"/><path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
  '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
  '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 13l2 2 4-4"/>',
  '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
  '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 15c2.8.1 4.5 1.7 4.5 4.5"/>',
  '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0z"/><path d="M19 7l-3 6a3 3 0 0 0 6 0z"/>',
  '<path d="M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5"/><path d="M4 12h11M11 8l4 4-4 4"/>',
  '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
];

/**
 * Colours set in the designs' markup rather than their stylesheets: purple to lime
 * on Ascend, green to gold on Ascend Africa. All lists are in page order.
 */
const PALETTES = {
  global: {
    weeks: [
      "#5533eb",
      "#484fee",
      "#3c6cf1",
      "#2f88f4",
      "#23a4f7",
      "#16c0fa",
      "#0addfd",
      "#07f2f5",
      "#23f5cd",
      "#3ff7a5",
      "#5bf97d",
      "#78fb55",
      "#94fd2d",
      "#b0ff05",
    ],
    leave: ["#5533eb", "#1fadf8", "#36f6b3", "#b0ff05"],
    asks: ["#5533eb", "#03ebfe", "#b0ff05"],
    steps: ["#5533eb", "#1fadf8", "#36f6b3"],
    go: "#b0ff05",
    goText: "#b7bdd1",
    /** The gradient of the jigsaw's missing piece and the values star, start to end. */
    grad: ["#5533eb", "#00f2ff", "#b0ff05"],
    /** The glow behind the values star, centre to edge. */
    glow: ["#00f2ff", "#5533eb", "#5533eb"],
  },
  africa: {
    weeks: [
      "#3fa34d",
      "#3fa34d",
      "#49a846",
      "#58b249",
      "#6dc24b",
      "#86c93e",
      "#9ed23a",
      "#9ed23a",
      "#c9cd35",
      "#cbd044",
      "#c9cd35",
      "#d8cf3f",
      "#e8cb47",
      "#f2c94c",
    ],
    leave: ["#3fa34d", "#7dc441", "#b7d64a", "#f2c94c"],
    asks: ["#3fa34d", "#9ed23a", "#f2c94c"],
    steps: ["#3fa34d", "#7dc441", "#b7d64a"],
    go: "#f2c94c",
    goText: "#bccfb6",
    grad: ["#3fa34d", "#9ed23a", "#f2c94c"],
    glow: ["#9ed23a", "#3fa34d", "#3fa34d"],
  },
};
export const palette = (africa: boolean) =>
  PALETTES[africa ? "africa" : "global"];

/** Where each kind of event sits in the sample month. */
export const MONTH_KIND = {
  masterclass: "m",
  task: "t",
  africa: "a",
  office: "o",
} as const;

/** The colours of the six Thursday sessions on Ascend Africa, in order. */
export const SESSION_COLORS = [
  "#3FA34D",
  "#4CA847",
  "#6DC24B",
  "#8ACB42",
  "#A8CE3C",
  "#C9CD35",
];
