// Full-page screenshots of the three routes at four widths (private QA output).
const path = require('path');
const { chromium } = require('playwright');
const { serve } = require('./serve.cjs');
const ROOT = path.resolve(__dirname, '..', 'dist');
const OUT = process.argv[2] || path.resolve(__dirname, '..', '..', 'private', 'screens');
const WIDTHS = [1440, 1024, 768, 390];
const ROUTES = { vision: '/', approach: '/approach/', partnership: '/partnership/' };

(async () => {
  const server = await serve(ROOT, 4330);
  const browser = await chromium.launch();
  for (const w of WIDTHS) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    for (const [name, r] of Object.entries(ROUTES)) {
      await page.goto('http://127.0.0.1:4330' + r, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) console.log(`OVERFLOW ${name} @${w}: ${overflow}px`);
      await page.screenshot({ path: path.join(OUT, `proposal-${name}-${w}.png`), fullPage: true });
    }
    await page.close();
  }
  await browser.close();
  server.close();
  console.log('done');
})();
