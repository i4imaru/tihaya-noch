// Renders the reel frame by frame. Run: node reel.js OUT_DIR [seconds to preview, e.g. 0.5,3,6]
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const FPS = 30, LENGTH = 19.2, dir = path.resolve(process.argv[2]), pick = process.argv[3];
(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const tmp = path.join(__dirname, '.reel.html'); fs.writeFileSync(tmp, require('./reel.html.js'));
  const frames = pick ? pick.split(',').map(Number) : Array.from({ length: Math.round(FPS * LENGTH) }, (_, i) => i / FPS);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(4, frames.length) }, async () => {
    const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready);
    while (next < frames.length) {
      const i = next++, file = path.join(dir, String(i).padStart(4, '0') + '.jpg');
      if (!pick && fs.existsSync(file)) continue;
      await p.evaluate(t => window.render(t), frames[i]);
      const shot = await p.screenshot({ type: 'jpeg', quality: 96 });
      fs.writeFileSync(file + '.part', shot); fs.renameSync(file + '.part', file);
    }
    await b.close();
  }));
  fs.unlinkSync(tmp);
})();
