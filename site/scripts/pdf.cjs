// Builds one combined proposal PDF from the three routes, with every
// accordion expanded. Output: dist/proposal-danielle-jacobson-rescoop.pdf
// (a downloadable file, not an additional page route).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { PDFDocument } = require('pdf-lib');
const { serve } = require('./serve.cjs');

const ROOT = path.resolve(__dirname, '..', 'dist');
const OUT = path.join(ROOT, 'proposal-danielle-jacobson-rescoop.pdf');
const ROUTES = ['/', '/approach/', '/partnership/'];

(async () => {
  const server = await serve(ROOT, 4329);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const merged = await PDFDocument.create();
  merged.setTitle('A digital home for Europe’s growing community energy movement — proposal to REScoop.eu');
  merged.setAuthor('Danielle Jacobson');
  merged.setSubject('Proposal for the REScoop.eu website revamp');

  for (const r of ROUTES) {
    await page.goto('http://127.0.0.1:4329' + r, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);
    const buf = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: '<div style="font-size:7px;width:100%;padding:0 15mm;color:#45577a;font-family:sans-serif;display:flex;justify-content:space-between"><span>Danielle Jacobson · Proposal to REScoop.eu · December 2026</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>',
    });
    const doc = await PDFDocument.load(buf);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
    await page.emulateMedia({ media: 'screen' });
  }

  fs.writeFileSync(OUT, await merged.save());
  console.log('PDF written:', OUT, merged.getPageCount(), 'pages');
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(1); });
