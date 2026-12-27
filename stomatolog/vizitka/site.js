{
const wall = document.getElementById('wall'), room = document.getElementById('room'), $ = id => document.getElementById(id);
const films = new Map([...wall.querySelectorAll('.film')].map(f => [f.dataset.id, f]));
const views = new Map([...room.querySelectorAll('.view')].map(v => [v.dataset.id, v]));
const ids = [...views.keys()], wide = matchMedia('(min-width:1100px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
let now = '', pushed = false, lamp = 0, busy = 0;

const light = (v, on) => { clearTimeout(lamp); v.classList.toggle('lit', on); };
/* a copy of the film flies between the wall and the lamp, above everything else */
function fly(id, back) {
  document.querySelectorAll('.flyer').forEach(f => f.remove());
  const big = views.get(id).querySelector('.big'), a = films.get(id).querySelector('.im').getBoundingClientRect(), b = big.getBoundingClientRect(), f = big.cloneNode(true);
  f.className = 'flyer';
  Object.assign(f.style, {left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', height: b.height + 'px'});
  document.body.append(f);
  big.style.visibility = 'hidden';
  const at = {transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`}, end = {transform: 'none'};
  return f.animate(back ? [end, at] : [at, end], {duration: calm.matches ? 1 : back ? 360 : 480, easing: 'cubic-bezier(.3,.75,.25,1)', fill: 'forwards'}).finished.catch(() => {}).then(() => { big.style.visibility = ''; if (!back) f.remove(); return () => f.remove(); });
}
/* how: 'fly' from the wall, 1 or -1 to slide to a neighbour, '' at once */
function show(id, how) {
  const turn = ++busy, old = now;
  now = id;
  if (!id) return hide(old, how, turn);
  for (const [k, v] of views) { v.hidden = k !== id; if (k !== id) light(v, false); v.style.removeProperty('--dy'); }
  for (const [k, f] of films) f.classList.toggle('gone', k === id && how !== 'fly');
  const v = views.get(id);
  room.scrollTop = 0; if (!wide.matches) v.querySelector('.sheet').scrollTop = 0;
  room.classList.add('on'); wall.inert = !wide.matches;
  document.documentElement.style.overflow = wide.matches ? '' : 'hidden';
  if (how === 'fly') {
    const done = fly(id, false);
    films.get(id).classList.add('gone');
    if (!calm.matches && !wide.matches) v.querySelector('.sheet').animate([{transform: 'translateY(60%)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 460, easing: 'cubic-bezier(.3,.75,.25,1)'});
    done.then(() => turn === busy && light(v, true));
  } else {
    if (how && !calm.matches) for (const e of [v.querySelector('.big'), v.querySelector('.sheet')]) e.animate([{transform: `translateX(${how * 46}%)`, opacity: 0}, {transform: 'none', opacity: 1}], {duration: 300, easing: 'cubic-bezier(.3,.75,.25,1)'});
    lamp = setTimeout(() => light(v, true), how ? 90 : 0);
  }
}
function hide(old, how, turn) {
  wall.inert = false; document.documentElement.style.overflow = '';
  if (!old) return;
  const v = views.get(old), f = films.get(old), off = () => { f.classList.remove('gone'); if (turn === busy) v.hidden = true; v.style.removeProperty('--dy'); };
  light(v, false);
  if (how === false) { room.classList.remove('on'); return off(); }
  f.scrollIntoView({block: 'nearest'});
  const done = fly(old, true);
  room.classList.remove('on');
  done.then(drop => { off(); drop(); });
}
const fromHash = () => { const h = location.hash.slice(1); return ids.includes(h) ? h : ''; };
/* the phone's Back button returns the film to the wall */
function open(id, how) {
  if (id === now) return;
  if (wide.matches || pushed || fromHash()) history.replaceState(null, '', '#' + id);
  else { history.pushState(null, '', '#' + id); pushed = true; }
  show(id, how);
  if (!wide.matches) $('back').focus({preventScroll: true});
}
function close() {
  if (wide.matches || !now) return;
  const id = now;
  show('');
  if (pushed) { pushed = false; history.back(); }
  else try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  films.get(id).focus({preventScroll: true});
}
const step = d => open(ids[(ids.indexOf(now) + d + ids.length) % ids.length], d);

for (const [id, f] of films) f.addEventListener('click', () => open(id, 'fly'));
$('back').addEventListener('click', close);
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
addEventListener('keydown', e => {
  if (!now) return;
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
});
addEventListener('popstate', () => {
  const id = fromHash();
  if (!id) pushed = false;
  if (id !== now && !(wide.matches && !id)) show(id, id ? 'fly' : '');
});

/* swipe down: the film goes back to the wall. Swipe sideways: the next film */
let d = null;
room.addEventListener('touchstart', e => { d = e.touches.length === 1 && !wide.matches && now ? {x: e.touches[0].clientX, y: e.touches[0].clientY, t: performance.now(), ax: ''} : null; }, {passive: true});
room.addEventListener('touchmove', e => {
  if (!d) return;
  const x = e.touches[0].clientX - d.x, y = e.touches[0].clientY - d.y;
  if (!d.ax) {
    if (Math.hypot(x, y) < 8) return;
    d.ax = Math.abs(x) > Math.abs(y) * 1.3 ? 'x' : y > 0 && room.scrollTop <= 2 ? 'y' : '-';
  }
  if (d.ax === '-') return;
  if (e.cancelable) e.preventDefault();
  d.dx = x; d.dy = y;
  if (d.ax === 'y') { views.get(now).style.setProperty('--dy', Math.max(0, y) * .7 + 'px'); room.style.setProperty('opacity', 1 - Math.min(.5, Math.max(0, y) / 700)); room.classList.add('drag'); }
}, {passive: false});
function end() {
  const g = d; d = null;
  room.classList.remove('drag'); room.style.removeProperty('opacity');
  if (!g || !g.ax || g.ax === '-') return;
  const fast = (performance.now() - g.t) < 280;
  if (g.ax === 'x') { if (Math.abs(g.dx) > (fast ? 30 : 70)) step(g.dx < 0 ? 1 : -1); return; }
  if (g.dy > (fast ? 40 : 90)) close();
  else views.get(now).style.removeProperty('--dy');
}
room.addEventListener('touchend', end); room.addEventListener('touchcancel', end);

/* once, soon after the page opens, one film lights up on the wall to show that they can be tapped */
if (!calm.matches && !wide.matches && !fromHash()) setTimeout(() => { if (!now) films.get('dary').querySelector('img').animate([{filter: 'brightness(1)'}, {filter: 'brightness(1.75)', offset: .3}, {filter: 'brightness(1.6)', offset: .6}, {filter: 'brightness(1)'}], {duration: 1500, easing: 'ease-in-out'}); }, 900);

const first = () => { const id = fromHash() || (wide.matches ? 'dary' : ''); if (id) show(id, ''); };
wide.addEventListener('change', () => { if (wide.matches) { if (!now) first(); else { wall.inert = false; document.documentElement.style.overflow = ''; } } else if (now) show('', false); });
first();

/* the private preview on claude.ai cannot open the contact file itself, so it offers it as a download */
if (window.claude?.use) claude.use('downloads').then(k => {
  if (!k) return;
  $('save').addEventListener('click', async e => { e.preventDefault(); try { await k.save({filename: 'abdinasirova.vcf', data: "BEGIN:VCARD\r\nVERSION:3.0\r\nN:Абдинасирова;Элнура;Абдинасировна;;\r\nFN:Абдинасирова Элнура Абдинасировна\r\nTITLE:Стоматолог\r\nTEL;TYPE=CELL:+996998400403\r\nURL:https://www.instagram.com/dr.abdinasirova\r\nADR;TYPE=WORK:;;Пушкин көчөсү\\, 31;Манас;;;Кыргызстан\r\nNOTE:дш–иш\\, 8:30–17:00\r\nEND:VCARD\r\n"}); } catch {} });
});
}
