import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const origin = process.env.QA_ORIGIN || "http://127.0.0.1:4321";
const routes = [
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
  "/examples/medspa/",
  "/examples/medspa/treatments/botox/",
  "/examples/medspa/treatments/dermal-fillers/",
  "/examples/medspa/treatments/hydrafacial/",
  "/examples/medspa/treatments/laser/",
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
];

function fail(message) {
  console.error(`QA FAIL: ${message}`);
  process.exitCode = 1;
}

async function fetchText(path) {
  const response = await fetch(`${origin}${path}`);
  const text = await response.text();
  return { response, text };
}

async function main() {
  for (const path of routes) {
    const { response, text } = await fetchText(path);
    if (response.status !== 200) fail(`${path} returned ${response.status}`);
    if (path.endsWith(".txt") || path.endsWith(".xml")) continue;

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
  if (sitemap.text.includes("/store") || sitemap.text.includes("/cart")) fail("sitemap includes template URLs");

  const home = await fetchText("/");
  if (!home.text.includes("DaySpa")) fail("homepage missing DaySpa schema");
  if (!home.text.includes("LocalBusiness")) fail("homepage missing LocalBusiness schema");
  if (!home.text.includes("FAQPage")) fail("homepage missing FAQ schema");
  if (home.text.includes('loading="lazy"') && home.text.indexOf('fetchpriority="high"') === -1) {
    fail("homepage hero image handling looks wrong");
  }
  if (!home.text.includes("/images/massage-hands.webp")) {
    fail("homepage approach section missing studio photo");
  }
  if (home.text.includes("Confirmed at booking")) fail("homepage still shows confirmed-at-booking filler");

  const medspa = await fetchText("/examples/medspa/");
  if (!medspa.text.includes("MedicalBusiness")) fail("med spa demo missing MedicalBusiness schema");
  if (medspa.text.includes("4.9") || medspa.text.includes("119 Google")) {
    fail("med spa demo cites massage studio proof");
  }
  if (!medspa.text.includes("/images/medspa-consult.webp")) {
    fail("med spa hero missing consultation photo");
  }
  if (!medspa.text.includes("/images/medspa-hero.webp")) {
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

  const service = await fetchText("/services/deep-tissue-massage/");
  const capsule = service.text.match(/<p class="capsule">([\s\S]*?)<\/p>/);
  if (!capsule) fail("service page missing answer capsule");
  else {
    const words = capsule[1].replace(/<[^>]+>/g, "").trim().split(/\s+/).length;
    if (words < 50 || words > 80) fail(`deep tissue capsule is ${words} words`);
  }

  if (!process.exitCode) console.log("QA PASS");
}

const server = spawn("npx", ["astro", "preview", "--host", "127.0.0.1", "--port", "4321"], {
  stdio: "ignore",
});

try {
  for (let i = 0; i < 30; i += 1) {
    try {
      const ping = await fetch(origin);
      if (ping.ok) break;
    } catch {
      await delay(250);
    }
  }
  await main();
} finally {
  server.kill("SIGTERM");
}
