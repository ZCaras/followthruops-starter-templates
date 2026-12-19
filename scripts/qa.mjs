import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const origin = process.env.QA_ORIGIN || "http://127.0.0.1:4321";
const routes = [
  "/",
  "/services/",
  "/services/therapeutic-massage/",
  "/services/prenatal-massage/",
  "/services/postpartum-massage/",
  "/services/rapid-nfr/",
  "/doula-services/",
  "/pricing/",
  "/team/",
  "/team/amberley-hardwick/",
  "/team/margie-reginelli/",
  "/policies/",
  "/contact/",
  "/book/",
  "/privacy/",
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
  }

  const robots = await fetchText("/robots.txt");
  for (const bot of ["OAI-SearchBot", "GPTBot", "PerplexityBot", "ClaudeBot", "Googlebot", "Bingbot", "Applebot"]) {
    if (!robots.text.includes(bot)) fail(`robots.txt missing ${bot}`);
  }

  const sitemap = await fetchText("/sitemap.xml");
  if (sitemap.text.includes("/examples/")) fail("sitemap includes noindex example route");
  if (sitemap.text.includes("/store") || sitemap.text.includes("/cart")) fail("sitemap includes template URLs");

  const service = await fetchText("/services/therapeutic-massage/");
  const capsule = service.text.match(/<p class="capsule">([\s\S]*?)<\/p>/);
  if (!capsule) fail("service page missing answer capsule");
  else {
    const words = capsule[1].replace(/<[^>]+>/g, "").trim().split(/\s+/).length;
    if (words < 50 || words > 80) fail(`therapeutic capsule is ${words} words`);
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
