// Vibe Wellness: event page, bookings and the organiser's list.
//   GET  /                     the page, with price and availability filled in
//   POST /api/book             new booking → { key, code, amount, … }
//   GET  /api/booking?key=     the guest's own booking (key is a private UUID)
//   POST /api/claim            the guest says "I've paid"
//   GET  /api/admin/bookings   all bookings            (Authorization: Bearer ADMIN_TOKEN)
//   POST /api/admin/status     { key, status }         (same)

const STARTS = Date.parse('2027-01-09T11:00:00+02:00');
const STATUSES = ['pending', 'claimed', 'paid', 'cancelled'];
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
});
const text = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

function settings(env) {
  let link = '';
  try {
    const u = new URL(String(env.REVOLUT_LINK || '').trim());
    if (u.protocol === 'https:' && /(^|\.)revolut\.(me|com)$/.test(u.hostname)) link = u.href;
  } catch { /* not set yet */ }
  const cents = v => Math.max(0, Math.round(Number(String(v || '').replace(',', '.')) * 100) || 0);
  const full = cents(env.PRICE_EUR), earlyPrice = cents(env.EARLY_PRICE_EUR);
  // The early bird ticket is sold through the end of EARLY_UNTIL, Cyprus winter time.
  const until = Date.parse(`${String(env.EARLY_UNTIL || '').trim()}T23:59:59.999+02:00`);
  const early = earlyPrice > 0 && earlyPrice < full && Date.now() <= until;
  const day = t => new Date(t).toLocaleDateString('en-GB', { timeZone: 'Asia/Nicosia', day: 'numeric', month: 'long' });
  return {
    link,
    price: early ? earlyPrice : full,
    full,
    early: early ? { until: day(until), fullFrom: day(until + 1000) } : null,
    capacity: Math.max(0, parseInt(env.CAPACITY, 10) || 0),
    maxSeats: Math.min(20, Math.max(1, parseInt(env.MAX_SEATS, 10) || 1)),
  };
}

let ready = false;
async function database(env) {
  if (!ready) {
    await env.DB.batch([
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS bookings (
        key TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
        payer TEXT NOT NULL, -- same as name; older bookings may hold another payer
        seats INTEGER NOT NULL, amount INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'pending',
        created INTEGER NOT NULL, claimed INTEGER, paid INTEGER)`),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS bookings_created ON bookings (created)'),
    ]);
    ready = true;
  }
  return env.DB;
}

async function availability(env) {
  const s = settings(env);
  let left = null;
  if (s.capacity) {
    const db = await database(env);
    const r = await db.prepare("SELECT COALESCE(SUM(seats), 0) AS n FROM bookings WHERE status != 'cancelled'").first();
    left = Math.max(0, s.capacity - r.n);
  }
  const state = Date.now() > STARTS ? 'over' : !s.link || !s.price ? 'soon' : left === 0 ? 'full' : 'open';
  return { state, price: s.price, full: s.full, early: s.early, left, maxSeats: left === null ? s.maxSeats : Math.min(s.maxSeats, left) };
}

async function page(request, env, url) {
  const [asset, event] = await Promise.all([env.ASSETS.fetch(new URL('/', url)), availability(env)]);
  const html = (await asset.text())
    .replaceAll('__ORIGIN__', url.origin)
    .replace('"__EVENT__"', JSON.stringify(event));
  return new Response(request.method === 'HEAD' ? null : html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-cache',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'content-security-policy': "frame-ancestors 'none'",
    },
  });
}

const newCode = () => 'VIBE-' + Array.from(crypto.getRandomValues(new Uint32Array(4)), n => LETTERS[n % LETTERS.length]).join('');

const forGuest = (b, env) => ({
  key: b.key, code: b.code, name: b.name, email: b.email, seats: b.seats, amount: b.amount, status: b.status, link: settings(env).link,
});

async function book(request, env, body) {
  if (body.website) return json({ error: 'invalid' }, 400); // hidden field, only bots fill it in
  if (env.LIMIT) {
    const { success } = await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'local' });
    if (!success) return json({ error: 'slow_down' }, 429);
  }
  const name = text(body.name, 80), email = text(body.email, 120).toLowerCase(), phone = text(body.phone, 30);
  const seats = Number(body.seats);
  if (name.length < 2) return json({ error: 'invalid', field: 'name' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: 'invalid', field: 'email' }, 400);
  if (phone.replace(/\D/g, '').length < 7) return json({ error: 'invalid', field: 'phone' }, 400);

  const s = settings(env), now = await availability(env);
  if (now.state !== 'open') return json({ error: now.state }, 409);
  // The page was opened before the early bird ended: never charge more than the guest saw.
  if (body.price !== undefined && body.price !== s.price) return json({ error: 'price_changed' }, 409);
  if (!Number.isInteger(seats) || seats < 1 || seats > s.maxSeats) return json({ error: 'invalid', field: 'seats' }, 400);

  const db = await database(env), key = crypto.randomUUID(), amount = s.price * seats;
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = newCode();
    // The seat check is part of the insert, so two people can't take the last place at once.
    const r = await db.prepare(`INSERT INTO bookings (key, code, name, email, phone, payer, seats, amount, created)
      SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9
      WHERE NOT EXISTS (SELECT 1 FROM bookings WHERE code = ?2)
        AND (?10 = 0 OR (SELECT COALESCE(SUM(seats), 0) FROM bookings WHERE status != 'cancelled') + ?7 <= ?10)`)
      .bind(key, code, name, email, phone, name, seats, amount, Date.now(), s.capacity).run();
    if (r.meta.changes) return json(forGuest({ key, code, name, email, seats, amount, status: 'pending' }, env), 201);
    const { left } = await availability(env);
    if (left !== null && left < seats) return json({ error: left ? 'few_left' : 'full', left }, 409);
  }
  return json({ error: 'try_again' }, 503);
}

function isAdmin(request, env) {
  const token = String(env.ADMIN_TOKEN || '').trim();
  const given = (request.headers.get('authorization') || '').replace(/^Bearer /, '').trim();
  if (token.length < 12 || given.length !== token.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) diff |= token.charCodeAt(i) ^ given.charCodeAt(i);
  return diff === 0;
}

async function api(request, env, url) {
  const route = `${request.method} ${url.pathname.slice(5)}`;
  let body = {};
  if (request.method === 'POST') {
    const raw = await request.text();
    try { body = raw.length < 5000 ? JSON.parse(raw) : null; } catch { body = null; }
    if (!body || typeof body !== 'object') return json({ error: 'invalid' }, 400);
  }

  if (route === 'POST book') return book(request, env, body);

  if (route === 'GET booking' || route === 'POST claim') {
    const db = await database(env), key = text(body.key ?? url.searchParams.get('key'), 40);
    if (route === 'POST claim') {
      await db.prepare("UPDATE bookings SET status = 'claimed', claimed = ? WHERE key = ? AND status = 'pending'").bind(Date.now(), key).run();
    } else {
      // An unpaid booking made at the full price gets the early bird price too. The amount never goes up.
      const { price } = settings(env);
      if (price) await db.prepare("UPDATE bookings SET amount = ?1 * seats WHERE key = ?2 AND status = 'pending' AND amount > ?1 * seats").bind(price, key).run();
    }
    const b = await db.prepare('SELECT * FROM bookings WHERE key = ?').bind(key).first();
    return b ? json(forGuest(b, env)) : json({ error: 'not_found' }, 404);
  }

  if (url.pathname.startsWith('/api/admin/')) {
    if (!isAdmin(request, env)) {
      return json({ error: String(env.ADMIN_TOKEN || '').trim().length < 12 ? 'not_set' : 'forbidden' }, 403);
    }
    const db = await database(env);
    if (route === 'GET admin/bookings') {
      const { results } = await db.prepare('SELECT * FROM bookings ORDER BY created DESC LIMIT 2000').all();
      const s = settings(env);
      return json({ bookings: results, capacity: s.capacity, ready: Boolean(s.link && s.price) });
    }
    if (route === 'POST admin/status') {
      if (!STATUSES.includes(body.status)) return json({ error: 'invalid' }, 400);
      const r = await db.prepare('UPDATE bookings SET status = ?1, paid = CASE WHEN ?1 = \'paid\' THEN ?2 ELSE NULL END WHERE key = ?3')
        .bind(body.status, Date.now(), text(body.key, 40)).run();
      return r.meta.changes ? json({ ok: true }) : json({ error: 'not_found' }, 404);
    }
  }
  return json({ error: 'not_found' }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith('/api/')) return await api(request, env, url);
      if (url.pathname === '/') return await page(request, env, url);
      return env.ASSETS.fetch(request);
    } catch (e) {
      console.error(e);
      return url.pathname.startsWith('/api/') ? json({ error: 'server' }, 500) : new Response('Something went wrong. Please try again in a minute.', { status: 500 });
    }
  },
};
