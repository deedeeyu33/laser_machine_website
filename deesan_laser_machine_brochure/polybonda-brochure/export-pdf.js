const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH || '/Users/deesanyu/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-x64/chrome-headless-shell'
  });
  const page = await browser.newPage();
  const source = 'file://' + path.resolve(__dirname, 'index.html');
  await page.goto(source, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);

  const out = path.resolve(__dirname, 'dist');
  fs.mkdirSync(out, { recursive: true });
  const proof = path.join(out, 'proof');
  fs.mkdirSync(proof, { recursive: true });
  const pages = page.locator('.page');
  const pageCount = await pages.count();
  for (let i = 0; i < pageCount; i++) {
    await pages.nth(i).screenshot({ path: path.join(proof, `page-${String(i + 1).padStart(2, '0')}.png`) });
  }
  const overflow = await page.evaluate(() => [...document.querySelectorAll('.page')].map((node, index) => ({
    page: index + 1,
    horizontal: node.scrollWidth > node.clientWidth + 1,
    vertical: node.scrollHeight > node.clientHeight + 1
  })));
  await page.pdf({ path: path.join(out, 'Polybonda-Laser-Cleaning-Systems-Brochure-EN.pdf'), format: 'Letter', printBackground: true, margin: {top:0,right:0,bottom:0,left:0}, preferCSSPageSize: false });
  await page.evaluate(() => document.body.classList.add('a4'));
  await page.pdf({ path: path.join(out, 'Polybonda-Laser-Cleaning-Systems-Brochure-EN-A4.pdf'), format: 'A4', printBackground: true, margin: {top:0,right:0,bottom:0,left:0}, preferCSSPageSize: false });
  await browser.close();
  console.log(`Exported ${pageCount} pages in US Letter and A4; overflow check: ${JSON.stringify(overflow)}`);
})();
