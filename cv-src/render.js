// Renders one CV HTML file to an A4 PDF with Chromium (Playwright).
// Usage: node render.js in.html out.pdf [out.png]
const path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/node22/lib/node_modules/playwright'); }
(async () => {
  const [html, pdf, png] = process.argv.slice(2).map(p => path.resolve(p));
  const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready);
  // contentH must stay <= bodyH (1119) or the CV spills onto a second page.
  const m = await p.evaluate(() => ({ contentH: Math.round(document.querySelector('.page').getBoundingClientRect().height), bodyH: Math.round(document.body.getBoundingClientRect().height) }));
  console.log(path.basename(pdf), JSON.stringify(m), m.contentH > m.bodyH ? 'OVERFLOW: shorten text or tighten spacing' : 'fits on one page');
  await p.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (png) await p.screenshot({ path: png, fullPage: true });
  await b.close();
})();
