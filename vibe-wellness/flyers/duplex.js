// Two-page PDFs for double-sided printing, cut from the print shop file. Run after build.js: node duplex.js
//   print/vibe-flyer-a5-2pages.pdf   A5, front and back, no bleed
//   print/vibe-flyer-a4-2up.pdf      A4 landscape, two flyers a sheet: front + front, back + back
const fs = require('fs'), path = require('path'), { PDFDocument } = require('pdf-lib');
const dir = path.join(__dirname, 'print'), mm = 72 / 25.4;
(async () => {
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
