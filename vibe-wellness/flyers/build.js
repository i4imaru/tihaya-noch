// Builds the flyers from the website's own drawings. Run: node build.js   (needs playwright, qrcode, pdf-lib)
//   print/vibe-flyer-a5-print.pdf   A5, two sides, 3 mm bleed, text stays vector
//   social/*.jpg                    Instagram post, story and early bird post
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const QR = require('qrcode');
const { PDFDocument } = require('pdf-lib');
const { fourUp } = require('./duplex');

const SITE = process.env.SITE || 'https://vibe-wellness.i4imaru.workers.dev';
const here = __dirname;

const { cloud, acts, gifts, bird, at, leaf, scallop, birds, art, scene, title, mood, brand, when } = require('./parts');

(async () => {
  const qr = (await QR.toString(SITE, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#0b3a45' } }));
  // each flyer: [drawing, text]
  const F = {
    front: ['a5 front', art('500 -292 1040 1459', scene(275, 96, at(560, 392, 1.1, cloud) + at(1110, 416, 1.1, cloud), birds(1270, -96) + leaf(505, 960, -14, .82, '#1f6547') + leaf(1545, 960, 8, .95, '#1f6547') + leaf(1465, 975, -14, .56, '#f0583c'))),
      `<div class="t head">${brand}${title}${mood}</div><div class="t tag">Early bird<b>€65</b>until 3 January</div><div class="t foot white"><div>${when}</div><div style="text-align:center"><div class="qr">${qr}</div><p style="font-weight:700;font-size:3.1cqw;margin-top:1.2cqw">Book your place</p></div></div>`],
    back: ['a5 back', art('0 0 1000 1403', `<path class="cut" fill="#ffb22c" d="M-125,712q62.500,-40 125,0${'t125,0'.repeat(10)}V1500H-125z"/>` + scallop(1122, 125, 34, '#15767d')),
      `<div class="t day white"><h2>Your experience</h2>${acts.map(a => `<div class="act">${a[1]}<div><time>${a[2]}</time><h3>${a[3]}</h3><p>${a[4]}</p></div></div>`).join('')}</div>
       <div class="t gifts"><h2>What’s included</h2><ul>${gifts.map(g => `<li>${g[1]}${g[2]}</li>`).join('')}</ul></div>
       <div class="t book white"><div><h2>Early bird €65</h2><p class="p">until 3 January, €75 from 4 January</p><p>Spaces are limited. Advance booking is essential!</p><p class="c">WhatsApp +357 96 492133<br>Telegram +357 97 939009</p></div><div style="text-align:center"><div class="qr">${qr}</div><p style="font-weight:700;margin-top:1.1cqw">Scan to book</p></div></div>`],
    post: ['post', art('330 -359 1271 1589', scene(235, 24, at(1120, 396, 1.15, cloud) + at(400, 420, 1.15, cloud), birds(1430, -80) + leaf(345, 960, -10, .95, '#1f6547') + leaf(440, 975, 12, .74, '#f0583c') + leaf(1590, 960, 8, 1.05, '#1f6547') + leaf(1500, 975, -14, .64, '#2f7f57'))),
      `<div class="t head">${brand}${title}${mood}</div><div class="t foot white"><div>${when}</div><p class="tag">Early bird<b>€65</b>until 3 January</p></div>`],
    story: ['story', art('560 -479 1100 1956', scene(370, 84, at(1195, 440, 1.1, cloud) + at(625, 440, 1.2, cloud), birds(1400, -130) + leaf(580, 960, -10, .95, '#1f6547') + leaf(670, 975, 14, .72, '#f0583c') + leaf(1640, 960, 8, 1.05, '#1f6547') + leaf(1555, 975, -14, .62, '#2f7f57'))
        + leaf(640, 1520, -20, .9, '#15767d') + leaf(735, 1530, 10, .62, '#f0583c') + leaf(1600, 1520, 14, 1, '#15767d') + leaf(1470, 1530, -10, .72, '#ffb22c')),
      `<div class="t head">${brand}${title}${mood}</div><div class="t foot white">${when}</div><p class="t tag">Early bird<b>€65</b>until 3 January</p>`],
    calm: ['story calm', art('640 -211 760 1351', scene(-145, 128, at(660, 418, .8, cloud) + at(1180, 392, .85, cloud), birds(1290, -62) + leaf(655, 965, -8, .8, '#1f6547') + leaf(735, 975, 16, .56, '#f0583c') + leaf(1385, 965, 8, .72, '#1f6547'))),
      `<div class="t head"><h1>Give yourself<br>a day to relax,<br>recharge, create<br>and connect.</h1></div><div class="t foot white"><h2>Saturday, 9th January</h2><p>The Old Port, Limassol</p></div>`],
    early: ['post early', art('0 0 1080 1350', at(730, 610, 1.5, '<circle class="cut" r="186" fill="#f0583c"/><circle class="cut" r="146" fill="#ffe3c6"/>') + leaf(1060, 1070, 10, 1.2, '#1f6547') + leaf(935, 1090, -8, .8, '#f0583c') + leaf(20, 1070, -6, 1.05, '#1f6547') + leaf(140, 1090, 14, .72, '#fff') + at(200, 400, 4.7, bird) + scallop(955, 180, 56, '#0b4552')),
      `<div class="t head"><h1><span>Early bird</span></h1><p class="sub">Yoga &amp; Art Therapy Workshop</p></div><div class="t pr white"><b>€65</b><p>until 3 January<br>€75 from 4 January</p></div><div class="t wh white">${when.replace('Saturday, ', 'Saturday,<br>')}</div>`],
  };
  const css = 'file://' + path.join(here, 'flyers.css');
  const html = (cls, a, t, extra = '') => `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="${css}"><style>${extra}</style><body><div class="f ${cls}">${a}${t}</div>`;
  const tmp = path.join(here, '.tmp.html');
  fs.mkdirSync(path.join(here, 'print'), { recursive: true }); fs.mkdirSync(path.join(here, 'social'), { recursive: true });
  const b = await chromium.launch();
  const open = async (p, h) => { fs.writeFileSync(tmp, h); await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); };

  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  if (!process.env.ONLY_MINI) for (const [k, name] of [['post', 'vibe-post'], ['story', 'vibe-story'], ['calm', 'vibe-story-simple'], ['early', 'vibe-post-early-bird']]) {
    await open(p, html(...F[k]));
    await p.locator('.f').screenshot({ path: path.join(here, 'social', name + '.jpg'), type: 'jpeg', quality: 94 });
  }
  // Print: shadows become a 345 dpi picture, text and QR codes on top stay sharp vectors.
  const hi = await b.newPage({ viewport: { width: 640, height: 900 }, deviceScaleFactor: 3.6 });
  const twoSided = async (sides, name) => {
    const out = await PDFDocument.create(), hide = '.act svg,.gifts li{visibility:visible!important}.gifts li{color:transparent}';
    for (const [cls, a, t] of sides) {
      await open(hi, html(cls, a, t, cls.includes('back') ? '.t>*{visibility:hidden}' + hide : '.t{visibility:hidden}'));
      const pic = (await hi.locator('.f').screenshot({ type: 'jpeg', quality: 93 })).toString('base64');
      await open(hi, html(cls, `<img class="photo" src="data:image/jpeg;base64,${pic}">`, t, '@page{size:154mm 216mm;margin:0}html,body{height:216mm;overflow:hidden}.f{width:154.3mm;height:216.4mm}.act svg,.gifts li svg{visibility:hidden}.gifts li{background:none!important}'));
      const doc = await PDFDocument.load(await hi.pdf({ width: '154mm', height: '216mm', printBackground: true }));
      if (doc.getPageCount() !== 1) throw new Error(cls + ': more than one page');
      const [pg] = await out.copyPages(doc, [0]), mm = 72 / 25.4, { width, height } = pg.getSize();
      pg.setBleedBox(0, 0, width, height); pg.setTrimBox(3 * mm, 3 * mm, width - 6 * mm, height - 6 * mm);
      out.addPage(pg);
    }
    out.setTitle(name);
    return out.save();
  };
  const save = (file, bytes) => fs.writeFileSync(path.join(here, 'print', file), bytes);
  if (!process.env.ONLY_MINI) save('vibe-flyer-a5-print.pdf', await twoSided([F.front, F.back], 'Yoga & Art Therapy Workshop, flyer A5'));
  // Small flyers, four on A4: the same front and a back with larger, shorter text.
  for (const [file, tag, head, sub] of [
    ['vibe-flyer-small-4up.pdf', 'Early bird<b>€65</b>until 3 January', 'Early bird €65', 'until 3 January, €75 from 4 January'],
    ['vibe-flyer-small-4up-75.pdf', 'Ticket<b>€75</b>per person', '€75 per person', ''],
  ]) {
    const front = [F.front[0], F.front[1], F.front[2].replace(/Early bird<b>.*?January/, tag)];
    const back = ['a5 back mini', F.back[1], F.back[2].replace(/<\/h3><p>.*?<\/p>/g, '</h3>').replace(' Advance booking is essential!', '').replace(/ with (Natasha|Alina)/g, '<br>with $1')
      .replace(/<h2>Early bird €65<\/h2><p class="p">.*?<\/p>/, `<h2>${head}</h2>${sub && `<p class="p">${sub}</p>`}`)];
    save(file, await fourUp(await twoSided([front, back], 'flyer'), 'Yoga & Art Therapy Workshop, four small flyers on A4'));
  }
  fs.unlinkSync(tmp);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
