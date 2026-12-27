// Steps of the 3D story, text of the five views, language switch.
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const story = $('#story'), canvas = $('.stage canvas'), views = all('.view'), header = $('header'), hint = $('.note b'), night = $('.night'), main = all('#book, #bots, main .btn');
const clamp = x => Math.min(1, Math.max(0, x)), soft = x => { x = clamp(x); return x * x * (3 - 2 * x); };

// ---- one swipe, one screen: the page does not scroll inside the story, a gesture moves it one step
const LAST = 4, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, book = $('#book');
let step = 0, pos = 0, tween = 0, gliding = false;
const progress = () => ({ p: pos, on: story.getBoundingClientRect().bottom > 0 });
const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
function run(from, to, ms, put, done) {
  const id = ++tween, t0 = performance.now(); if (calm) ms = 1;
  const f = now => { if (id !== tween) return; const t = Math.min(1, Math.max(0, (now - t0) / ms)); put(from + (to - from) * ease(t)); t < 1 ? requestAnimationFrame(f) : done && done(); };
  requestAnimationFrame(f);
}
function go(n) {
  step = Math.min(LAST, Math.max(0, n)); dots();
  run(pos, step, 820 + 180 * Math.min(2, Math.abs(step - pos) - 1 > 0 ? Math.abs(step - pos) - 1 : 0), v => { pos = v; text(); }, () => { pos = step; text(); });
}
const glide = y => { gliding = true; run(scrollY, y, 700, v => scrollTo({ top: v, behavior: 'instant' }), () => { gliding = false; }); };
const bookTop = () => Math.round(book.getBoundingClientRect().top + scrollY - header.offsetHeight + 1);
// returns true when the gesture was used up by the story
function turn(d) {
  if (d > 0) { if (step < LAST) go(step + 1); else { pos = LAST; glide(bookTop()); } return true; }
  if (step > 0) { go(step - 1); return true; }
  return false;
}
const atTop = () => scrollY <= 2;

// wheel and trackpad: a new gesture starts after a pause or when the push grows again (inertia only fades)
let lastT = 0, lastD = 0, sum = 0, used = false, mine = false;
addEventListener('wheel', e => {
  if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const now = performance.now(), d = e.deltaMode ? e.deltaY * 30 : e.deltaY, a = Math.abs(d);
  const fresh = now - lastT > 160 || (used && now - usedT > 520 && a > lastD * 1.6 + 6) || (sum && Math.sign(d) !== Math.sign(sum));
  if (fresh) { sum = 0; used = false; mine = atTop() && !gliding; }
  lastT = now; lastD = Math.max(a, lastD * .8); if (fresh) lastD = a;
  if (gliding || (used && mine)) { e.preventDefault(); return; }
  if (!mine || !atTop() || e.target.closest?.('.log,.list')) return;
  if (d < 0 && step === 0) return;
  e.preventDefault(); sum += d;
  if (Math.abs(sum) >= 12) { used = true; usedT = now; turn(sum); }
}, { passive: false });
let usedT = 0;

// finger
let ty = null, tx = 0, hold = false;
story.addEventListener('touchstart', e => { ty = e.touches.length === 1 ? e.touches[0].clientY : null; tx = e.touches[0].clientX; hold = false; }, { passive: true });
story.addEventListener('touchmove', e => {
  if (ty == null || e.touches.length > 1) return;
  const d = ty - e.touches[0].clientY;
  if (e.cancelable) e.preventDefault();
  if (hold || gliding) return;
  if (!atTop()) { hold = true; glide(d > 0 ? bookTop() : 0); return; }
  if (Math.abs(d) > 22 && Math.abs(d) > Math.abs(tx - e.touches[0].clientX)) { hold = true; turn(d); }
}, { passive: false });

// keys
addEventListener('keydown', e => {
  if (!atTop() || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea')) return;
  const d = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key] || (e.key === ' ' && !e.target.closest('a,button') ? (e.shiftKey ? -1 : 1) : 0);
  if (d && !e.repeat && turn(d)) e.preventDefault();
});
// never rest between the last screen and the booking
let prev = 0, dir = 1, rest = 0, down = false;
addEventListener('touchstart', () => { down = true; }, { passive: true }); addEventListener('touchend', () => { down = false; settle(); }, { passive: true });
function settle() { clearTimeout(rest); rest = setTimeout(() => { const y = scrollY; if (!down && !gliding && y > 2 && y < bookTop() - 2) glide(dir < 0 ? 0 : bookTop()); }, 170); }
addEventListener('scroll', () => { if (Math.abs(scrollY - prev) > 1) { dir = scrollY > prev ? 1 : -1; prev = scrollY; } if (!gliding) settle(); if (!gliding && scrollY > innerHeight && step !== LAST) { step = LAST; tween++; pos = LAST; dots(); } }, { passive: true });
all('a[href="#home"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); step = 0; dots(); if (scrollY > 2) { pos = 0; text(); glide(0); } else go(0); }));
// links to a section leave the story at once
all('a[href^="#"]:not([href="#home"])').forEach(a => a.addEventListener('click', () => { if (!gliding) { tween++; pos = step; } }));
const NAMES = views.map(v => v.querySelector('h1,h2'));
function dots() {
  const box = $('.dots');
  if (!box.children.length) views.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.onclick = () => go(i); box.append(b); });
  [...box.children].forEach((b, i) => { b.setAttribute('aria-current', i === step); b.setAttribute('aria-label', NAMES[i].textContent.replace(/\s+/g, ' ')); });
}
dots(); window.story3d = { go, at: () => ({ step, pos }), put: p => { tween++; step = Math.round(p); pos = p; dots(); text(); } };
function text() {
  const { p, on } = progress();
  views.forEach((e, i) => {
    const a = i === 0 ? 1 : soft((p - (i - .36)) / .22), b = i === 4 ? 1 : 1 - soft((p - (i + .36)) / .2), o = Math.min(a, b);
    e.style.opacity = o; e.style.visibility = o < .02 ? 'hidden' : 'visible';
  });
  hint.style.opacity = 1 - soft(p * 4);
  const dusk = soft((p - 3.46) / .24); night.style.opacity = dusk; document.body.classList.toggle('dusk', dusk > .5);
  header.classList.toggle('solid', !on || story.getBoundingClientRect().bottom < 90);
  // one main button per screen: header/dock button only where the page shows none
  const seen = e => { const r = e.getBoundingClientRect(); return r.bottom > 90 && r.top < innerHeight - 20; };
  document.body.classList.toggle('free', !on && !main.some(seen));
}
addEventListener('scroll', text, { passive: true }); addEventListener('resize', text); text();

const ru = new Map(); all('[data-ky]').forEach(e => ru.set(e, e.innerHTML));
function lang(k) {
  document.documentElement.lang = k;
  ru.forEach((h, e) => { e.innerHTML = k === 'ky' ? e.dataset.ky : h; });
  for (const id of ['ky', 'ru']) $('#' + id).setAttribute('aria-pressed', id === k);
  dispatchEvent(new Event('lang'));
  try { localStorage.setItem('lang', k); } catch {}
}
$('#ky').onclick = () => lang('ky'); $('#ru').onclick = () => lang('ru');
try { if (localStorage.getItem('lang') === 'ky') lang('ky'); } catch {}

try {
  const { start } = await import('./scene.js');
  window.scene3d = await start(canvas, progress, () => canvas.classList.add('on'));
} catch (e) { console.error('3D is off:', e); }
