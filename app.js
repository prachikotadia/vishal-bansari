{
  const D = window.DETAILS, A = window.ART, $ = id => document.getElementById(id);
  /* keeps the half letter in લગ્ન and વિઘ્ન, as on the printed card */
  const half = s => String(s).replace(/([ગઘ]્)(?=ન)/g, '$1\u200d');
  const esc = s => half(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`).replace(/લગ્\u200dન/g, '<span class="lagna">$&</span>');
  const gu = n => String(n).replace(/\d/g, d => '૦૧૨૩૪૫૬૭૮૯'[d]);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lines = a => a.map(esc).join('<br>');

  /* artwork and text */
  document.querySelectorAll('[data-art]').forEach(e => { const a = A[e.dataset.art]; e.innerHTML = typeof a === 'function' ? a() : a; });
  document.querySelectorAll('.strip').forEach(e => e.style.backgroundImage = A.strip);
  $('couple').src = D.couplePhoto; $('card').src = D.couplePhotoCard;
  window.Varmala?.($('varmala'), { calm });
  document.querySelectorAll('[data-shloka]').forEach(e => e.innerHTML = D.shloka.map(l => `<span class="ln"><span class="tx">${esc(l)}</span></span>`).join(''));
  document.querySelector('.env-flap').style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" preserveAspectRatio="none"><g fill="#17584b" stroke="#d9a441" stroke-width="4"><path d="M10 2H390C396 2 399 5 398 12L392 60C388 84 366 82 350 100 334 122 308 118 290 136 268 158 240 150 224 172 214 186 204 186 200 198 196 186 186 186 176 172 160 150 132 158 110 136 92 118 66 122 50 100 34 82 12 84 8 60L2 12C1 5 4 2 10 2Z"/><path d="M24 12H376L372 56C364 70 350 70 338 88 322 106 300 104 282 122 262 142 236 136 218 158 210 168 204 168 200 178 196 168 190 168 182 158 164 136 138 142 118 122 100 104 78 106 62 88 50 70 36 70 28 56Z" fill="none" stroke-width="1.5"/></g></svg>')}")`;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = D[e.dataset.t]);
  const I = D.invitation;
  $('blessing').innerHTML = lines(I.blessing);
  for (const [id, k] of [['gf', 'groomFamily'], ['gp', 'groomParents'], ['bf', 'brideFamily'], ['bp', 'brideParents'], ['idate', 'date'], ['ireq', 'request']]) $(id).textContent = I[k];
  for (const id of ['divine', 'elders']) $(id).innerHTML = D[id].map(n => `<li>${esc(n)}</li>`).join('');
  $('hosts').innerHTML = D.hosts.map(h => `<p>${lines(h)}</p>`).join('');

  /* a personal link such as ?to=રમેશભાઈ puts that guest's name on the envelope */
  const to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60);
  if (to) $('guest').textContent = to;

  const pin = '<svg viewBox="0 0 20 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M10 0a9 9 0 0 1 9 9c0 6-9 15-9 15S1 15 1 9a9 9 0 0 1 9-9Zm0 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/></svg>';
  $('days').innerHTML = D.days.map((d, i) => `<section class="day d${i % 3}" id="day-${i + 1}">${A.mandala}<div class="in reveal">
    <div class="when">${A[d.scene] || ''}<div class="num">${esc(d.number)}</div><b>${esc(d.month)}, ${esc(d.weekday)}</b><p>${esc(d.tithi)}</p></div>
    <div><h2>${esc(d.title)}</h2>
      ${d.poem ? `<p class="poem">${lines(d.poem)}</p>` : ''}${d.hosts ? `<div class="dayhosts">${d.hosts.map(h => `<p>${esc(h)}</p>`).join('')}</div>` : ''}
      <ul class="line">${d.events.map((e, k) => `<li style="--i:${k}"><i class="ico">${A.icons[e.icon] || A.icons.kalash}</i><b>${esc(e.name)}</b><span>${esc(e.time)}</span>${e.note ? `<small>${esc(e.note)}</small>` : ''}</li>`).join('')}</ul>
      <div class="place"><h3>${esc(d.placeTitle)}</h3><b>${esc(d.place)}</b><p>${esc(d.address)}</p>
        ${/^https:\/\//.test(d.map) ? `<a class="map" href="${esc(d.map)}" target="_blank" rel="noopener">${pin}LOCATION</a>` : ''}</div>
    </div></div></section>`).join('');

  $('glance').innerHTML = D.days.map((d, i) => `<a href="#day-${i + 1}"><b>${esc(d.number)}</b><span>${esc(d.weekday)}</span><strong>${esc(d.title)}</strong></a>`).join('');

  /* photos, in arch frames */
  const shape = 'M0 1V.2C0 .15.06.14.09.12.1.09.16.08.2.07.24.04.32.045.36.03.42.025.47.015.5 0 .53.015.58.025.64.03.68.045.76.04.8.07.84.08.9.09.91.12.94.14 1 .15 1 .2V1Z';
  const P = $('photos'), given = D.photos.length ? D.photos : [0, 0, 0, 0], n = given.length;
  const list = n > 1 ? Array.from({ length: Math.ceil(7 / n) * n }, (_, i) => given[i % n]) : given, N = list.length;
  P.innerHTML = list.map((src, i) => `<figure${i < n ? '' : ' aria-hidden="true"'}><div class="pic p${i % n % 3}">${src ? `<img src="${esc(src)}" alt="ફોટો ${gu(i % n + 1)}" draggable="false">` : `<div class="wait">${A.lotus()}ફોટો ટૂંક સમયમાં</div>`}<i class="shade"></i></div><svg class="frame" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true"><path d="${shape}" vector-effect="non-scaling-stroke"/></svg></figure>`).join('');
  P.insertAdjacentHTML('afterend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="archclip" clipPathUnits="objectBoundingBox"><path d="${shape}"/></clipPath></svg>`);
  const cards = [...P.children].map(f => [f, f.querySelector('.shade')]);
  const SPEED = .62;                       /* photos per second */
  let pos = 0, push = 0, playing = !calm && N > 1, held = false, seen = false, lastT = 0, x0 = 0;
  const place = () => cards.forEach(([f, s], i) => {
    const off = N > 1 ? ((i - pos + N / 2) % N + N) % N - N / 2 : 0, d = Math.abs(off);
    f.style.transform = `translate3d(${(off * 76).toFixed(2)}%,0,${(-d * 120).toFixed(1)}px) rotateY(${(Math.max(-1.6, Math.min(1.6, off)) * -24).toFixed(2)}deg)`;
    f.style.opacity = Math.max(0, Math.min(1, 3.1 - d)); f.style.zIndex = 20 - Math.round(d * 4); s.style.opacity = Math.min(.5, d * .3);
  });
  const glide = t => {
    if (!seen) return;
    const dt = Math.min(.05, (t - lastT) / 1000); lastT = t;
    if (!held) { const go = calm ? push : push * (1 - Math.exp(-dt * 7)); push -= go; pos += go + (playing ? dt * SPEED : 0); place(); }
    requestAnimationFrame(glide);
  };
  const setPlay = v => { playing = v; $('pause').classList.toggle('stopped', !v); $('pause').setAttribute('aria-label', v ? 'સ્લાઇડશો રોકો' : 'સ્લાઇડશો ચલાવો'); };
  const slide = k => { push = Math.round(pos + push + k) - pos; };
  place(); setPlay(playing);
  new IntersectionObserver(e => { const was = seen; seen = e[0].isIntersecting; if (seen && !was) { lastT = performance.now(); requestAnimationFrame(glide); } }).observe(P);
  $('prev').onclick = () => slide(-1); $('next').onclick = () => slide(1); $('pause').onclick = () => setPlay(!playing);
  if (N < 2) document.querySelector('.nav').hidden = true;
  P.onkeydown = e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); slide(k); } };
  P.onpointerdown = e => { if (N > 1) { x0 = e.clientX; held = true; push = 0; } };
  addEventListener('pointermove', e => { if (held) { const dx = (e.clientX - x0) / (P.firstElementChild.offsetWidth * .76); x0 = e.clientX; pos -= dx; push = push * .7 - dx * 1.5; place(); } });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { held = false; });

  /* countdown */
  const end = new Date(D.countdownTo).getTime(), dayEnd = new Date(D.countdownTo.slice(0, 10) + 'T23:59:59+05:30').getTime();
  $('clock').innerHTML = ['દિવસ', 'કલાક', 'મિનિટ', 'સેકન્ડ'].map(u => `<div><b>૦</b><span>${u}</span></div>`).join('');
  const cells = $('clock').querySelectorAll('b');
  const tick = () => {
    const now = Date.now(), s = Math.floor((end - now) / 1000);
    if (s <= 0) {
      $('clock').hidden = true; $('clock').style.display = 'none';
      $('count-title').innerHTML = esc(now < dayEnd ? 'આજે શુભ લગ્નનો મંગલ દિવસ છે' : 'શુભ લગ્ન સંપન્ન થયાં');
      return clearInterval(timer);
    }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => {
      const t = gu(i ? String(v).padStart(2, '0') : v), c = cells[i];
      if (c.textContent !== t) { c.textContent = t; if (!calm) c.animate([{ transform: 'translateY(-45%) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.3)' }); }
    });
  };
  const timer = setInterval(tick, 1000); tick();

  /* sections appear as they are reached */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(e => io.observe(e));

  /* moving things rest while they are off screen, so phones stay smooth */
  const rest = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('away', !e.isIntersecting)), { rootMargin: '120px' });
  document.querySelectorAll('.hero,.union,.day,.gallery,footer').forEach(e => rest.observe(e));
  addEventListener('scroll', () => { $('progress').style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; }, { passive: true });

  /* fireflies, and sky lanterns that rise */
  const rnd = (a, b) => a + Math.random() * (b - a);
  document.querySelectorAll('.sky').forEach(e => e.innerHTML =
    Array.from({ length: 26 }, () => `<i class="fly" style="left:${rnd(0, 100)}%;top:${rnd(4, 78)}%;scale:${rnd(.5, 1.3)};animation-delay:${-rnd(0, 5)}s"></i>`).join('') +
    Array.from({ length: 7 }, (_, i) => `<i class="lantern" style="left:${4 + i * 15}%;scale:${rnd(.55, 1)};animation-duration:${rnd(13, 21)}s;animation-delay:${-rnd(0, 20)}s"></i>`).join(''));

  /* gold sparks and fireworks, all drawn on one canvas that sleeps when empty */
  const cv = $('fx'), g = cv.getContext('2d'); let bits = [], drawing = false, ft = 0;
  const size = () => { const q = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * q; cv.height = innerHeight * q; g.setTransform(q, 0, 0, q, 0, 0); };
  addEventListener('resize', size); size();
  const draw = t => {
    const dt = Math.min(.04, (t - ft) / 1000); ft = t; g.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(b => (b.a += dt) < b.l);
    for (const b of bits) {
      b.vx *= 1 - b.k * dt; b.vy = b.vy * (1 - b.k * dt) + b.g * dt; const px = b.x, py = b.y; b.x += b.vx * dt; b.y += b.vy * dt;
      const f = 1 - b.a / b.l; g.globalAlpha = f; g.strokeStyle = b.c; g.lineWidth = b.r * (.4 + f * .6); g.lineCap = 'round';
      g.beginPath(); g.moveTo(px - b.vx * .03, py - b.vy * .03); g.lineTo(b.x, b.y); g.stroke();
    }
    g.globalAlpha = 1; drawing = bits.length > 0; if (drawing) requestAnimationFrame(draw); else g.clearRect(0, 0, innerWidth, innerHeight);
  };
  const GOLD = ['#ffe9a8', '#f3d68c', '#ffc64a', '#fff6d8'];
  const spark = (x, y, count, v, o = {}) => {
    if (calm) return;
    for (let i = 0; i < count; i++) { const a = rnd(0, 6.283), s = v * (o.ring ? rnd(.82, 1) : rnd(.15, 1)), c = o.colors || GOLD; bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, a: 0, l: rnd(.5, 1) * (o.life || .9), k: o.drag ?? 2.2, g: o.g ?? 160, r: rnd(1, 2.6) * (o.size || 1), c: c[i % c.length] }); }
    if (!drawing) { drawing = true; ft = performance.now(); requestAnimationFrame(draw); }
  };
  const SETS = [['#ffd36a', '#fff0b8'], ['#f58aa0', '#ffd9de'], ['#ffa53a', '#ffe08a'], ['#7fe0b0', '#eafff2']];
  const fireworks = (count, top = .42) => { for (let i = 0; i < count; i++) setTimeout(() => { if (document.hidden) return; const x = innerWidth * rnd(.12, .88), y = innerHeight * rnd(.08, top), c = SETS[i % 4]; spark(x, y, 46, 330, { ring: 1, life: 1.7, drag: 2.1, g: 95, colors: c, size: 1.1 }); spark(x, y, 18, 150, { life: 1.3, colors: c }); }, i * 520 + rnd(0, 160)); };
  /* a little sparkle wherever the guest taps */
  addEventListener('click', e => { if (e.clientX || e.clientY) spark(e.clientX, e.clientY, 14, 170); });
  let finale = false;
  new IntersectionObserver(e => { if (e[0].isIntersecting && !finale) { finale = true; fireworks(7, .5); } }, { threshold: .3 }).observe(document.querySelector('footer .wrap'));

  /* the shloka writes itself, letter by letter, with a glowing spark at the pen */
  const wait = ms => new Promise(f => setTimeout(f, ms));
  let skip = false;
  const cut = v => `inset(-60% ${v}% -60% -10%)`;
  const hush = box => { if (!calm) box.querySelectorAll('.tx').forEach(t => t.style.clipPath = cut(100)); };
  const write = async (box, pace) => {
    if (calm) return box.classList.add('lit');
    for (const ln of box.querySelectorAll('.ln')) {
      const tx = ln.firstElementChild, W = tx.getBoundingClientRect(), stops = [], range = document.createRange();
      const walk = document.createTreeWalker(tx, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const nd = walk.currentNode, parts = window.Intl?.Segmenter ? [...new Intl.Segmenter('gu', { granularity: 'grapheme' }).segment(nd.data)].map(q => q.index + q.segment.length) : [...nd.data].map((_, i) => i + 1);
        for (const end of parts) { range.setStart(nd, 0); range.setEnd(nd, end); stops.push((range.getBoundingClientRect().right - W.left) / W.width * 100); }
      }
      const pen = document.createElement('i'); pen.className = 'pen'; ln.append(pen);
      let far = 0;
      for (const p of stops) {
        if (skip && box !== $('band')) break;
        far = Math.max(far, Math.min(100, p)); tx.style.clipPath = cut(100 - far); pen.style.left = far + '%';
        const q = ln.getBoundingClientRect(); spark(q.left + q.width * far / 100, q.top + q.height * .5, 5, 120, { life: .8, g: 130 });
        await wait(pace);
      }
      tx.style.clipPath = 'none'; pen.remove();
    }
    box.classList.add('lit');
  };
  const band = $('band'); hush(band);
  const bandIO = new IntersectionObserver(e => { if (e[0].isIntersecting) { bandIO.disconnect(); write(band, 70); } }, { threshold: .6 }); bandIO.observe(band);

  /* music: browsers allow sound only after the guest touches the page, so it starts at the first touch */
  let song, armed = false, resume = false;
  const sound = () => song.play().then(() => { armed = false; }, () => {});
  if (D.music) {
    song = new Audio(D.music); song.loop = true; song.preload = 'auto'; song.volume = D.musicVolume ?? .7; armed = true;
    for (const k of ['pointerup', 'touchend', 'keydown', 'click']) addEventListener(k, e => { if (armed) sound(); });
  }
  /* the song rests while the page is hidden and carries on when the guest returns */
  document.addEventListener('visibilitychange', () => {
    if (!song) return;
    if (document.hidden) { resume = !song.paused; song.pause(); } else if (resume) sound();
  });

  /* first page: the shloka is written, then the envelope opens by itself. A tap opens it sooner. */
  const gate = $('gate'), main = $('main'), intro = gate.querySelector('.type');
  document.body.classList.add('locked'); main.inert = true; if (!location.hash) scrollTo(0, 0);
  let opened = false;
  const open = () => {
    if (opened) return; opened = true; skip = true; gate.classList.add('open');
    const q = gate.querySelector('.seal').getBoundingClientRect(); spark(q.left + q.width / 2, q.top + q.height / 2, 90, 420, { life: 1.5 });
    if (song) sound();
    setTimeout(() => {
      document.querySelector('.hero').classList.add('play');
      document.body.classList.remove('locked'); main.inert = false; fireworks(8);
      if (!calm) $('petals').innerHTML = Array.from({ length: 10 }, (_, i) => {
        const w = rnd(9, 18);
        return `<i style="left:${rnd(0, 100)}%;width:${w}px;height:${w * 1.2}px;background:${['#e58a9b', '#f3b5bd', '#f0a02c'][i % 3]};--x:${rnd(-80, 80)}px;--r:${rnd(360, 900)}deg;animation-duration:${rnd(9, 18)}s;animation-delay:${rnd(0, 9)}s"></i>`;
      }).join('');
    }, calm ? 0 : 3300);
    setTimeout(() => gate.classList.add('gone'), calm ? 0 : 4300);
  };
  gate.onclick = open; hush(intro);
  Promise.race([document.fonts?.ready, wait(2500)]).then(async () => { gate.classList.add('ready'); await wait(500); await write(intro, 62); await wait(calm ? 1800 : 1000); open(); });
}
