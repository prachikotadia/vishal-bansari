/* The varmala at the foot of the page. The picture is cut into parts; each part is a soft mesh that is bent a little every
   frame, so bodies lean, cloth sways and garlands swing. Positions below are pixels of the original 626 x 626 picture. */
window.Varmala = (box, { calm = false } = {}) => {
  const BOX = { 'bride': [70, 110, 370, 566], 'bride-arm': [234, 140, 352, 240], 'groom': [374, 60, 552, 556], 'groom-far': [312, 150, 400, 240], 'groom-near': [354, 142, 500, 242], 'garland': [312, 134, 392, 370], 'worn': [390, 148, 476, 362] };
  const LOOP = 22, WALK = 4.1, B = 5.2, G = 9.6, JOIN = 13.2;          /* seconds: walk in, bride gives, groom gives, hands join */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };
  const pulse = (t, a, b, c, d) => sm(a, b, t) * (1 - sm(c, d, t));
  const rot = (x, y, px, py, a, s = 1) => { const c = Math.cos(a) * s, n = Math.sin(a) * s; x -= px; y -= py; return [px + x * c - y * n, py + x * n + y * c]; };

  const cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'વર અને કન્યા એકબીજાને વરમાળા પહેરાવે છે');
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
  const plain = () => { box.innerHTML = '<img src="varmala/still.webp" alt="વર અને કન્યા એકબીજાને વરમાળા પહેરાવે છે">'; };
  if (!gl) { plain(); return null; }

  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;attribute vec2 u;uniform vec4 v;varying vec2 q;void main(){q=u;gl_Position=vec4((p.x-v.x)*v.z,(v.y-p.y)*v.w,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 q;uniform sampler2D t;uniform float a;void main(){gl_FragColor=texture2D(t,q)*a;}'));
  gl.linkProgram(pr); gl.useProgram(pr);
  const L = n => gl.getUniformLocation(pr, n), uV = L('v'), uA = L('a'), aP = gl.getAttribLocation(pr, 'p'), aU = gl.getAttribLocation(pr, 'u');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.enableVertexAttribArray(aP); gl.enableVertexAttribArray(aU);
  const texture = src => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  };
  const buffer = (type, data, use) => { const b = gl.createBuffer(); gl.bindBuffer(type, b); gl.bufferData(type, data, use); return b; };
  const part = (img, [x0, y0, x1, y1], step) => {
    const nx = Math.ceil((x1 - x0) / step), ny = Math.ceil((y1 - y0) / step), src = [], uv = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { uv.push(i / nx, j / ny); src.push(mix(x0, x1, i / nx), mix(y0, y1, j / ny)); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; idx.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
    return { tex: texture(img), src, out: new Float32Array(src.length), pos: buffer(gl.ARRAY_BUFFER, src.length * 4, gl.DYNAMIC_DRAW), uv: buffer(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW), idx: buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW), n: idx.length, row: nx * 6, y0, dy: (y1 - y0) / ny };
  };
  /* from / to limit the drawing to some rows, used to put the top of a garland behind the neck */
  const draw = (m, f, alpha = 1, from = 0, to = 1e9) => {
    if (alpha <= .003) return;
    for (let i = 0; i < m.src.length; i += 2) { const q = f(m.src[i], m.src[i + 1]); m.out[i] = q[0]; m.out[i + 1] = q[1]; }
    gl.bindTexture(gl.TEXTURE_2D, m.tex); gl.uniform1f(uA, alpha);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.pos); gl.bufferSubData(gl.ARRAY_BUFFER, 0, m.out); gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.uv); gl.vertexAttribPointer(aU, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.idx);
    const a = clamp(Math.round((from - m.y0) / m.dy), 0, m.n / m.row) * m.row, b = clamp(Math.round((to - m.y0) / m.dy), 0, m.n / m.row) * m.row;
    if (b > a) gl.drawElements(gl.TRIANGLES, b - a, gl.UNSIGNED_SHORT, a * 2);
  };

  /* ---- who does what, when */
  let P, petals, petalTex, view = [320, 300, 1, 1], halfW = 250;
  const who = {
    b: { dir: 1, waist: [245, 280], neck: [243, 196], ny: 196, arm: [247, 220], hand: [333, 163], legs: 300 },
    g: { dir: -1, waist: [440, 280], neck: [440, 172], ny: 172, arm: [468, 203], hand: [371, 163], legs: 285 },
  };
  /* springs make every movement start softly, overshoot a hair and settle, the way a body does */
  let spring = {};
  const follow = (k, target, dt, stiff = 60, damp = 13) => { const s = spring[k] ||= { x: target, v: 0 }; s.v += (stiff * (target - s.x) - damp * s.v) * dt; s.x += s.v * dt; return s.x; };

  const act = {};
  const settle = (t, dt) => {
    const away = halfW + 70, inn = 1 - Math.pow(1 - clamp(t / WALK), 1.7), breath = Math.sin(t * 1.9);
    const far = mix(away, 0, inn), pace = clamp(1 - t / WALK) > 0 ? sm(0, .25, 1 - t / WALK) : 0;
    const giveB = pulse(t, B - .5, B + .9, B + 2.1, B + 3.1), bowG = pulse(t, B - .2, B + .9, B + 1.7, B + 2.9);
    const giveG = pulse(t, G - .5, G + .9, G + 2.1, G + 3.1), bowB = pulse(t, G - .2, G + .9, G + 1.7, G + 2.9), join = sm(JOIN, JOIN + 1.4, t);
    Object.assign(act.b, {
      x: -far - 34 + follow('bx', giveB * 46 + join * 22, dt), y: -giveB * 9, walk: pace, phase: far / 46 * Math.PI,
      bend: follow('bb', giveB * .07 + bowB * .13 + join * .02 + pace * .03, dt) + breath * .004, head: follow('bh', bowB * .2 - giveB * .1 + join * .05 + Math.sin(t * .9) * .025, dt, 40, 9), dip: follow('bd', bowB * 9, dt),
    });
    Object.assign(act.g, {
      x: far + 34 - follow('gx', giveG * 36 + join * 24, dt), y: 0, walk: pace, phase: far / 46 * Math.PI + .6,
      bend: -follow('gb', giveG * .07 + bowG * .29 + join * .03 + pace * .03, dt) - breath * .004, head: -follow('gh', bowG * .3 + giveG * .1 + join * .06 + Math.sin(t * .8 + 1) * .025, dt, 40, 9), dip: follow('gd', bowG * 17, dt),
    });
  };
  /* bend a point of a person. fixed = part of the raised arm, which moves with the shoulder only */
  const body = (a, x, y, time, fixed) => {
    const w = who[a.k], top = w.waist[1];
    let X = x, Y = y;
    if (!fixed) {
      const h = sm(w.ny + 8, w.ny - 14, Y); if (h) [X, Y] = rot(X, Y, w.neck[0], w.neck[1], a.head * h);
      if (y > top) {                                                   /* cloth below the waist */
        const d = (y - top) / 260, wind = Math.sin(time * 1.7 - y * .016 + x * .012) * 4.5 + Math.sin(time * 2.9 + x * .03) * 1.4;
        if (a.k === 'b') { X += d * d * wind * 1.25 - a.walk * d * d * 16 + Math.sin(a.phase * 1 + y * .01) * a.walk * d * 5; Y += Math.sin(time * 1.7 + x * .022) * d * 2.4 + Math.abs(Math.sin(a.phase)) * a.walk * d * -3; }
        else if (y < 452) X += d * d * wind * .8 + Math.sin(a.phase) * a.walk * d * 5;
      }
      if (a.k === 'b' && y > 225) { const v = sm(205, 80, x) * sm(225, 330, y) * (1 - sm(400, 460, y)); X += Math.sin(time * 1.8 + y * .02) * 7 * v; Y += Math.sin(time * 2.1 + x * .035) * 9 * v; }
      if (a.k === 'g') {
        if (x > 476 && y > 225 && y < 345) { const v = clamp((x - 476) / 74) ** 1.4; Y += Math.sin(time * 2.4 - x * .05) * 11 * v - a.walk * 12 * v; X += Math.sin(time * 1.9 - x * .03) * 5 * v; }
        if (y > 440) { const k = sm(440, 545, y), s = sm(434, 450, x), sw = Math.sin(a.phase); X += mix(sw, -sw, s) * 17 * k * a.walk; Y -= Math.max(0, mix(1, -1, s) * Math.cos(a.phase)) * 9 * k * a.walk; }
      }
    }
    const tw = fixed ? 1 : sm(top + 26, w.ny + 14, y);
    [X, Y] = rot(X, Y, w.waist[0], w.waist[1], a.bend * tw);
    const f = clamp((y - top) / (540 - top)); Y += a.dip * (fixed ? 1 : 1 - f);
    return [X + a.x, Y + a.y - (fixed ? 1 : 1 - f * .7) * Math.abs(Math.sin(a.phase)) * 3.5 * a.walk];
  };
  /* the arm reaches from the shoulder to wherever its hand has to be */
  const reach = (a, target, soft) => {
    const w = who[a.k], s = body(a, ...w.arm, 0, true), vx = w.hand[0] - w.arm[0], vy = w.hand[1] - w.arm[1], tx = target[0] - s[0], ty = target[1] - s[1];
    let ang = Math.atan2(ty, tx) - Math.atan2(vy, vx) - a.bend; ang = Math.atan2(Math.sin(ang), Math.cos(ang));
    a.ang = ang; a.len = clamp(Math.hypot(tx, ty) / Math.hypot(vx, vy), .86, 1.24);
  };
  const arm = (a, x, y, time, back) => {
    const w = who[a.k], k = back ? sm(400, 352, x) : a.k === 'b' ? sm(246, 276, x) : sm(466, 410, x);
    const q = rot(x, y, w.arm[0], w.arm[1], a.ang * k, mix(1, a.len, k));
    return body(a, q[0], q[1], time, true);
  };

  const mala = { b: {}, g: {} };
  const garland = (k, t, dt, time) => {
    const giver = act[k], taker = act[k === 'b' ? 'g' : 'b'], s = k === 'b' ? B : G, m = mala[k], d = giver.dir;
    const e1 = sm(s, s + 1.35, t), e2 = sm(s + 1.15, s + 2.15, t), low = k === 'g' ? 1 - sm(B + 2.2, B + 3.3, t) : 0;
    const wt = who[taker.k], top = body(taker, taker.k === 'g' ? 440 : 238, taker.k === 'g' ? 84 : 136, time), nk = body(taker, wt.neck[0] - (taker.k === 'g' ? 2 : 6), wt.neck[1] - (taker.k === 'g' ? 6 : -1), time);
    const hold = [352 + giver.x - d * low * -8 + d * giver.walk * 2, 158 + giver.y + low * 98 + Math.sin(time * 1.9) * 1.5 - Math.abs(Math.sin(giver.phase)) * 3 * giver.walk];
    const over = [top[0] - d * 2, top[1] - 13];
    m.x = mix(mix(hold[0], over[0], e1), nk[0], e2); m.y = mix(mix(hold[1], over[1], e1), nk[1], e2) - Math.sin(e1 * Math.PI) * 10;
    m.open = (k === 'b' ? 24 : 19) * e1 * (1 - sm(s + 1.75, s + 2.3, t)) - (k === 'g' ? 5 * sm(s + 1.75, s + 2.3, t) : 0); m.size = mix(1, .8, e2);
    m.worn = e2; m.on = sm(s + 2.02, s + 2.35, t);
    /* a hanging garland is a pendulum pushed by whoever carries it */
    const ax = dt ? (m.x - (m.px ?? m.x)) / dt : 0; m.px = m.x; m.vx = mix(m.vx ?? 0, ax, .25);
    m.sw = follow('sw' + k, clamp(-m.vx * .0016, -.3, .3) + Math.sin(time * 1.5 + (k === 'b' ? 0 : 2)) * .018, dt, 26, 3.6);
    /* the hand: on the garland, then free, then holding the other's hand */
    const grip = [m.x + (-d * (18 + m.open)) * m.size, m.y + 6], free = sm(s + 2.15, s + 3, t), join = sm(JOIN, JOIN + 1.4, t);
    const rest = body(giver, k === 'b' ? 322 : 371, 262, time, true), mid = [352 + (act.b.x + act.g.x) / 2 - d * 11, 196 + Math.sin(time * 1.6) * 2];
    m.hx = mix(mix(grip[0], rest[0], free), mid[0], join); m.hy = mix(mix(grip[1], rest[1], free), mid[1], join);
    reach(giver, [m.hx, m.hy]);
  };
  const shape = (m, x, y) => {
    const h = y - 158, drop = Math.max(0, h) / 200;
    let X = (x - 352) + m.open * clamp((x - 352) / 9, -1, 1) * (1 - sm(235, 325, y)), Y = h - Math.max(0, m.open) * .55 * Math.max(0, 1 - ((x - 352) / 20) ** 2) * (1 - sm(150, 172, y));
    X *= m.size; Y *= m.size;
    const a = m.sw * (.35 + .65 * drop); return [m.x + X - Math.sin(a) * Y * 1.0, m.y + Y * Math.cos(a)];
  };

  /* ---- petals */
  const drops = []; let done = {};
  const shower = (x, y, n, wide) => { for (let i = 0; i < n; i++) drops.push({ x: x + (Math.random() - .5) * wide, y: y - Math.random() * 60, vx: (Math.random() - .5) * 60, vy: Math.random() * -40, r: Math.random() * 7, s: 4 + Math.random() * 5, c: i % 4, w: Math.random() * 7, a: 1 }); };
  const makePetals = () => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 32; const g = c.getContext('2d');
    ['#f28a1c', '#e2304a', '#ffd071', '#f7bcc6'].forEach((f, i) => { g.fillStyle = f; g.beginPath(); g.moveTo(i * 32 + 16, 2); g.bezierCurveTo(i * 32 + 34, 10, i * 32 + 26, 28, i * 32 + 16, 30); g.bezierCurveTo(i * 32 + 6, 28, i * 32 - 2, 10, i * 32 + 16, 2); g.fill(); });
    petalTex = texture(c); petals = { p: gl.createBuffer(), u: gl.createBuffer() };
  };
  const fall = dt => { for (const d of drops) {
      d.w += dt * 3; d.vy = Math.min(75, d.vy + 130 * dt); d.vx *= 1 - dt; d.x += (d.vx + Math.sin(d.w) * 26) * dt; d.y += d.vy * dt; d.r += dt * 2.2; if (d.y > 540) d.a -= dt * 1.5; }
    for (let i = drops.length; i--;) if (drops[i].a <= 0) drops.splice(i, 1); };
  const drawPetals = () => {
    if (!drops.length) return; const p = [], u = [];
    for (const d of drops) {
      const c = Math.cos(d.r) * d.s, s = Math.sin(d.r) * d.s, f = .35 + .65 * Math.abs(Math.cos(d.w)), q = [[-1, -1], [1, -1], [-1, 1], [1, -1], [1, 1], [-1, 1]];
      for (const [i, j] of q) { p.push(d.x + i * c * f - j * s, d.y + i * s * f + j * c); u.push((d.c + (i + 1) / 2) / 4, (j + 1) / 2); }
    }
    gl.bindTexture(gl.TEXTURE_2D, petalTex); gl.uniform1f(uA, 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, petals.p); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(p), gl.STREAM_DRAW); gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, petals.u); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(u), gl.STREAM_DRAW); gl.vertexAttribPointer(aU, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, p.length / 2);
  };

  /* ---- one moment */
  let t = 0, clock = 0;
  const reset = () => { t = 0; spring = {}; done = {}; drops.length = 0; for (const k of ['b', 'g']) { act[k] = { k, dir: who[k].dir }; mala[k] = {}; } };
  const advance = dt => {
    t += dt; clock += dt; if (t >= LOOP) reset();
    settle(t, dt); fall(dt); garland('b', t, dt, clock); garland('g', t, dt, clock);
    const once = (n, at, f) => { if (t > at && !done[n]) { done[n] = 1; f(); } };
    if (!calm) { once('g', B + 1.9, () => shower(mala.b.x, 90, 34, 190)); once('b', G + 1.9, () => shower(mala.g.x, 90, 34, 190)); for (let i = 0; i < 9; i++) once('j' + i, JOIN + .9 + i * .6, () => shower(352, 60, 9, 420)); }
  };
  const paint = () => {
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform4f(uV, ...view);
    const { b, g } = act, T = clock, mb = mala.b, mg = mala.g, B_ = (x, y) => body(b, x, y, T), G_ = (x, y) => body(g, x, y, T), S = 164;
    const back = m => { if (m.worn > 0) draw(P.garland, (x, y) => shape(m, x, y), m === mb ? 1 - m.on : 1, 0, S); };
    const front = m => draw(P.garland, (x, y) => shape(m, x, y), m === mb ? 1 - m.on : 1, m.worn > 0 ? S : 0);
    back(mb); back(mg);
    draw(P['groom-far'], (x, y) => arm(g, x, y, T, true));
    draw(P.bride, B_); if (mg.worn > .5) front(mg);
    draw(P.groom, G_); draw(P.worn, G_, mb.on); if (mg.worn <= .5) front(mg); front(mb);
    draw(P['groom-near'], (x, y) => arm(g, x, y, T)); draw(P['bride-arm'], (x, y) => arm(b, x, y, T));
    drawPetals();
    cv.style.opacity = calm ? 1 : Math.min(1, (LOOP - t) / .8);
  };
  const size = () => {
    const w = box.clientWidth, h = box.clientHeight, r = Math.min(devicePixelRatio || 1, 2.5); if (!w) return;
    cv.width = Math.round(w * r); cv.height = Math.round(h * r); gl.viewport(0, 0, cv.width, cv.height);
    const s = Math.min(w / 540, h / 520); halfW = w / s / 2; view = [318, 562 - h / s / 2, 2 * s / w, 2 * s / h];
  };
  const seek = at => { reset(); while (t < at) advance(1 / 60); paint(); };

  let raf = 0, last = 0, seen = false, ready = false;
  const loop = now => { raf = requestAnimationFrame(loop); let dt = Math.min(.05, (now - last) / 1000 || 0); last = now; const n = Math.max(1, Math.ceil(dt * 60)); for (let i = 0; i < n; i++) advance(dt / n); paint(); };
  const run = () => { if (!ready || calm) return; if (seen && !document.hidden) { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } } else { cancelAnimationFrame(raf); raf = 0; } };
  const load = () => Promise.all(Object.entries(window.VARMALA_PARTS).map(([k, src]) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok([k, i]); i.onerror = no; i.src = src; }))).then(all => {
    P = Object.fromEntries(all.map(([k, i]) => [k, part(i, BOX[k], k === 'bride' || k === 'groom' ? 9 : 5)])); makePetals();
    box.replaceChildren(cv); size(); reset(); ready = true;
    addEventListener('resize', () => { size(); if (calm) seek(16); }); document.addEventListener('visibilitychange', run);
    cv.addEventListener('webglcontextlost', () => { ready = false; cancelAnimationFrame(raf); plain(); });
    if (calm) seek(16); else run();
  }).catch(plain);
  /* the picture parts are fetched only when the guest gets near the end of the page */
  let asked = false;
  new IntersectionObserver(es => { if (es.at(-1).isIntersecting && !asked) { asked = true; const s = document.createElement('script'); s.src = 'varmala/parts.js'; s.onload = load; s.onerror = plain; document.body.append(s); } }, { rootMargin: '1200px' }).observe(box);
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; run(); }, { threshold: .3 }).observe(box);
  return { seek, stop: () => { seen = false; run(); }, get time() { return t; }, get running() { return !!raf; }, get ready() { return ready; } };
};
