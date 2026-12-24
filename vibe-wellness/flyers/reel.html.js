// The reel as one page: window.render(t) draws the picture for second t. Used by reel.js.
const { sun, ring, hills, town, w1, sail, w2, boat, w3, w4, beach, cloud, acts, gifts, bird, frond, at, leaf, scallop, birds } = require('./parts');

const g = (cls, body, attr = '') => `<g class="${cls}" ${attr}>${body}</g>`;
const lf = (x, y, r, s, c) => `<g transform="translate(${x},${y}) scale(${s})"><g class="lf" data-r="${r}"><g class="cut" style="color:${c}"><use href="#frond"/></g></g></g>`;
// the harbour: [drawing, order in which the sheet arrives, sway]
const harbour = [
  [ring, 0, 0], [`<g transform="translate(370,84)">${sun}</g>`, 1.5, 0],
  [`<g class="cut" fill="#fff">${at(1195, 440, 1.1, cloud)}${at(625, 440, 1.2, cloud)}</g>`, 3.2, 22], [hills, .6, 0], [town, 2, 0],
  [w1, 1.2, 9], [sail, 3, 26], [w2, 1.7, -12], [boat, 3.6, -12], [w3, 2.2, 13], [w4, 2.7, -12], [beach, 3.2, 0],
  [lf(580, 960, -10, .95, '#1f6547') + lf(670, 975, 14, .72, '#f0583c') + lf(1640, 960, 8, 1.05, '#1f6547') + lf(1555, 975, -14, .62, '#2f7f57'), 4, 0],
  [scallop(888, 180, 52, '#0b4552'), 3.4, 10],
  [`<g transform="translate(0,-10)">${birds(1440, -96)}</g>`, 4.4, 40],
];
const sea = `<svg class="full" viewBox="560 -380 1100 1956">${harbour.map(([b, o, s]) => g('sheet', b, `data-o="${o}" data-s="${s}"`)).join('')}</svg>`;
const edge = (c, w, h) => `<svg class="lip" viewBox="0 0 1080 120">${`<path class="cut" fill="${c}" d="M-${w},62${`q${w / 2},${-h} ${w},0`.repeat(Math.ceil(1080 / w) + 2)}V130H-${w}z"/>`}</svg>`;
const leaves = (a, b, c, d) => `<svg class="full" viewBox="0 0 1080 1920">${lf(40, 1960, -8, 1.7, a)}${lf(230, 1980, 12, 1.15, b)}${lf(1050, 1960, 8, 1.8, c)}${lf(860, 1980, -12, 1.2, d)}</svg>`;
const icon = (i, x, y, s, r) => `<div class="pop ic" data-d="${1 + (x > 500 ? .16 : 0)}" data-r="${r}" style="left:${x}px;top:${y}px;width:${s}px">${gifts[i][1]}</div>`;
const part = (i, ink, small, extra) => `<div class="pop win" data-d=".28" data-r="-16">${acts[i][1]}</div>${extra}
  <div class="words ${ink}"><p class="pop time" data-d=".55">${acts[i][2]}</p><h2 class="pop" data-d=".64">${acts[i][3].replace(/ with .*/, '')}</h2><p class="pop small" data-d=".74">${small}</p></div>`;

const scenes = [
  ['s1', '#ffd0a6', '', `${sea}<div class="top"><h1><span class="pop" data-d="-.15">Yoga &amp;</span><span class="pop" data-d=".12">Art Therapy</span><span class="pop" data-d=".34">Workshop</span></h1><p class="pop mood" data-d=".9">Reconnect • Relax • Create • Connect</p></div><div class="foot"><h2 class="pop" data-d="1.7">Saturday, 9th January</h2><p class="pop" data-d="1.85">The Old Port, Limassol</p></div>`],
  ['s2', '#15767d', edge('#15767d', 180, 90), leaves('#0b4552', '#ffb22c', '#0b4552', '#f0583c') + part(0, 'white', 'with Natasha', '')],
  ['s3', '#ffb22c', edge('#ffb22c', 270, 100), leaves('#2f7f57', '#f0583c', '#1f6547', '#fff') + part(1, '', 'Organic, vegan and<br>gluten-free buffet, herbal tea', icon(4, 90, 850, 200, -10) + icon(5, 780, 270, 200, 9))],
  ['s4', '#c7371d', edge('#c7371d', 180, 90), leaves('#0b4552', '#ffb22c', '#15767d', '#ffd0a6') + part(2, 'white', 'with Alina<br>Take your very own canvas home', icon(1, 80, 850, 210, -12))],
  ['s5', '#ffb22c', edge('#ffb22c', 216, 100), `<svg class="full" viewBox="0 0 1080 1920"><g class="disc"><circle class="cut" cx="640" cy="760" r="300" fill="#f0583c"/><circle class="cut" cx="640" cy="760" r="234" fill="#ffe3c6"/></g>${lf(20, 1170, -6, 1.3, '#1f6547')}${lf(150, 1190, 14, .85, '#fff')}${lf(1060, 1170, 10, 1.4, '#1f6547')}${lf(930, 1190, -8, 1, '#f0583c')}<g class="fly"><g transform="translate(140,560) scale(4.9)">${bird}</g></g>${scallop(1130, 180, 60, '#0b4552')}</svg>
    <div class="top"><h1 class="one"><span class="pop" data-d=".3">Early bird</span></h1></div><div class="money white"><b class="pop" data-d=".75" data-r="-10">€65</b><p class="pop" data-d=".95">until 3 January</p><p class="pop" data-d="1.05">€75 from 4 January</p></div>`],
  ['s6', '#ffd0a6', edge('#ffd0a6', 270, 90), `${sea}<div class="top"><h1><span>Yoga &amp;</span><span>Art Therapy</span><span>Workshop</span></h1><p class="mood">Reconnect • Relax • Create • Connect</p></div><div class="foot"><h2 class="pop" data-d=".45">Saturday, 9th January</h2><p class="pop" data-d=".6">11:00 AM – 4:00 PM</p><p class="pop" data-d=".7">Fresha Healthy Cuisine,<br>The Old Port, Limassol</p></div><div class="pop cta" data-d="1.2" data-r="12">Book your place<b>Link in bio</b></div>`],
];

module.exports = `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="flyers.css"><style>
body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#ffd0a6}
.scene{position:absolute;inset:0}.full{position:absolute;inset:0;width:100%;height:100%}
.lip{position:absolute;left:0;bottom:calc(100% - 60px);width:1080px;height:120px;overflow:visible}
.scene>.clip{position:absolute;inset:0;overflow:hidden}
.top{position:absolute;left:80px;top:215px}h1{font-size:138px}h1 span,.pop{transform-origin:0 60%}.one{font-size:178px}
.mood{font-size:42px;font-weight:600;margin-top:24px}
.foot{position:absolute;left:80px;top:1284px;color:#fff}.foot h2{font-size:78px;margin-bottom:14px;white-space:nowrap}.foot p{font-size:42px;line-height:1.36}
.cta{position:absolute;left:626px;top:1402px;background:var(--sun);border-radius:20px 28px 18px 26px;padding:20px 32px 24px;font-weight:700;font-size:34px;line-height:1.25;white-space:nowrap}.cta b{display:block;font:400 56px/1.1 "Young Serif",serif}
.win{position:absolute;left:190px;top:240px;width:700px;transform-origin:50% 50%}.win svg{display:block;width:100%;overflow:visible}
.ic{position:absolute;transform-origin:50% 60%}.ic svg{display:block;width:100%;overflow:visible}
.words{position:absolute;left:80px;right:80px;top:1040px;text-align:center}.words .pop{transform-origin:50% 60%}
.time{font-size:46px;font-weight:700;margin-bottom:12px}.words h2{font-size:104px}.small{font-size:46px;font-weight:600;line-height:1.32;margin-top:20px}
.money{position:absolute;left:80px;top:1180px}.money b{display:block;font:400 230px/.86 "Young Serif",serif;color:var(--sun);margin-bottom:34px}.money p{font-size:50px;font-weight:700;line-height:1.3}
#grain{position:absolute;inset:0;background:url(../public/grain.png);background-size:195px}
</style><body><svg width="0" height="0" style="position:absolute"><defs>${frond}</defs></svg>
${scenes.map(([id, c, lip, body]) => `<div class="scene" id="${id}">${lip}<div class="clip" style="background:${c}">${body}</div></div>`).join('\n')}<div id="grain"></div>
<script>
{
const START = [0, 4.8, 7.2, 9.6, 12, 14.4], TURN = .75, sin = Math.sin, $ = (q, r = document) => [...r.querySelectorAll(q)];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const out = x => 1 - (1 - cl(x)) ** 4, io = x => { x = cl(x); return x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; };
const back = x => { x = cl(x) - 1; return 1 + 2.3 * x ** 3 + 1.3 * x ** 2; };
const S = $('.scene').map((el, i) => ({ el, i, start: START[i], pops: $('.pop', el), sheets: $('.sheet', el), lf: $('.lf', el), spin: $('.spin', el), rock: $('.rock', el), breathe: $('.breathe', el), paint: $('.paint', el), rings: $('.win .ring', el), wing: $('.wing', el), fly: $('.fly', el), disc: $('.disc', el), brush: $('.win .leaf', el), lip: $('.lip path', el) }));
window.render = t => {
  for (const s of S) {
    const next = START[s.i + 1] ?? 99, begin = s.i ? s.start - TURN / 2 : 0, u = t - begin;
    const on = t >= begin && t <= next + TURN / 2 + .02;
    s.el.style.display = on ? '' : 'none';
    if (!on) continue;
    // a new paper sheet slides up over the old scene, the old one gives way a little
    const enter = s.i ? io(u / TURN) : 1, leave = io((t - next + TURN / 2) / TURN);
    s.el.style.transform = 'translateY(' + ((1 - enter) * 1990 - leave * 260) + 'px)';
    for (const p of s.lip) p.setAttribute('transform', 'translate(' + sin(t * 2.4) * 26 + ',0)');
    for (const p of s.pops) {
      const k = (u - Number(p.dataset.d) - (s.i ? .1 : 0)) / .55, b = back(k), r = Number(p.dataset.r || 5);
      p.style.opacity = k > 0 ? 1 : 0;
      p.style.display = p.tagName === 'SPAN' ? 'block' : '';
      p.style.transform = 'translateY(' + (1 - b) * 70 + 'px) rotate(' + ((1 - b) * r + (p.className.includes('ic') || p.className.includes('cta') ? sin(t * 2.2 + r) * 2.4 : 0)) + 'deg) scale(' + (.55 + .45 * b) + ')';
    }
    for (const p of s.sheets) {
      const a = s.i ? 1 : back((t + .62 - Number(p.dataset.o) * .3) / .95), sw = Number(p.dataset.s);
      p.style.opacity = sw === 40 && !s.i ? cl((t - 1.1) * 3) : 1; // gulls appear once the sky is clear
      p.setAttribute('transform', 'translate(' + sin(t * 1.25 + sw) * sw + ',' + (1 - a) * 980 + ')');
    }
    s.lf.forEach((p, i) => { const a = s.sheets.length ? 1 : back((u - .3 - i * .08) / .7); p.setAttribute('transform', 'rotate(' + (Number(p.dataset.r) + sin(t * 1.9 + i * 1.7) * 4) + ') scale(' + Math.max(.01, a) + ')'); });
    for (const p of s.spin) p.setAttribute('transform', 'rotate(' + t * 9 + ')');
    s.rock.forEach((p, i) => p.setAttribute('transform', 'rotate(' + sin(t * 1.8 + i * 2) * 3 + ') translate(0,' + sin(t * 1.8 + i + 1) * 4 + ')'));
    for (const p of s.breathe) { const k = (sin(t * 1.7) + 1) / 2; p.setAttribute('transform', 'scale(' + (1 + .02 * k) + ',' + (1 + .03 * k) + ')'); }
    s.paint.forEach((p, i) => { p.style.strokeDasharray = 1; p.style.strokeDashoffset = s.i ? 0 : 1 - io((t - 1.5 - i * .6) / .7); });
    // the round window opens ring by ring
    s.rings.forEach((p, i) => { const a = back((u - .45 - i * .15) / .6); p.style.transform = 'none'; p.setAttribute('transform', 'translate(200,200) scale(' + Math.max(.01, a) + ') rotate(' + ((1 - a) * -30 + (i < 2 ? sin(t * 1.3 + i * 2) * 3 : sin(t * 1.6) * 1.5)) + ') translate(-200,-200)'); });
    s.brush.forEach((p, i) => p.setAttribute('transform', 'rotate(' + sin(t * 3 + i) * 4 + ')'));
    for (const p of s.disc) { const a = back((u - .3) / .7); p.setAttribute('transform', 'translate(640,760) scale(' + Math.max(.01, a) + ') translate(-640,-760)'); }
    for (const p of s.fly) { const a = out((u - .35) / .9); p.setAttribute('transform', 'translate(' + (1 - a) * -900 + ',' + ((1 - a) * -420 + sin(t * 3) * 3) + ') rotate(' + (1 - a) * -14 + ')'); }
    for (const p of s.wing) { const air = 1 - cl((u - 1.15) / .2), wave = u > 1.7 ? Math.max(0, sin((u - 1.7) * 9)) * cl((2.5 - u) * 3) : 0; p.setAttribute('transform', 'rotate(' + (air * (sin(t * 26) * 24 - 14) - wave * 22) + ')'); }
  }
};
render(0);
}
</script>`;
