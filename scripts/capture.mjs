import { chromium } from "playwright";
import fs from "node:fs";

const origin = "http://127.0.0.1:4321";
const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-gpu"],
});

async function capture(name, viewport, action) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.goto(`${origin}/`, { waitUntil: "networkidle" });
  if (action) await action(page);
  await page.screenshot({ path: `${outDir}/${name}`, fullPage: false });
  await page.close();
  return errors;
}

const desktopErrors = await capture("after-desktop-home.png", { width: 1280, height: 800 });
const mobileErrors = await capture("after-mobile-home.png", { width: 390, height: 844 });
const modalErrors = await capture("after-booking-modal.png", { width: 1280, height: 800 }, async (page) => {
  await page.getByRole("button", { name: "Book Now" }).first().click();
  await page.locator("#booking-dialog").waitFor({ state: "visible" });
});

await browser.close();

const all = [...desktopErrors, ...mobileErrors, ...modalErrors];
if (all.length) {
  console.error("CONSOLE ERRORS");
  for (const error of all) console.error(error);
  process.exit(1);
}
console.log("screenshots captured, zero console errors");
