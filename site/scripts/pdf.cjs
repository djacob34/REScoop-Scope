// Builds one combined proposal PDF from the three routes, with every
// accordion expanded. Output: dist/proposal-danielle-jacobson-rescoop.pdf
// (a downloadable file, not an additional page route).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { PDFDocument, StandardFonts, rgb, PDFName, PDFArray } = require('pdf-lib');
const { serve } = require('./serve.cjs');

const ROOT = path.resolve(__dirname, '..', 'dist');
const OUT = path.join(ROOT, 'proposal-danielle-jacobson-rescoop.pdf');
const ROUTES = ['/', '/delivery/', '/partner/'];

(async () => {
  const server = await serve(ROOT, 4329);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const merged = await PDFDocument.create();
  merged.setTitle('A thoughtful evolution of REScoop.eu: website revamp proposal by Danielle Jacobson');
  merged.setAuthor('Danielle Jacobson');
  merged.setSubject('Proposal for the REScoop.eu website revamp');

  for (const r of ROUTES) {
    await page.goto('http://127.0.0.1:4329' + r, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.querySelectorAll('details:not([data-noprint])').forEach((d) => (d.open = true)));
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);
    const buf = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      // Lay out at about 940px wide so the desktop grid applies, then scale to A4.
      scale: 0.72,
    });
    const doc = await PDFDocument.load(buf);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => {
      // Drop links that point at the local build server: they are dead outside it.
      const annots = p.node.lookup(PDFName.of('Annots'));
      if (annots instanceof PDFArray) {
        const keep = annots.asArray().filter((ref) => {
          const a = p.node.context.lookup(ref);
          const act = a && a.lookup(PDFName.of('A'));
          const uri = act && act.lookup(PDFName.of('URI'));
          return !(uri && /127\.0\.0\.1|localhost/.test(uri.decodeText ? uri.decodeText() : String(uri)));
        });
        p.node.set(PDFName.of('Annots'), p.node.context.obj(keep));
      }
      merged.addPage(p);
    });
    await page.emulateMedia({ media: 'screen' });
  }

  // Continuous footer and page numbers across the merged document.
  const font = await merged.embedFont(StandardFonts.Helvetica);
  const n = merged.getPageCount();
  merged.getPages().forEach((p, i) => {
    const { width } = p.getSize();
    const colour = rgb(0.27, 0.34, 0.48);
    p.drawText('Danielle Jacobson · Website revamp proposal for REScoop.eu · 9 December 2026', { x: 42, y: 22, size: 7, font, color: colour });
    const label = `${i + 1} / ${n}`;
    p.drawText(label, { x: width - 42 - font.widthOfTextAtSize(label, 7), y: 22, size: 7, font, color: colour });
  });
  const bytes = await merged.save();
  fs.writeFileSync(OUT, bytes);
  // Keep a committed copy in public/ so hosts that cannot run a browser (e.g. Railway) still serve the PDF.
  fs.writeFileSync(path.join(__dirname, '..', 'public', path.basename(OUT)), bytes);
  console.log('PDF written:', OUT, merged.getPageCount(), 'pages');
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(1); });
