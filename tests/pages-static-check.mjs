import { chromium } from "../deesan_laser_machine_brochure/polybonda-brochure/node_modules/playwright/index.mjs";

const baseUrl = process.env.PAGES_PREVIEW_URL || "http://127.0.0.1:4173/laser_machine_website/";
const browser = await chromium.launch({
  headless: true,
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(String(error)));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});

const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
if (!response?.ok()) throw new Error(`Homepage returned ${response?.status()}`);
await page.locator("img").first().waitFor({ state: "visible" });
await page.evaluate(async () => {
  for (let position = 0; position < document.body.scrollHeight; position += 700) {
    window.scrollTo(0, position);
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(500);

const brokenImages = await page.locator("img").evaluateAll(async (images) => {
  const results = await Promise.all(images.map(async (image) => {
    const src = image.getAttribute("src");
    if (!src) return src;
    const response = await fetch(src);
    return response.ok ? null : src;
  }));
  return results.filter(Boolean);
});
const internalLinks = await page.locator('a[href^="/"]').evaluateAll((links) => links.map((link) => link.getAttribute("href")));
const wrongBasePathLinks = internalLinks.filter((href) => href && !href.startsWith("/laser_machine_website/"));

if (brokenImages.length) throw new Error(`Broken images: ${brokenImages.join(", ")}`);
if (wrongBasePathLinks.length) throw new Error(`Links missing basePath: ${wrongBasePathLinks.join(", ")}`);
if (errors.length) throw new Error(`Browser errors: ${errors.join(" | ")}`);

console.log(`GitHub Pages static preview OK: ${baseUrl}`);
console.log(`Images checked: ${await page.locator("img").count()}; internal links checked: ${internalLinks.length}`);
await browser.close();
