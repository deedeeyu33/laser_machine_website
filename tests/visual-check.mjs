import { chromium } from "../deesan_laser_machine_brochure/polybonda-brochure/node_modules/playwright/index.mjs";
const baseUrl = process.env.VISUAL_CHECK_URL || "http://127.0.0.1:3000/laser_machine_website/";
const browser = await chromium.launch({ headless: true, executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
for (const [name, width, height] of [["desktop",1440,1000],["mobile",390,844]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = []; page.on("pageerror", error => errors.push(String(error))); page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.screenshot({ path: `/private/tmp/polybonda-${name}.png`, fullPage: true });
  console.log(name, { width: await page.evaluate(() => document.documentElement.scrollWidth), viewport: width, errors });
  if (name === "mobile") { await page.getByRole("button", { name: "Menu" }).click(); console.log("mobile menu links", await page.locator("#nav-links a").count()); }
  await page.getByRole("button", { name: "Increase Crew" }).click();
  console.log(name, "savings", await page.locator(".hero-result").textContent());
}
await browser.close();
