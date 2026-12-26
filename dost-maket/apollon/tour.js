// Прогулка по квартире. Точка = шесть картинок вокруг глаз и форма комнаты (расстояния до стен и мебели).
// На месте картинка точная; при переходе камера действительно едет через комнату, а две точки плавно сменяют друг друга.
window.Tour = (() => {
  const G = 128, FACES = 'neswud', BASIS = {n:[[0,1,0],[1,0,0],[0,0,1]],e:[[1,0,0],[0,-1,0],[0,0,1]],s:[[0,-1,0],[-1,0,0],[0,0,1]],w:[[-1,0,0],[0,1,0],[0,0,1]],u:[[0,0,1],[1,0,0],[0,-1,0]],d:[[0,0,-1],[1,0,0],[0,1,0]]};
  const EYE = 1.5, still = matchMedia('(prefers-reduced-motion:reduce)').matches, R = Math.PI / 180;
  const VS = `attribute vec2 st;attribute float d,e;uniform vec3 C,P,fd,fr,fu,vf,vr,vu;uniform vec4 pj;uniform float near;varying vec2 q;varying float g;
    void main(){vec3 k=normalize(fd+fr*(st.x*2.-1.)+fu*(1.-st.y*2.)),w=C+k*d-P;float z=dot(w,vf);gl_Position=vec4(dot(w,vr)*pj.x,dot(w,vu)*pj.y+pj.z*z,z-.02-near*.0014,z);q=st;g=e;}`;
  const FS = `precision highp float;varying vec2 q;varying float g;uniform sampler2D lo,hi;uniform vec4 cell,tile;uniform float a,h,cut;
    void main(){if(cut>.5&&g>.9)discard;vec3 c=texture2D(lo,cell.xy+clamp(q,.0012,.9988)*cell.zw).rgb;if(h>0.)c=mix(c,texture2D(hi,(q-tile.xy)*tile.z).rgb,h);gl_FragColor=vec4(c,cut>.5?a*(1.-smoothstep(.1,.9,g)):a);}`;
  let hold = null, cv, gl, U, stB, idx = [], data, spots = {}, cur = null, wait = 0, move = null, yaw = 0, pitch = 0, vy = 0, vp = 0, turn = null, drag = null, W = 0, H = 0, dpr = 1, on = false, dirty = true, last = 0, opt = {}, port, ready = null, ids = 0, busy = 0, marks = [], ratio = 0, slow = 1, lag = 0, calm = 0;
  const jobs = new Map, queue = [];

  // картинки распаковывает отдельный поток
  const work = p => { p.onmessage = async e => { const d = e.data; try { const b = new Blob([d.buf], {type: 'image/webp'}), o = []; for (const c of d.cut || [null]) o.push(await (c ? createImageBitmap(b, ...c) : createImageBitmap(b))); p.postMessage({id: d.id, o}, o); } catch (x) { p.postMessage({id: d.id, bad: 1}); } }; };
  const local = () => { const a = {}, b = {}; a.postMessage = d => setTimeout(() => b.onmessage({data: d})); b.postMessage = d => setTimeout(() => a.onmessage({data: d})); work(b); return a; };
  function thread() { const got = e => { const j = jobs.get(e.data.id); jobs.delete(e.data.id); if (j) e.data.bad ? j.no() : j.ok(e.data.o); }; try { port = new Worker(URL.createObjectURL(new Blob([`(${work})(self)`], {type: 'text/javascript'}))); port.onerror = () => { port = local(); port.onmessage = got; for (const j of jobs.values()) j.no(); jobs.clear(); }; } catch { port = local(); } port.onmessage = got; }
  async function pics(url, cut) { const r = await fetch(url); if (!r.ok) throw Error(url); const buf = await r.arrayBuffer(); return new Promise((ok, no) => { const id = ++ids; jobs.set(id, {ok, no}); port.postMessage({id, buf, cut}, [buf]); }); }

  function tex(m) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, m); m.close?.(); return t; }
  function start() {
    gl = cv.getContext('webgl', {alpha: false, antialias: true, stencil: true, powerPreference: 'high-performance'}); if (!gl) return false;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(o)); return o; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); ['st', 'd', 'e'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); gl.useProgram(p);
    U = new Proxy({}, {get: (o, n) => n in o ? o[n] : o[n] = gl.getUniformLocation(p, n)}); gl.uniform1i(U.lo, 0); gl.uniform1i(U.hi, 1);
    const st = new Float32Array((G + 1) ** 2 * 2); for (let j = 0, k = 0; j <= G; j++) for (let i = 0; i <= G; i++) { st[k++] = i / G; st[k++] = j / G; }
    stB = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, stB); gl.bufferData(gl.ARRAY_BUFFER, st, gl.STATIC_DRAW); idx = [];
    for (let t = 0; t < 4; t++) { const a = [], x = t % 2 * G / 2, y = (t >> 1) * G / 2; for (let j = y; j < y + G / 2; j++) for (let i = x; i < x + G / 2; i++) { const k = j * (G + 1) + i; a.push(k, k + 1, k + G + 1, k + 1, k + G + 2, k + G + 1); } const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(a), gl.STATIC_DRAW); idx.push({b, n: a.length}); }
    gl.enable(gl.DEPTH_TEST); gl.clearColor(.07, .055, .045, 1); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); for (const s of Object.values(spots)) { s.lo = null; s.hi = {}; s.geo = null; }
    return true;
  }
  function shape(s) {                      // форма комнаты вокруг точки
    if (s.geo) return; const b = atob(s.shape), n = (G + 1) ** 2, mk = a => { const x = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, x); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); return x; }; s.geo = {};
    for (let f = 0; f < 6; f++) {          // старший бит: здесь обрыв между двумя предметами
      const d = new Float32Array(n), e = new Uint8Array(n); for (let i = 0; i < n; i++) { const k = (f * n + i) * 2, h = b.charCodeAt(k + 1); d[i] = (b.charCodeAt(k) | (h & 127) << 8) / 1000; if (h & 128) e[i] = e[i + 1] = e[i + G + 1] = e[i + G + 2] = 255; }
      for (const lv of [150, 60]) { const o = e.slice(); for (let j = 0, k = 0; j <= G; j++) for (let i = 0; i <= G; i++, k++) if (o[k] < lv && Math.max(i && o[k - 1], i < G && o[k + 1], j && o[k - G - 1], j < G && o[k + G + 1]) > lv) e[k] = lv; }
      const [F, R, V] = BASIS[FACES[f]], ball = [];   // шар вокруг каждого куска: за спиной не рисуем
      for (let t = 0; t < 4; t++) { const q = []; for (let y = 0; y <= 8; y++) for (let x = 0; x <= 8; x++) { const i = t % 2 * G / 2 + x * G / 16, j = (t >> 1) * G / 2 + y * G / 16, a = i / G * 2 - 1, c = 1 - j / G * 2, w = d[j * (G + 1) + i] / Math.hypot(1, a, c); q.push(F.map((v, k) => (v + R[k] * a + V[k] * c) * w + (k < 2 ? s.at[k] : EYE))); } const m = [0, 1, 2].map(k => { const l = q.map(p => p[k]); return (Math.min(...l) + Math.max(...l)) / 2; }); ball.push([...m, Math.max(...q.map(p => Math.hypot(p[0] - m[0], p[1] - m[1], p[2] - m[2]))) + .5]); }
      s.geo[FACES[f]] = {d: mk(d), e: mk(e), ball};
    }
  }
  const base = n => { const s = spots[n]; return s.lo ? Promise.resolve() : s.wait ||= Promise.all([pics(`flat/${n}_low.webp`), s.shape || fetch(`flat/${n}.json`).then(r => { if (!r.ok) throw Error(n); return r.json(); })]).then(([o, g]) => { s.shape = g.shape || g; s.lo = tex(o[0]); shape(s); dirty = true; }).finally(() => s.wait = null); };
  function view() { const c = Math.cos(pitch), s = Math.sin(pitch), a = Math.sin(yaw), b = Math.cos(yaw); return {f: [a * c, b * c, s], r: [b, -a, 0], u: [-a * s, -b * s, c]}; }
  const fov = () => { const p = W < H; return (p ? 92 : 64) * R; };
  function lens() { const v = Math.tan(fov() / 2) / (opt.z || 1), top = opt.top || 0, bot = opt.bottom || 0; return {x: 1 / (v * W / H), y: 1 / v, o: (bot - top) / H * .85}; }

  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function sees(f, t, v) {                // насколько кусок стены в кадре: -1 нет, иначе близость к центру
    const [d, r, u] = BASIS[f], L = lens(); let best = -1;
    for (const x of [0, .5, 1]) for (const y of [0, .5, 1]) { const s = f < 'u' || f == 'w' ? [(t % 2 + x) / 2, ((t >> 1) + y) / 2] : [x, y], k = d.map((c, i) => c + r[i] * (s[0] * 2 - 1) + u[i] * (1 - s[1] * 2)), z = dot(k, v.f); if (z <= 0) continue; const X = dot(k, v.r) * L.x / z, Y = dot(k, v.u) * L.y / z + L.o; if (Math.abs(X) < 1.25 && Math.abs(Y) < 1.2) best = Math.max(best, 2 - Math.hypot(X, Y)); }
    return best;
  }
  const side = f => f != 'u' && f != 'd';
  function sharpen(n) {                    // чёткие картинки грузим только туда, куда смотрят
    if (busy >= 2 || queue.length > 4) return; const s = spots[n], v = view(), l = [];
    for (const f of FACES) { if (s.hi[f]) continue; let m = -1; for (let t = 0; t < (side(f) ? 4 : 1); t++) m = Math.max(m, sees(f, t, v)); if (m > 0) l.push([m + (side(f) ? 1 : 0), f]); }
    if (!l.length) return; l.sort((a, b) => b[0] - a[0]); const f = l[0][1], N = s.size / 2, cut = side(f) ? [[0, 0, N, N], [N, 0, N, N], [0, N, N, N], [N, N, N, N]] : null; s.hi[f] = {t: [], h: [0, 0, 0, 0], at: performance.now()}; busy++;
    pics(`flat/${n}_${f}.webp`, cut).then(o => o.forEach((m, i) => queue.push({n, f, i, m}))).catch(() => setTimeout(() => delete s.hi[f], 3000)).finally(() => busy--);
  }
  function upload() {
    const q = queue.shift(); if (!q) return; const s = spots[q.n], h = s.hi[q.f]; if (!h || (q.n != cur && q.n != move?.pts.at(-1))) { q.m.close?.(); if (h && !h.t.length) delete s.hi[q.f]; return; } h.t[q.i] = tex(q.m); dirty = true;
  }
  function tidy() {                        // лишнее из памяти телефона убираем
    const need = new Set([cur, ...(move ? move.pts : []), ...Object.values(spots[cur].via || {}).flat()]);
    for (const [n, s] of Object.entries(spots)) { if (n == cur) continue; for (const f in s.hi) if (s.hi[f].t.length) { s.hi[f].t.forEach(t => gl.deleteTexture(t)); delete s.hi[f]; } if (!s.room && s.lo && !need.has(n)) { gl.deleteTexture(s.lo); s.lo = null; } }
  }
  async function near() { tidy(); const c = cur; for (const n of spots[c].to) for (const p of [...(spots[c].via[n] || []), n]) { if (cur != c || move || !on) return; await base(p).catch(() => {}); } }
  function room(n, P, v, L, alpha, cut) {
    const s = spots[n]; if (!s?.lo) return; gl.uniform3f(U.C, s.at[0], s.at[1], EYE); gl.uniform1f(U.a, alpha); gl.uniform1f(U.cut, cut ? 1 : 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.lo);
    FACES.split('').forEach((f, i) => {
      const show = s.geo[f].ball.map(b => { const w = [b[0] - P[0], b[1] - P[1], b[2] - P[2]], z = dot(w, v.f), q = b[3]; return z > -q && Math.abs(dot(w, v.r)) * L.x < Math.max(0, z) + q * Math.hypot(1, L.x) && Math.abs(dot(w, v.u) * L.y + L.o * z) < Math.max(0, z) + q * (Math.hypot(1, L.y) + Math.abs(L.o)); }); if (!show.some(Boolean)) return;
      const [d, r, u] = BASIS[f], h = s.hi[f]; gl.uniform3fv(U.fd, d); gl.uniform3fv(U.fr, r); gl.uniform3fv(U.fu, u); gl.uniform4f(U.cell, i % 3 / 3, (i / 3 | 0) / 2, 1 / 3, 1 / 2);
      [stB, s.geo[f].d, s.geo[f].e].forEach((b, k) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, k ? 1 : 2, k == 2 ? gl.UNSIGNED_BYTE : gl.FLOAT, k == 2, 0, 0); });
      for (let t = 0; t < 4; t++) { if (!show[t]) continue; const k = side(f) ? t : 0, T = h?.t[k]; gl.uniform1f(U.h, T ? h.h[k] : 0); if (T) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T); side(f) ? gl.uniform4f(U.tile, t % 2 / 2, (t >> 1) / 2, 2, 0) : gl.uniform4f(U.tile, 0, 0, 1, 0); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx[t].b); gl.drawElements(gl.TRIANGLES, idx[t].n, gl.UNSIGNED_SHORT, 0); }
    });
  }
  const eye = () => move?.pos ? [...move.pos, EYE] : [...spots[cur].at, EYE];
  function draw() {
    const want = move || drag || Math.hypot(vy, vp) > .0002 || turn ? Math.min(dpr, 2) * slow : dpr; if (Math.abs(want - ratio) > .01 || cv.width != Math.round(W * want)) { ratio = want; cv.width = Math.round(W * want); cv.height = Math.round(H * want); }
    const v = view(), L = lens(), P = eye(); gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform3fv(U.P, P); gl.uniform3fv(U.vf, v.f); gl.uniform3fv(U.vr, v.r); gl.uniform3fv(U.vu, v.u); gl.uniform4f(U.pj, L.x, L.y, L.o, 0);
    if (!move) { room(cur, P, v, L, 1); }
    else {
      // подложка: обе точки целиком, с растянутыми краями
      const s = Math.min(1, Math.max(0, (move.k - .1) / .8)), m = s * s * (3 - 2 * s), F = move.from, T = move.to, mix = f => { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); f(); gl.disable(gl.BLEND); };
      room(F, P, v, L, 1); if (m > 0) { gl.clear(gl.DEPTH_BUFFER_BIT); mix(() => room(T, P, v, L, m)); }
      // сверху только настоящие поверхности: ближняя закрывает дальнюю, одинаковые плавно смешиваются
      gl.clear(gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); gl.colorMask(false, false, false, false); room(F, P, v, L, 1, true); room(T, P, v, L, 1, true); gl.colorMask(true, true, true, true);
      gl.depthMask(false); gl.depthFunc(gl.LEQUAL); gl.uniform1f(U.near, 1); gl.enable(gl.STENCIL_TEST);
      gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); mix(() => room(T, P, v, L, 1, true));
      gl.stencilFunc(gl.EQUAL, 1, 255); mix(() => room(F, P, v, L, 1 - m, true));
      gl.stencilFunc(gl.EQUAL, 0, 255); mix(() => room(F, P, v, L, 1, true));
      gl.disable(gl.STENCIL_TEST); gl.uniform1f(U.near, 0); gl.depthFunc(gl.LESS); gl.depthMask(true);
    }
    spotsOnFloor(v, L, P);
  }
  function project(p, P, v, L) { const w = [p[0] - P[0], p[1] - P[1], p[2] - P[2]], z = dot(w, v.f); return z < .15 ? null : [(dot(w, v.r) * L.x / z + 1) / 2 * W, (1 - dot(w, v.u) * L.y / z - L.o) / 2 * H, z]; }
  function spotsOnFloor(v, L, P) {
    const to = move ? [] : spots[cur].to;
    marks.forEach((b, i) => {
      const n = to[i], s = n && spots[n], p = s && project([...s.at, .02], P, v, L); if (!p || p[1] > H + 40) { b.hidden = true; return; }
      const g = Math.hypot(s.at[0] - P[0], s.at[1] - P[1]), rx = Math.max(17, Math.min(54, .27 * L.y * H / 2 / p[2])), ry = Math.max(6, rx * Math.min(.62, EYE / Math.hypot(g, EYE) * 1.05)); b.hidden = false; b.style.transform = `translate(${p[0]}px,${p[1]}px)`; const e = b.firstChild; e.style.width = rx * 2 + 'px'; e.style.height = ry * 2 + 'px'; b.dataset.n = n; const t = s.mark || s.room; if (b.lastChild.textContent != t) { b.lastChild.textContent = t; b.setAttribute('aria-label', 'Перейти: ' + t); }
    });
  }
  const wrap = a => { a %= 2 * Math.PI; return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a; };
  function route(a, b) { const q = [[a]], seen = new Set([a]); while (q.length) { const p = q.shift(), e = p[p.length - 1]; if (e == b) return p.slice(1); for (const n of spots[e].to) if (!seen.has(n)) { seen.add(n); q.push([...p, n]); } } return []; }
  function chain(a, b) { const r = route(a, b), o = [a]; let c = a; for (const n of r) { o.push(...(spots[c].via?.[n] || []), n); c = n; } return o; }
  function go(n, look) {                   // идём через промежуточные точки: так комната не рвётся по дороге
    if (!on || move || wait) return; vy = vp = 0; const see = spots[n].see, end = {y: see[0] * R, p: see[1] * R}; if (n == cur) { if (look) turn = end; dirty = true; return; }
    const id = wait = ++ids, pts = chain(cur, n); opt.room?.(spots[n].room, n);
    Promise.all(pts.map(base)).then(() => {
      if (wait != id) return; wait = 0; if (!on) return; const at = pts.map(p => spots[p].at), L = [0]; for (let i = 1; i < at.length; i++) L.push(L[i - 1] + Math.hypot(at[i][0] - at[i - 1][0], at[i][1] - at[i - 1][1]));
      const len = L[L.length - 1]; move = {pts, at, L, len, end: look ? end : null, t: 0, T: still ? 1 : Math.min(5200, 650 + len * 430), i: 0, from: pts[0], to: pts[1], k: 0}; dirty = true;
    }).catch(() => { if (wait == id) { wait = 0; opt.room?.(spots[cur].room, cur); opt.fail?.(); } });
  }
  function along(x) {                      // где мы сейчас на пути
    const m = move, d = x * x * (3 - 2 * x) * m.len; let i = m.i; while (i < m.L.length - 2 && d > m.L[i + 1]) i++; m.i = i; m.from = m.pts[i]; m.to = m.pts[i + 1]; m.k = Math.min(1, (d - m.L[i]) / (m.L[i + 1] - m.L[i])); m.left = m.len - d;
    const q = j => m.at[Math.max(0, Math.min(m.at.length - 1, j))], [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)], k = m.k, f = n => .5 * (2 * b[n] + (c[n] - a[n]) * k + (2 * a[n] - 5 * b[n] + 4 * c[n] - e[n]) * k * k + (3 * b[n] - a[n] - 3 * c[n] + e[n]) * k * k * k), o = [f(0), f(1)];
    if (m.end) { if (m.len > 2.2 && m.left > 1.3 && m.pos && Math.hypot(o[0] - m.pos[0], o[1] - m.pos[1]) > .004) { const w = Math.atan2(o[0] - m.pos[0], o[1] - m.pos[1]); turn = {y: w, p: -.1}; } else if (m.left <= 1.3 || m.len <= 2.2) turn = m.end; } m.pos = o;
  }
  function tick(t) {
    if (!on) return; requestAnimationFrame(tick); const raw = t - last || 16, dt = Math.min(50, raw); last = t; if (!cur || gl.isContextLost() || !spots[cur].lo) return;
    if (drag) { const k = 1 - Math.exp(-dt / 26), y = drag.ay - yaw, p = drag.ap - pitch; if (Math.abs(y) + Math.abs(p) > 1e-5) { yaw += y * k; pitch += p * k; dirty = true; } }
    else if (Math.abs(vy) + Math.abs(vp) > .00004) { yaw += vy * dt; pitch += vp * dt; const k = Math.exp(-dt / 240); vy *= k; vp *= k; dirty = true; } else if (vy || vp) { vy = vp = 0; dirty = true; }
    if (turn) { const y = wrap(turn.y - yaw), p = turn.p - pitch, k = still ? 1 : 1 - Math.exp(-dt / 260); if (Math.abs(y) + Math.abs(p) < .002 && !move) { yaw += y; pitch += p; turn = null; } else { const c = .0042 * dt; yaw += still ? y : Math.max(-c, Math.min(c, y * k)); pitch += p * k; } dirty = true; }
    pitch = Math.max(-1.05, Math.min(1.0, pitch));
    if (move) { move.t = hold == null ? move.t + dt : hold * move.T; const x = Math.min(1, move.t / move.T); along(x); dirty = true; if (x >= 1) { cur = move.pts[move.pts.length - 1]; if (move.end) turn = move.end; move = null; near(); } }
    const quick = drag && performance.now() - drag.t < 70 || move; if (queue.length && !quick) upload(); sharpen(move ? move.pts.at(-1) : cur);
    for (const h of Object.values(spots[cur].hi)) for (let i = 0; i < 4; i++) if (h.t[i] && h.h[i] < 1) { h.h[i] = Math.min(1, h.h[i] + dt / 180); dirty = true; }
    const moving = move || drag || vy || vp || turn; if (moving) { lag = raw > 24 && raw < 200 ? lag + 1 : Math.max(0, lag - .5); if (lag > 10 && slow > .55) { slow *= .8; lag = 0; } } else if (calm++ < 2) dirty = true; if (moving) calm = 0;
    if (dirty) { dirty = false; draw(); }
  }
  function size() { W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 3); dirty = true; }
  function wire() {
    const box = document.getElementById('marks'); for (let i = 0; i < 4; i++) { const b = document.createElement('button'); b.className = 'mark'; b.innerHTML = '<i></i><span></span>'; b.hidden = true; b.onclick = () => go(b.dataset.n); box.append(b); marks.push(b); }
    const rate = () => fov() / H * 1.05;
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); drag = {x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, ay: yaw, ap: pitch, t: performance.now(), far: 0}; vy = vp = 0; if (!move) turn = null; else move.end = null; };
    cv.onpointermove = e => { if (!drag) return; const n = performance.now(), dx = e.clientX - drag.lx, dy = e.clientY - drag.ly, r = rate(), T = Math.max(8, n - drag.t); drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); if (drag.far > 5) { turn = null; drag.ay -= dx * r; drag.ap = Math.max(-1.05, Math.min(1, drag.ap + dy * r)); vy = vy * .6 - dx * r / T * .4; vp = vp * .6 + dy * r / T * .4; opt.moved?.(); } drag.lx = e.clientX; drag.ly = e.clientY; drag.t = n; };
    cv.onpointerup = cv.onpointercancel = e => { if (!drag) return; const tap = drag.far <= 5 && e.type == 'pointerup', idle = performance.now() - drag.t > 90; if (idle || still) vy = vp = 0; vy = Math.max(-.003, Math.min(.003, vy)); vp = Math.max(-.002, Math.min(.002, vp)); drag = null; dirty = true; if (tap && !move) walkTo(e.clientX, e.clientY); };
    cv.onkeydown = e => { const k = e.key, s = {ArrowLeft: [-.35, 0], ArrowRight: [.35, 0], ArrowUp: 0, ArrowDown: 0}[k]; if (s) { e.preventDefault(); turn = {y: (turn ? turn.y : yaw) + s[0], p: pitch}; } else if (k == 'ArrowUp') { e.preventDefault(); walkTo(W / 2, H * .55); } else if (k == 'Escape') opt.close?.(); };
    addEventListener('resize', () => { if (on) { size(); opt.size?.(); } });
    cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { start(); queue.length = 0; if (cur) base(cur); dirty = true; });
  }
  function walkTo(x, y) {                  // нажали на пол или стену: идём к ближайшей точке в ту сторону
    const v = view(), L = lens(), X = (x / W * 2 - 1) / L.x, Y = (1 - y / H * 2 - L.o) / L.y, d = v.f.map((f, i) => f + v.r[i] * X + v.u[i] * Y), a = Math.atan2(d[0], d[1]), P = spots[cur].at; let b = null, m = .62;
    for (const n of spots[cur].to) { const p = spots[n].at, k = Math.abs(wrap(Math.atan2(p[0] - P[0], p[1] - P[1]) - a)); if (k < m) { m = k; b = n; } } if (b) go(b);
  }
  return {
    async open(o) {
      opt = o; cv ||= document.getElementById('t'); size();
      ready ||= (async () => { const r = await fetch('flat/flat.json'); if (!r.ok) throw Error('flat'); spots = await r.json(); for (const s of Object.values(spots)) s.hi = {}; thread(); if (!start()) throw Error('webgl'); wire(); })().catch(e => { ready = null; throw e; });
      await ready; const n = o.at || 'living'; await base(n); cur = n; move = null; wait = 0; yaw = spots[n].see[0] * R; pitch = spots[n].see[1] * R; if (!still && !o.exact) { yaw -= .30; turn = {y: spots[n].see[0] * R, p: pitch}; } vy = vp = 0; on = true; last = 0; dirty = true; requestAnimationFrame(tick); opt.room?.(spots[n].room, n); near();
    },
    close() { on = false; if (gl) for (const s of Object.values(spots)) { for (const f in s.hi) s.hi[f].t?.forEach(t => gl.deleteTexture(t)); s.hi = {}; } queue.forEach(q => q.m.close?.()); queue.length = 0; },
    go: n => go(n, true), rooms: () => ['living', 'pass', 'bedroom', 'study', 'bath', 'entry'].filter(n => spots[n]).map(n => [n, spots[n].room]), size(o) { Object.assign(opt, o); size(); }, set(o) { Object.assign(opt, o); dirty = true; }, freeze(k) { hold = k; dirty = true; }, state: () => ({cur, move: !!move, yaw: yaw / R, pitch: pitch / R, hi: cur ? Object.values(spots[cur].hi).reduce((a, h) => a + h.t.length, 0) : 0, q: queue.length, busy}), look(y, p) { yaw = y * R; pitch = p * R; turn = null; dirty = true; }
  };
})();
