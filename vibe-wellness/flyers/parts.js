// The website's own drawings, cut into pieces for the flyers and the reel.
const fs = require('fs'), path = require('path');
const web = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');

const frond = web.match(/<g id="frond">.*?<\/g>/s)[0];
const layer = [...web.matchAll(/<div class="sheet"[^>]*><svg[^>]*>(.*?)<\/svg><\/div>/gs)].map(m => m[1]);
if (layer.length !== 15) throw new Error('The hero on the site has changed: ' + layer.length + ' layers');
const [ring, sun, , , hills, town, w1, sail, w2, boat, w3, w4, beach] = layer;
const cloud = layer[2].match(/<path.*?\/>/)[0], gull = layer[3].match(/<path.*?\/>/)[0];
const acts = [...web.matchAll(/<li>(<svg viewBox="0 0 400 400".*?<\/svg>)<time>(.*?)<\/time><h3>(.*?)<\/h3><p>(.*?)<\/p>/gs)];
const gifts = [...web.matchAll(/<li style="[^"]*">(<svg viewBox="0 0 120 120".*?<\/svg>)<span>(.*?)<\/span>/gs)];
const bird = web.match(/<div class="stub"><svg[^>]*>(.*?)<\/svg>/s)[1];

const at = (x, y, s, body, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${body}</g>`;
const leaf = (x, y, r, s, c) => at(x, y, s, `<g class="cut" style="color:${c}"><use href="#frond"/></g>`, r);
const scallop = (y, w, h, c) => `<path class="cut edge" fill="${c}" d="M-900,${y}${`q${w / 2},${-h} ${w},0`.repeat(Math.ceil(3600 / w))}V3000H-900z"/>`;
const birds = (x, y) => `<g class="cut" fill="#fff">${at(x, y, .7, gull)}${at(x + 92, y + 42, .45, gull)}</g>`;
const art = (box, body) => `<svg class="art" viewBox="${box}" preserveAspectRatio="xMidYMid slice"><defs>${frond}</defs>${body}</svg><div class="grain"></div>`;
const scene = (dx, dy, clouds, leaves) => ring + `<g transform="translate(${dx},${dy})">${sun}</g>` + `<g class="cut" fill="#fff">${clouds}</g>` + hills + town + w1 + sail + w2 + boat + w3 + w4 + beach + leaves + scallop(888, 180, 52, '#0b4552');

const title = '<h1><span>Yoga &amp;</span><span>Art Therapy</span><span>Workshop</span></h1>';
const mood = '<p class="mood">Reconnect • Relax • Create • Connect</p>';
const brand = '<p class="brand">Vibe Wellness Events presents</p>';
const when = '<h2>Saturday, 9th January</h2><p>11:00 AM – 4:00 PM<br>Fresha Healthy Cuisine,<br>The Old Port, Limassol</p>';

module.exports = { frond, ring, sun, hills, town, w1, sail, w2, boat, w3, w4, beach, cloud, gull, acts, gifts, bird, at, leaf, scallop, birds, art, scene, title, mood, brand, when };
