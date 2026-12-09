/* Animated version of the paper's method figure (Fig. 2). */
(() => {
  const host = document.getElementById('mf'); if (!host) return;
  const NS = 'http://www.w3.org/2000/svg', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const PINK = '#c2185b', PURP = '#7b4bb0', BLUE = '#1f6fd1', OR = '#e8890c', GR = '#1f8a5b', INK = '#18232d', SOFT = '#5b6873', BOX = '#e3eaf3', BOXS = '#8fa3b8';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1800 660'); svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'FAWN method: a shared encoder, an autoregressive latent world model, a waypoint decoder and, during training only, two L1 losses');
  host.append(svg);
  const defs = el('defs', {}, svg);
  defs.innerHTML = `<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker>
  <marker id="aho" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0L10 5L0 10z" fill="${OR}"/></marker>
  <marker id="ahp" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0L10 5L0 10z" fill="${PURP}"/></marker>
  <marker id="ahb" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0L10 5L0 10z" fill="${BLUE}"/></marker>
  <marker id="ahg" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0L10 5L0 10z" fill="${GR}"/></marker>`;

  function el(tag, a, parent) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); (parent || svg).append(e); return e }
  function g(cls, parent) { return el('g', cls ? { class: cls } : {}, parent) }
  // text with optional math: base, sub, sup; italic serif when m=true
  function tx(x, y, base, o = {}, parent) {
    const t = el('text', { x, y, 'font-size': o.fs || 22, fill: o.c || INK, 'text-anchor': o.a || 'start', 'font-weight': o.w || 400, 'font-family': o.m ? 'Cambria,"Times New Roman",serif' : 'Inter,system-ui,sans-serif', 'font-style': o.m ? 'italic' : 'normal' }, parent);
    if (o.rot) t.setAttribute('transform', `rotate(${o.rot} ${x} ${y})`);
    const b = el('tspan', {}, t); b.textContent = base;
    if (o.sub) { const s = el('tspan', { 'baseline-shift': 'sub', 'font-size': (o.fs || 22) * .72 }, t); s.textContent = o.sub }
    if (o.sup) { const s = el('tspan', { 'baseline-shift': 'super', 'font-size': (o.fs || 22) * .72 }, t); s.textContent = o.sup }
    if (o.after) { const s = el('tspan', { 'font-style': 'normal', 'font-family': 'Inter,system-ui,sans-serif', 'font-size': (o.fs || 22) * .86, fill: o.ac || SOFT }, t); s.textContent = o.after }
    return t
  }
  function lab(x, y, w, base, sub, parent, fs = 22) { el('rect', { x: x - 6, y: y - fs + 1, width: w, height: fs + 14, rx: 5, fill: 'rgba(15,22,30,.72)' }, parent); return tx(x, y, base, { m: 1, sub, c: '#fff', fs }, parent) }
  function line(pts, o = {}, parent) { return el('path', { d: 'M' + pts.map(p => p.join(',')).join('L'), fill: 'none', stroke: o.c || INK, 'stroke-width': o.w || 2.5, 'stroke-dasharray': o.dash || '', 'marker-end': o.arrow ? `url(#${o.arrow})` : '', 'stroke-linejoin': 'round' }, parent) }
  function rbox(x, y, w, h, o = {}, parent) { return el('rect', { x, y, width: w, height: h, rx: o.r ?? 10, fill: o.f || BOX, stroke: o.s || BOXS, 'stroke-width': o.sw || 2 }, parent) }
  function img(x, y, w, h, src, c, parent) { const gg = g('', parent); el('image', { href: src, x, y, width: w, height: h, preserveAspectRatio: 'xMidYMid slice' }, gg); el('rect', { x, y, width: w, height: h, fill: 'none', stroke: c, 'stroke-width': 4 }, gg); return gg }
  // heat tile: n x n cells
  const ramp = { or: t => `hsl(${34 - t * 12},${80 + t * 15}%,${92 - t * 48}%)`, bl: t => `hsl(${210 + t * 6},${55 + t * 20}%,${92 - t * 50}%)`, pu: t => `hsl(${275 - t * 10},${35 + t * 25}%,${88 - t * 40}%)`, pk: t => `hsl(${330},${45 + t * 30}%,${88 - t * 40}%)` };
  function tile(x, y, s, kind, n = 6, stack = 2, parent) {
    const gg = g('', parent);
    for (let k = stack; k >= 0; k--) {
      const ox = k * 7, oy = -k * 7, sub = g('', gg);
      el('rect', { x: x + ox, y: y + oy, width: s, height: s, fill: '#fff', stroke: kind === 'or' ? OR : kind === 'bl' ? BLUE : PURP, 'stroke-width': 1.5 }, sub);
      if (k === 0) for (let i = 0; i < n; i++)for (let j = 0; j < n; j++) el('rect', { x: x + i * s / n, y: y + j * s / n, width: s / n + .4, height: s / n + .4, fill: ramp[kind](Math.random()) }, sub);
    }
    return gg
  }

  /* ---------- layers ---------- */
  const L = {}; ['enc', 'wm', 'dec', 'trn'].forEach(k => L[k] = g('ly'));
  // Inputs + encoder
  const inG = g('', L.enc);
  const iG = img(14, 12, 140, 105, 'assets/method/goal.jpg', PINK, inG); lab(22, 104, 36, 'I', 'g', inG);
  [0, 1, 2].forEach(k => img(14 + k * 6, 182 + k * 6, 140, 105, `assets/method/past_${3 - k}.jpg`, PURP, inG)); lab(34, 282, 92, 'I', 't−P:t−1', inG, 20);
  img(14, 338, 140, 105, 'assets/method/current.jpg', BLUE, inG); lab(22, 432, 32, 'I', 't', inG);
  const encP = el('polygon', { points: '192,6 274,46 274,314 192,354', fill: BOX, stroke: BOXS, 'stroke-width': 2 }, L.enc);
  tx(242, 180, 'Shared encoder E', { fs: 23, rot: -90, a: 'middle', sub: 'θ' }, L.enc);
  const encArrows = g('flow', L.enc);
  line([[157, 64], [190, 64]], { arrow: 'ah' }, encArrows); line([[170, 240], [190, 240]], { arrow: 'ah' }, encArrows); line([[157, 390], [232, 390], [232, 338]], { arrow: 'ah' }, encArrows);
  line([[276, 89], [313, 89]], { arrow: 'ah' }, encArrows); line([[276, 198], [315, 198]], { arrow: 'ah' }, encArrows);

  // World model panel
  rbox(298, 4, 1168, 282, { f: '#f1f4f8', s: '#cdd6e0', r: 12 }, L.wm);
  tx(316, 34, 'Autoregressive latent world model', { fs: 25, w: 650 }, L.wm);
  const ctxG = g('', L.wm); tx(320, 68, 'context ', { fs: 20, c: SOFT }, ctxG).append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'c', }));
  [['pk'], ['pu'], ['pu'], ['pu']].forEach(([k], i) => tile(316 + i * 27, 77, 25, k, 4, 0, ctxG));
  const ztG = g('', L.wm); tile(318, 166, 62, 'bl', 6, 2, ztG); tx(338, 250, 'z', { m: 1, sub: 't', fs: 24, w: 700 }, ztG);
  const SX = [452, 763, 1153], FX = [582, 893, 1283], ZX = [672, 984, 1374], LAB = ['1', '2', 'H'];
  const purp = line([[424, 89], [1190, 89]], { c: PURP, w: 3 }, L.wm);
  const steps = SX.map((sx, i) => {
    const s = g('', L.wm);
    tx(sx + 130, 72, 'step ', { fs: 21, c: SOFT, a: 'middle', after: '' }, s).append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'i = ' + LAB[i] }));
    line([[sx + 35, 89], [sx + 35, 140]], { c: PURP, w: 3, arrow: 'ahp' }, s);
    const pi = g('pulse', s); rbox(sx, 142, 70, 76, {}, pi); tx(sx + 35, 190, 'π', { m: 1, sub: 'ϕ', fs: 28, a: 'middle' }, pi);
    line([[sx + 72, 180], [FX[i] - 4, 180]], { arrow: 'ah' }, s); tx(sx + 100, 170, 'A', { fs: 21, w: 700, sup: '(i)', a: 'middle' }, s);
    const fp = g('pulse', s); rbox(FX[i], 142, 70, 76, {}, fp); tx(FX[i] + 35, 190, 'F', { m: 1, sub: 'ψ', fs: 28, a: 'middle' }, fp);
    line([[FX[i] + 72, 180], [ZX[i] - 4, 180]], { arrow: 'ah' }, s);
    const z = g('zt', s); tile(ZX[i], 150, 62, 'or', 6, 2, z); tx(ZX[i] + 44, 124, 'ẑ', { m: 1, sub: 't+' + LAB[i], fs: 24, a: 'middle', w: 700 }, z);
    // state feedback ticks
    const fb = g('fb', s);
    line([[ZX[i] + 34, 214], [ZX[i] + 34, 250]], { c: OR, w: 3 }, fb);
    return { s, pi, fp, z, fb }
  });
  tx(1100, 188, '· · ·', { fs: 30, a: 'middle', c: SOFT }, L.wm);
  // all states line
  const stB = line([[382, 200], [408, 200], [408, 250], [705, 250]], { c: BLUE, w: 3 }, L.wm);
  [487, 617].forEach(x => line([[x, 250], [x, 222]], { c: BLUE, w: 3, arrow: 'ahb' }, L.wm));
  const stO = [line([[705, 250], [1016, 250]], { c: OR, w: 3 }, L.wm), line([[1016, 250], [1405, 250]], { c: OR, w: 3, dash: '' }, L.wm)];
  const upO = [[798, 928], [1188, 1318]].map(xs => { const gg = g('', L.wm); xs.forEach(x => line([[x, 250], [x, 222]], { c: OR, w: 3, arrow: 'aho' }, gg)); return gg });
  tx(420, 276, 'all states so far ', { fs: 20, c: SOFT }, L.wm).append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'S', 'font-weight': 700 }));

  // Decoder panel
  rbox(298, 304, 1168, 186, { f: '#f1f4f8', s: '#cdd6e0', r: 12 }, L.dec);
  tx(328, 398, 'Waypoint decoder', { fs: 19, w: 650, rot: -90, a: 'middle' }, L.dec);
  const drops = g('', L.dec); [705, 1016, 1406].forEach(x => line([[x, 250], [x, 320]], { c: OR, w: 3 }, drops)); line([[1406, 320], [395, 320], [395, 372]], { c: OR, w: 3, arrow: 'aho' }, drops);
  const D = []; // decoder sub-steps
  D[0] = g('', L.dec); tile(366, 382, 58, 'or', 6, 2, D[0]); tx(396, 468, 'ẑ', { m: 1, sub: 't+i', fs: 23, a: 'middle', w: 700 }, D[0]);
  D[1] = g('', L.dec); line([[424, 382], [502, 376]], { c: OR, w: 1.5, dash: '5 4' }, D[1]); line([[424, 440], [502, 446]], { c: OR, w: 1.5, dash: '5 4' }, D[1]);
  { const s = 72, x = 502, y = 376, gg = g('', D[1]); for (let i = 0; i < 6; i++)for (let j = 0; j < 6; j++) { const d = Math.hypot(i - 3.3, j - 2.6); el('rect', { x: x + i * s / 6, y: y + j * s / 6, width: s / 6 + .4, height: s / 6 + .4, fill: ramp.or(Math.max(0, 1 - d / 3.6) * .9 + Math.random() * .1) }, gg) } el('rect', { x, y, width: s, height: s, fill: 'none', stroke: OR, 'stroke-width': 3 }, gg); tx(540, 466, 'one channel, h×w', { fs: 19, c: SOFT, a: 'middle' }, D[1]); }
  tx(733, 350, 'Spatial softmax', { fs: 20, w: 650, a: 'middle', after: ', for each of the C channels' }, D[1]);
  D[2] = g('', L.dec); line([[580, 412], [672, 412]], { arrow: 'ah' }, D[2]); tx(626, 403, 'softmax', { fs: 19, c: SOFT, a: 'middle' }, D[2]);
  { const s = 70, x = 680, y = 377, gg = g('', D[2]); el('rect', { x, y, width: s, height: s, fill: '#fff6ea', stroke: OR, 'stroke-width': 2 }, gg); el('rect', { x: x + 38, y: y + 28, width: 14, height: 14, fill: OR }, gg); el('circle', { cx: x + 45, cy: y + 38, r: 6, fill: '#fff', stroke: INK, 'stroke-width': 2.5 }, gg); tx(715, 466, 'probabilities', { fs: 19, c: SOFT, a: 'middle' }, D[2]); }
  D[3] = g('', L.dec); line([[756, 412], [890, 412]], { arrow: 'ah' }, D[3]); tx(824, 402, 'weighted mean', { fs: 19, c: SOFT, a: 'middle' }, D[3]); tx(930, 420, '(x, y)', { m: 1, fs: 24, a: 'middle' }, D[3]);
  D[4] = g('', L.dec); line([[972, 412], [1052, 412]], { arrow: 'ah' }, D[4]); tx(1012, 402, '×C', { fs: 19, c: SOFT, a: 'middle', m: 1 }, D[4]);
  for (let i = 0; i < 16; i++) el('rect', { x: 1058 + i * 6.3, y: 401, width: 6.6, height: 22, fill: ramp.or(Math.random()) }, D[4]); el('rect', { x: 1058, y: 401, width: 100, height: 22, fill: 'none', stroke: OR, 'stroke-width': 2 }, D[4]);
  tx(1108, 452, 'u', { m: 1, sub: 't+i', fs: 23, a: 'middle', w: 700, after: ' ∈ ℝ²ᶜ', ac: INK }, D[4]);
  D[5] = g('', L.dec); line([[1162, 412], [1258, 412]], { arrow: 'ah' }, D[5]); tx(1210, 400, '+ e', { m: 1, sub: 'i', fs: 21, a: 'middle' }, D[5]);
  el('polygon', { points: '1262,374 1360,390 1360,434 1262,450', fill: BOX, stroke: BOXS, 'stroke-width': 2 }, D[5]); tx(1306, 420, 'MLP ', { fs: 20, a: 'middle', w: 600 }, D[5]).append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'g' })); tx(1310, 470, 'same weights', { fs: 18, c: SOFT, a: 'middle' }, D[5]);
  D[6] = g('', L.dec); line([[1362, 412], [1398, 412]], { arrow: 'ah' }, D[6]); el('circle', { cx: 1416, cy: 412, r: 12, fill: OR }, D[6]); tx(1416, 452, 'ŵ', { m: 1, sub: 't+i', fs: 22, a: 'middle', c: OR, w: 700 }, D[6]);
  // waypoint curve
  const WP = [[1508, 468], [1546, 462], [1583, 449], [1620, 430], [1658, 406], [1696, 378], [1734, 346], [1772, 308]];
  const curve = g('', L.dec); const cl = line(WP, { c: OR, w: 3 }, curve); const wpd = WP.map(p => el('circle', { cx: p[0], cy: p[1], r: 9, fill: OR, stroke: '#fff', 'stroke-width': 2 }, curve));
  const wl = tx(1500, 392, 'waypoints ', { fs: 21, c: OR, after: '' }, curve); wl.append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'Ŵ', 'font-style': 'italic', 'font-family': 'Cambria,serif' }));
  const toC = el('path', { d: 'M1430,428 C1446,470 1470,476 1494,470', fill: 'none', stroke: OR, 'stroke-width': 2.5, 'stroke-dasharray': '6 5', 'marker-end': 'url(#aho)' }, curve);

  // legend (top right, as in the paper)
  const LG = g('', L.wm), lx = 1492;
  const lgRow = (y, draw, t1, t2) => { draw(y); tx(lx + 84, y + 4, t1, { fs: 19, w: 650 }, LG); tx(lx + 84, y + 26, t2, { fs: 17, c: SOFT }, LG) };
  lgRow(20, y => { rbox(lx, y - 14, 52, 44, { r: 8 }, LG); tx(lx + 26, y + 16, 'π', { m: 1, sub: 'ϕ', fs: 24, a: 'middle' }, LG) }, 'Transition model', 'infers motion');
  lgRow(78, y => { rbox(lx, y - 14, 52, 44, { r: 8 }, LG); tx(lx + 26, y + 16, 'F', { m: 1, sub: 'ψ', fs: 24, a: 'middle' }, LG) }, 'Forward model', 'predicts the next state');
  lgRow(136, y => tx(lx + 26, y + 14, 'A', { fs: 22, w: 700, sup: '(i)', a: 'middle' }, LG), 'Motion features', 'from π, fed to F');
  lgRow(194, y => tile(lx + 6, y - 12, 38, 'or', 5, 1, LG), 'Latent state z, ẑ', 'C × h × w features');
  lgRow(252, y => { for (let i = 0; i < 10; i++) el('rect', { x: lx + i * 5.6, y: y - 2, width: 6, height: 16, fill: ramp.or(Math.random()) }, LG) }, 'Keypoints u', 'C (x, y) pairs');
  // Training only
  rbox(6, 514, 1788, 134, { f: '#eef7f1', s: GR, sw: 2.5, r: 12 }, L.trn);
  tx(18, 542, 'Training only', { fs: 23, w: 700, c: GR }, L.trn);
  const T0 = g('', L.trn); [2, 1, 0].forEach(k => img(14 + k * 5, 560 - k * 5, 104, 70, `assets/method/future_${k + 1}.jpg`, GR, T0)); lab(22, 618, 90, 'I', 't+1:t+H', T0, 18);
  line([[131, 596], [157, 596]], { arrow: 'ah' }, T0); el('polygon', { points: '160,557 212,572 212,620 160,635', fill: BOX, stroke: BOXS, 'stroke-width': 2 }, T0); tx(186, 602, 'E', { m: 1, sub: 'θ', fs: 22, a: 'middle' }, T0);
  line([[214, 596], [236, 596]], { arrow: 'ah' }, T0); rbox(238, 570, 180, 52, { r: 8 }, T0); tx(328, 603, 'Spatial softmax', { fs: 21, a: 'middle' }, T0);
  line([[420, 596], [630, 596]], { arrow: '' }, T0); line([[522, 610], [532, 582]], { w: 3 }, T0); line([[532, 610], [542, 582]], { w: 3 }, T0); tx(537, 632, 'stop gradient', { fs: 18, c: SOFT, a: 'middle' }, T0);
  tx(640, 603, 'u*', { m: 1, sub: 't+1:t+H', fs: 23, w: 700 }, T0); line([[748, 596], [846, 596]], { arrow: 'ah' }, T0);
  const Lw = g('', L.trn); rbox(850, 568, 198, 54, { f: '#fff', s: GR, sw: 3, r: 8 }, Lw); tx(949, 604, 'ℒ', { m: 1, sub: 'wm', fs: 25, a: 'middle', w: 700, c: GR, after: ' latent L1', ac: GR }, Lw);
  const Lp = g('', L.trn); tx(1200, 603, 'Recorded poses ', { fs: 21, after: '' }, Lp).append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'w*', 'font-style': 'italic', 'font-family': 'Cambria,serif', 'font-weight': 700 })); line([[1478, 596], [1536, 596]], { arrow: 'ah' }, Lp);
  rbox(1540, 568, 238, 54, { f: '#fff', s: GR, sw: 3, r: 8 }, Lp); tx(1659, 604, 'ℒ', { m: 1, sub: 'p2p', fs: 25, a: 'middle', w: 700, c: GR, after: ' waypoint L1', ac: GR }, Lp);
  const dashW = line([[1182, 424], [1182, 500], [948, 500], [948, 562]], { c: GR, dash: '8 6', arrow: 'ahg' }, L.trn); tx(962, 550, 'predicted ', { fs: 19, c: GR, after: '' }, L.trn).append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'u', 'font-style': 'italic', 'font-weight': 700 }));
  const dashP = line([[1658, 418], [1658, 562]], { c: GR, dash: '8 6', arrow: 'ahg' }, L.trn); tx(1520, 550, 'predicted ', { fs: 19, c: GR, after: '' }, L.trn).append(Object.assign(document.createElementNS(NS, 'tspan'), { textContent: 'Ŵ', 'font-style': 'italic', 'font-family': 'Cambria,serif' }));

  /* ---------- animation ---------- */
  const chips = [...document.querySelectorAll('#mfs button:not(.mfp)')], cap = document.getElementById('mfc');
  const CAP = ['A shared encoder turns the goal image, the past views and the current view into latent feature maps.',
    'The transition model infers motion from the context and all states so far; the forward model predicts the next latent state, which is appended. This repeats H = 8 times.',
    'Each predicted state is decoded into its own waypoint: spatial softmax per channel, a temporal encoding, and one shared MLP.',
    'Training only: encoded future frames give stop-gradient latent targets, and recorded poses supervise the waypoints.'];
  const PH = [0, 1600, 6400, 11600, 15000, 16800]; // phase starts, end, loop
  const op = (e, v) => { e.style.opacity = v };
  const fade = (a, b, t) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  function render(t) {
    const ph = t < PH[1] ? 0 : t < PH[2] ? 1 : t < PH[3] ? 2 : 3;
    chips.forEach((c, i) => c.setAttribute('aria-pressed', i === ph)); if (cap.dataset.p != ph) { cap.dataset.p = ph; cap.textContent = CAP[ph] }
    // encoder
    op(inG, .35 + .65 * fade(0, 300, t)); encArrows.style.strokeDashoffset = 0;
    op(encArrows, fade(300, 900, t)); op(ctxG, fade(900, 1300, t)); op(ztG, fade(1000, 1400, t));
    op(L.enc, 1);
    // wm
    const w0 = PH[1], per = 1500;
    op(purp, fade(w0, w0 + 300, t));
    steps.forEach((s, i) => {
      const a = w0 + 200 + i * per; op(s.s, .25 + .75 * fade(a, a + 200, t));
      s.pi.classList.toggle('hot', t > a && t < a + 500); s.fp.classList.toggle('hot', t > a + 500 && t < a + 1000);
      op(s.z, fade(a + 900, a + 1150, t)); op(s.fb, fade(a + 1150, a + 1400, t));
    });
    op(stB, fade(w0, w0 + 300, t)); op(stO[0], fade(w0 + 200 + per + 0, w0 + 200 + per + 300, t)); op(stO[1], fade(w0 + 200 + 2 * per, w0 + 200 + 2 * per + 300, t));
    op(upO[0], fade(w0 + 200 + 1.0 * per - 200, w0 + 200 + per, t)); op(upO[1], fade(w0 + 200 + 2 * per - 200, w0 + 200 + 2 * per, t));
    // decoder
    const d0 = PH[2]; op(drops, fade(d0, d0 + 400, t));
    D.forEach((d, i) => op(d, .15 + .85 * fade(d0 + 300 + i * 450, d0 + 550 + i * 450, t)));
    const c0 = d0 + 300 + 7 * 450; op(cl, fade(c0, c0 + 300, t) * .9); op(toC, fade(c0 - 450, c0 - 200, t)); op(wl, fade(c0 - 450, c0 - 200, t));
    wpd.forEach((p, i) => { const v = fade(c0 - 400 + i * 260, c0 - 250 + i * 260, t); p.style.opacity = v; p.setAttribute('r', 9 + 5 * Math.max(0, 1 - Math.abs((t - (c0 - 250 + i * 260)) / 180))) });
    // training
    const tr = PH[3]; op(L.trn, t < tr ? .12 : .12 + .88 * fade(tr, tr + 500, t)); op(dashW, fade(tr + 400, tr + 900, t)); op(dashP, fade(tr + 700, tr + 1200, t));
  }
  let t = still ? PH[4] - 1 : 0, last = 0, run = !still, vis = false;
  const btn = document.getElementById('mfp'), setB = () => { btn.setAttribute('aria-label', run ? 'Pause' : 'Play'); btn.querySelector('path').setAttribute('d', run ? 'M4 2h3v12H4zM9 2h3v12H9z' : 'M5 2.8v10.4L13.2 8z') };
  btn.onclick = () => { run = !run; setB() }; setB();
  chips.forEach((c, i) => c.onclick = () => { t = PH[i]; if (still) t = PH[i + 1] - 1; render(t) });
  new IntersectionObserver(es => es.forEach(e => vis = e.isIntersecting)).observe(host);
  function tick(now) { const dt = Math.min(now - (last || now), 60); last = now; if (run && vis) { t += dt; if (t > PH[5]) t = 0; render(t) } requestAnimationFrame(tick) }
  render(t); requestAnimationFrame(tick);
})();
