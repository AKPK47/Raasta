{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } },
    set(k,v){ try { sessionStorage.setItem(k,v); } catch(e){} }
  };

  /* ---------- logo: a signpost and a winding road to a star ---------- */
  const LOGO = `<svg viewBox="0 0 232 82" aria-hidden="true">
    <path class="lg-road" d="M14 72C48 80 80 60 118 66S186 76 212 60"/>
    <path class="lg-star" d="M218 50L220.4 55.2L226 55.8L221.8 59.6L223 65.2L218 62.4L213 65.2L214.2 59.6L210 55.8L215.6 55.2Z" style="fill:var(--sun);stroke:currentColor;stroke-width:1.4;stroke-linejoin:round"/>
    <g class="lg-post" style="fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round">
      <path d="M26 15V68M17 70H35" style="stroke-width:2.6"/><circle cx="26" cy="12" r="2.6" style="fill:currentColor;stroke:none"/>
      <path class="lg-r" d="M26 19H52L58 25L52 31H26Z" style="fill:var(--sage);stroke-width:1.6"/>
      <path class="lg-l" d="M26 37H9L3 43L9 49H26Z" style="fill:var(--sun);stroke-width:1.6"/>
      <path d="M31 25H46M10 43H21" style="stroke-width:1;opacity:.6"/>
    </g>
    <text x="68" y="48" style="font:700 46px 'Dancing Script',cursive;fill:currentColor">${[...'Raasta'].map((c, i) => `<tspan class="lg-ch" style="animation-delay:${(i * .22).toFixed(2)}s">${c}</tspan>`).join('')}</text>
  </svg>`;

  /* ---------- "Copy": the little notebook buddy (original mascot) ---------- */
  const I = 'stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round';
  const POSES = {
    hi:    { say:'need help?', mouth:'M36 37q4 4 8 0', arms:'<path d="M18 42C12 48 12 54 14 58"/><g class="b-wave"><path d="M62 40C70 34 72 26 70 19"/><circle class="b-hand" cx="70" cy="17" r="2.6"/></g><path class="b-fx" d="M75 12l4-3M77 20h5"/>',
      look:`<path d="M22 39H58V44H22Z" style="fill:var(--sage);${I}"/><path d="M50 44L53 54L57 52L54 44" style="fill:var(--sage);${I}"/>`,
      prop:`<path d="M60 18L66 15L72 18L78 15V29L72 32L66 29L60 32Z" style="fill:#fffdf8;${I}"/><path d="M66 15V29M72 18V32" style="fill:none;${I};stroke-width:1"/><path d="M62 28Q66 22 70 25T76 19" style="fill:none;stroke:var(--sage-deep);stroke-width:1.4;stroke-dasharray:2 2"/>`,
      replies:[]},
    wait:  { say:'wait…', mouth:'M36 39q4-3 8 0', brow:'<path d="M29 23l5-3M51 23l-5-3"/>', extra:'<path class="b-drop" d="M60 18q3 5 0 7q-3-2 0-7Z"/>', arms:'<path d="M18 44C12 40 10 34 12 30"/><circle class="b-hand" cx="12" cy="28" r="2.6"/><path d="M62 44C68 40 70 34 68 30"/><circle class="b-hand" cx="68" cy="28" r="2.6"/>',
      look:`<circle cx="33" cy="30" r="5" style="fill:none;${I}"/><circle cx="47" cy="30" r="5" style="fill:none;${I}"/><path d="M38 30H42" style="fill:none;${I}"/>`,
      prop:`<circle cx="70" cy="19" r="7.5" style="fill:var(--blue);fill-opacity:.6;${I};stroke-width:2"/><path d="M66 25L61 31" style="fill:none;${I};stroke-width:3"/><path d="M67 16q2-2 5-1" style="fill:none;stroke:#fff;stroke-width:1.4;stroke-linecap:round"/>`,
      replies:['read the fine print!','double-check fees!','deadlines matter!']},
    yay:   { say:'yay!', mouth:'M35 35q5 7 10 0Z', arms:'<g class="b-up"><path d="M18 40C12 34 10 26 12 19"/><circle class="b-hand" cx="12" cy="17" r="2.6"/><path d="M62 40C68 34 70 26 68 19"/><circle class="b-hand" cx="68" cy="17" r="2.6"/></g><path class="b-fx" d="M6 12l-3-3M8 6V2M74 12l3-3M72 6V2"/>',
      look:`<path d="M52 42l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" style="fill:var(--sun);${I};stroke-width:1.2"/>`,
      prop:`<path d="M22 8L40 1L58 8L40 15Z" style="fill:#2b2424;${I}"/><path d="M29 11V16Q40 21 51 16V11" style="fill:#2b2424;${I}"/><path d="M57 8V17" style="fill:none;stroke:var(--sun);stroke-width:2;stroke-linecap:round"/><circle cx="57" cy="18" r="1.8" style="fill:var(--sun)"/>`,
      replies:['mubarak ho!','degree unlocked!','graduated!']},
    hmm:   { say:'hmm?', mouth:'M37 38h6', extra:'<text class="b-q" x="62" y="14">?</text>', arms:'<path d="M18 42C12 48 12 54 14 58"/><path class="b-chin" d="M60 52C56 48 48 46 45 41"/><circle class="b-hand b-chin" cx="44" cy="40" r="2.6"/><path class="b-alt" d="M62 44C68 40 70 34 68 28"/><circle class="b-hand b-alt" cx="68" cy="26" r="2.6"/>',
      look:'',
      prop:`<path d="M18 21H62" style="fill:none;stroke:var(--sage-deep);stroke-width:3.5;stroke-linecap:round"/><path d="M27 42Q40 60 53 42" style="fill:none;stroke:#7aa6cf;stroke-width:2.6;stroke-linecap:round"/><circle cx="40" cy="52" r="3.2" style="fill:var(--paper);${I}"/>`,
      replies:['physio on duty!','time to stretch!','bend those knees!']},
    think: { say:'hmm?', mouth:'M37 38h6', extra:'<text class="b-q" x="62" y="14">?</text>', arms:'<path d="M18 42C12 48 12 54 14 58"/><path class="b-chin" d="M60 52C56 48 48 46 45 41"/><circle class="b-hand b-chin" cx="44" cy="40" r="2.6"/><path class="b-alt" d="M62 44C68 40 70 34 68 28"/><circle class="b-hand b-alt" cx="68" cy="26" r="2.6"/>',
      look:'', prop:`<path d="M60 18L66 15L72 18L78 15V29L72 32L66 29L60 32Z" style="fill:#fffdf8;${I}"/><path d="M66 15V29M72 18V32" style="fill:none;${I};stroke-width:1"/>`,
      replies:['still researching this one!','check back soon!','try the quiz meanwhile?']},
    cheer: { say:'nice picks!', mouth:'M35 35q5 7 10 0Z', arms:'<g class="b-up"><path d="M18 40C12 34 10 26 12 19"/><circle class="b-hand" cx="12" cy="17" r="2.6"/><path d="M62 40C68 34 70 26 68 19"/><circle class="b-hand" cx="68" cy="17" r="2.6"/></g><path class="b-fx" d="M6 12l-3-3M8 6V2M74 12l3-3M72 6V2"/>',
      look:'', prop:`<path d="M22 8L40 1L58 8L40 15Z" style="fill:#2b2424;${I}"/><path d="M29 11V16Q40 21 51 16V11" style="fill:#2b2424;${I}"/><path d="M57 8V17" style="fill:none;stroke:var(--sun);stroke-width:2;stroke-linecap:round"/>`,
      replies:['you got this!','shabash!','share with your family!']},
    point: { say:'psst!', mouth:'M36 37q4 4 8 0', arms:'<path d="M18 42C12 48 12 54 14 58"/><g class="b-point"><path d="M62 42H74"/><path d="M74 42h5"/><circle class="b-hand" cx="74" cy="42" r="2.6"/></g>',
      look:`<path d="M54 15L67 5" style="fill:none;stroke:var(--sun);stroke-width:3.4;stroke-linecap:round"/><path d="M67 5L70 2.5" style="fill:none;${I};stroke-width:2"/><path d="M54 15L67 5" style="fill:none;${I};stroke-width:.8"/>`,
      prop:`<rect x="0" y="28" width="15" height="20" rx="2" style="fill:var(--paper);${I}"/><rect x="4" y="26" width="7" height="4" rx="1" style="fill:var(--sage);${I};stroke-width:1.2"/><path d="M3 35l2 2 3-4M3 42l2 2 3-4" style="fill:none;stroke:var(--sage-deep);stroke-width:1.5;stroke-linecap:round"/><path d="M10 36H13M10 43H13" style="fill:none;${I};stroke-width:1"/>`,
      replies:['quiz master!','no wrong answers!','tick, tick, tick!']}
  };
  const buddy = k => { const p = POSES[k]; return `<svg viewBox="0 0 80 84" aria-hidden="true"><g class="b-body">
      <rect class="b-cover" x="18" y="12" width="44" height="54" rx="6"/>
      <path class="b-rule" d="M23 46H57M23 52H57M23 58H57"/>
      ${[25,33,41,49,57].map(x => `<circle class="b-ring" cx="${x}" cy="12" r="2.4"/>`).join('')}
      <circle class="b-eye" cx="33" cy="30" r="2"/><circle class="b-eye" cx="47" cy="30" r="2"/><path class="b-happy" d="M30 31q3-4 6 0M44 31q3-4 6 0"/>
      <path class="b-mouth" d="${p.mouth}"/>${p.brow || ''}${p.extra || ''}
      <g class="b-look">${p.look || ''}</g>
      <g class="b-limb">${p.arms}<path d="M32 66V77H28M48 66V77H52"/></g><g class="b-prop">${p.prop || ''}</g></g></svg><span class="b-say">${p.say}</span>`; };
  const STAR = '<svg viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.8l-5.2 2.7 1-5.8L1.6 7.6l5.8-.8z"/></svg>';
  const initBuddies = root => root.querySelectorAll('[data-buddy]:not([data-built])').forEach(el => {
    el.dataset.built = '1';
    el.innerHTML = buddy(el.dataset.buddy);
    el.setAttribute('role','button'); el.setAttribute('tabindex','0');
    el.setAttribute('aria-label','Copy, the notebook buddy. Tap to say hello.');
    const bubble = document.createElement('span'); bubble.className = 'b-bubble'; bubble.setAttribute('aria-live','polite'); el.appendChild(bubble);
    const replies = POSES[el.dataset.buddy].replies;
    let timer, n = 0;
    const poke = () => {
      clearTimeout(timer);
      el.classList.remove('poke'); void el.offsetWidth; el.classList.add('poke');
      bubble.textContent = replies[n++ % replies.length];
      if (!reduce) for (let i = 0; i < 5; i++) {
        const p = document.createElement('span'); p.className = 'b-pop'; p.innerHTML = STAR;
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        p.style.setProperty('--dx', Math.round(Math.cos(a) * 46) + 'px'); p.style.setProperty('--dy', Math.round(Math.sin(a) * 40) + 'px');
        el.appendChild(p); setTimeout(() => p.remove(), 850);
      }
      timer = setTimeout(() => el.classList.remove('poke'), 2600);
    };
    if (el.dataset.help != null) {
      const panel = document.getElementById('helpme');
      const close = () => { panel.hidden = true; el.setAttribute('aria-expanded','false'); el.classList.remove('poke'); };
      el.setAttribute('aria-controls','helpme'); el.setAttribute('aria-expanded','false');
      el.setAttribute('aria-label','Raasta guide. Tap for help finding the right section.');
      const open = () => {
        el.classList.remove('poke'); void el.offsetWidth; el.classList.add('poke');
        panel.hidden = false; el.setAttribute('aria-expanded','true');
        panel.querySelector('button, a')?.focus({preventScroll:true});
      };
      el.addEventListener('click', e => { e.stopPropagation(); panel.hidden ? open() : close(); });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); panel.hidden ? open() : close(); } });
      panel.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('a,[data-close]')) close(); });
      addEventListener('click', () => { if (!panel.hidden) close(); });
      addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { close(); el.focus(); } });
      return;
    }
    el.addEventListener('click', poke);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } });
  });

  /* ---------- illustrations: cute pastel icons with sketchy outlines ---------- */
  const heart = (x, y, s = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="yel o o2 a-pulse" style="animation-delay:${d}s" d="M0-6.5L1.9-2.3L6.4-1.9L3-1L4 3.9L0 1.5L-4 3.9L-3-1L-6.4-1.9L-1.9-2.3Z"/></g>`;
  const spark = (x, y, s = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="ink a-tw" style="animation-delay:${d}s" d="M0-6C.6-1.6 1.6-.6 6 0C1.6.6.6 1.6 0 6C-.6 1.6-1.6.6-6 0C-1.6-.6-.6-1.6 0-6Z"/></g>`;
  const sprig = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path class="o o2" d="M0 0C2-8 4-14 8-21"/><path class="mint o o2" d="M2-6C-4-7-6-11-5-14C0-14 2-10 2-6Z"/><path class="mint o o2" d="M5-13C11-15 14-12 14-9C9-8 6-10 5-13Z"/><path class="mint o o2" d="M8-21C4-25 5-29 8-30C11-27 11-24 8-21Z"/></g>`;
  const flower = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + [0,72,144,216,288].map(a => `<circle class="pk o o2" cx="${(3.6*Math.cos(a*Math.PI/180)).toFixed(2)}" cy="${(3.6*Math.sin(a*Math.PI/180)).toFixed(2)}" r="3.2"/>`).join('') + `<circle class="yel o o2" r="2"/></g>`;
  const tube = d => `<path class="o" d="${d}" style="stroke-width:8"/><path class="o" d="${d}" style="stroke:#bfdcf4;stroke-width:4"/>`;
  const ART = {
    steth: `<g class="a-sway" style="transform-origin:48px 14px">${tube('M34 17C30 34 34 46 48 52M62 17C67 34 63 46 49 52M48 52C47 64 44 74 50 82C56 89 64 88 66 82')}
        <circle class="lav o" cx="34" cy="14" r="4"/><circle class="lav o" cx="62" cy="14" r="4"/>
        <circle class="lav o" cx="72" cy="74" r="11"/><circle class="wht o" cx="72" cy="74" r="6.5"/><circle class="yel" cx="72" cy="74" r="2.6"/></g>
      ${heart(16,20,1.1)}${spark(86,30,1)}${sprig(16,86,-10)}`,
    calc: `<rect class="mint o" x="26" y="14" width="48" height="72" rx="9"/><rect class="wht o" x="33" y="22" width="34" height="15" rx="3"/>
      <text x="63" y="34" text-anchor="end" class="ink" style="font:13px 'Patrick Hand',cursive">123</text>` +
      [43,55,67].map((y,r) => [33,45,57].map((x,c) => { const d = [[null,0,null],[1.2,null,.6],[null,1.8,null]][r][c];
        return `<rect class="wht o o2${d!=null?' a-key':''}" x="${x}" y="${y}" width="10" height="8" rx="2.5"${d!=null?` style="animation-delay:${d}s"`:''}/>`; }).join('')).join('') +
      `${heart(84,16,1.1,.5)}${sprig(80,82,15)}${spark(14,30,.9,.8)}`,
    laptop: `<rect class="grey o" x="16" y="22" width="62" height="42" rx="5"/><rect class="sky o o2" x="21" y="27" width="52" height="32" rx="2"/>
      <rect class="wht a-type" x="26" y="33" width="18" height="3.6" rx="1.8" style="transform-origin:26px 0"/><rect class="wht a-type d2" x="26" y="40" width="28" height="3.6" rx="1.8" style="transform-origin:26px 0"/>
      <rect class="wht a-type d3" x="30" y="47" width="16" height="3.6" rx="1.8" style="transform-origin:30px 0"/>
      <circle class="yel" cx="63" cy="44" r="3"/>
      <path class="lav o" d="M8 64H86L80 74H14Z"/><path class="o o2" d="M40 69H54"/>
      <path class="o o2" d="M9 34L4 32M9 42H3M9 50L4 52"/>${heart(86,14,1.1)}${spark(90,44,.8,.6)}`,
    growth: `<rect class="wht o" x="14" y="16" width="66" height="64" rx="6"/><path class="o" d="M20 72H74"/>
      <rect class="mint o a-grow" x="24" y="56" width="11" height="16" rx="2" style="transform-origin:0 72px"/>
      <rect class="lav o a-grow d2" x="40" y="46" width="11" height="26" rx="2" style="transform-origin:0 72px"/>
      <rect class="yel o a-grow d3" x="56" y="34" width="11" height="38" rx="2" style="transform-origin:0 72px"/>
      <path class="o" d="M24 46L37 36L49 40L66 24M58 23H67V32" style="stroke:#4f7d62"/>
      ${spark(88,20,1)}${heart(88,46,1,.7)}${spark(80,84,.8,1.2)}`,
    coins: `<g class="a-coin"><circle class="yel o" cx="50" cy="24" r="7"/><circle class="o o2" cx="50" cy="24" r="3.6"/></g>
      <path class="terra o" d="M33 44C22 52 21 72 31 82C39 90 61 90 69 82C79 72 78 52 67 44Z"/>
      <path class="terra2 o" d="M36 46C36 38 64 38 64 46Z"/><ellipse class="terra o" cx="50" cy="38" rx="9" ry="3.6"/>
      <path class="o" d="M43 54H57" style="stroke-width:3.6"/>
      <path class="o o2" d="M26 66L31 62L36 66L41 62L46 66L51 62L56 66L61 62L66 66L71 62L74 64" style="stroke:#b9603d"/>
      <circle class="yel o o2" cx="36" cy="74" r="2.2"/><circle class="mint o o2" cx="50" cy="76" r="2.2"/><circle class="sky o o2" cx="64" cy="74" r="2.2"/>
      ${spark(84,26,1)}${heart(18,28,1.1,.4)}`,
    plane: `<path class="wht o" d="M14 80A8 8 0 0 1 20 68A12 12 0 0 1 42 66A8 8 0 0 1 50 80Z"/>
      <path class="o o2 a-dash" d="M6 58Q14 54 22 55"/>
      <g class="a-fly"><path class="yel o" d="M26 52L20 40L28 42L34 50Z"/><path class="sky o" d="M50 50L46 62L54 60L61 47Z"/>
        <path class="wht o" d="M22 52C30 46 60 34 78 30C87 28 91 32 85 36C71 44 44 54 28 58Z"/>
        <path class="sky o" d="M48 44L40 30L50 30L61 40Z"/>
        <circle class="sky o o2" cx="62" cy="40" r="2"/><circle class="sky o o2" cx="68" cy="37.5" r="2"/><circle class="sky o o2" cx="74" cy="35" r="2"/></g>
      ${heart(86,14,1.1)}${spark(16,24,1,.5)}${spark(88,62,.7,1.1)}`,
    clock: `<g class="a-ring" style="transform-origin:50px 54px">
        <circle class="lav o" cx="30" cy="24" r="9"/><circle class="lav o" cx="70" cy="24" r="9"/>
        <path class="o" d="M50 15V22"/><circle class="lav o" cx="50" cy="13" r="3"/>
        <path class="o" d="M33 78L27 87M67 78L73 87"/>
        <circle class="lav o" cx="50" cy="54" r="28"/><circle class="wht o" cx="50" cy="54" r="21"/>
        <path class="o o2" d="M50 37V40M50 68V71M33 54H36M64 54H67"/>
        <path class="o" d="M50 54V44"/><g class="a-tick" style="transform-origin:50px 54px"><path class="o" d="M50 54H61"/></g>
        <circle class="ink" cx="50" cy="54" r="2.4"/>
        </g>
      <path class="o o2" d="M84 32L89 29M86 40H92M16 32L11 29M14 40H8"/>${spark(88,14,.9)}${heart(14,16,1,.6)}`,
    pill: `<g transform="rotate(-35 46 46)"><rect class="pk o" x="18" y="34" width="56" height="24" rx="12"/><path class="wht o" d="M46 34H62a12 12 0 0 1 0 24H46Z"/></g>
      <circle class="sky o" cx="74" cy="72" r="9"/><path class="o o2" d="M68 72H80"/>${spark(84,22,1)}${heart(16,74,1.1,.4)}`,
    law: `<path class="o" d="M50 22V80M24 32H76"/><path class="o" d="M34 84H66" style="stroke-width:3.4"/><circle class="yel o" cx="50" cy="20" r="4"/>
      <path class="o o2" d="M24 32L16 54M24 32L32 54M76 32L68 54M76 32L84 54"/>
      <g class="a-sway" style="transform-origin:50px 32px"><path class="yel o" d="M14 54a10 6 0 0 0 20 0Z"/><path class="yel o" d="M66 54a10 6 0 0 0 20 0Z"/></g>${spark(86,16,.9)}${heart(14,18,1,.5)}`,
    building: `<path class="wht o" d="M20 82V42L50 22L80 42V82Z"/><rect class="sky o o2" x="28" y="48" width="10" height="10" rx="1.5"/><rect class="sky o o2" x="62" y="48" width="10" height="10" rx="1.5"/>
      <rect class="sky o o2" x="45" y="38" width="10" height="10" rx="1.5"/><path class="yel o" d="M43 82V64H57V82Z"/><path class="o" d="M14 82H86"/>${spark(86,22,1)}${heart(14,24,1,.6)}`,
    shield: `<path class="sky o" d="M50 14L78 24V46C78 64 64 76 50 84C36 76 22 64 22 46V24Z"/><path class="o" d="M43 46V40a7 7 0 0 1 14 0v6"/>
      <rect class="yel o" x="39" y="46" width="22" height="17" rx="3"/><circle class="ink" cx="50" cy="54" r="2"/>${spark(86,20,1)}${heart(14,76,1,.5)}`,
    palette: `<path class="wht o" d="M50 18C30 18 16 32 16 50C16 68 30 82 46 82C52 82 52 76 48 72C44 68 48 62 54 62H66C76 62 84 56 84 46C84 30 68 18 50 18Z"/>
      <circle class="pk o o2" cx="34" cy="42" r="5"/><circle class="yel o o2" cx="48" cy="30" r="5"/><circle class="mint o o2" cx="64" cy="34" r="5"/><circle class="sky o o2" cx="30" cy="58" r="5"/>${spark(86,16,1)}${heart(84,74,1,.5)}`,
    megaphone: `<path class="yel o" d="M20 42H32L66 24V76L32 58H20Z"/><path class="o" d="M32 58L38 74H46L42 60"/><path class="o o2 a-pulse" d="M74 38l8-4M76 50h10M74 62l8 4"/>${spark(16,22,1)}${heart(86,84,1,.5)}`,
    truck: `<g class="a-fly"><rect class="sky o" x="12" y="34" width="48" height="32" rx="3"/><path class="yel o" d="M60 44H74L84 56V66H60Z"/><path class="wht o o2" d="M64 48H72L78 56H64Z"/>
      <circle class="grey o" cx="28" cy="68" r="7"/><circle class="grey o" cx="72" cy="68" r="7"/></g><path class="o o2" d="M4 44H10M2 52H9"/>${spark(84,24,1)}${heart(20,22,1,.5)}`,
    leaf: `<path class="mint o" d="M22 78C22 42 46 20 80 20C80 54 58 78 22 78Z"/><path class="o o2" d="M22 78C38 62 54 46 70 32"/><path class="o" d="M22 78L14 86"/>${spark(84,70,1)}${heart(16,22,1,.5)}`,
    bolt: `<path class="yel o" d="M56 12L28 54H48L42 88L74 42H54Z"/><path class="o o2 a-pulse" d="M18 30l-6-4M16 46H8M82 60h8M80 76l6 4"/>${spark(84,18,1)}${heart(16,80,1,.5)}`,
    gov: `<path class="lav o" d="M16 38L50 18L84 38Z"/><path class="wht o" d="M20 38H80V44H20Z"/><path class="wht o" d="M26 44V72M40 44V72M60 44V72M74 44V72" style="stroke-width:4"/>
      <path class="o" d="M26 44V72M40 44V72M60 44V72M74 44V72"/><path class="wht o" d="M16 72H84V80H16Z"/>${spark(86,16,1)}${heart(14,18,1,.5)}`

  };
  const initArt = root => root.querySelectorAll('svg[data-a]:not([data-built])').forEach(s => {
    s.dataset.built = '1';
    s.setAttribute('viewBox','0 0 100 100');
    s.innerHTML = `<g filter="url(#sk)">${ART[s.dataset.a] || ''}</g>`;
  });

  /* ---------- spot doodles for large empty spaces ---------- */
  const sp = (x, y, s = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="s-o s-f2 s-tw" style="animation-delay:${d}s" d="M0-8C.8-2.2 2.2-.8 8 0C2.2.8.8 2.2 0 8C-.8 2.2-2.2.8-8 0C-2.2-.8-.8-2.2 0-8Z"/></g>`;
  const SPOTS = {
    kite: `<g class="s-float"><path class="s-o s-f2" d="M100 10L140 60L100 120L60 60Z"/><path class="s-o s-f1" d="M100 10L60 60H100Z"/><path class="s-o s-f3" d="M100 120L140 60H100Z"/>
      <path class="s-o" d="M100 10V120M60 60H140"/><path class="s-o" d="M100 120C92 134 108 142 98 156"/><path class="s-o s-f3" d="M97 132L88 127V137Z"/><path class="s-o s-f1" d="M101 146L110 141V151Z"/></g>
      <path class="s-o" d="M100 60C130 92 156 118 196 150" stroke-dasharray="3 6"/>${sp(36,30,1)}${sp(172,26,.7,1)}`,
    chai: `<ellipse class="s-o s-p" cx="100" cy="128" rx="58" ry="10"/><path class="s-o s-f4" d="M62 70H138L128 124H72Z"/><path class="s-o" d="M66 86H134" style="stroke-width:1.2"/>
      <path class="s-o s-steam" d="M86 60c-6-10 6-14 0-24"/><path class="s-o s-steam" style="animation-delay:.6s" d="M100 58c-6-10 6-14 0-24"/><path class="s-o s-steam" style="animation-delay:1.2s" d="M114 60c-6-10 6-14 0-24"/>
      <rect class="s-o s-f2" x="142" y="104" width="40" height="14" rx="4" transform="rotate(-12 162 111)"/>${sp(36,40,1)}${sp(176,56,.7,1.2)}`,
    books: `<rect class="s-o s-f3" x="40" y="108" width="120" height="22" rx="4"/><rect class="s-o s-f1" x="50" y="86" width="104" height="22" rx="4"/><rect class="s-o s-f2" x="44" y="64" width="112" height="22" rx="4"/>
      <path class="s-o" d="M56 108V130M64 86V108M58 64V86" style="stroke-width:1.2"/>
      <g class="s-float"><path class="s-o s-p" d="M62 50L148 26L153 35L67 59Z"/><path class="s-o s-f2" d="M148 26L162 22L167 31L153 35Z"/><path class="s-o" d="M62 50L52 57L67 59"/></g>${sp(30,36,1)}${sp(180,70,.7,1)}`,
    cap: `<g class="s-float"><path class="s-o" style="fill:#2b2424" d="M40 60L100 36L160 60L100 84Z"/><path class="s-o" style="fill:#2b2424" d="M64 70V92Q100 108 136 92V70"/>
      <path d="M152 63V98" style="fill:none;stroke:var(--sun);stroke-width:3;stroke-linecap:round"/><circle cx="152" cy="100" r="4" style="fill:var(--sun)"/></g>
      <rect class="s-o s-p" x="56" y="118" width="96" height="20" rx="10"/><path class="s-o s-f1" d="M96 118V138M108 118V138"/>${sp(28,40,1)}${sp(180,120,.7,1)}`,
    cricket: `<g class="s-float"><path class="s-o s-f4" d="M60 34L76 30L104 122L90 128Z"/><path class="s-o" style="fill:#2b2424" d="M57 24L69 20L76 30L60 34Z"/></g>
      <path class="s-o" d="M150 54V108M162 54V108M174 54V108M147 54H177"/><circle class="s-o" cx="128" cy="118" r="13" style="fill:#d98c64"/>
      <path class="s-o" d="M119 110q9 8 0 16M137 110q-9 8 0 16" style="stroke-width:1.2"/><path class="s-o" d="M30 140H190" style="stroke-width:1.2"/>${sp(36,40,1)}${sp(186,30,.7,1)}`
  };
  const initSpots = root => root.querySelectorAll('[data-spot]:not([data-built])').forEach(el => { el.dataset.built = '1';
    el.setAttribute('aria-hidden','true'); el.innerHTML = `<svg viewBox="0 0 200 160">${SPOTS[el.dataset.spot] || ''}</svg>`; });

  const initLogos = root => root.querySelectorAll('[data-logo]:not([data-built])').forEach(el => { el.dataset.built = '1'; el.innerHTML = LOGO; });
  window.RaastaDecorate = root => { initLogos(root); initArt(root); initBuddies(root); initSpots(root); if (typeof watchAll === 'function') watchAll(); };
  initLogos(document); initArt(document); initBuddies(document); initSpots(document);

  /* ---------- opening animation: the notebook opens ---------- */
  const intro = document.getElementById('intro');
  let introTimer;
  const endIntro = () => {
    clearTimeout(introTimer);
    intro.classList.add('done');
    store.set('raasta-opened','1');
    setTimeout(() => intro.remove(), 600);
  };
  document.getElementById('skip').addEventListener('click', e => { e.stopPropagation(); endIntro(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('intro')) endIntro(); });
  if (reduce) { endIntro(); }
  else { document.getElementById('skip').focus(); intro.classList.add('play'); introTimer = setTimeout(endIntro, 9300); }

  /* ---------- pen tick on every click or tap ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  addEventListener('pointerdown', e => {
    const t = document.createElementNS(NS,'svg');
    t.setAttribute('class','tick'); t.setAttribute('viewBox','0 0 34 34'); t.setAttribute('aria-hidden','true');
    t.innerHTML = '<path d="M5 19 L13 27 L30 6"/>';
    t.style.left = e.clientX + 'px'; t.style.top = e.clientY + 'px';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1200);
  }, {passive:true});

  /* ---------- pen trail: chemical formulas follow the pen (mouse only) ---------- */
  const FORMULAS = ['CH₄','O₂','H₂O','CO₂','NaCl','NH₃','H₂SO₄','C₆H₁₂O₆','HCl','NaOH','CaCO₃','N₂','C₂H₅OH','Fe₂O₃','KMnO₄','H₂'];
  if (matchMedia('(pointer:fine)').matches && !reduce) {
    let lastX = 0, lastY = 0, n = 0, live = 0;
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 70 || live > 10) return;
      lastX = e.clientX; lastY = e.clientY;
      const t = document.createElement('span');
      t.className = 'chem' + (n % 3 === 1 ? ' s' : '');
      t.textContent = FORMULAS[n++ % FORMULAS.length];
      t.setAttribute('aria-hidden','true');
      t.style.left = (e.clientX + 14) + 'px'; t.style.top = (e.clientY + 18) + 'px';
      t.style.rotate = (Math.random() * 16 - 8).toFixed(1) + 'deg';
      document.body.appendChild(t); live++;
      setTimeout(() => { t.remove(); live--; }, 1350);
    }, {passive:true});
  }

  /* ---------- highlighters and doodles appear in view ---------- */
  const seen = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('on'); seen.unobserve(en.target); } });
  }, {threshold:.6});
  const watchAll = () => document.querySelectorAll('.view:not([hidden]) .hl:not(.on)').forEach(el => seen.observe(el));

  /* ---------- pages and page flips ---------- */
  const book = document.getElementById('book');
  const page = document.getElementById('page');
  const names = ['home','careers','career','courses','scholarships','quiz','style-guide'];
  let current = null;

  const flipAway = () => {
    const h = Math.min(page.offsetHeight, innerHeight + scrollY - page.offsetTop);
    const wrap = document.createElement('div');
    wrap.className = 'flipwrap'; wrap.setAttribute('aria-hidden','true');
    Object.assign(wrap.style, { top: page.offsetTop + 'px', left: page.offsetLeft + 'px', width: page.offsetWidth + 'px', height: h + 'px' });
    const sheet = document.createElement('div'); sheet.className = 'sheet';
    const front = page.cloneNode(true);
    front.removeAttribute('id'); front.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    front.classList.remove('reveal'); front.classList.add('front');
    const back = document.createElement('div'); back.className = 'back';
    sheet.append(front, back); wrap.append(sheet); book.append(wrap);
    page.classList.remove('reveal'); void page.offsetWidth; page.classList.add('reveal');
    wrap.addEventListener('animationend', e => { if (e.target === wrap) { wrap.remove(); page.classList.remove('reveal'); } });
  };

  const show = (hash, animate) => {
    let name = hash, slug = null;
    if (hash.startsWith('career-')) { name = 'career'; slug = hash.slice(7); }
    if (!names.includes(name)) name = 'home';
    const key = slug ? name + ':' + slug : name;
    if (key === current) return;
    if (animate && current && !reduce) flipAway();
    if (slug && window.RaastaPages) { RaastaPages.renderCareer(slug); RaastaDecorate(document.getElementById('v-career')); }
    names.forEach(n => { const v = document.getElementById('v-' + n); v.hidden = n !== name; v.classList.toggle('enter', animate && n === name && !reduce); });
    const tabFor = name === 'career' ? 'careers' : name;
    document.querySelectorAll('.tab').forEach(a => {
      if (a.getAttribute('href') === '#' + tabFor) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    current = key;
    const active = document.getElementById('v-' + name), h1 = active.querySelector('h1');
    const label = h1 ? (h1.getAttribute('aria-label') || h1.textContent.trim()) : '';
    document.title = name === 'home' || !label ? 'Raasta: find your path' : label + ' · Raasta';
    if (animate) { scrollTo({top:0}); if (h1) { h1.tabIndex = -1; h1.focus({preventScroll:true}); } }
    watchAll();
  };
  addEventListener('hashchange', () => show(location.hash.slice(1), true));
  show(location.hash.slice(1), false);
}

/* offers carousel: auto-rotates, pauses on hover, focus or the pause button */
document.querySelectorAll('[data-carousel]').forEach(box => {
  const track = box.querySelector('[data-track]'), cards = [...track.children], dots = box.querySelector('[data-dots]');
  const pauseBtn = box.querySelector('[data-pause]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null, userPaused = still, hover = false;
  cards.forEach((c, n) => {
    c.setAttribute('aria-roledescription', 'slide');
    c.setAttribute('aria-label', (n + 1) + ' of ' + cards.length);
    const d = document.createElement('button');
    d.type = 'button'; d.setAttribute('aria-label', 'Show ' + c.querySelector('b').textContent);
    d.addEventListener('click', () => go(n, true));
    dots.appendChild(d);
  });
  const mark = n => {
    i = n;
    cards.forEach((c, k) => c.classList.toggle('is-on', k === n));
    [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === n ? 'true' : 'false'));
  };
  const go = (n, user) => {
    n = (n + cards.length) % cards.length;
    const c = cards[n];
    track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
    mark(n);
    if (user) restart();
  };
  const tick = () => { if (!userPaused && !hover && !box.hidden && box.offsetParent) go(i + 1); };
  const restart = () => { clearInterval(timer); timer = setInterval(tick, 3500); };
  box.querySelector('[data-prev]').addEventListener('click', () => go(i - 1, true));
  box.querySelector('[data-next]').addEventListener('click', () => go(i + 1, true));
  const setPause = p => { userPaused = p; pauseBtn.textContent = ''; pauseBtn.classList.toggle('paused', p); pauseBtn.setAttribute('aria-label', p ? 'Play' : 'Pause'); };
  pauseBtn.addEventListener('click', () => setPause(!userPaused));
  box.addEventListener('mouseenter', () => hover = true);
  box.addEventListener('mouseleave', () => hover = false);
  box.addEventListener('focusin', () => hover = true);
  box.addEventListener('focusout', () => hover = false);
  let t;
  track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bd = Infinity;
    cards.forEach((c, k) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = k; } });
    if (best !== i) mark(best);
  }, 120); }, { passive: true });
  setPause(userPaused);
  mark(0);
  restart();
});

/* home hero: a curved strip of career cards that drifts past, pauses on hover or focus */
document.querySelectorAll('[data-reel]').forEach(reel => {
  const track = reel.querySelector('[data-reel-track]');
  const list = ((window.RAASTA || {}).catalogue || []).filter(c => c.art);
  if (!list.length) { reel.hidden = true; return; }
  const colours = ['#f7c5cf', '#c4e6cd', '#bfdcf4', '#fbe3a0', '#dcd3f2', '#efc29f'];
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
  const card = (c, i, copy) => `<a class="reel-card" href="#career-${esc(c.slug)}" style="--c:${colours[i % colours.length]}"${copy ? ' aria-hidden="true" tabindex="-1"' : ''}>` +
    `<span class="win"><svg class="art" data-a="${esc(c.art)}" viewBox="0 0 100 100" aria-hidden="true"></svg></span><b>${esc(c.name.split(' (')[0])}</b></a>`;
  // two copies so the strip can loop without a gap
  track.innerHTML = list.map((c, i) => card(c, i, false)).join('') + list.map((c, i) => card(c, i, true)).join('');
  if (window.RaastaDecorate) RaastaDecorate(reel);
  const cards = [...track.children];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 168, gap = 22, loop = 1, offset = 0, last = 0, held = false, onScreen = false, raf = 0, width = 0;
  const shown = cards.map(() => null), layer = cards.map(() => -1);
  const measure = () => { w = cards[0].offsetWidth || w; gap = w < 150 ? 16 : 22; loop = list.length * (w + gap); width = reel.clientWidth; };
  // Only the few cards inside the strip are drawn; the rest are switched off until they come round.
  const place = () => {
    const half = width / 2;
    cards.forEach((c, k) => {
      let x = k * (w + gap) + offset;
      x = ((x % (loop * 2)) + loop * 2) % (loop * 2) - (w + gap);   // wrap around
      const vis = x > -w * 1.4 && x < width + w * 0.4;
      if (vis !== shown[k]) { c.style.display = vis ? '' : 'none'; shown[k] = vis; }
      if (!vis) return;
      const d = Math.max(-1.4, Math.min(1.4, (x + w / 2 - half) / half));   // -1 left edge, 1 right edge
      c.style.transform = `translate3d(${x.toFixed(1)}px,0,0) rotateY(${(-d * 32).toFixed(1)}deg) scale(${(1 + Math.abs(d) * 0.16).toFixed(3)})`;
      const z = Math.round(Math.abs(d) * 10);
      if (z !== layer[k]) { c.style.zIndex = z; layer[k] = z; }
    });
  };
  const frame = t => {
    raf = 0;
    const dt = last ? Math.min(t - last, 60) : 0; last = t;
    if (!held) { offset -= dt * 0.035; if (offset < -loop) offset += loop; place(); }
    if (onScreen && !still) raf = requestAnimationFrame(frame);
  };
  const run = () => { if (!raf && onScreen && !still) { last = 0; raf = requestAnimationFrame(frame); } };
  // Animate only while the strip is actually visible on screen.
  new IntersectionObserver(es => { onScreen = es[0].isIntersecting; if (onScreen) { measure(); place(); run(); } }).observe(reel);
  reel.addEventListener('mouseenter', () => held = true);
  reel.addEventListener('mouseleave', () => held = false);
  reel.addEventListener('focusin', e => { held = true; const k = cards.indexOf(e.target.closest('.reel-card')); if (k > -1) { offset = width / 2 - w / 2 - (k - 1) * (w + gap); place(); } });
  reel.addEventListener('focusout', () => held = false);
  addEventListener('resize', () => { measure(); place(); });
  measure(); place();
});

/* Pause animated icons while they are off screen, so only what you can see is being drawn. */
{
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('zz', !e.isIntersecting)), { rootMargin: '100px' });
  const watch = () => document.querySelectorAll('svg.art:not([data-io])').forEach(s => { s.dataset.io = 1; io.observe(s); });
  watch();
  new MutationObserver(watch).observe(document.getElementById('page') || document.body, { childList: true, subtree: true });
}
