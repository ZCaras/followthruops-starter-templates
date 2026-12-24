import { preview } from "astro";

const origin = process.env.QA_ORIGIN || "http://127.0.0.1:4321";
const ideas = ["body", "escape", "shop", "knot-room"];
const demoRoutes = [
  "/",
  "/services/",
  "/services/deep-tissue-massage/",
  "/services/swedish-massage/",
  "/services/prenatal-massage/",
  "/services/sports-massage/",
  "/pricing/",
  "/team/",
  "/policies/",
  "/contact/",
  "/book/",
  "/privacy/",
  "/offer/first-visit/",
  "/looks/",
  ...["color", "oura", "desk", "photo"].flatMap((id) => [`/looks/${id}/`, `/looks/medspa-${id}/`]),
  "/examples/medspa/",
  "/examples/medspa/treatments/botox/",
  "/examples/medspa/treatments/dermal-fillers/",
  "/examples/medspa/treatments/hydrafacial/",
  "/examples/medspa/treatments/laser/",
  ...ideas.flatMap((id) => [
    `/examples/${id}/`,
    ...["deep-tissue", "swedish", "prenatal", "sports"].map((slug) => `/examples/${id}/services/${slug}-massage/`),
  ]),
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
];

function fail(message) {
  console.error(`QA FAIL: ${message}`);
  process.exitCode = 1;
}

function luminance(hex) {
  const [r, g, b] = hex.match(/[0-9a-f]{2}/gi).map((pair) => {
    const v = parseInt(pair, 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Every text and background pair the CSS uses. 4.5:1 is the WCAG AA minimum.
const pairs = [
  ["ink", "ground"], ["body", "ground"], ["body", "card"], ["body", "chip"], ["body", "band"],
  ["ink", "card"], ["accent", "ground"], ["on-accent", "accent"], ["on-accent", "accent-hover"],
  ["on-field", "field"], ["on-pop", "pop"], ["on-photo", "photo"],
];

function checkPage(path, text) {
  const style = text.match(/<html[^>]*style="([^"]*)"/)?.[1] ?? "";
  const tokens = Object.fromEntries([...style.matchAll(/--([a-z-]+):(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
  for (const [fg, bg] of pairs) {
    if (!tokens[fg] || !tokens[bg]) fail(`${path} is missing color ${fg} or ${bg}`);
    else if (contrast(tokens[fg], tokens[bg]) < 4.5) {
      fail(`${path} ${fg} on ${bg} is ${contrast(tokens[fg], tokens[bg]).toFixed(1)}:1, needs 4.5:1`);
    }
  }
  if (text.includes("\u2014")) fail(`${path} contains an em dash`);
  if (/^\/(looks|examples)\//.test(path) && !text.includes("noindex")) fail(`${path} must be noindex`);
  const hero = text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, "").trim() ?? "";
  if (hero.split(/\s+/).length > 12) fail(`${path} headline is longer than 12 words`);
}

async function fetchText(path) {
  const response = await fetch(`${origin}${path}`);
  const text = await response.text();
  return { response, text };
}

const demoCopy = [
  "for how you want to feel",
  "A calm studio visit with time to talk through",
  "Start with the conversation, then the work",
  "in a calm consult",
  "Consultation first, then a treatment plan",
];

/** Checks that only make sense on a cloned client repo. Add --launch before going live. */
async function checkClientSite(home, sitemapPaths) {
  const launch = process.argv.includes("--launch");
  // Fine in a mockup, not at launch.
  const report = launch ? fail : (message) => console.warn(`QA NOTE: ${message}`);
  for (const path of sitemapPaths) {
    const { text } = await fetchText(path);
    if (/Atelier|Lumen Aesthetics/.test(text)) fail(`${path} still names the demo studio`);
    for (const phrase of demoCopy) if (text.includes(phrase)) fail(`${path} still has demo copy: "${phrase}"`);
    const photo = text.match(/<(?:img|source)[^>]+(?:src|srcset)="\/images\/(?:draft\/[\w/-]+|hero-treatment|massage-hands|medspa-\w+|nfr-movement|studio-room)\.\w+"/);
    if (photo) report(`${path} still shows a starter stock photo`);
    if (home.includes('data-vertical="medspa"')) {
      if (/<h1[^>]*>[^<]*massage/i.test(text)) fail(`${path} has a massage headline on a med spa site`);
    }
    if (/preview scheduler|demo scheduler/i.test(text) && launch) fail(`${path} still uses the demo scheduler`);
  }
  if (home.includes('data-vertical="medspa"')) {
    for (const path of sitemapPaths.filter((item) => /^\/services\/.+/.test(item))) {
      if (!(await fetchText(path)).text.includes("Contraindications")) fail(`${path} has no risks and contraindications`);
    }
  }
  if ((await fetchText("/examples/medspa/")).response.status === 200) {
    fail("delete src/pages/examples from the client repo");
  }
  if (!launch) return;
  if ((await fetchText("/looks/color/")).response.status === 200) fail("set previewLooks to false before launch");
  if (/followthruops-starter-templates/.test(home)) fail("siteUrl still points at the starter");
  if (!home.includes('href="tel:')) fail("homepage has no tap-to-call phone link");
  if (!home.includes('"streetAddress"')) fail("no address in the config");
  if (!home.includes('"openingHoursSpecification"')) fail("no hours in the config");
}

async function main() {
  // The bundled demo has a fixed route list. A client site is checked from its own sitemap.
  const isDemo = (await fetchText("/")).text.includes("Atelier Massage Studio");
  const sitemapPaths = [...(await fetchText("/sitemap.xml")).text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );
  const routes = isDemo ? demoRoutes : [...sitemapPaths, "/robots.txt", "/sitemap.xml", "/llms.txt"];

  for (const path of routes) {
    const { response, text } = await fetchText(path);
    if (response.status !== 200) fail(`${path} returned ${response.status}`);
    if (path.endsWith(".txt") || path.endsWith(".xml")) continue;

    if (path === "/looks/") continue;
    checkPage(path, text);
    const h1s = [...text.matchAll(/<h1[\s>]/g)];
    if (h1s.length !== 1) fail(`${path} has ${h1s.length} h1 tags`);
    if (text.includes("AggregateRating")) fail(`${path} contains AggregateRating`);
    if (text.includes("MassageTherapist")) fail(`${path} contains invalid MassageTherapist type`);
    if (!text.includes('rel="canonical"')) fail(`${path} missing canonical`);
    if (!text.includes("application/ld+json")) fail(`${path} missing JSON-LD`);
    if (text.includes("BodyPoint") || text.includes("605-702-6424") || text.includes("Example City")) {
      fail(`${path} still contains retired demo branding or placeholder city copy`);
    }
    for (const phrase of [
      "appear here when",
      "Confirmed at booking",
      "Pricing confirmed at consultation",
      "Replace this placeholder",
      "Replace this list",
      "Do not invent",
      "Where do hours and location go?",
      "Where do prices appear?",
    ]) {
      if (text.includes(phrase)) fail(`${path} still contains visitor-facing setup or filler copy: ${phrase}`);
    }
  }

  const robots = await fetchText("/robots.txt");
  for (const bot of ["OAI-SearchBot", "GPTBot", "PerplexityBot", "ClaudeBot", "Googlebot", "Bingbot", "Applebot"]) {
    if (!robots.text.includes(bot)) fail(`robots.txt missing ${bot}`);
  }

  const sitemap = await fetchText("/sitemap.xml");
  if (sitemap.text.includes("/examples/")) fail("sitemap includes noindex example route");
  if (/\/(looks|offer)\//.test(sitemap.text)) fail("sitemap includes preview or ad landing pages");
  if (sitemap.text.includes("/store") || sitemap.text.includes("/cart")) fail("sitemap includes template URLs");

  const home = await fetchText("/");
  if (!/DaySpa|MedicalBusiness/.test(home.text)) fail("homepage missing DaySpa or MedicalBusiness schema");
  if (!home.text.includes("LocalBusiness")) fail("homepage missing LocalBusiness schema");
  if (!home.text.includes("FAQPage")) fail("homepage missing FAQ schema");
  if (home.text.includes('loading="lazy"') && home.text.indexOf('fetchpriority="high"') === -1) {
    fail("homepage hero image handling looks wrong");
  }
  if (!isDemo) {
    await checkClientSite(home.text, sitemapPaths);
    if (!process.exitCode) console.log("QA PASS");
    return;
  }

  // Everything below checks the bundled demo content only.
  if (!home.text.includes("/images/draft/round2/a-soaked-room.webp")) {
    fail("homepage approach section missing studio photo");
  }
  if (home.text.includes("Confirmed at booking")) fail("homepage still shows confirmed-at-booking filler");

  const medspa = await fetchText("/examples/medspa/");
  if (!medspa.text.includes("MedicalBusiness")) fail("med spa demo missing MedicalBusiness schema");
  if (medspa.text.includes("4.9") || medspa.text.includes("119 Google")) {
    fail("med spa demo cites massage studio proof");
  }
  if (!medspa.text.includes("/images/draft/medspa-hero.webp")) {
    fail("med spa hero missing consultation photo");
  }
  if (!medspa.text.includes("/images/draft/medspa-detail-close.webp")) {
    fail("med spa approach section missing clinic photo");
  }
  const massageFooter = home.text.split("<footer")[1] ?? "";
  if (massageFooter.includes('href="/pricing/"')) {
    fail("massage footer still links to Pricing");
  }
  if (home.text.includes("Open the on-site scheduler") || medspa.text.includes("Open the on-site scheduler")) {
    fail("homepage still describes booking mechanics instead of speaking to the visitor");
  }
  if (medspa.text.includes("Pricing confirmed at consultation")) {
    fail("med spa demo still shows pricing-confirmed filler");
  }

  for (const id of ideas) {
    const { text } = await fetchText(`/examples/${id}/`);
    if (text.includes("Atelier")) fail(`/examples/${id}/ still names the main demo studio`);
    if (/href="\/(services|book|contact)?\/?"/.test(text)) fail(`/examples/${id}/ links out to the main demo`);
  }
  const picker = (await fetchText("/examples/body/")).text;
  const dots = picker.match(/data-spot=/g)?.length ?? 0;
  if (dots === 0 || dots !== picker.match(/data-answer=/g)?.length) fail("body picker dots and answers do not match");

  const service = await fetchText("/services/deep-tissue-massage/");
  const capsule = service.text.match(/<p class="capsule">([\s\S]*?)<\/p>/);
  if (!capsule) fail("service page missing answer capsule");
  else {
    const words = capsule[1].replace(/<[^>]+>/g, "").trim().split(/\s+/).length;
    if (words < 50 || words > 80) fail(`deep tissue capsule is ${words} words`);
  }

  if (!process.exitCode) console.log("QA PASS");
}

const ownServer = !process.env.QA_ORIGIN;
if (ownServer && (await fetch(origin).then(() => true, () => false))) {
  // Otherwise we could pass or fail some other site that happens to be running.
  console.error(`QA FAIL: something is already running on ${origin}. Stop it, or set QA_ORIGIN to test it.`);
  process.exit(1);
}

const { hostname, port } = new URL(origin);
const server = ownServer
  ? await preview({ logLevel: "error", server: { host: hostname, port: Number(port) } })
  : undefined;

try {
  await main();
} finally {
  await server?.stop();
}
