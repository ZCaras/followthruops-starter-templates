import { paletteFromColor, type PaletteTokens } from "./palette";
import type { BrandTokens, ClientConfig, LookId } from "./types";

/**
 * A look is the page's composition, type and default colors. Content and page
 * order never change between looks, so switching is one word in the config.
 * Layout rules live in src/styles/looks.css under [data-look="..."].
 */
export interface Look {
  id: LookId;
  name: string;
  /** When to pick it. Shown to whoever builds the site, never to visitors. */
  useWhen: string;
  displayFont: string;
  bodyFont: string;
  fonts: string[];
  /** Fixed colors, or null when the look is built from the client's own color. */
  palette: PaletteTokens | null;
  sampleColor?: { color: string; pop?: string };
}

const system = "system-ui, sans-serif";

export const looks: Record<LookId, Look> = {
  color: {
    id: "color",
    name: "Their color",
    useWhen: "Default for sales mockups. Reads as theirs even with average photos.",
    displayFont: `"Familjen Grotesk", ${system}`,
    bodyFont: `"Familjen Grotesk", ${system}`,
    fonts: ["/fonts/familjen-grotesk-latin-wght-normal.woff2"],
    palette: null,
    sampleColor: { color: "#4b2340", pop: "#f2cd7c" },
  },
  oura: {
    id: "oura",
    name: "Oura",
    useWhen: "Quiet, premium studios with one excellent wide photo.",
    displayFont: '"Instrument Serif", Georgia, serif',
    bodyFont: `"Inter", ${system}`,
    fonts: [
      "/fonts/inter-latin-variable-normal.woff2",
      "/fonts/instrument-serif-latin-400-normal.woff2",
      "/fonts/instrument-serif-latin-400-italic.woff2",
    ],
    palette: {
      ground: "#f7f1e8",
      card: "#fefaef",
      border: "#e3dcd0",
      ink: "#222428",
      body: "#4a4741",
      accent: "#222428",
      accentHover: "#3a3c40",
      onAccent: "#ffffff",
      chip: "#efe6d8",
      band: "#efe6d8",
      field: "#222428",
      onField: "#ffffff",
      pop: "#fefaef",
      onPop: "#222428",
    },
  },
  desk: {
    id: "desk",
    name: "Front desk",
    useWhen: "Long menus, clinics and med spas where finding the right service is the hard part.",
    displayFont: `"Albert Sans", ${system}`,
    bodyFont: `"Albert Sans", ${system}`,
    fonts: ["/fonts/albert-sans-latin-wght-normal.woff2"],
    palette: {
      ground: "#ffffff",
      card: "#ffffff",
      border: "#cfdcdf",
      ink: "#0f2b33",
      body: "#3f565d",
      accent: "#0b5a68",
      accentHover: "#0e6f80",
      onAccent: "#ffffff",
      chip: "#e6f0f1",
      band: "#e6f0f1",
      field: "#0b5a68",
      onField: "#ffffff",
      pop: "#ffffff",
      onPop: "#0f2b33",
    },
  },
  photo: {
    id: "photo",
    name: "Photo first",
    useWhen: "The studio has several strong photos of its own rooms and people.",
    displayFont: '"Young Serif", Georgia, serif',
    bodyFont: `"Hanken Grotesk", ${system}`,
    fonts: [
      "/fonts/hanken-grotesk-latin-wght-normal.woff2",
      "/fonts/young-serif-latin-400-normal.woff2",
    ],
    palette: {
      ground: "#eef0ea",
      card: "#ffffff",
      border: "#cdd2c6",
      ink: "#1f2a22",
      body: "#434d45",
      accent: "#2f4437",
      accentHover: "#3f5a49",
      onAccent: "#ffffff",
      chip: "#dfe4d9",
      band: "#dfe4d9",
      field: "#2f4437",
      onField: "#ffffff",
      pop: "#ffffff",
      onPop: "#1f2a22",
    },
  },
};

export function lookFor(site: ClientConfig): Look {
  return looks[site.look];
}

export function brandTokens(site: ClientConfig): BrandTokens {
  const look = lookFor(site);
  const { color, pop, ...overrides } = site.brand;
  const source = color ? { color, pop } : look.sampleColor;
  // A client color always wins, in every look. Without one, the look's own colors apply.
  const palette = color || !look.palette ? paletteFromColor(source!.color, source!.pop) : look.palette;
  return { ...palette, displayFont: look.displayFont, bodyFont: look.bodyFont, ...overrides };
}

export function lookStyle(site: ClientConfig): string {
  const t = brandTokens(site);
  return Object.entries({
    ground: t.ground,
    card: t.card,
    border: t.border,
    ink: t.ink,
    body: t.body,
    accent: t.accent,
    "accent-hover": t.accentHover,
    "on-accent": t.onAccent,
    chip: t.chip,
    band: t.band,
    field: t.field,
    "on-field": t.onField,
    pop: t.pop,
    "on-pop": t.onPop,
    serif: t.displayFont,
    sans: t.bodyFont,
  })
    .map(([name, value]) => `--${name}:${value}`)
    .join(";");
}

/** Where the tall hero photo is used: phones, plus every width in `color`, whose hero photo fills a narrow half. */
export function tallHeroMedia(site: Pick<ClientConfig, "look">): string {
  return site.look === "color" ? "all" : "(max-width: 899px)";
}
