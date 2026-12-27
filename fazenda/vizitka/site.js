{
const stage = document.getElementById('stage'), mini = document.getElementById('mini'), act = document.getElementById('act');
const cards = [...stage.querySelectorAll('.card')], ids = cards.map(c => c.dataset.id);
const wide = matchMedia('(min-width:860px)');
let pushed = false, p = 0, raf = 0;

function show(id) {
  let k = 0;
  stage.classList.toggle('open', !!id);
  for (const c of cards) {
    const on = c.dataset.id === id;
    c.classList.toggle('on', on);
    c.querySelector('h2 button').setAttribute('aria-expanded', on);
    c.querySelector('.in').inert = !on;
    if (!on) c.style.setProperty('--k', k++);
  }
  const covered = !!id && !wide.matches;
  act.inert = covered || p < 1;
  mini.tabIndex = covered ? 0 : -1;
  if (id && !wide.matches && scrollY > 0) scrollTo({top: 0, behavior: 'smooth'});
}
const fromHash = () => { const h = location.hash.slice(1); return ids.includes(h) ? h : ''; };

/* the phone's Back button puts the card back into the pocket */
function open(id) {
  if (!stage.classList.contains('open') || !pushed) { history.pushState(null, '', '#' + id); pushed = true; }
  else history.replaceState(null, '', '#' + id);
  show(id);
}
function close() {
  const id = stage.querySelector('.on')?.dataset.id;
  if (pushed) { pushed = false; history.back(); }
  else try { history.replaceState(null, '', location.pathname + location.search); } catch { location.hash = ''; }
  show('');
  cards.find(c => c.dataset.id === id)?.querySelector('h2 button').focus({preventScroll: true});
}
/* p is how far the cards are out of the pocket: 0 packed, 1 out */
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const setP = v => { p = v; stage.style.setProperty('--p', v.toFixed(4)); };
function slide(to) {
  cancelAnimationFrame(raf);
  const from = p, t0 = performance.now(), ms = calm.matches ? 1 : 260 + 340 * Math.abs(to - from);
  stage.classList.add('sliding');
  const step = t => {
    const x = Math.min(1, Math.max(0, (t - t0) / ms));
    setP(from + (to - from) * (1 - (1 - x) ** 3));
    if (x < 1) raf = requestAnimationFrame(step);
    else settle(to);
  };
  raf = requestAnimationFrame(step);
}
function settle(to) {
  setP(to);
  stage.classList.toggle('packed', to === 0);
  act.inert = to < 1;
  requestAnimationFrame(() => stage.classList.remove('sliding'));
}

let drag = null, swiped = false;
const isPacked = () => stage.classList.contains('packed'), isOpen = () => stage.classList.contains('open');
/* a downward swipe puts things back, also when the page has been scrolled a little */
const canPull = () => scrollY <= 4 || (scrollY < 240 && (!isOpen() || innerHeight >= 620));
const toTop = () => scrollY > 0 && scrollTo({top: 0, behavior: calm.matches ? 'auto' : 'smooth'});
function start(x, y) { cancelAnimationFrame(raf); drag = {x, y, t: performance.now(), from: p, on: false}; swiped = false; }
/* returns true when the gesture is ours and the page must not scroll */
function move(x, y) {
  if (!drag || wide.matches) return false;
  const dx = x - drag.x, dy = y - drag.y;
  if (!drag.on) {
    if (Math.hypot(dx, dy) < 7) return isPacked();
    if (Math.abs(dx) > Math.abs(dy) || (!isPacked() && !(dy > 0 && canPull()))) { if (!isPacked()) drag = null; return isPacked(); }
    drag.on = swiped = true; drag.y = y;
    if (!isOpen()) stage.classList.add('sliding');
    if (!isPacked()) toTop();
    return true;
  }
  drag.dy = dy;
  if (!isOpen()) setP(drag.from ? Math.max(0, 1 - Math.max(0, dy) / 260) : Math.min(1, Math.max(0, -dy) / 260));
  return true;
}
function end() {
  const d = drag; drag = null;
  if (!d?.on) { if (p > 0 && p < 1) slide(p > .5 ? 1 : 0); return; }
  const fast = Math.abs(d.dy || 0) / (performance.now() - d.t) > .35;
  if (isOpen()) { if (d.dy > 60) close(); return; }
  slide(d.from ? (p < .75 || (fast && d.dy > 24) ? 0 : 1) : (p > .25 || (fast && d.dy < -16) ? 1 : 0));
}
stage.addEventListener('touchstart', e => e.touches.length === 1 && start(e.touches[0].clientX, e.touches[0].clientY), {passive: true});
stage.addEventListener('touchmove', e => { if (move(e.touches[0].clientX, e.touches[0].clientY) && e.cancelable) e.preventDefault(); }, {passive: false});
stage.addEventListener('touchend', end); stage.addEventListener('touchcancel', end);
stage.addEventListener('mousedown', e => e.button === 0 && start(e.clientX, e.clientY));
addEventListener('mousemove', e => { if (drag) { if (!e.buttons) end(); else if (move(e.clientX, e.clientY)) e.preventDefault(); } });
addEventListener('mouseup', () => drag && end());
stage.addEventListener('dragstart', e => e.preventDefault());
/* trackpad and mouse wheel: one swipe makes one step, its inertia is ignored */
let sum = 0, last = 0, spent = false;
addEventListener('wheel', e => {
  if (wide.matches || e.ctrlKey) return;
  const now = performance.now();
  if (now - last > 180) { sum = 0; spent = false; }
  last = now;
  if (spent) { e.preventDefault(); return; }
  const down = e.deltaY < 0;
  if (isPacked() ? down : !(down && canPull())) { sum = 0; return; }
  e.preventDefault();
  sum += e.deltaY * (e.deltaMode ? 30 : 1);
  if (Math.abs(sum) < 24) return;
  spent = true;
  if (isPacked()) slide(1);
  else { toTop(); if (isOpen()) close(); else slide(0); }
}, {passive: false});
stage.addEventListener('click', e => {
  if (swiped) { swiped = false; e.preventDefault(); e.stopPropagation(); }
  else if (isPacked() && !e.target.closest('.pocket a,.bar')) { e.preventDefault(); e.stopPropagation(); slide(1); }
}, true);

for (const c of cards) c.querySelector('h2 button').addEventListener('click', () => c.classList.contains('on') ? close() : open(c.dataset.id));
mini.addEventListener('click', close);
addEventListener('keydown', e => { if (e.key === 'Escape' && stage.classList.contains('open')) close(); });
addEventListener('popstate', () => { const id = fromHash(); if (!id) pushed = false; else if (p < 1) settle(1); show(id); });
wide.addEventListener('change', () => { if (wide.matches && p < 1) settle(1); });
if (wide.matches || fromHash()) settle(1);
show(fromHash() || (wide.matches ? ids[0] : ''));

/* the private preview on claude.ai cannot open the contact file itself, so it offers it as a download */
if (window.claude?.use) claude.use('downloads').then(d => {
  if (!d) return;
  document.getElementById('save').addEventListener('click', async e => {
    e.preventDefault();
    const data = "BEGIN:VCARD\r\nVERSION:3.0\r\nN:;Фазенда Абдукадыр;;;\r\nFN:Фазенда Абдукадыр\r\nORG:Фазенда\r\nTITLE:Абдушукуров Абдукадыр Улугбекович. Гид\\, багбан\\, блогер\r\nitem1.TEL;TYPE=CELL:+996555808595\r\nitem1.X-ABLabel:Бакча\\, жүзүм көчөтү\r\nitem2.TEL;TYPE=CELL:+996708574411\r\nitem2.X-ABLabel:Бөлмө гүлдөрү\r\nitem3.TEL;TYPE=CELL:+996551554606\r\nitem3.X-ABLabel:Люффа\r\nURL:https://www.instagram.com/fazenda.jld\r\nADR;TYPE=WORK:;;Чыңгыз Айтматов 8/12;Манас;;;Кыргызстан\r\nNOTE:0555 808 595: Бакча\\, жүзүм көчөтү\\n0708 574 411: Бөлмө гүлдөрү\\n0551 554 606: Люффа\r\nEND:VCARD\r\n";
    try { await d.save({filename: 'fazenda.vcf', data}); } catch {}
  });
});
}
