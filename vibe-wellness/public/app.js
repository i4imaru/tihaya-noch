{
const $ = id => document.getElementById(id);
const ev = JSON.parse($('event').textContent);
const euro = cents => '€' + (cents % 100 ? (cents / 100).toFixed(2) : cents / 100);
const SAVED = 'vibe-booking';
const store = {
  get() { try { return localStorage.getItem(SAVED); } catch { return null; } },
  set(v) { try { v ? localStorage.setItem(SAVED, v) : localStorage.removeItem(SAVED); } catch { /* private mode */ } },
};
async function api(path, body) {
  const r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {});
  const data = await r.json().catch(() => ({ error: 'server' }));
  return r.ok ? data : { error: 'server', ...data };
}
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

/* Depth: sheets slide apart while the page scrolls and follow the mouse a little */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const hero = $('hero'), acts = [...document.querySelectorAll('.acts li')];
  let queued = false;
  const move = () => {
    queued = false;
    if (scrollY < hero.offsetHeight) hero.style.setProperty('--s', scrollY.toFixed(0));
    for (const a of acts) {
      const r = a.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) a.style.setProperty('--p', Math.max(-1, Math.min(1, (r.top + 180 - innerHeight / 2) / innerHeight * 2)).toFixed(3));
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
  addEventListener('scroll', queue, { passive: true });
  if (matchMedia('(hover: hover)').matches) hero.addEventListener('pointermove', e => hero.style.setProperty('--mx', (.5 - e.clientX / innerWidth).toFixed(3)));
  move();
}

/* Price and availability */
const few = ev.left !== null && ev.left > 0 && ev.left <= 5 ? `, ${ev.left} ${ev.left === 1 ? 'place' : 'places'} left` : '';
if (ev.early && ev.state === 'open') {
  $('early-price').textContent = euro(ev.price);
  $('early-full').textContent = euro(ev.full);
  $('early-note').textContent = `per person until ${ev.early.until}${few}. ${euro(ev.full)} from ${ev.early.fullFrom}.`;
  $('tag').textContent = `Early bird ${euro(ev.price)} until ${ev.early.until}. The price goes up to ${euro(ev.full)} on ${ev.early.fullFrom}.`;
  $('early').hidden = $('tag').hidden = false;
} else if (ev.price) {
  $('price').append(euro(ev.price), el('small', { textContent: 'per person' + few }));
  $('price').hidden = false;
}
for (let n = 2; n <= ev.maxSeats; n++) $('seats').append(el('option', { value: n, textContent: `${n} people, ${euro(ev.price * n)}` }));
if (ev.maxSeats < 2) $('seats-row').hidden = true;

const CLOSED = {
  soon: ['Booking opens soon', 'Please check back shortly to reserve your place.'],
  full: ['All places are taken', 'Thank you for your interest! We look forward to seeing you at our next event.'],
  over: ['This event has taken place', 'Thank you to everyone who joined us!'],
};
function showForm() {
  $('pay').hidden = true;
  const c = CLOSED[ev.state];
  $('form').hidden = Boolean(c);
  $('closed').hidden = !c;
  if (c) { $('closed').replaceChildren(el('h3', { textContent: c[0] }), el('p', { textContent: c[1] })); $('cta').textContent = c[0]; }
}

/* Payment step */
function showBooking(b, focus) {
  const pay = $('pay'), places = b.seats === 1 ? '1 place' : b.seats + ' places';
  const again = el('button', { type: 'button', className: 'link', textContent: 'Make another booking', onclick() { store.set(null); $('form').reset(); showForm(); } });
  const copy = el('button', { type: 'button', className: 'btn plain', textContent: 'Copy code', async onclick() {
    try { await navigator.clipboard.writeText(b.code); copy.textContent = 'Copied'; } catch { getSelection().selectAllChildren(code); copy.textContent = 'Selected'; }
    setTimeout(() => { copy.textContent = 'Copy code'; }, 2500);
  } });
  const code = el('strong', { textContent: b.code });
  const ticket = el('div', { className: 'code' }, code);
  $('form').hidden = $('closed').hidden = true;
  pay.hidden = false;

  if (b.status === 'paid') {
    pay.replaceChildren(el('h3', { textContent: `See you there, ${b.name}!` }), el('p', { textContent: `Your payment has arrived and ${places} ${b.seats === 1 ? 'is' : 'are'} confirmed. Saturday, 9th January 2027, 11:00 AM at Fresha Healthy Cuisine, The Old Port, Limassol.` }), ticket, again);
  } else if (b.status === 'cancelled') {
    pay.replaceChildren(el('h3', { textContent: 'This booking was cancelled' }), el('p', { textContent: `Booking ${b.code} is no longer active.` }), again);
  } else if (b.status === 'claimed') {
    pay.replaceChildren(el('h3', { textContent: `Thank you, ${b.name}!` }), el('p', { textContent: `We’ll check that your payment of ${euro(b.amount)} has arrived, then confirm ${places}. Open this page again on this device to see the status. Your booking code:` }), ticket,
      el('a', { className: 'btn plain', href: b.link, target: '_blank', rel: 'noopener', textContent: 'Open Revolut again' }), again);
  } else {
    ticket.append(copy);
    const step = t => el('li', { textContent: t });
    const done = el('button', { type: 'button', className: 'btn plain', textContent: 'I’ve paid', async onclick() {
      done.disabled = true;
      const r = await api('claim', { key: b.key }).catch(() => ({ error: 'server' }));
      done.disabled = false;
      if (r.error) { problem.hidden = false; return; }
      showBooking(r, true);
    } });
    const problem = el('p', { className: 'err', role: 'alert', hidden: true, textContent: 'We couldn’t save that. Check your connection and press “I’ve paid” again.' });
    pay.replaceChildren(
      el('h3', { textContent: `One step left: pay ${euro(b.amount)}` }),
      ...(b.amount < ev.full * b.seats ? [el('p', { className: 'saving', textContent: `Early bird price, instead of ${euro(ev.full * b.seats)}` })] : []),
      el('p', { textContent: `${b.name}, this is your booking code for ${places}. It tells us the payment is yours.` }), ticket,
      el('ol', {}, step('Copy the code.'), step(`Open Revolut and pay ${euro(b.amount)}.`), step('Paste the code into the payment note. If there’s no note field, just pay: we’ll find your payment by name.'), step('Come back here and press “I’ve paid”.')),
      el('a', { className: 'btn', href: b.link, target: '_blank', rel: 'noopener', textContent: `Pay ${euro(b.amount)} with Revolut` }), done, problem,
      el('p', { className: 'fine', textContent: 'Your place is confirmed once we see your payment.' }), again);
  }
  if (focus) { pay.focus({ preventScroll: true }); $('card').scrollIntoView({ block: 'start' }); }
}

const ERRORS = {
  name: 'Please enter your full name.', email: 'Please check your email address.', phone: 'Please check your phone number.', seats: 'Please choose the number of places.',
  full: 'Sorry, the last places have just been taken.', soon: 'Booking isn’t open yet.', over: 'This event has already taken place.',
  price_changed: 'The price has just changed. Please refresh the page to see the new one.',
  slow_down: 'Too many attempts. Please wait a minute and try again.',
};
$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target)), fields = ['name', 'email', 'phone', 'seats'];
  const fail = (msg, field) => {
    for (const x of fields) $(x).setAttribute('aria-invalid', x === field);
    $('err').textContent = msg; $('err').hidden = false;
    if (field) $(field).focus();
  };
  if (f.name.trim().length < 2) return fail(ERRORS.name, 'name');
  if (!$('email').value || !$('email').checkValidity()) return fail(ERRORS.email, 'email');
  if (f.phone.replace(/\D/g, '').length < 7) return fail(ERRORS.phone, 'phone');
  $('submit').disabled = true;
  const b = await api('book', { ...f, seats: Number(f.seats), price: ev.price }).catch(() => ({ error: 'offline' }));
  $('submit').disabled = false;
  if (b.error) return fail(b.error === 'few_left' ? `Only ${b.left} ${b.left === 1 ? 'place is' : 'places are'} left. Please choose fewer.` : ERRORS[b.field] || ERRORS[b.error] || 'We couldn’t save your booking. Please try again in a moment.', b.field);
  $('err').hidden = true;
  for (const x of fields) $(x).removeAttribute('aria-invalid');
  store.set(b.key);
  showBooking(b, true);
});

/* Refund policy */
const policy = $('policy');
for (const b of document.querySelectorAll('.info')) b.addEventListener('click', () => policy.showModal());
policy.addEventListener('click', e => { if (e.target === policy) policy.close(); });

showForm();
const saved = store.get();
if (saved) api('booking?key=' + encodeURIComponent(saved)).then(b => { if (b.key) showBooking(b); else if (b.error === 'not_found') store.set(null); }).catch(() => {});
}
