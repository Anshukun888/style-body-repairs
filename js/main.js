{
const $ = id => document.getElementById(id), root = document.documentElement, clamp = v => Math.min(1, Math.max(0, v));

/* menu */
const menu = $('menu'), mb = $('mb'), shut = () => { menu.classList.remove('on'); mb.setAttribute('aria-expanded', 'false'); mb.textContent = 'Menu'; };
mb.onclick = () => { const on = menu.classList.toggle('on'); mb.setAttribute('aria-expanded', on); mb.textContent = on ? 'Close' : 'Menu'; };
menu.onclick = e => { if (e.target.closest('a')) shut(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('on')) { shut(); mb.focus(); } });
const links = [...menu.querySelectorAll('a')], secs = links.map(a => $(a.hash.slice(1)));

/* hero: scroll position drives the captions here and the car pictures */
const track = $('track'), head = $('head'), facts = $('facts'), rail = $('rail'), steps = [...$('steps').children], ticks = [...rail.children];
const progress = () => { const r = track.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight * 1.9)); };
const from = [.13, .27, .46, .59, .80];
const svc = $('svc'), rows = [...svc.children];
/* services: point at or tap a name to open it and change the picture */
const openSvc = i => { if (rows[i].classList.contains('on')) return; rows.forEach((x, k) => { x.classList.toggle('on', k === i); x.querySelector('button').setAttribute('aria-expanded', k === i); });
  const shot = [...$('frame').children], old = shot.find(m => m.classList.contains('on')); shot.forEach(m => m.classList.remove('was')); old.classList.replace('on', 'was'); shot[i].classList.add('on'); };
rows.forEach((x, i) => { const b = x.querySelector('button'); let wait; b.onclick = () => openSvc(i); if (matchMedia('(hover:hover) and (min-width:901px)').matches) { b.onmouseenter = () => { wait = setTimeout(() => openSvc(i), 90); }; b.onmouseleave = () => clearTimeout(wait); } });
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let due = 0, now = -2;
const paint = () => {
  due = 0;
  if (root.classList.contains('live')) {
    const p = progress(), o = clamp(1 - p / .09);
    for (const el of [head, facts]) { el.style.opacity = o; el.style.transform = `translateY(${(o - 1) * 40}px)`; el.style.visibility = o ? '' : 'hidden'; }
    let i = -1; from.forEach((a, k) => { if (p >= a) i = k; });
    if (i !== now) { now = i; steps.forEach((s, k) => s.classList.toggle('on', k === i)); ticks.forEach((t, k) => t.classList.toggle('on', k <= i)); rail.classList.toggle('on', i >= 0); }
  } else for (const el of [head, facts]) el.removeAttribute('style');
  let cur = 0; secs.forEach((s, k) => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = k; });
  links.forEach((a, k) => k === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
const ask = () => { due ||= requestAnimationFrame(paint); };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); paint();

if (root.classList.contains('live')) {
  const still = () => { root.classList.remove('live'); $('stage').classList.remove('ready'); paint(); };
  /* one picture of the booth, plus a smaller picture of the car for each stage of the repair. p = stage, from hero.py */
  const cv = $('view'), g = cv.getContext('2d'), P = [0, .29, .32, .35, .38, .41, .45, .49, .52, .57, .615, .64, .665, .69, .715, .75, .785, .82, .88];
  const SET = { d: { w: 1920, h: 1080, box: [.23, .55, .77, 1], at: [.495, .767], car: [.5, .325], fit: [.84, .52] }, m: { w: 900, h: 1560, box: [.12, .53, .86, .78], at: [.49, .63], car: [.63, .145], fit: [.9, .5] } };
  /* camera: how far in, and where the middle of the car sits on the screen. car = its size in the picture, fit = the most of the screen it may fill, so it is never cut off */
  const CAM = { d: [[0, 1, 0, 0], [.1, 1, 0, 0], [.24, 1.3, .5, .62], [.76, 1.3, .5, .62], [.92, 1.2, .5, .64], [1, 1.2, .5, .64]], m: [[0, 1, 0, 0], [.1, 1, 0, 0], [.24, 1.14, .5, .60], [.76, 1.14, .5, .60], [.92, 1.06, .5, .60], [1, 1.06, .5, .60]] };
  let key = '', plate, cars = [], shown = progress(), raf = 0, seen = true;
  const pic = src => new Promise((ok, no) => { const m = new Image(); m.onload = () => (m.decode ? m.decode().catch(() => {}) : Promise.resolve()).then(() => ok(m)); m.onerror = no; m.src = src; });
  const load = () => { const k = innerWidth > innerHeight ? 'd' : 'm'; if (k === key) return; key = k; plate = null; cars = [];
    pic(`assets/images/hero/booth-${k}.webp`).then(m => { if (key !== k) return; plate = m; draw(); $('stage').classList.add('ready');
      const list = [...P.keys()].slice(1).sort((a, b) => a % 3 - b % 3); let q = Promise.resolve();
      for (const i of list) q = q.then(() => key === k && pic(`assets/images/hero/booth-${k}-${i}.webp`).then(c => { cars[i] = c; draw(); }, () => {})); }, still); };
  const cam = p => { const c = CAM[key]; let i = 1; while (i < c.length - 1 && p > c[i][0]) i++; const a = c[i - 1], b = c[i], x = clamp((p - a[0]) / (b[0] - a[0])), t = x * x * (3 - 2 * x), W = cv.width, H = cv.height, S = SET[key], cover = Math.max(W / S.w, H / S.h);
    const most = Math.max(1, Math.min(S.fit[0] * W / (S.car[0] * S.w * cover), S.fit[1] * H / (S.car[1] * S.h * cover)));
    const spot = v => { const z = Math.min(v[1], most), w = S.w * cover * z, h = S.h * cover * z; let X = (W - w) / 2, Y = H - h; if (v[2]) { X = v[2] * W - S.at[0] * w; Y = v[3] * H - S.at[1] * h; } return [Math.min(0, Math.max(W - w, X)), Math.min(0, Math.max(H - h, Y)), w, h]; };
    const m = spot(a), n = spot(b); return m.map((v, k) => v + (n[k] - v) * t); };
  const draw = () => { if (!plate || !cv.width) return; const p = shown, [x, y, w, h] = cam(p), B = SET[key].box; g.globalAlpha = 1; g.imageSmoothingQuality = 'high'; g.drawImage(plate, x, y, w, h);
    const put = (i, a) => { if (!i || a <= 0) return; let k = i; while (k > 0 && !cars[k]) k--; if (!k) return; g.globalAlpha = a; g.drawImage(cars[k], x + B[0] * w, y + B[1] * h, (B[2] - B[0]) * w, (B[3] - B[1]) * h); };
    let i = 0; while (i < P.length - 1 && p >= P[i + 1]) i++; put(i, 1); if (i < P.length - 1) { const from = i ? P[i] : .26, t = clamp((p - from) / (P[i + 1] - from)); put(i + 1, t); } };
  const tick = () => { raf = 0; const want = progress(); shown += (want - shown) * .16; if (Math.abs(want - shown) < .0004) shown = want; else if (seen) raf = requestAnimationFrame(tick); draw(); };
  const wake = () => { if (seen) raf ||= requestAnimationFrame(tick); };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2), b = $('stage'); cv.width = b.clientWidth * d; cv.height = b.clientHeight * d; load(); draw(); }).observe($('stage'));
  new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe($('stage')); addEventListener('scroll', wake, { passive: true });
}

/* photo form */
const form = $('form'), pics = $('pics'), file = $('f-pics'), done = $('done'); let shots = [];
const say = (id, t) => { $('e-' + id).textContent = t; $('f-' + id)?.setAttribute('aria-invalid', !!t && id !== 'pics'); return !t; };
const show = () => pics.replaceChildren(...shots.map((s, i) => {
  const li = document.createElement('li'), im = new Image(), b = document.createElement('button');
  im.src = s.url; im.alt = 'Photo ' + (i + 1) + ': ' + s.file.name; b.type = 'button'; b.setAttribute('aria-label', 'Remove photo ' + (i + 1));
  b.onclick = () => { URL.revokeObjectURL(s.url); shots.splice(i, 1); say('pics', ''); show(); (pics.querySelectorAll('button')[Math.min(i, shots.length - 1)] || file).focus(); };
  li.append(im, b); return li;
}));
const add = list => {
  const ok = [...list].filter(f => f.type.startsWith('image/')), room = 6 - shots.length, bad = list.length - ok.length;
  ok.slice(0, room).forEach(f => shots.push({ file: f, url: URL.createObjectURL(f) }));
  say('pics', ok.length > room ? 'You can add up to 6 photos. The extra ones were left out.' : bad ? 'Only photos can be added here.' : ''); show();
};
file.onchange = () => { add(file.files); file.value = ''; };
const drop = $('drop'); for (const t of ['dragenter', 'dragover']) drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); });
for (const t of ['dragleave', 'drop']) drop.addEventListener(t, () => drop.classList.remove('over'));
drop.addEventListener('drop', e => { e.preventDefault(); add(e.dataTransfer.files); });
const checks = {
  name: v => v ? '' : 'Please add your name.',
  mobile: v => /^(\+?61|0)[2-478]\d{8}$/.test(v.replace(/[\s()-]/g, '')) ? '' : 'Please add an Australian phone number, like 0400 000 000.',
  email: v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Please add your email, like name@example.com.',
  make: v => v ? '' : 'Please choose your car’s make.',
  model: v => v ? '' : 'Please choose your car’s model.',
  year: v => v ? '' : 'Please choose the year.',
  damage: () => picked('damage') ? '' : 'Please tap at least one damaged area.',
  drive: () => picked('drive') ? '' : 'Please choose yes or no.',
  claim: () => picked('claim') ? '' : 'Please choose one.',
  what: v => v ? '' : 'Please tell us what happened.' };
const spotOf = { damage: 'f-spot0', drive: 'f-drive0', claim: 'f-claim0' }, val = k => $('f-' + k)?.value.trim();
for (const k in checks) for (const t of ['input', 'change']) ($('f-' + k) || $(spotOf[k]).closest('fieldset')).addEventListener(t, () => { done.hidden = true; if ($('e-' + k).textContent) say(k, checks[k](val(k))); });
/* Where quotes go. Leave SEND_TO empty and the form prepares a text message to the shop.
   Paste a form service address here (it must accept file uploads) and quotes with photos are sent straight to the shop's email. */
const SEND_TO = '';
function picked(n) { return  [...form.querySelectorAll(`[name=${n}]:checked`)].map(e => e.value).join(', '); }
const box = (title, text) => { done.replaceChildren(); const b = document.createElement('b'), p = document.createElement('p'); b.textContent = title; p.textContent = text; done.append(b, p); done.hidden = false; done.focus(); };
const send = async () => {
  const get = k => $('f-' + k).value.trim(), n = shots.length;
  if (SEND_TO) {
    const btn = form.querySelector('[type=submit]'), d = new FormData(form); shots.forEach((s, i) => d.append('photo' + (i + 1), s.file));
    btn.disabled = true; btn.textContent = 'Sending…';
    try { const r = await fetch(SEND_TO, { method: 'POST', body: d, headers: { Accept: 'application/json' } }); if (!r.ok) throw new Error(r.status);
      form.reset(); shots.forEach(s => URL.revokeObjectURL(s.url)); shots = []; show(); box('Your photos were sent', 'Thanks. We have your details and will be in touch.'); }
    catch { box('That didn’t send', 'Please try again, or call or text 0422 457 912.'); }
    btn.disabled = false; btn.textContent = 'Send for a quote'; return;
  }
  const msg = `Hi, I'd like a quote.\nName: ${get('name')}\nMobile: ${get('mobile')}\nEmail: ${get('email')}\nCar: ${get('year')} ${get('make')} ${get('model')}\n${picked('damage') ? `Damage: ${picked('damage')}\n` : ''}${picked('drive') ? `Can drive it: ${picked('drive')}\n` : ''}${picked('claim') ? `Insurance claim: ${picked('claim')}\n` : ''}What happened: ${get('what')}`;
  box('One more step: send the message', `Your message to 0422 457 912 is ready. Open it, attach ${n > 1 ? 'your ' + n + ' photos' : 'your photo' + (n ? '' : 's')} and press send.`);
  const row = document.createElement('div'), a = document.createElement('a'), c = document.createElement('button'), pre = document.createElement('pre');
  row.className = 'two'; a.className = 'btn lite'; a.style.color = 'var(--ink)'; a.href = 'sms:+61422457912?&body=' + encodeURIComponent(msg); a.textContent = 'Open text message';
  c.className = 'btn line'; c.type = 'button'; c.textContent = 'Copy message'; c.onclick = async () => { try { await navigator.clipboard.writeText(msg); c.textContent = 'Copied'; } catch { c.textContent = 'Select and copy below'; } };
  const w = document.createElement('a'); w.className = 'btn lite'; w.style.color = 'var(--ink)'; w.target = '_blank'; w.rel = 'noopener'; w.href = 'https://wa.me/61422457912?text=' + encodeURIComponent(msg); w.textContent = 'Open WhatsApp';
  pre.textContent = msg; row.append(a, w, c); done.append(row, pre);
};
form.onsubmit = e => {
  e.preventDefault();
  if (step < 3) return next();
  const bad = Object.keys(checks).filter(k => !say(k, checks[k](val(k))));
  if (bad.length) { done.hidden = true; goStep(parts.findIndex(p => p.includes(bad[0]))); $(spotOf[bad[0]] || 'f-' + bad[0]).focus(); return; }
  send();
};
/* the form shows one step at a time. "parts" lists what each step has to have before Next works */
const parts = [['name', 'mobile', 'email'], ['make', 'model', 'year'], ['damage', 'drive', 'claim'], ['what']], grps = [...form.querySelectorAll('.grp')], bars = [...$('q-steps').children], sendBtn = form.querySelector('.send');
let step = 0;
const goStep = (i, move) => { step = i; grps.forEach((g, k) => { g.hidden = k !== i; }); bars.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('ok', k < i); });
  $('q-back').hidden = i === 0; $('q-next').hidden = i === 3; sendBtn.hidden = i !== 3; done.hidden = true;
  if (!move) return; grps[i].querySelector('.grp-t').focus({ preventScroll: true }); const top = form.getBoundingClientRect().top; if (top < 70 || top > innerHeight * .6) scrollBy({ top: top - 88, behavior: calm ? 'auto' : 'smooth' }); };
const next = () => { const bad = parts[step].filter(k => !say(k, checks[k](val(k)))); if (bad.length) return $(spotOf[bad[0]] || 'f-' + bad[0]).focus(); goStep(step + 1, true); };
$('q-next').onclick = next; $('q-back').onclick = () => goStep(step - 1, true); goStep(0);

/* car search: type a letter and see every make and model that starts with it */
{ let cars = null; const need = () => cars ? Promise.resolve() : import('./cars.js').then(m => { cars = m.default; }).catch(() => { cars = {}; });
  const make = $('f-make'), model = $('f-model'), low = t => t.toLowerCase();
  const rank = (all, q) => { const a = all.filter(x => low(x).startsWith(q)), b = q.length > 1 ? all.filter(x => !low(x).startsWith(q) && low(x).includes(q)) : []; return [...a, ...b]; };
  const known = () => Object.keys(cars || {}).find(m => low(m) === low(make.value.trim()));
  const fire = e => { for (const t of ['input', 'change']) e.dispatchEvent(new Event(t, { bubbles: true })); };
  const combo = (box, ul, find) => {
    let items = [], at = -1, quiet = false;
    const shut = () => { ul.hidden = true; at = -1; box.setAttribute('aria-expanded', 'false'); box.removeAttribute('aria-activedescendant'); };
    const take = i => { quiet = true; items[i].take(); fire(box); quiet = false; shut(); };
    const open = () => need().then(() => {
      if (document.activeElement !== box) return;
      const q = low(box.value.trim()); ul.replaceChildren(); items = [];
      for (const [title, rows] of find(q)) { if (!rows.length) continue;
        const cap = document.createElement('li'); cap.className = 'cap'; cap.setAttribute('role', 'presentation'); cap.textContent = title; ul.append(cap);
        for (const row of rows) { const li = document.createElement('li'), i = items.length; li.id = ul.id + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
          const k = q ? low(row.text).indexOf(q) : -1; if (k < 0) li.textContent = row.text; else { const b = document.createElement('b'); b.textContent = row.text.slice(k, k + q.length); li.append(row.text.slice(0, k), b, row.text.slice(k + q.length)); }
          li.onpointerdown = e => e.preventDefault(); li.onclick = () => take(i); ul.append(li); items.push({ li, ...row }); } }
      ul.hidden = !items.length; ul.scrollTop = 0; at = -1; box.setAttribute('aria-expanded', String(!!items.length));
    });
    box.addEventListener('focus', open); box.addEventListener('click', open); box.addEventListener('input', () => { if (!quiet) open(); }); box.addEventListener('blur', () => setTimeout(shut, 120));
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') return shut();
      if (e.key === 'Enter' && !ul.hidden && at >= 0) { e.preventDefault(); return take(at); }
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || ul.hidden || !items.length) return; e.preventDefault();
      at = (at + d + items.length) % items.length; items.forEach((x, i) => { x.li.classList.toggle('at', i === at); x.li.setAttribute('aria-selected', i === at); });
      items[at].li.scrollIntoView({ block: 'nearest' }); box.setAttribute('aria-activedescendant', items[at].li.id);
    });
  };
  const both = (m, x) => ({ text: m + ' ' + x, take: () => { make.value = m; model.value = x; fire(model); } });
  combo(make, $('l-make'), q => {
    const makes = rank(Object.keys(cars), q).map(m => ({ text: m, take: () => { if (make.value !== m) model.value = ''; make.value = m; } }));
    if (!q) return [['All makes', makes]];
    const models = []; for (const m in cars) for (const x of cars[m]) if (low(x).startsWith(q) || (q.length > 2 && low(m + ' ' + x).includes(q))) models.push(both(m, x));
    return [['Makes', makes], ['Cars', models.slice(0, 120)]];
  });
  combo(model, $('l-model'), q => { const m = known(); if (m) return [[m + ' models', rank(cars[m], q).map(x => ({ text: x, take: () => { model.value = x; } }))]];
    const l = []; if (q) for (const k in cars) for (const x of cars[k]) if (low(x).startsWith(q)) l.push(both(k, x)); return [['Cars', l.slice(0, 120)]]; });
}
/* a Get a quote button in Services starts the message */
document.querySelectorAll('[data-job]').forEach(a => a.addEventListener('click', () => { const w = $('f-what'); if (!w.value.trim() || w.dataset.auto === w.value) { w.value = w.dataset.auto = 'I need help with: ' + a.dataset.job.toLowerCase() + '. '; fireIn(w); } }));
function fireIn(e) { e.dispatchEvent(new Event('input', { bubbles: true })); }

/* tap the car: the picture and the names under it stay in step */
const spots = [...$('spots').querySelectorAll('input')], areas = [...$('spot').children];
spots.forEach((c, i) => { c.onchange = () => areas[i].classList.toggle('on', c.checked); areas[i].onclick = () => c.click(); });
form.addEventListener('reset', () => areas.forEach(a => a.classList.remove('on')));

/* before and after */
const ba = $('ba'), slide = $('slide'), set = v => { slide.value = v; ba.style.setProperty('--x', v + '%'); };
slide.oninput = () => set(slide.value);
const at = e => { const r = ba.getBoundingClientRect(); set(clamp((e.clientX - r.left) / r.width) * 100); };
let drag = false, rest = 0, glide = 0;
const slideTo = (path, ms) => { cancelAnimationFrame(glide); let t0; const f = now => { t0 ??= now; const k = Math.min(1, (now - t0) / ms) * (path.length - 1), i = Math.min(path.length - 2, Math.floor(k)), x = k - i, e = x * x * (3 - 2 * x); set(path[i] + (path[i + 1] - path[i]) * e); if (k < path.length - 1) glide = requestAnimationFrame(f); }; glide = requestAnimationFrame(f); };
const hold2 = () => { cancelAnimationFrame(glide); clearTimeout(rest); }, settle = () => { clearTimeout(rest); if (!calm) rest = setTimeout(() => slideTo([+slide.value, 50], 900), 2500); };
slide.addEventListener('keydown', hold2);
if (!calm) { set(96); new IntersectionObserver((l, o) => { if (l.some(e => e.isIntersecting)) { o.disconnect(); setTimeout(() => { if (!drag) slideTo([96, 10, 50], 3200); }, 500); } }, { threshold: .5 }).observe(ba); }
ba.addEventListener('pointerdown', e => { hold2(); drag = true; at(e); }); addEventListener('pointermove', e => drag && at(e)); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { if (drag) settle(); drag = false; });
/* photos for each job button. Add file names here. A job with no photos stays hidden */
const shotsBA = [{ before: 'assets/images/work/job1-before.webp', after: 'assets/images/work/job1-after.webp', what: 'yellow Nissan front bumper' }, { before: 'assets/images/work/job2-before.webp', after: 'assets/images/work/job2-after.webp', what: 'silver car with scratched doors' }];
const jobs = [...$('jobs').children], pick = i => {
  ba.classList.toggle('has', !!(shotsBA[i].before && shotsBA[i].after));
  for (const [k, box] of [['after', '.aft'], ['before', '.bef']]) { const d = ba.querySelector(box); d.querySelector('img')?.remove(); if (shotsBA[i][k]) { const im = new Image(); im.src = shotsBA[i][k]; im.alt = (k === 'after' ? 'After the repair: ' : 'Before the repair: ') + (shotsBA[i].what || 'customer car'); d.append(im); } }
  jobs.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); };
jobs.forEach((b, i) => b.onclick = () => { pick(i); hold2(); if (!calm) slideTo([+slide.value, 92, 50], 1500); }); pick(0);
jobs.forEach((b, i) => b.hidden = !shotsBA[i].before); $('jobs').hidden = jobs.filter(b => !b.hidden).length < 2;

/* reviews. "short" is our summary of a real review. "quote" is the reviewer's own words */
const reviews = [
  { who: 'Edan Koh', short: 'A scratched, knocked front bumper came back looking new. Asad talked through each step.' },
  { who: 'Richard T', short: 'The repair was finished on time and fairly priced. Asad explained what needed doing.' },
  { who: 'Ismail Sannang', short: 'A dented front guard, bumper and bonnet, taken on at short notice, with a good quote.' },
  { who: 'Millionaire Life', short: 'Came on a friend’s advice to have car parts painted. Pleased with the work, the staff and the cost.' },
  { who: 'Avins Singh', short: 'Good work at the right price. Says the shop is worth a visit.' },
];
const reel = $('reel'), url = 'https://www.google.com/maps/place/?q=place_id:ChIJqyrEl1UR1moRSzhfg4WmEvg';
reviews.forEach((v, i) => {
  const li = document.createElement('li'), mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; e.textContent = x; return e; };
  li.setAttribute('role', 'group'); li.setAttribute('aria-label', `Review ${i + 1} of ${reviews.length}`);
  const face = mk('div', 'face', v.who[0]); face.setAttribute('aria-hidden', 'true');
  const st = mk('p', 'st', '★★★★★'); st.setAttribute('role', 'img'); st.setAttribute('aria-label', '5 out of 5 stars');
  const who = mk('p', 'who', ''), a = mk('a', '', 'Read it on Google'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
  who.append(mk('b', '', v.who), mk('span', '', v.quote ? 'Google review' : 'Summary of a Google review'));
  li.append(face, st, mk('p', 'say', v.quote ? `“${v.quote}”` : v.short), who, a); reel.append(li);
});
let on = !calm, held = false, seen = false, spot = 0;
const cards = [...reel.children], spotX = i => cards[i].offsetLeft - (reel.clientWidth - cards[i].offsetWidth) / 2;
const where = () => cards.reduce((b, c, i) => Math.abs(spotX(i) - reel.scrollLeft) < Math.abs(spotX(b) - reel.scrollLeft) ? i : b, 0);
const goTo = i => { spot = (i + reviews.length) % reviews.length; reel.scrollTo({ left: spotX(spot), behavior: calm ? 'auto' : 'smooth' }); mark(); };
const mark = () => { $('r-at').textContent = `${spot + 1} of ${reviews.length}`; cards.forEach((c, i) => c.classList.toggle('on', i === spot)); };
let timer = 0; const beat = () => { clearInterval(timer); timer = setInterval(() => { if (on && !held && seen && !document.hidden) goTo(spot + 1); }, 1500); }; /* one review every 1.5 seconds */
$('r-prev').onclick = () => { goTo(spot - 1); beat(); }; $('r-next').onclick = () => { goTo(spot + 1); beat(); };
reel.addEventListener('scroll', () => { clearTimeout(reel.t); reel.t = setTimeout(() => { spot = where(); mark(); }, 140); }, { passive: true });
reel.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); goTo(spot + d); beat(); } });
const hold = v => () => { held = v; beat(); };
reel.querySelectorAll('a').forEach(l => { l.addEventListener('mouseenter', hold(true)); l.addEventListener('mouseleave', hold(false)); }); reel.addEventListener('focusin', hold(true)); reel.addEventListener('focusout', hold(false));
reel.addEventListener('touchstart', hold(true), { passive: true }); for (const t of ['touchend', 'touchcancel']) reel.addEventListener(t, () => setTimeout(hold(false), 3000), { passive: true });
new IntersectionObserver(e => { seen = e[0].isIntersecting; beat(); }, { threshold: .4 }).observe(reel);
addEventListener('resize', () => { reel.scrollLeft = spotX(spot); });
mark(); beat();

/* open now, in Melbourne time, whatever clock the visitor has */
{ const hrs = { 1: [480, 1050], 2: [480, 1050], 3: [480, 1050], 4: [480, 1050], 5: [480, 1050], 6: [480, 840] }, names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const say12 = m => { const h = Math.floor(m / 60), x = m % 60; return (h % 12 || 12) + (x ? ':' + String(x).padStart(2, '0') : '') + (h < 12 ? ' am' : ' pm'); };
  const holiday = d => { // Victorian public holidays that can be worked out
    const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, n = d.getUTCDate(), w = d.getUTCDay(), md = m * 100 + n;
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, q = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
    const gap = Math.round((d - Date.UTC(y, Math.floor(q / 31) - 1, (q % 31) + 1)) / 864e5);
    return [101, 126, 425, 1225, 1226].includes(md) || (w === 1 && [102, 103, 127, 128, 1227, 1228].includes(md)) || (w === 2 && md === 1228) || [-2, -1, 0, 1].includes(gap) || (w === 1 && (m === 3 || m === 6) && n > 7 && n < 15) || (w === 2 && m === 11 && n < 8); };
  const tell = () => {
    const f = Object.fromEntries(new Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Melbourne', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, +x.value]));
    const today = new Date(Date.UTC(f.year, f.month - 1, f.day)), day = today.getUTCDay(), t = f.hour * 60 + f.minute, h = hrs[day];
    let text, open = false;
    if (holiday(today)) text = 'Public holiday today. Please call before you visit.';
    else if (h && t >= h[0] && t < h[1]) { open = true; text = `Open now until ${say12(h[1])}`; }
    else { let k = h && t < h[0] ? 0 : 1; const at = n => new Date(+today + n * 864e5); while (!hrs[at(k).getUTCDay()] || holiday(at(k))) k++;
      const o = at(k).getUTCDay(); text = `Closed now. Opens ${k === 0 ? 'today' : k === 1 ? 'tomorrow' : names[o]} at ${say12(hrs[o][0])}`; }
    document.querySelectorAll('[data-now]').forEach(e => { e.textContent = text; e.classList.toggle('open', open); });
    document.querySelectorAll('.hrs > div').forEach((e, i) => e.classList.toggle('day', i === (day === 0 ? 2 : day === 6 ? 1 : 0)));
  };
  tell(); setInterval(tell, 60000); }

/* the map: starts on Australia and flies to the shop. Positions are street-level pixels, counted from the pin */
{ const levels = [["assets/images/map/map-5.webp", -3866958.03, -2997470.28, 5549703.07, 3834660.12], ["assets/images/map/map-7.webp", -716635.96, -359561.06, 1388544.0, 729088.0], ["assets/images/map/map-9.webp", -179222.37, -89963.89, 347136.0, 182272.0], ["assets/images/map/map-11.webp", -44803.73, -22475.89, 86784.0, 45568.0], ["assets/images/map/map-13.webp", -11202.8, -5631.1, 21696.0, 11392.0], ["assets/images/map/map-15.webp", -2799.07, -1407.18, 5424.0, 2848.0], ["assets/images/map/map-17.webp", -699.63, -351.97, 1356.0, 712.0]];
  const map = $('map'), cv = map.querySelector('canvas'), ctx = cv.getContext('2d'), pinEl = $('pin');
  const pics = levels.map(([src, x, y, w, h]) => ({ src, x, y, w, h, img: null })), au = pics[0];
  let cw = 0, ch = 0, at = calm ? 4 : 0, fly = 0;
  const fit = (w, h) => Math.max(w, h * cw / ch);
  const far = () => fit(au.w * .8, au.h * .97), close = () => Math.min(Math.max(cw, 400), 1290, 640 * cw / ch - 90);
  const cover = p => Math.min(p.w * .76, p.h * .76 * cw / ch), widths = () => [far(), cover(pics[1]), cover(pics[2]), cover(pics[4]), close()];
  const view = n => { const w = widths(), i = Math.min(3, Math.floor(n)), k = n - i, W = w[i] * (w[i + 1] / w[i]) ** k, s = Math.max(0, (W - w[4]) / (w[0] - w[4])) ** 2; return { W, H: W * ch / cw, x: (au.x + au.w * .5) * s, y: (au.y + au.h * .5) * s - (1 - s) * W * ch / cw * .06 }; };
  const paintMap = () => {
    if (!cw) return;
    const v = view(at), L = v.x - v.W / 2, T = v.y - v.H / 2, k = cv.width / v.W;
    ctx.globalAlpha = 1; ctx.fillStyle = '#aad3df'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.imageSmoothingQuality = 'high';
    pics.forEach((p, i) => {
      if (!p.img) return;
      const spare = Math.min(L - p.x, T - p.y, p.x + p.w - L - v.W, p.y + p.h - T - v.H), a = i ? Math.min(1, Math.max(0, spare / (v.W * .04))) : 1;
      if (!a || (i < 6 && p.w / v.W > 60)) return;
      const x0 = Math.max(L, p.x), y0 = Math.max(T, p.y), x1 = Math.min(L + v.W, p.x + p.w), y1 = Math.min(T + v.H, p.y + p.h), q = p.img.naturalWidth / p.w;
      if (x1 <= x0 || y1 <= y0) return;
      ctx.globalAlpha = a; ctx.drawImage(p.img, (x0 - p.x) * q, (y0 - p.y) * q, (x1 - x0) * q, (y1 - y0) * q, (x0 - L) * k, (y0 - T) * k, (x1 - x0) * k, (y1 - y0) * k);
    });
    pinEl.style.transform = `translate(${-L / v.W * cw}px,${-T / v.H * ch}px)`;
    pinEl.classList.toggle('named', at > 2.7);
  };
  const go = (to, ms) => { cancelAnimationFrame(fly); if (calm) { at = to; paintMap(); return google(); } const from = at; let t0; const f = now => { t0 ??= now; const k = Math.min(1, (now - t0) / ms), e = k * k * (3 - 2 * k); at = from + (to - from) * e; paintMap(); if (k < 1) fly = requestAnimationFrame(f); else google(); }; fly = requestAnimationFrame(f); };
  /* once the flight lands, Google's own live map takes over. If it is blocked, the picture map stays */
  let live = null, blocked = location.protocol === 'file:' || /claude/.test(location.hostname);
  document.addEventListener('securitypolicyviolation', e => { if (/frame/.test(e.violatedDirective)) { blocked = true; map.classList.remove('real'); live?.remove(); } });
  const google = () => { if (blocked || at < 3.99) return; if (live) return map.classList.add('real');
    live = document.createElement('iframe'); live.title = 'Google map of Style Body Repairs, 17 Windale Street, Dandenong'; live.allowFullscreen = true; live.referrerPolicy = 'no-referrer-when-downgrade';
    live.src = 'https://www.google.com/maps?q=Style+Body+Repairs,+17+Windale+St,+Dandenong+VIC+3175&z=17&hl=en-AU&output=embed';
    live.onload = () => setTimeout(() => { if (!blocked && at > 3.99) map.classList.add('real'); }, 600); map.append(live); };
  let ready; const load = () => ready ??= Promise.all(pics.map(p => new Promise(d => { const m = new Image(); m.onload = () => { p.img = m; paintMap(); d(); }; m.onerror = d; m.src = p.src; })));
  new ResizeObserver(() => { cw = map.clientWidth; ch = map.clientHeight; const r = Math.min(devicePixelRatio || 1, 2); cv.width = cw * r; cv.height = ch * r; paintMap(); }).observe(map);
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: '900px' }).observe(map);
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); load().then(() => setTimeout(() => { if (calm) google(); else go(4, 5200); }, 800)); } }, { threshold: .55 }).observe(map);
}

}

/* booth: tap a colour and fresh paint sweeps along the car. The colour pictures cover only the car, so they are small */
{ const booth = document.getElementById('booth'), coat = document.getElementById('coat'), dots = [...document.querySelectorAll('#paints button')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const W = 2000, H = 960, B = [.16, .44, .86, 1], made = {}; let run = 0, now = 'red', touched = false;
  const place = im => { const w = booth.clientWidth, h = booth.clientHeight, k = Math.max(w / W, h / H), X = (w - W * k) / 2, Y = h - H * k; Object.assign(im.style, { left: X + B[0] * W * k + 'px', top: Y + B[1] * H * k + 'px', width: (B[2] - B[0]) * W * k + 'px', height: (B[3] - B[1]) * H * k + 'px' }); };
  const get = c => made[c] ??= new Promise((ok, no) => { const im = new Image(); im.alt = ''; im.onload = () => ok(im); im.onerror = () => { delete made[c]; no(); }; im.src = `assets/images/colours/${c}.webp`; });
  const spray = async c => { if (c === now) return; const id = ++run; now = c; dots.forEach(d => d.setAttribute('aria-pressed', d.dataset.c === c)); let im; try { im = (await get(c)).cloneNode(); } catch { return; } if (id !== run) return;
    place(im); const old = [...coat.children], done = () => { im.classList.remove('go'); old.forEach(o => o.remove()); }; if (calm) { coat.append(im); return done(); }
    im.style.setProperty('--p', '-13%'); im.classList.add('go'); coat.append(im); let t0; const f = t => { if (id !== run && !im.isConnected) return; t0 ??= t; const k = Math.min(1, (t - t0) / 1300), e = k * k * (3 - 2 * k); im.style.setProperty('--p', -13 + 113 * e + '%'); k < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); };
  dots.forEach(d => d.onclick = () => { touched = true; spray(d.dataset.c); });
  new ResizeObserver(() => [...coat.children].forEach(place)).observe(booth);
  new IntersectionObserver((l, o) => { if (!l.some(e => e.isIntersecting)) return; o.disconnect(); dots.forEach((d, i) => setTimeout(() => get(d.dataset.c).catch(() => {}), i * 120)); }, { rootMargin: '700px' }).observe(booth);
  if (!calm) new IntersectionObserver((l, o) => { if (!l.some(e => e.isIntersecting)) return; o.disconnect(); setTimeout(() => { if (!touched) spray('blue'); }, 900); }, { threshold: .6 }).observe(booth);
}
