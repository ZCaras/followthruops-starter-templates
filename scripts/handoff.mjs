/**
 * Moves a finished page into the client's own website tool.
 *
 *   npm run build
 *   npm run handoff -- offer/first-visit        one page
 *   npm run handoff                              home page
 *
 * Writes handoff/<page>/:
 *   paste.html      one self-contained block for tools that accept custom code
 *   build-sheet.md  exact copy, images, links, colors and fonts to rebuild by hand
 *
 * BOOKING_URL   where Book buttons go while the page still uses the demo scheduler
 * SITE_URL overrides where images and links point (default: the page's canonical URL).
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const page = (process.argv[2] ?? "").replace(/^\/|\/$/g, "");
const source = path.join("dist", page, "index.html");
const html = await readFile(source, "utf8").catch(() => {
  console.error(`No built page at ${source}. Run "npm run build" first.`);
  process.exit(1);
});

const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
const site = (process.env.SITE_URL ?? new URL(canonical).origin).replace(/\/$/, "");
const css = (
  await Promise.all(
    [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => readFile(path.join("dist", m[1]), "utf8")),
  )
).join("\n") + [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined }).catch(() => {
  console.error("No browser found. Run: npx playwright install chromium");
  process.exit(1);
});
// Scripts stay off so image fallbacks cannot remove anything while we read the page.
const tab = await browser.newPage({ javaScriptEnabled: false });
await tab.setContent(html, { waitUntil: "domcontentloaded" });
const out = await tab.evaluate(({ origin, bookingUrl }) => {
  const root = document.documentElement;
  const main = document.querySelector("main");
  const text = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const absolute = (value) => (value?.startsWith("/") ? origin + value : value);
  const rows = [];
  const visit = (el) => {
    if (/^(SCRIPT|STYLE)$/.test(el.tagName) || el.hidden) return;
    if (el.tagName === "IMG") rows.push(["Image", `${absolute(el.getAttribute("src"))} (alt: ${el.alt})`]);
    else if (el.tagName === "INPUT") rows.push(["Form field", `${el.name}, ${el.type}${el.required ? ", required" : ", optional"}`]);
    else if (el.tagName === "A") rows.push(["Link", `${text(el)} -> ${absolute(el.getAttribute("href"))}`]);
    else if (el.tagName === "BUTTON") rows.push(["Button", text(el)]);
    else if (/^(H[1-6]|P|LI|SUMMARY|LABEL|LEGEND|TD|TH|SPAN)$/.test(el.tagName) && !el.querySelector("h1,h2,h3,p,a,button,input,li")) {
      if (text(el)) rows.push([el.tagName.startsWith("H") ? el.tagName : el.tagName === "SUMMARY" ? "FAQ question" : "Text", text(el)]);
    } else [...el.children].forEach(visit);
  };
  const sections = [...main.children].map((section) => {
    rows.length = 0;
    visit(section);
    return [...rows];
  });
  main.querySelectorAll("script").forEach((el) => el.remove());
  // The booking pop-up does not travel, so each Book button becomes a plain link.
  let bookingMissing = false;
  let formMissing = false;
  main.querySelectorAll("[data-book]").forEach((button) => {
    const live = [...document.querySelectorAll("[data-live-service]")];
    const href = live.find((el) => el.dataset.liveService === button.dataset.service)?.href ?? live[0]?.href ?? bookingUrl;
    if (!href) bookingMissing = true;
    const link = document.createElement("a");
    link.className = button.className;
    link.href = href || "#";
    link.textContent = text(button);
    button.replaceWith(link);
  });
  // Leads should land in the client's own system, so its own form goes here.
  main.querySelectorAll("[data-offer-form]").forEach((form) => {
    const slot = document.createElement("p");
    slot.style.cssText = "border:3px dashed #c00;background:#fff;color:#c00;padding:32px;font-weight:700";
    slot.textContent = "FORM GOES HERE. Replace this box with the tool's own form. Fields are in build-sheet.md.";
    form.replaceWith(slot);
    formMissing = true;
  });
  main.querySelectorAll("[src],[href],[action]").forEach((el) => {
    for (const attr of ["src", "href", "action"]) if (el.hasAttribute(attr)) el.setAttribute(attr, absolute(el.getAttribute(attr)));
  });
  return {
    look: root.dataset.look,
    style: root.getAttribute("style"),
    title: document.title,
    description: document.querySelector('meta[name="description"]').content,
    markup: main.innerHTML,
    bookingMissing,
    formMissing,
    sections,
    schema: document.querySelector('script[type="application/ld+json"]').textContent,
  };
}, { origin: site, bookingUrl: process.env.BOOKING_URL ?? "" });
await browser.close();

// Font and property rules must stay at the top level. Everything else is nested under
// .fto-page so the block cannot restyle the client's site.
const topLevel = [];
const nested = css
  .replace(/@(font-face|property [\w-]+)\s*\{[^}]*\}/g, (rule) => {
    if (rule.startsWith("@font-face")) topLevel.push(rule);
    return "";
  })
  .replace(/(^|[{},;\s])(:root|:host|html|body)(?=[\s,{:[.])/g, "$1&");
const usedFonts = topLevel.filter((rule) => {
  const family = rule.match(/font-family:\s*["']?([^;"'}]+)/)?.[1];
  return out.style.includes(family);
});
const rootUrl = (value) => value.replace(/url\((["']?)\//g, `url($1${site}/`);
const block = `<!-- ${out.title} -->
<style>
${rootUrl(usedFonts.join("\n"))}
.fto-page {
${rootUrl(nested)}
}
</style>
<div class="fto-page" data-look="${out.look}" style='${out.style}'>
${out.markup}
</div>
`;

const colors = Object.fromEntries([...out.style.matchAll(/--([a-z-]+):([^;]+)/g)].map((m) => [m[1], m[2]]));
const sheet = `# Build sheet: ${out.title}

Rebuild this page with the tool's own sections, so the client can edit it later.
Copy the words exactly. Check the result against the preview at 390 and 1280 px.

## Page settings

- Title: ${out.title}
- Description: ${out.description}
- Preview: ${canonical}

## Theme

- Heading font: ${colors.serif}
- Body font: ${colors.sans}
- Background ${colors.ground}, cards ${colors.card}, soft band ${colors.band}
- Headings ${colors.ink}, text ${colors.body}, lines ${colors.border}
- Main button ${colors.accent} with ${colors["on-accent"]} text
- Color block ${colors.field} with ${colors["on-field"]} text, its button ${colors.pop} with ${colors["on-pop"]} text

## Sections, top to bottom
${out.sections
  .filter((rows) => rows.length)
  .map((rows, i) => `\n### ${i + 1}\n\n${rows.map(([kind, value]) => `- **${kind}:** ${value}`).join("\n")}`)
  .join("\n")}

## Schema (page-level custom code, if the tool allows it)

\`\`\`json
${out.schema}
\`\`\`
`;

const dir = path.join("handoff", page || "home");
await mkdir(dir, { recursive: true });
await writeFile(path.join(dir, "paste.html"), block);
await writeFile(path.join(dir, "build-sheet.md"), sheet);

if (out.bookingMissing) console.log("  Book buttons have no link yet. Set BOOKING_URL=https://... and run again.");
if (out.formMissing) console.log("  Replace the red FORM GOES HERE box before this page goes live.");
const size = Buffer.byteLength(block);
console.log(`Wrote ${dir}/ (paste block ${Math.round(size / 1000)} KB)`);
for (const [tool, limit] of [["Webflow embed", 50_000], ["Shopify liquid setting", 50_000], ["Squarespace code block", 400_000]]) {
  if (size > limit) console.log(`  Too big for a ${tool}: use the build sheet there.`);
}
