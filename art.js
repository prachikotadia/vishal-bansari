/* Hand-drawn SVG artwork used by the page. No text or wedding details live here. */
window.ART = (() => {
  const G = '#d9a441', GL = '#f3d68c', M = '#8c1c2e', MD = '#6a1222', CR = '#fbf1da', PK = '#e58a9b';
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  const lotus = (a = PK, b = '#f3b5bd', c = CR) => `<svg class="lotus" viewBox="-70 -66 140 84" aria-hidden="true">
    ${[-78, 78, -54, 54].map(r => `<path transform="rotate(${r})" d="M0 6C-16-14-13-42 0-62 13-42 16-14 0 6Z" fill="${a}"/>`).join('')}
    ${[-28, 28].map(r => `<path transform="rotate(${r})" d="M0 6C-17-14-14-44 0-64 14-44 17-14 0 6Z" fill="${b}"/>`).join('')}
    <path d="M0 8C-17-12-14-42 0-62 14-42 17-12 0 8Z" fill="${c}"/><path d="M0 0V-38M-5-4-8-28M5-4 8-28" stroke="${a}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M-34 8Q0 22 34 8Q0 12-34 8Z" fill="${G}"/></svg>`;

  const divider = `<svg class="divider" viewBox="0 0 220 26" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 13H78M142 13H212"/><path d="M78 13c10 0 12-9 5-9s-5 9 6 9 12 8 21 8 10-8 21-8 13-9 6-9-5 9 5 9"/></g><g fill="currentColor"><circle cx="6" cy="13" r="3"/><circle cx="214" cy="13" r="3"/><path d="M110 0c5 6 5 11 0 16-5-5-5-10 0-16ZM99 7c6 1 9 4 10 9-6 0-9-4-10-9ZM121 7c-6 1-9 4-10 9 6 0 9-4 10-9Z"/></g></svg>`;

  const mandala = `<svg class="mandala" viewBox="-200 -200 400 400" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6">
    <circle r="196"/><circle r="150"/><circle r="144"/><circle r="92"/><circle r="52"/>
    ${times(24, i => `<path transform="rotate(${i * 15})" d="M0-150C-16-166-12-182 0-194 12-182 16-166 0-150Z"/><circle transform="rotate(${i * 15 + 7.5})" cy="-170" r="4"/>`)}
    ${times(16, i => `<path transform="rotate(${i * 22.5})" d="M0-92C-22-108-18-128 0-143 18-128 22-108 0-92ZM0-100C-9-110-8-120 0-130 8-120 9-110 0-100Z"/>`)}
    ${times(12, i => `<path transform="rotate(${i * 30})" d="M0-52C-14-64-12-78 0-90 12-78 14-64 0-52Z"/>`)}</g></svg>`;

  /* marigold and mango-leaf garland across the top */
  const toran = () => {
    const w = 1200, n = 10, s = w / n; let o = '';
    for (let i = 0; i < n; i++) {
      const x = i * s;
      for (let k = 0; k <= 10; k++) { const t = k / 10; o += `<circle cx="${(x + s * t).toFixed(1)}" cy="${(12 + 4 * 34 * t * (1 - t)).toFixed(1)}" r="8" fill="${k % 2 ? '#f0a02c' : '#e2761b'}"/>`; }
    }
    for (let i = 0; i <= n; i++) {
      const x = i * s, L = i % 2 ? 5 : 7;
      o += `<g class="hang" style="transform-origin:${x}px 10px;animation-delay:${-i * .6}s">${times(L, k => `<circle cx="${x}" cy="${20 + k * 13}" r="${8.5 - k * .3}" fill="${k % 2 ? '#f0a02c' : '#e2761b'}"/>`)}<path d="M${x} ${14 + L * 13}q-9 14 0 26q9-12 0-26" fill="${M}"/></g>
        <path d="M${x - 9} 8q-13 22-3 42q12-20 3-42M${x + 9} 8q13 22 3 42q-12-20-3-42" fill="#5d8a4a"/>`;
    }
    return `<svg class="toran" viewBox="0 0 1200 150" aria-hidden="true"><rect width="1200" height="9" fill="${G}"/>${o}</svg>`;
  };

  const figure = (x, y, robe, veil, skin = '#d9a077') => `<g transform="translate(${x} ${y})">
    <path d="M-19 46C-20 22-13 10 0 10S20 22 19 46Z" fill="${robe}"/><path d="M-8 14Q0 30 8 14" fill="none" stroke="${GL}" stroke-width="2.4"/>
    ${veil ? `<path d="M-17 44C-22 8-16-17 1-17 13-17 15-6 11-3-2-4-3 10-7 44Z" fill="${veil}"/><path d="M11-4C-2-5-4 10-7 44" fill="none" stroke="${GL}" stroke-width="1.6"/>` : ''}
    <ellipse cx="4" cy="0" rx="9.5" ry="11" fill="${skin}"/>
    ${veil ? `<path d="M-6-3C-6-14 6-16 12-8 4-9-2-6-6-3Z" fill="#2a1713"/><circle cx="10" cy="-6" r="1.8" fill="${GL}"/>`
      : `<path d="M-8-4C-10-18 14-22 15-5 8-9 0-9-8-4Z" fill="${M}"/><path d="M-8-5Q3-13 15-5" stroke="${GL}" stroke-width="2.4" fill="none"/><path d="M4-15q-3-12 5-15q3 9-3 15" fill="${GL}"/><path d="M8 5h5" stroke="#2a1713" stroke-width="1.8" stroke-linecap="round"/>`}
    <circle cx="9" cy="0" r="1.2" fill="#2a1713"/></g>`;

  /* the divine meeting of hands: the bride offers a lotus into the groom's palm */
  const hands = (() => {
    const finger = (d, w, sk, ln) => `<path d="${d}" stroke="${ln}" stroke-width="${w + 4}"/><path d="${d}" stroke="${sk}" stroke-width="${w}"/>`;
    const gs = '#c98d62', gl = '#8f5636', bs = '#eab48c', bl = '#b06a48', hen = '#8e2f1c';
    const groom = `<g class="hand-g"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${finger('M262 372C300 366 336 366 372 350', 21, gs, gl)}
      ${finger('M262 384C306 384 348 384 388 366', 23, gs, gl)}
      <path d="M150 352C190 336 226 344 262 358 288 368 292 392 270 408 232 432 190 428 150 420Z" fill="${gs}" stroke="${gl}" stroke-width="2.500"/>
      ${finger('M258 396C304 402 346 402 386 384', 23, gs, gl)}
      ${finger('M244 408C288 420 330 420 366 404', 20, gs, gl)}
      <path d="M160 356C200 346 232 356 262 372 280 384 274 402 250 408 214 420 180 416 160 412Z" fill="${gs}"/>
      ${finger('M196 366C222 344 246 330 280 328', 23, gs, gl)}<path d="M170 372C186 372 196 368 204 360L214 380 180 396Z" fill="${gs}"/>
      <path d="M214 384q28 4 46 18M206 396q22 4 34 14" stroke="${gl}" stroke-width="2" opacity=".6"/>
      <path d="M276 319q8 0 10 6M376 342q8 0 9 6M392 358q8 1 8 7M390 376q8 1 7 8" stroke="#f3cfae" stroke-width="3.500"/></g>
      <path d="M-1400 330L-60 330 146 342Q158 384 146 428L-60 452H-1400Z" fill="#e2607a"/><path d="M-1400 330H-60L146 342 148 362-60 354H-1400Z" fill="#f08aa0" opacity=".7"/>
      <path d="M112 339L150 341Q162 384 150 430L112 434Q122 386 112 339Z" fill="${G}"/><path d="M121 346q9 40 0 82M142 346q9 40 0 80" stroke="${M}" stroke-width="2.500" fill="none"/>${times(6, i => `<circle cx="${135 - Math.abs(i - 2.5) * 1}" cy="${354 + i * 13}" r="3.600" fill="${CR}"/>`)}
      ${times(5, i => `<g transform="translate(${4 + i * 22} ${366 + (i % 2) * 34})" fill="${GL}">${times(5, k => `<ellipse transform="rotate(${k * 72})" cy="-5" rx="2.600" ry="4.600"/>`)}</g>`)}
      <path d="M160 350q9 34 1 66" stroke="#c8283c" stroke-width="7" fill="none"/><path d="M160 350q9 34 1 66" stroke="${GL}" stroke-width="7" stroke-dasharray="3 8" fill="none"/></g>`;
    const bride = `<g class="hand-b"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${finger('M486 176C462 172 440 150 414 150', 16, bs, bl)}
      ${finger('M480 188C450 190 426 172 396 178', 17, bs, bl)}
      ${finger('M478 200C444 210 420 200 392 210', 18, bs, bl)}
      <path d="M560 128C526 134 494 154 474 180 460 200 462 226 482 238 512 246 552 222 590 184Z" fill="${bs}" stroke="${bl}" stroke-width="2.500"/>
      ${finger('M478 214C448 232 424 238 404 252', 18, bs, bl)}
      ${finger('M500 226C476 252 446 264 416 262', 19, bs, bl)}
      <path d="M560 134C528 140 498 158 482 182 470 202 472 222 488 230 514 236 550 214 584 182Z" fill="${bs}"/>
      <g stroke="${hen}" stroke-width="2.200"><circle cx="516" cy="188" r="15"/><circle cx="516" cy="188" r="8"/>${times(10, i => `<path transform="translate(516 188) rotate(${i * 36})" d="M0-15q-5-6 0-11q5 5 0 11"/>`)}<path d="M492 192Q470 186 444 170M488 204Q462 204 436 192M488 214Q458 218 430 210M490 222Q462 234 434 242" stroke-dasharray="1 6"/><path d="M548 160q10 12 14 30M540 164q10 12 12 30"/></g>
      <g fill="#c8203a">${[[411, 150, 6], [393, 178, 4], [389, 211, 16], [402, 254, 34], [412, 262, -2]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="7.500" ry="5" transform="rotate(${-r} ${x} ${y})" stroke="none"/>`).join('')}</g>
      <path d="M437 167q5 8 2 17" stroke="${G}" stroke-width="5"/><circle cx="438" cy="175" r="5.500" fill="#e84a64" stroke="${GL}" stroke-width="2.500"/></g>
      <path d="M552 131L720 4V150L588 190Q580 156 552 131Z" fill="${bs}"/>
      ${[[0, '#c8203a'], [12, G], [22, '#1f8a5b'], [32, G], [42, '#c8203a'], [54, G], [64, '#c8203a']].map(([d, c]) => `<path d="M${570 + d} ${118 - d * .72}Q${600 + d} ${148 - d * .5} ${606 + d} ${194 - d * .42}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${570 + d} ${118 - d * .72}Q${600 + d} ${148 - d * .5} ${606 + d} ${194 - d * .42}" stroke="#fff" stroke-width="2" stroke-dasharray="1 9" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}
      <path d="M652 40L1700-740V-590L690 164Q684 96 652 40Z" fill="${M}"/><path d="M652 40Q684 96 690 164" stroke="${G}" stroke-width="13" fill="none"/><path d="M652 40Q684 96 690 164" stroke="${M}" stroke-width="4" stroke-dasharray="1 10" fill="none" stroke-linecap="round"/>
      ${times(6, i => `<g transform="translate(${662 + i * 5.6} ${62 + i * 19})"><path d="M0 0l-6 12" stroke="${GL}" stroke-width="2"/><circle cx="-7" cy="15" r="4" fill="${GL}"/></g>`)}</g>`;
    const bloom = `<g fill="${PK}">${[-72, 72, -48, 48].map(r => `<path transform="rotate(${r})" d="M0 6C-13-10-11-34 0-50 11-34 13-10 0 6Z"/>`).join('')}</g><g fill="#f7bcc6">${[-24, 24].map(r => `<path transform="rotate(${r})" d="M0 6C-14-10-12-36 0-52 12-36 14-10 0 6Z"/>`).join('')}</g><path d="M0 8C-14-10-11-34 0-50 11-34 14-10 0 8Z" fill="${CR}"/><circle cy="-8" r="5" fill="${GL}"/>`;
    return `<svg class="hands" viewBox="0 0 700 520" aria-hidden="true">
      <g transform="translate(350 270)"><g class="rays">${times(36, i => `<path transform="rotate(${i * 10})" d="M-4-120L0-${i % 2 ? 214 : 250} 4-120Z" fill="${GL}" opacity="${i % 2 ? .35 : .7}"/>`)}</g>
      <circle r="150" fill="#b0304a" opacity=".35"/><circle r="118" fill="#b83a52" opacity=".75"/><circle r="118" fill="none" stroke="${GL}" stroke-width="2.500"/><g class="petalring">${times(24, i => `<path transform="rotate(${i * 15})" d="M0-118C-13-130-10-142 0-152 10-142 13-130 0-118Z" fill="none" stroke="${GL}" stroke-width="2.200"/>`)}</g></g>
      ${groom}<circle class="blessring" cx="336" cy="340" r="46" fill="none" stroke="${GL}" stroke-width="4"/>${times(7, i => `<g transform="translate(${392 + (i % 3) * 12} 250)"><path class="drop" style="animation-delay:${-i * .55}s" d="M0 0C-8 4-9 14 0 20 9 14 8 4 0 0Z" fill="${i % 2 ? '#f7bcc6' : '#f0a02c'}"/></g>`)}<g class="gift"><g transform="translate(336 356)">${bloom}</g></g>${bride}
      <g class="held"><g transform="translate(398 262) rotate(-8) scale(.92)">${bloom}</g></g></svg>`.replace(/(\.\d)00\b/g, '$1');
  })();

  /* railing strip that repeats, as at the foot of the printed card */
  const strip = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 64"><rect y="14" width="120" height="50" fill="#0c2f28"/><rect y="14" width="120" height="4" fill="${G}"/><rect y="56" width="120" height="3" fill="${G}"/><g fill="none" stroke="${G}" stroke-width="2.6" stroke-linecap="round"><path d="M12 48C12 28 34 24 38 36 40 46 26 48 28 39M108 48C108 28 86 24 82 36 80 46 94 48 92 39M38 36C46 52 74 52 82 36"/></g><path d="M60 22c9 9 9 17 0 25-9-8-9-16 0-25Z" fill="${PK}"/><path d="M-6 14H6V64H-6ZM114 14H126V64H114Z" fill="${G}"/><path d="M0 0q8 7 0 14q-8-7 0-14M120 0q8 7 0 14q-8-7 0-14" fill="${GL}"/></svg>`)}")`;

  /* cusped arch: outer shape for panels, as top cap */
  const archPath = 'M4 200V150C4 128 22 122 30 112 34 92 54 86 68 82 76 62 100 58 118 56 134 42 158 40 172 34 186 28 196 16 200 4 204 16 214 28 228 34 242 40 266 42 282 56 300 58 324 62 332 82 346 86 366 92 370 112 378 122 396 128 396 150V200';
  const arch = `<svg class="cap" viewBox="0 0 400 200" aria-hidden="true"><path d="${archPath}Z" class="fill"/><path d="${archPath}" class="line"/><path d="${archPath}" class="line in" transform="translate(12 12) scale(.94 .945)"/></svg>`;

  /* ---- animated scenes, one for each day ---- */
  const flame = (x, y, k = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${k})"><circle class="glow" cy="-14" r="30" fill="#ffc64a" opacity=".2"/><g class="flame" style="animation-delay:${-d}s"><path d="M0 0C-13-7-10-22 0-38 10-22 13-7 0 0Z" fill="#f08a1c"/><path d="M0-2C-7-7-5-15 0-25 5-15 7-7 0-2Z" fill="#ffe08a"/></g></g>`;
  const diya = (x, y, k, d) => `<g transform="translate(${x} ${y}) scale(${k})">${flame(0, 2, .9, d)}<path d="M-32 0Q0 9 32 0Q26 26 0 26T-32 0Z" fill="#b5532a"/><path d="M-32 0Q0 9 32 0" fill="none" stroke="${GL}" stroke-width="4" stroke-linecap="round"/>${times(5, i => `<circle cx="${-16 + i * 8}" cy="${13 + (i % 2) * 2}" r="2" fill="${GL}"/>`)}</g>`;

  const kalash = `<svg class="scene" viewBox="0 0 400 330" aria-hidden="true"><ellipse cx="200" cy="306" rx="180" ry="15" fill="#0002"/>
    <g class="halo" style="transform-origin:200px 150px">${times(18, i => `<path transform="translate(200 150) rotate(${i * 20})" d="M0-108C-8-120-7-134 0-146 7-134 8-120 0-108Z" fill="${G}" opacity="${i % 2 ? .75 : .4}"/>`)}</g>
    ${[-64, 64, -38, 38, -13, 13].map((r, i) => `<g transform="rotate(${r} 200 150)"><path class="leaf" style="transform-origin:200px 150px;animation-delay:${-i * .5}s" d="M200 152C178 116 182 74 200 50 218 74 222 116 200 152Z" fill="${i % 2 ? '#4f9a5f' : '#357a4a'}"/></g>`).join('')}
    <path d="M200 64C176 72 164 100 170 122 176 142 224 142 230 122 236 100 224 72 200 64Z" fill="#8a5a32"/><path d="M200 64q-9-13-2-22 10 8 2 22M184 84q-6 20-2 40M216 84q6 20 2 40" stroke="#5f3b1e" stroke-width="2.5" fill="#8a5a32"/><path d="M200 84c7 11 7 20 0 28-7-8-7-17 0-28Z" fill="${M}"/><circle cx="200" cy="119" r="3" fill="${GL}"/>
    <path d="M156 138H244Q250 150 238 158 286 180 280 232 274 280 232 294H168C126 280 120 260 120 232 114 180 162 158 162 158 150 150 156 138Z" fill="#c9822b"/><path d="M162 158Q200 170 238 158 286 180 280 232 276 270 250 286 268 210 238 158Z" fill="#a7631c"/><path d="M154 138H246V147H154Z" fill="${GL}"/>
    <path d="M122 214Q200 244 280 214L281 236Q200 266 121 236Z" fill="${M}"/>${times(9, i => { const x = 134 + i * 16.5; return `<circle cx="${x}" cy="${225 + 13 * Math.sin(Math.PI * i / 8)}" r="4" fill="${GL}"/>`; })}
    <path d="M200 168c8 9 8 20 0 30-8-10-8-21 0-30ZM182 174c10 2 15 10 16 22-10-3-16-11-16-22ZM218 174c-10 2-15 10-16 22 10-3 16-11 16-22Z" fill="${GL}"/><path d="M166 292H234L242 306H158Z" fill="${G}"/>
    ${diya(62, 270, 1.05, .3)}${diya(338, 270, 1.05, .9)}</svg>`;

  const dancer = (x, skirt, band, top, flip, d) => `<g transform="translate(${x} 0) scale(${flip} 1)"><g class="dancer" style="transform-origin:0 290px;animation-delay:${-d}s">
    <path d="M-14 268v24M14 268v24" stroke="#c98a62" stroke-width="8" stroke-linecap="round"/><path d="M-22 294h14M8 294h14" stroke="${M}" stroke-width="7" stroke-linecap="round"/>
    <g class="skirt" style="transform-origin:0 160px"><path d="M-17 158H17C34 200 62 236 74 262 40 284-40 284-74 262-62 236-34 200-17 158Z" fill="${skirt}"/><path d="M-64 244Q0 270 64 244L74 262C40 284-40 284-74 262Z" fill="${band}"/><path d="M-43 212Q0 230 43 212" fill="none" stroke="${GL}" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/><path d="M-9 160L-30 262M9 160L30 262M0 160V268" stroke="${GL}" stroke-width="1.6" opacity=".7"/>${times(9, i => `<circle cx="${-56 + i * 14}" cy="${256 + 11 * Math.sin(Math.PI * i / 8)}" r="3.6" fill="${CR}"/>`)}</g>
    <path d="M-17 160C-22 138-20 120-14 112H14C20 120 22 138 17 160Z" fill="${top}"/><path d="M-17 158H17" stroke="${GL}" stroke-width="5"/>
    <path d="M-14 118C-34 124-40 110-46 92" stroke="#c98a62" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-46 92l-16-32" stroke="${GL}" stroke-width="5" stroke-linecap="round"/>
    <g class="hit" style="transform-origin:14px 118px"><path d="M14 118C32 116 40 100 48 84" stroke="#c98a62" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M44 92l28-44" stroke="${GL}" stroke-width="5" stroke-linecap="round"/><path d="M40 92l8 5" stroke="${M}" stroke-width="4"/></g>
    <path d="M-15 82C-30 110-34 150-26 190-14 160-10 128 8 114Z" fill="${band}" opacity=".9"/>
    <path d="M-5 100h10v14H-5Z" fill="#c98a62"/><ellipse cy="86" rx="15" ry="18" fill="#d9a077"/><path d="M-16 92C-20 62 16 56 16 82 6 80-4 76-8 84-10 90-12 94-16 92Z" fill="#2a1713"/><circle cx="-16" cy="80" r="8" fill="#2a1713"/><circle cx="-18" cy="74" r="4" fill="${CR}"/>
    <circle cx="8" cy="80" r="2" fill="${M}"/><path d="M4 87q3 2 6 0M5 95q4 3 7-1" stroke="#5a2a1c" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-9 108Q0 120 10 108" stroke="${GL}" stroke-width="3" fill="none"/></g></g>`;
  const garba = `<svg class="scene" viewBox="0 0 400 330" aria-hidden="true"><ellipse cx="200" cy="302" rx="190" ry="14" fill="#0003"/>
    ${times(7, i => `<circle class="spark" style="animation-delay:${-i * .5}s" cx="${40 + i * 53}" cy="${26 + (i % 3) * 18}" r="4" fill="${GL}"/>`)}
    ${dancer(108, '#c2314a', '#f0a02c', '#1d8a78', 1, 0)}${dancer(292, '#e08a1e', M, '#7a2a6a', -1, 0)}
    <g class="beat" style="transform-origin:200px 262px"><path d="M160 238Q200 214 240 238V288Q200 312 160 288Z" fill="#a3562a"/><path d="M160 238Q200 214 240 238L230 288 212 228 200 298 188 228 170 288Z" fill="none" stroke="${GL}" stroke-width="2.5"/><ellipse cx="160" cy="263" rx="11" ry="26" fill="${CR}" stroke="${M}" stroke-width="4"/><ellipse cx="240" cy="263" rx="11" ry="26" fill="${CR}" stroke="${M}" stroke-width="4"/></g></svg>`;

  const mandap = `<svg class="scene" viewBox="0 0 400 330" aria-hidden="true"><ellipse cx="200" cy="308" rx="192" ry="14" fill="#0003"/>
    <path d="M40 296H360V308H40Z" fill="${G}"/><path d="M56 284H344V296H56Z" fill="${GL}"/>
    <path d="M66 96H334V284H66Z" fill="#a62a40" opacity=".55"/>
    <path d="M58 88C110 150 96 210 72 262 66 210 62 150 58 88ZM342 88C290 150 304 210 328 262 334 210 338 150 342 88Z" fill="${PK}"/>
    ${[52, 330].map(x => `<path d="M${x} 90h18V284h-18Z" fill="${G}"/>${times(8, i => `<circle cx="${x + 9}" cy="${104 + i * 24}" r="9" fill="${i % 2 ? '#f0a02c' : '#e2761b'}"/>`)}`).join('')}
    <path d="M36 92C60 48 140 56 200 12 260 56 340 48 364 92Z" fill="#1d6156"/><path d="M84 86C104 60 160 56 200 14 240 56 296 60 316 86" fill="none" stroke="${GL}" stroke-width="2.5"/><path d="M200-2q9 8 0 18-9-10 0-18" fill="${GL}"/><path d="M34 86H366V98H34Z" fill="${G}"/>
    ${times(12, i => `<g class="hang" style="transform-origin:${48 + i * 27.6}px 98px;animation-delay:${-i * .4}s">${times(3, k => `<circle cx="${48 + i * 27.6}" cy="${105 + k * 10}" r="6" fill="${k % 2 ? '#e2761b' : '#f0a02c'}"/>`)}</g>`)}
    <g transform="translate(136 176) scale(2)">${figure(0, 8, '#f0e2c0', '')}</g><g transform="translate(264 176) scale(-2 2)">${figure(0, 8, '#c8283c', '#d9434c')}</g>
    <path d="M166 256H234L226 288H174Z" fill="#8a4524"/><path d="M160 248H240V258H160Z" fill="${G}"/><path d="M174 272H226" stroke="${GL}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    ${flame(186, 252, .9, .2)}${flame(214, 252, .9, .7)}${flame(200, 252, 1.4, 0)}</svg>`;

  const lamp = `<svg class="lamp" viewBox="0 0 90 260" aria-hidden="true"><path d="M45 0V120" stroke="${G}" stroke-width="3"/>${times(6, i => `<circle cx="45" cy="${14 + i * 18}" r="4.5" fill="${GL}"/>`)}<path d="M45 112C30 124 20 128 18 140H72C70 128 60 124 45 112Z" fill="${G}"/><path d="M20 140H70L78 172 66 208H24L12 172Z" fill="#ffcf6a"/><path class="glow" d="M20 140H70L78 172 66 208H24L12 172Z" fill="#ff9c2e"/><path d="M20 140H70L78 172 66 208H24L12 172ZM45 140V208M20 140 34 172 24 208M70 140 56 172 66 208M12 172H78" fill="none" stroke="${M}" stroke-width="3"/><path d="M22 208H68L58 222H32Z" fill="${G}"/><path d="M45 222v14" stroke="${G}" stroke-width="3"/><path d="M45 234q-9 13 0 25 9-12 0-25" fill="${M}"/></svg>`;

  const birds = `<svg class="birds" viewBox="0 0 220 90" aria-hidden="true">${[[30, 50, 1], [80, 26, .8], [120, 60, .9], [170, 34, .7]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="flap" style="animation-delay:${-i * .17}s"><path d="M0 0C-10-16-22-18-32-12-20-10-10-4 0 5 10-4 20-10 32-12 22-18 10-16 0 0Z" fill="${CR}"/></g></g>`).join('')}</svg>`;

  /* peacock whose feathers open when the section is reached */
  const peacock = `<svg class="peacock" viewBox="-190 -200 380 260" aria-hidden="true">
    ${times(15, i => { const r = -98 + i * 14, k = i % 2 ? .86 : 1; return `<g class="feather" style="--r:${r}deg;transition-delay:${(.2 + Math.abs(i - 7) * .05).toFixed(2)}s"><g transform="scale(${k})"><path d="M0 10C-7-50-9-110 0-150 9-110 7-50 0 10Z" fill="#1d7a5f"/><path d="M0 0V-140M0-30l-9-14M0-30l9-14M0-54l-11-15M0-54l11-15M0-80l-12-15M0-80l12-15" stroke="#7cc08a" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M0-122C-19-132-19-160 0-184 19-160 19-132 0-122Z" fill="#2f9a6a"/><ellipse cy="-150" rx="12" ry="17" fill="${GL}"/><ellipse cy="-148" rx="8.5" ry="12" fill="#1c6fa8"/><path d="M0-138c-8-5-7-15 0-12 7-3 8 7 0 12Z" fill="#14264f"/></g></g>`; })}
    <path d="M-10 44l-6 12M10 44l6 12" stroke="${G}" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 50C-34 46-38 8-18-14-8-28-12-48-13-60-14-80 14-80 13-60 12-48 8-28 18-14 38 8 34 46 0 50Z" fill="#17629c"/><path d="M0 50C-20 46-24 14-10-6-2-20-4-46-3-70 16-76 14-64 13-56 12-46 8-28 18-14 38 8 34 46 0 50Z" fill="#2a86c4" opacity=".6"/>
    <path d="M-14 4q14 9 28 0M-18 18q18 11 36 0M-16 32q16 9 32 0" stroke="${GL}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="-5.5" cy="-64" r="3.4" fill="#fff"/><circle cx="5.5" cy="-64" r="3.4" fill="#fff"/><circle cx="-5" cy="-64" r="1.8" fill="#14264f"/><circle cx="5" cy="-64" r="1.8" fill="#14264f"/><path d="M-4-58h8L0-48Z" fill="${G}"/>
    <path d="M0-76v-18M-4-75l-8-16M4-75l8-16" stroke="#17629c" stroke-width="2"/><g fill="${GL}"><circle cy="-97" r="4"/><circle cx="-13" cy="-93" r="4"/><circle cx="13" cy="-93" r="4"/></g></svg>`;

  /* small line pictures for each event */
  const ic = p => `<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</g></svg>`;
  const icons = {
    kalash: ic('<path d="M16 20h16M18 20c-9 5-9 19 1 21h10c10-2 10-16 1-21M13 31q11 5 22 0M24 5c5 4 5 9 0 14-5-5-5-10 0-14ZM17 18c-4-2-6-5-6-8 4 0 7 2 8 6M31 18c4-2 6-5 6-8-4 0-7 2-8 6"/>'),
    mandap: ic('<path d="M6 18C10 9 18 11 24 4c6 7 14 5 18 14ZM10 18v24M38 18v24M6 42h36M10 18q7 9 14 0 7 9 14 0"/>'),
    havan: ic('<path d="M10 32h28l-4 10H14ZM8 32h32M24 28c-9-3-8-11 0-20 8 9 9 17 0 20ZM24 27c-3-3-3-6 0-10 3 4 3 7 0 10"/>'),
    thali: ic('<ellipse cx="24" cy="29" rx="19" ry="10"/><ellipse cx="24" cy="28" rx="12" ry="5.5"/><path d="M17 15q-3-3 0-6M24 14q-3-3 0-7M31 15q-3-3 0-6"/>'),
    temple: ic('<path d="M10 42V28h28v14M6 42h36M14 28c0-9 7-12 10-20 3 8 10 11 10 20M20 42v-8q4-5 8 0v8M24 8V4l5 1.5-5 1.5"/>'),
    gift: ic('<path d="M8 20h32v7H8ZM11 27v15h26V27M24 20v22M24 20c-12 0-12-13-3-10 3 1 3 6 3 10 0-4 0-9 3-10 9-3 9 10-3 10"/>'),
    dandiya: ic('<path d="M9 41 37 9M39 41 11 9M13 36l5 4M35 36l-5 4M33 13l5 4M15 13l-5 4M24 6V3M18 8l-2-2M30 8l2-2"/>'),
    pagdi: ic('<path d="M7 34C5 18 15 11 25 12c11 0 18 9 16 22-11-6-23-6-34 0ZM7 34q17-1 26-19M14 32Q26 27 30 13M24 12c-2-4 0-8 5-9 1 4 0 7-3 9M41 34l3 8M38 33l1 9"/>')
  };

  return { lotus, divider, mandala, toran, hands, strip, arch, archPath, lamp, birds, kalash, garba, mandap, peacock, icons };
})();
