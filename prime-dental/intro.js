// Logo opening: a sore red tooth heals, becomes the P, then flies to its place in the header.
// Every step is transform/opacity set up at once, so loading the 3D does not make it stutter.
(() => {
  const root = document.documentElement, box = document.querySelector('.intro'), home = document.querySelector('header .logo');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !box.animate) return box.remove();
  root.classList.add('play');
  const $ = s => box.querySelector(s), lk = $('.lk'), up = $('.up'), ink = $('.up svg'), wd = $('.wd span'), all = [];
  const place = () => {
    const r = home.getBoundingClientRect(), W = innerWidth, H = innerHeight, m = lk.querySelector('.mk').getBoundingClientRect();
    lk.style.left = r.left + 'px'; lk.style.top = r.top + 'px'; lk.style.height = r.height + 'px';
    const mw = home.querySelector('svg').getBoundingClientRect(), w = r.width, h = r.height;
    const big = Math.min(H * .36, W * .62) / h, mid = Math.min(W * .8, 820) / w;
    const at = (k, cx, cy) => `translate(${W / 2 - r.left - cx * k}px,${H / 2 - r.top - cy * k}px) scale(${k})`;
    return [at(big, mw.width / 2, h / 2), at(mid, w / 2, h / 2)];
  };
  let T = place(); lk.style.transform = T[0];
  const end = () => { root.classList.remove('play'); box.remove(); removeEventListener('wheel', skip); removeEventListener('touchmove', skip); removeEventListener('keydown', skip); };
  const skip = () => { all.forEach(a => a.updatePlaybackRate(4)); };
  const go = () => {
    T = place();
    const A = (e, k, delay, duration, easing = 'cubic-bezier(.65,0,.2,1)') => { const a = e.animate(k, { delay, duration, easing, fill: 'both' }); all.push(a); return a; };
    const E = 'cubic-bezier(.7,0,.15,1)';
    // it hurts: one throb
    A($('.mk'), [{ transform: 'scale(1)' }, { transform: 'scale(1.07)', offset: .3 }, { transform: 'scale(.985)', offset: .65 }, { transform: 'scale(1)' }], 40, 380, 'ease-in-out');
    // it heals: ink rises from the root
    A(up, [{ transform: 'translateY(101%)' }, { transform: 'none' }], 360, 520, E);
    A(ink, [{ transform: 'translateY(-101%)' }, { transform: 'none' }], 360, 520, E);
    A($('.a'), [{ opacity: 1 }, { opacity: 0 }], 880, 1); A($('.c'), [{ opacity: 0 }, { opacity: 1 }], 880, 1);
    // the last red closes, the hole of the P opens
    A($('.c path'), [{ transform: 'scale(1)' }, { transform: 'scale(0)' }], 890, 240, 'cubic-bezier(.6,0,.9,.4)');
    // makes room, the name comes out, everything flies to the header
    A(lk, [{ transform: T[0], offset: 0, easing: E }, { transform: T[1], offset: .32 }, { transform: T[1], offset: .68, easing: 'cubic-bezier(.7,0,.2,1)' }, { transform: 'none', offset: 1 }], 960, 1760, 'linear');
    A(wd, [{ transform: 'translateX(-102%)' }, { transform: 'none' }], 1340, 560, 'cubic-bezier(.16,.84,.24,1)');
    A($('.bg'), [{ opacity: 1 }, { opacity: 0 }], 2540, 380, 'ease-in-out').finished.then(end, end);
  };
  box.onclick = skip; for (const t of ['wheel', 'touchmove', 'keydown']) addEventListener(t, skip, { passive: true });
  Promise.race([document.fonts.load('600 23px RF', 'Prime'), new Promise(r => setTimeout(r, 500))]).then(go, go);
})();
