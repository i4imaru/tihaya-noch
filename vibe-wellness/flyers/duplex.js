// Two-page PDFs for double-sided printing, cut from the print shop file. Run after build.js: node duplex.js
//   print/vibe-flyer-a5-2pages.pdf   A5, front and back, no bleed
//   print/vibe-flyer-a4-2up.pdf      A4 landscape, two flyers a sheet: front + front, back + back
const fs = require('fs'), path = require('path'), { PDFDocument, rgb, degrees } = require('pdf-lib');
const dir = path.join(__dirname, 'print'), mm = 72 / 25.4;

// Four flyers on a portrait A4, centred so that both sides meet whichever edge the sheet goes in by.
// The back is turned upside down: the printer hands the sheet back that way for the second side.
// White margins stay outside the printer's dead zone; the colour runs 2 mm past the outer cuts.
async function fourUp(bytes, title) {
  const src = await PDFDocument.load(bytes), out = await PDFDocument.create(); out.setTitle(title);
  const k = 98 / 148, w = 98 * mm, h = 210 * k * mm, bleed = 3 * k * mm, X = 105 * mm, Y = 148.5 * mm;
  const spots = [[0, 1], [1, 1], [0, 0], [1, 0]], c = 3 * mm, boxes = [], pages = [];
  for (const page of src.getPages()) {
    const { width: W, height: H } = page.getSize(), L = (W - 148 * mm) / 2, B = (H - 210 * mm) / 2;
    for (const [right, top] of spots) { pages.push(page); boxes.push({ left: L - (right ? 0 : c), right: L + 148 * mm + (right ? c : 0), bottom: B - (top ? 0 : c), top: B + 210 * mm + (top ? c : 0) }); }
  }
  const art = await out.embedPages(pages, boxes); // one call, so the picture is stored once
  for (let i = 0; i < art.length; i += 4) {
    const p = out.addPage([210 * mm, 297 * mm]);
    spots.forEach(([right, top], n) => {
      const x = right ? X : X - w - bleed, y = top ? Y : Y - h - bleed, size = { width: w + bleed, height: h + bleed };
      p.drawPage(art[i + n], i ? { x: 210 * mm - x, y: 297 * mm - y, rotate: degrees(180), ...size } : { x, y, ...size });
    });
    const line = (x1, y1, x2, y2) => p.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: .4, color: rgb(.35, .35, .35) });
    const a = bleed + .6 * mm, b = bleed + 4 * mm;
    for (const x of [X - w, X, X + w]) { line(x, Y + h + a, x, Y + h + b); line(x, Y - h - a, x, Y - h - b); }
    for (const y of [Y - h, Y, Y + h]) { line(X - w - a, y, X - w - b, y); line(X + w + a, y, X + w + b, y); }
  }
  out.catalog.getOrCreateViewerPreferences().setDuplex('DuplexFlipShortEdge');
  out.catalog.getOrCreateViewerPreferences().setPrintScaling('None');
  return out.save();
}
module.exports = { fourUp };

if (require.main === module) (async () => {
  const src = await PDFDocument.load(fs.readFileSync(path.join(dir, 'vibe-flyer-a5-print.pdf')));
  const { width: W, height: H } = src.getPage(0).getSize();
  const make = async (name, title, sheet, w, copies) => {
    const out = await PDFDocument.create(); out.setTitle(title);
    for (const page of src.getPages()) {
      const h = 210 * mm, left = (W - w) / 2, bottom = (H - h) / 2;
      const art = await out.embedPage(page, { left, bottom, right: left + w, top: bottom + h }), p = out.addPage(sheet);
      for (let i = 0; i < copies; i++) p.drawPage(art, { x: i * w, y: 0, width: w, height: h });
    }
    out.catalog.getOrCreateViewerPreferences().setDuplex(copies === 2 ? 'DuplexFlipShortEdge' : 'DuplexFlipLongEdge');
    out.catalog.getOrCreateViewerPreferences().setPrintScaling('None');
    fs.writeFileSync(path.join(dir, name), await out.save());
  };
  await make('vibe-flyer-a5-2pages.pdf', 'Yoga & Art Therapy Workshop, flyer A5', [148 * mm, 210 * mm], 148 * mm, 1);
  await make('vibe-flyer-a4-2up.pdf', 'Yoga & Art Therapy Workshop, two flyers on A4', [297 * mm, 210 * mm], 148.5 * mm, 2);
})();
