import type { BrandTokens } from "./types";

/** Turns one hex color from the client's logo into a full, readable palette. */

type Rgb = [number, number, number];

function hexToRgb(hex: string): Rgb {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`Brand color must be a 6-digit hex like #4b2340, got "${hex}"`);
  const value = Number.parseInt(match[1]!, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

export function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, bl] = hexToRgb(hex).map((v) => toLinear(v / 255)) as Rgb;
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** sRGB hex to OKLCH (lightness 0-1, chroma, hue in radians). */
function toOklch(hex: string): { l: number; c: number; h: number } {
  const [r, g, b] = hexToRgb(hex).map((v) => toLinear(v / 255)) as Rgb;
  const lp = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const mp = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const sp = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const l = 0.2104542553 * lp + 0.793617785 * mp - 0.0040720468 * sp;
  const a = 1.9779984951 * lp - 2.428592205 * mp + 0.4505937099 * sp;
  const bb = 0.0259040371 * lp + 0.7827717662 * mp - 0.808675766 * sp;
  return { l, c: Math.hypot(a, bb), h: Math.atan2(bb, a) };
}

function fromOklch(l: number, c: number, h: number): string {
  // Reduce chroma until the color fits in sRGB.
  for (let chroma = c; ; chroma -= 0.004) {
    const a = Math.max(chroma, 0) * Math.cos(h);
    const b = Math.max(chroma, 0) * Math.sin(h);
    const lp = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const mp = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const sp = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [
      4.0767416621 * lp - 3.3077115913 * mp + 0.2309699292 * sp,
      -1.2684380046 * lp + 2.6097574011 * mp - 0.3413193965 * sp,
      -0.0041960863 * lp - 0.7034186147 * mp + 1.707614701 * sp,
    ];
    if (chroma <= 0 || rgb.every((v) => v >= -0.0005 && v <= 1.0005)) {
      const hex = rgb
        .map((v) => Math.round(toGamma(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, "0"))
        .join("");
      return `#${hex}`;
    }
  }
}

export type PaletteTokens = Omit<BrandTokens, "displayFont" | "bodyFont">;

/**
 * `color` is the client's main brand color. `pop` is an optional second brand
 * color for the button that sits on the color field.
 */
export function paletteFromColor(color: string, pop?: string): PaletteTokens {
  const { l, c, h } = toOklch(color);
  const light = fromOklch(0.985, Math.min(c, 0.008), h);
  const ink = fromOklch(0.24, Math.min(c, 0.04), h);
  const darkenUntil = (target: number) => {
    let level = l;
    while (contrast(fromOklch(level, c, h), light) < target && level > 0.2) level -= 0.01;
    return level;
  };

  // The field is the client's exact color whenever white or dark text reads on it.
  const whiteReads = contrast(color, light) >= 4.5;
  const darkReads = contrast(color, ink) >= 4.5;
  const field = whiteReads || darkReads ? color : fromOklch(darkenUntil(4.5), c, h);
  const onField = !whiteReads && darkReads ? ink : light;

  // Buttons and links sit on pale ground, so light colors need a darker partner there.
  const accentL = darkenUntil(6);
  const popColor = pop ?? onField;
  return {
    ground: fromOklch(0.968, Math.min(c, 0.006), h),
    card: fromOklch(0.99, Math.min(c, 0.003), h),
    border: fromOklch(0.87, Math.min(c, 0.022), h),
    ink,
    body: fromOklch(0.4, Math.min(c, 0.035), h),
    accent: fromOklch(accentL, c, h),
    accentHover: fromOklch(accentL - 0.05, c, h),
    onAccent: "#ffffff",
    chip: fromOklch(0.925, Math.min(c, 0.02), h),
    band: fromOklch(0.925, Math.min(c, 0.02), h),
    field,
    onField,
    pop: popColor,
    onPop: contrast(popColor, ink) >= 4.5 ? ink : light,
  };
}
