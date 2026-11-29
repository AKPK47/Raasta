/* Raasta pages: careers catalogue, career pages, scholarships and the quiz. Runs before book.js. */
{
  const D = window.RAASTA;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const pkr = n => 'PKR ' + n.toLocaleString('en-US');
  const unver = '<span class="unverified">Not yet verified</span>';
  const art = (k, cls = 'art lg') => `<svg class="${cls}" data-a="${esc(k)}" viewBox="0 0 100 100" aria-hidden="true"></svg>`;
  const byslug = Object.fromEntries(D.catalogue.map(c => [c.slug, c]));
  const streamNames = list => list.length >= 5 ? 'Any stream' : list.map(s => D.streams[s]).join(', ');

  /* references: numbered per page, listed under "Sources" */
  const refs = () => { const order = [];
    const ref = ids => ids.map(id => { let n = order.indexOf(id); if (n < 0) { order.push(id); n = order.length - 1; }
      return `<sup class="ref" title="${esc(D.sources[id].title)}">${n + 1}</sup>`; }).join('');
    const list = () => `<ol class="sources">${order.map(id => `<li><a href="${esc(D.sources[id].url)}" target="_blank" rel="noopener">${esc(D.sources[id].title)}</a> <span class="small">checked ${esc(D.sources[id].checked_on)}</span></li>`).join('')}</ol>`;
    return { ref, list }; };

  /* ---------------- animated page titles: letters write in one by one, like the logo ---------------- */
  const DOODLE = {
    careers: `<path class="pd" d="M14 30h52v34H14z"/><path class="pd" d="M30 30v-8h20v8"/><path class="pd" d="M14 44h52"/><path class="pd fillsun" d="M35 40h10v8H35z"/>`,
    scholarships: `<path class="pd fillsage" d="M8 30L40 16l32 14-32 14z"/><path class="pd" d="M22 37v12c6 6 30 6 36 0V37"/><path class="pd" d="M70 31v16"/><circle class="pd fillsun" cx="70" cy="50" r="3"/>`,
    courses: `<path class="pd" d="M40 24C30 18 18 18 10 20v40c8-2 20-2 30 4 10-6 22-6 30-4V20c-8-2-20-2-30 4z"/><path class="pd" d="M40 24v40"/><path class="pd" d="M18 32h14M18 40h14M48 32h14M48 40h10"/>`
  };
  const penTitle = (id, text, kind) => `<h1 id="${id}" class="pen-title" aria-label="${esc(text)}">
      <span class="pt-word" aria-hidden="true">${[...text].map((c, i) => `<span class="pt-ch" style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}</span>
      <svg class="pt-doodle" viewBox="0 0 80 80" aria-hidden="true">${DOODLE[kind]}<path class="pt-star s1" d="M70 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="pt-star s2" d="M10 64l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/></svg>
    </h1>`;

  /* ---------------- official scholarship links ---------------- */
  const applyLink = name => {
    const a = D.apply && D.apply[name]; if (!a) return '';
    return `<div class="apply">${a.how ? `<p class="small">${esc(a.how)}</p>` : ''}<a class="applybtn" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.label || 'Official page')} <span aria-hidden="true">↗</span><span class="sr"> (opens in a new tab)</span></a></div>`;
  };

  /* ---------------- growth infographic ---------------- */
  const FMT = { usd_bn: v => '$' + v + 'bn', usd_m: v => '$' + v + 'm', usd_t: v => '$' + v + 'tn', m: v => v + 'm', pct: v => v + '%', gw: v => v + ' GW' };
  const growthCard = (slug, ref) => {
    const g = D.growth && D.growth[slug]; if (!g) return '';
    const cite = ref ? ref(g.src) : '';
    const srcLine = ref ? '' : `<p class="gsrc">Source: ${g.src.map(id => `<a href="${esc(D.sources[id].url)}" target="_blank" rel="noopener">${esc(D.sources[id].title)}</a>`).join('; ')}</p>`;
    let body;
    if (g.kind === 'series') {
      const max = Math.max(...g.rows.map(r => r[1]));
      body = `<div class="gtitle"><b>${esc(g.title)}</b>${cite}<span class="small">${esc(g.unit)}</span></div>
        <div class="gbars">${g.rows.map(([k, v], i) => `<div class="gcol"><span class="gv">${esc(FMT[g.fmt](v))}</span><span class="gb${i === g.rows.length - 1 ? ' last' : ''}" style="height:${Math.max(8, v / max * 100).toFixed(1)}%"></span><span class="gk">${esc(k)}</span></div>`).join('')}</div>
        <p class="gcap">${esc(g.caption)}</p>`;
    } else {
      body = `<div class="gstat"><b>${esc(g.big)}</b><p>${esc(g.label)}${cite}</p></div>`;
    }
    return `<aside class="growth" aria-label="Growth in this field"><span class="tape"></span><span class="gtag">↗ growing field</span>${body}${srcLine}</aside>`;
  };

  /* ---------------- careers catalogue ---------------- */
  const catalogue = () => {
    const el = $('v-careers');
    const chips = [['all', 'All'], ['med', 'Pre-Medical'], ['eng', 'Pre-Engineering'], ['ics', 'ICS'], ['com', 'Commerce'], ['arts', 'Arts / other']];
    el.innerHTML = `
      <span class="eyebrow">catalogue</span><br>
      ${penTitle('h-cat', 'Careers', 'careers')}
      <p class="ur">کیریئرز</p>
      <div class="withspot" style="margin-bottom:var(--line)"><div class="says"><span class="buddy" data-buddy="point"></span>
        <p class="lead" style="margin:0">Realistic, well-paid careers in Pakistan, well beyond doctor and engineer. Filter by what you studied, then tap a card to open its full page.</p></div><div class="spot" data-spot="kite"></div></div>
      <div class="filters" role="group" aria-label="Filter by stream">${chips.map(([v, t], i) => `<button class="chip" type="button" data-f="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}
        <label class="search"><span class="sr">Search careers</span><input id="csearch" type="search" placeholder="search… e.g. design, banks" autocomplete="off"></label></div>
      <div class="catalogue" id="catgrid">${D.catalogue.map(c => {
        const full = !!(D.careers[c.slug] || (D.guides && D.guides[c.slug]));
        return `<a class="ccard" href="#career-${esc(c.slug)}" data-streams="${c.streams.join(' ')}" data-text="${esc((c.name + ' ' + c.blurb).toLowerCase())}">
          <span class="cthumb">${art(c.art, 'art')}</span>
          <span class="cbody"><b>${esc(c.name)}</b><span class="cur">${esc(c.ur)}</span><span class="cblurb">${esc(c.blurb)}</span>
          <span class="ctags"><span class="pill">${esc(streamNames(c.streams))}</span>${c.tags.fast === 'yes' ? '<span class="pill sun">earn while you learn</span>' : ''}
          <span class="pill ${full ? 'pub' : 'soon'}">${full ? 'full guide ✓' : 'guide coming soon'}</span></span>
          ${c.signal ? `<span class="csignal" title="Source: ${esc(D.sources[c.signal.src[0]].title)}">↗ ${esc(c.signal.text)}</span>` : ''}</span></a>`; }).join('')}</div>
      <p class="small" id="catempty" hidden>No careers match. Try another filter or word.</p>
      <p class="small" style="margin-top:var(--line)">Card descriptions are general. Pay, fees and entry rules only appear on pages we've researched, with sources. Each ↗ growth note is sourced: the source is listed on that career's page.</p>`;
    const grid = $('catgrid'), q = $('csearch');
    let f = 'all';
    const apply = () => { let shown = 0; const t = q.value.trim().toLowerCase();
      grid.querySelectorAll('.ccard').forEach(a => { const ok = (f === 'all' || a.dataset.streams.split(' ').includes(f)) && (!t || a.dataset.text.includes(t));
        a.hidden = !ok; if (ok) shown++; });
      $('catempty').hidden = shown > 0; };
    el.querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => { f = b.dataset.f;
      el.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === b))); apply(); }));
    q.addEventListener('input', apply);
  };

  /* ---------------- fee estimate for Fall 2027 ---------------- */
  const rnd = v => v < 20000 ? Math.round(v / 100) * 100 : v < 1000000 ? Math.round(v / 1000) * 1000 : Math.round(v / 10000) * 10000;
  const pkr2 = v => 'Rs ' + rnd(v).toLocaleString('en-PK');
  const est2027 = f => {
    const R = D.FEE_RISE, n = Math.max(1, R.to - parseInt(f.year, 10));
    return `${pkr2(f.amt * Math.pow(1 + R.low, n))} to ${pkr2((f.hi || f.amt) * Math.pow(1 + R.high, n))}`;
  };

  /* ---------------- researched guide (all careers except physiotherapy) ---------------- */
  const renderGuide = (el, slug, cat, g, back) => {
    const { ref, list } = refs();
    const facts = [['Degree', g.degree], ['Length', g.years + (/^\d/.test(g.years) ? ' years' : '')], ['Stream', g.stream]]
      .map(([k, v]) => `<li><span class="k">${esc(k)}</span><b>${esc(v)}</b></li>`).join('');
    const pay = g.pay.length ? `<div class="card"><span class="tape"></span><ul class="hearts pay">${g.pay.map(r => `<li><span class="k">${esc(r.label)}</span><b>${esc(r.value)}</b>${ref(r.src)}${r.caveat ? `<span class="caveat">${esc(r.caveat)}</span>` : ''}</li>`).join('')}</ul></div>
      <p class="note" style="margin-top:16px">Survey figures, before tax. Treat them as a rough guide: pay depends on city, employer and skills.</p>`
      : `<p class="note">We couldn't find a reliable salary survey for this job yet, so we've left pay out rather than guess.</p>`;
    const R = D.FEE_RISE;
    const unis = g.unis.map(u => `<tr>
        <td data-l="Where"><b>${esc(u.name)}</b>${ref(u.src)}<br><span class="small">${esc(u.city)}</span></td>
        <td data-l="Type"><span class="pill ${u.type === 'Public' ? 'pub' : 'pri'}">${esc(u.type)}</span></td>
        <td data-l="Fee as published">${u.fee ? `<b>Rs ${esc(u.fee.amt.toLocaleString('en-PK'))}${u.fee.hi ? ' to ' + esc(u.fee.hi.toLocaleString('en-PK')) : ''}</b> <span class="small">${esc(u.fee.unit)}</span>` : unver}${u.flag ? `<span class="flagnote">${esc(u.flag)}</span>` : ''}</td>
        <td class="num" data-l="Expected Fall 2027">${u.fee ? `<span class="est">${esc(est2027(u.fee))}</span><br><span class="small">${esc(u.fee.unit)}</span>` : '<span class="small">no estimate</span>'}</td>
        <td class="num" data-l="Fee year">${u.fee ? esc(u.fee.yearNote || u.fee.year) : unver}</td></tr>`).join('');
    const money = D.scholarships.map((m, i) => `<div class="scrap ${['kraft torn-2', 'blue torn-3', 'gridded torn'][i % 3]}"><span class="tape${i === 1 ? '' : ' blue'}"></span>
        <h3>${esc(m.name)}${ref(m.src)}</h3><p class="note" style="margin:0 0 8px;color:inherit"><b>${esc(m.what)}</b></p><p class="small" style="margin:0;color:inherit">${esc(m.who)}</p>${applyLink(m.name)}</div>`).join('');
    el.innerHTML = `${back}<br>
      <span class="eyebrow">career guide</span><br>
      <h1 id="h-car">${esc(cat.name)}</h1><p class="ur">${esc(cat.ur)}</p>
      <div class="grid">
        <figure class="polaroid"><span class="frame">${art(cat.art)}</span><figcaption>${esc(g.degree.split(' (')[0])}</figcaption></figure>
        <div><p>${esc(cat.blurb)}</p><ul class="hearts">${facts}</ul>
          <div class="says" style="margin-top:20px"><span class="buddy" data-buddy="hmm"></span><p class="note" style="margin:0">every number links to a source at the bottom. the 2027 fees are our estimate.</p></div></div>
      </div>
      <h2><span>Why it's worth a look</span></h2>
      ${growthCard(slug, ref)}
      <h2><span>What you could earn</span></h2>
      ${pay}
      ${g.unis.length ? `<h2><span>Where to study</span></h2>
      <p class="lead">Fees exactly as each place publishes them, plus <span class="hl">what to expect if you start in Fall 2027</span>.</p>
      <div class="scroll"><table class="fees stack"><thead><tr><th>Where</th><th>Type</th><th>Fee as published</th><th class="num">Expected Fall 2027</th><th class="num">Fee year</th></tr></thead><tbody>${unis}</tbody></table></div>
      <p class="small estnote">How we estimate 2027: we take the published fee and add ${Math.round(R.low * 100)}% to ${Math.round(R.high * 100)}% for each year until 2027, because recent yearly rises at Pakistani universities and medical colleges fell in that range${ref(R.src)}. It's a planning guide, not a quote: always check the university's own fee page before you apply.</p>` : ''}
      <h2><span>Getting in</span></h2>
      <div class="withspot"><ul class="hearts plain">${g.entry.map(e => `<li>${esc(e.text)}${ref(e.src)}</li>`).join('')}</ul><div class="spot" data-spot="cap"></div></div>
      <h2><span>Paying for it</span></h2>
      <div class="grid">${money}</div>
      <p style="margin-top:var(--line)"><a class="btnlink" href="#scholarships">See all scholarships →</a></p>
      <h2><span>Sources</span></h2>
      ${list()}
      <p class="small">Sources checked 29 November 2026. Fees and test rules change every year, so confirm on each official site.</p>`;
  };

  /* ---------------- one career ---------------- */
  const renderCareer = slug => {
    const el = $('v-career'), cat = byslug[slug];
    if (!cat) { el.innerHTML = `<h1>Not found</h1><p><a href="#careers">Back to all careers</a></p>`; return; }
    const c = D.careers[slug];
    const back = `<a class="backlink" href="#careers">← all careers</a>`;
    const g = D.guides && D.guides[slug];
    if (!c && g) { renderGuide(el, slug, cat, g, back); return; }
    if (!c) {
      el.innerHTML = `${back}<br><span class="eyebrow">career</span><br><h1 id="h-car">${esc(cat.name)}</h1><p class="ur">${esc(cat.ur)}</p>
        <div class="grid"><figure class="polaroid"><span class="frame">${art(cat.art)}</span><figcaption>${esc(cat.name.split(' (')[0].toLowerCase())}</figcaption></figure>
          <div><p>${esc(cat.blurb)}</p><ul class="hearts"><li><span class="k">Usually suits</span><b>${esc(streamNames(cat.streams))}</b></li></ul>
          <div class="says" style="margin-top:20px"><span class="buddy" data-buddy="think"></span><p class="note" style="margin:0">we're still researching pay, universities, fees and entry tests for this career, with sources.</p></div></div></div>
        <div class="grid" style="margin-top:var(--line)">
          <div class="scrap kraft torn-2"><span class="tape blue"></span><h3>coming to this page</h3><ul class="checks"><li>what you could earn</li><li>where to study, with fees</li><li>entry tests and marks</li><li>scholarships that fit</li></ul></div>
          <div class="sticky blue torn"><b>meanwhile</b>take the <a href="#quiz">3-minute quiz</a> or see a <a href="#career-physiotherapy">finished career guide</a>.</div></div>
        <h2><span>Why it's worth a look</span></h2>${growthCard(slug)}`;
      return;
    }
    const { ref, list } = refs();
    const facts = c.facts.map(f => `<li><span class="k">${esc(f.k)}</span><b>${esc(f.v)}</b>${ref(f.src)}</li>`).join('');
    const pay = c.pay.rows.map(r => `<li><span class="k">${esc(r.label)}</span><b>${esc(r.value)}</b>${ref(r.src)}<span class="caveat">${esc(r.caveat)}</span></li>`).join('');
    const entry = c.entry.map(e => `<li>${esc(e.text)}${ref(e.src)}</li>`).join('');
    const unis = c.universities.map(u => `<tr>
        <td data-l="University"><b>${esc(u.name)}</b>${ref(u.src)}<br><span class="small">${esc(u.city)}</span></td>
        <td data-l="Type"><span class="pill ${u.type === 'Public' ? 'pub' : 'pri'}">${esc(u.type)}</span></td>
        <td data-l="Fees">${u.fee_text ? esc(u.fee_text) : unver}${u.flag ? `<span class="flagnote">${esc(u.flag)}</span>` : ''}</td>
        <td class="num" data-l="Rough 5-year cost">${u.five_year ? `<b>~${pkr(u.five_year)}</b><span class="small">${esc(u.five_year_note)}</span>` : '<span class="small">not enough data</span>'}</td>
        <td class="num" data-l="Fee year">${u.fee_year ? esc(u.fee_year) : unver}</td></tr>`).join('');
    const money = c.money.map((m, i) => `<div class="scrap ${['kraft torn-2', 'blue torn-3', 'gridded torn'][i % 3]}"><span class="tape${i === 1 ? '' : ' blue'}"></span>
        <h3>${esc(m.name)}${ref(m.src)}</h3><p class="note" style="margin:0 0 8px;color:inherit"><b>${esc(m.what)}</b></p><p class="small" style="margin:0;color:inherit">${esc(m.who)}</p>${applyLink(m.name)}</div>`).join('');
    const rules = c.rules.map(r => `<p class="redpen">${esc(r.text)}${ref(r.src)}</p>`).join('');
    const what = esc(c.what) + ref(c.what_src);
    el.innerHTML = `${back}<br>
      <span class="eyebrow">career</span><br>
      <h1 id="h-car">${esc(c.name)}</h1><p class="ur">${esc(c.urdu)}</p>
      <div class="grid">
        <figure class="polaroid"><span class="frame">${art(cat.art)}</span><figcaption>${esc(c.short)}</figcaption></figure>
        <div><ul class="hearts">${facts}</ul>
          <div class="says" style="margin-top:20px"><span class="buddy" data-buddy="hmm"></span><p class="note" style="margin:0">every number links to a source at the bottom. pay is always an estimate.</p></div></div>
      </div>
      <div class="grid" style="margin-top:var(--line)">
        <div class="sticky blue torn"><b>good fit if</b>${esc(c.good_fit)}</div>
        <div class="scrap kraft torn-2"><span class="tape blue"></span><h3>next steps</h3><ul class="checks">${c.next_steps.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
      </div>
      <h2><span>Why it's worth a look</span></h2>
      ${growthCard(slug, ref)}
      <h2><span>What the work is like</span></h2>
      <div class="withspot"><div><p>${what}</p>
      <p class="redpen" style="margin-top:8px">Not for you if ${esc(c.not_for)}</p></div><div class="spot" data-spot="cricket"></div></div>
      <h2><span>What you could earn</span></h2>
      <div class="card"><span class="tape"></span><ul class="hearts pay">${pay}</ul></div>
      <p class="note" style="margin-top:16px">${esc(c.pay.note)}</p>
      <h2><span>Where to study</span></h2>
      <p class="lead">Fees as each university publishes them. <span class="hl">Fees usually rise every year</span>, so always check the university's own website before applying.</p>
      <div class="scroll"><table class="fees stack"><thead><tr><th>University</th><th>Type</th><th>Fees</th><th class="num">Rough 5-year cost</th><th class="num">Fee year</th></tr></thead><tbody>${unis}</tbody></table></div>
      <h2><span>Getting in</span></h2>
      <div class="withspot"><ul class="hearts plain">${entry}</ul><div class="spot" data-spot="cap"></div></div>
      <h2><span>Paying for it</span></h2>
      <div class="grid">${money}</div>
      <p style="margin-top:var(--line)"><a class="btnlink" href="#scholarships">See all scholarships →</a></p>
      <h2><span>Rules to know</span></h2>
      <div class="says"><span class="buddy" data-buddy="wait"></span>${rules}</div>
      <h2><span>Sources</span></h2>
      ${list()}
      <p class="small">All sources checked ${esc(D.checked_on)}. Still being checked: ${c.doubts.map(esc).join(' ')}</p>`;
  };

  /* ---------------- scholarships ---------------- */
  const scholarships = () => {
    const { ref, list } = refs();
    $('v-scholarships').innerHTML = `
      <span class="eyebrow">money help</span><br>
      ${penTitle('h-sch', 'Scholarships', 'scholarships')}
      <p class="ur">وظائف</p>
      <div class="withspot"><p class="lead">A small family budget shouldn't decide your future. These programmes pay tuition, and sometimes a monthly allowance, for students who need it.</p><div class="spot" data-spot="chai"></div></div>
      <h2><span>Checked and sourced</span></h2>
      <div class="grid">${D.scholarships.map((m, i) => `<div class="scrap ${['kraft torn-2', 'blue torn-3', 'gridded torn'][i % 3]}"><span class="tape${i === 1 ? '' : ' blue'}"></span>
        <h3>${esc(m.name)}${ref(m.src)}</h3><p class="note" style="margin:0 0 8px;color:inherit"><b>${esc(m.what)}</b></p><p class="small" style="margin:0;color:inherit">${esc(m.who)}</p>${applyLink(m.name)}</div>`).join('')}</div>
      <h2><span>One thing to know</span></h2>
      <div class="says"><span class="buddy" data-buddy="wait"></span><p class="redpen">If you need the HEC Need-Based Scholarship, aim for an open-merit seat at a public university. Self-finance seats are not eligible.${ref(['hec_nbs'])}</p></div>
      <h2><span>Being checked next</span></h2>
      <div class="withspot"><ul class="checks">${D.scholarships_next.map(s => { const a = D.apply && D.apply[s]; return `<li>${a ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(s)}<span aria-hidden="true"> ↗</span><span class="sr"> (official page, opens in a new tab)</span></a>` : esc(s)}</li>`; }).join('')}</ul><div class="spot" data-spot="cap"></div></div>
      <p class="small" style="margin-top:12px">Each name links to its official page. We'll add amounts, eligibility and deadlines here once each is confirmed. Always apply on the official site, never through an agent who charges a fee.</p>
      <h2><span>Sources</span></h2>${list()}`;
  };

  /* ---------------- quiz ---------------- */
  const quiz = () => {
    const el = $('v-quiz'), Q = D.quiz;
    const ans = {}; let step = 0;
    const why = { help: 'you enjoy helping people', numbers: 'you like numbers', tech: 'you like tech', create: 'you like creating', persuade: 'you like talking and persuading', organise: 'you like organising',
      pay: 'you want higher pay', growth: 'you want fast growth', stable: 'you want stability', abroad: 'it can lead abroad', remote: 'you can work from anywhere' };
    const score = () => {
      const st = (ans.stream || [])[0];
      const allowed = st === 'alevel-sci' ? ['med', 'eng'] : st ? [st] : null;
      return D.catalogue.map(c => {
        const t = c.tags, reasons = []; let s = 0;
        if (allowed && !c.streams.some(x => allowed.includes(x))) return null;
        (ans.interests || []).forEach(i => { if (t.interests.includes(i)) { s += 3; reasons.push(why[i]); } });
        (ans.goals || []).forEach(g => { if (t.goals.includes(g)) { s += 2; reasons.push(g === 'help' ? 'it lets you make a difference' : why[g]); } });
        const sp = (ans.speed || [])[0];
        if (sp === 'soon') { if (t.fast === 'yes') { s += 4; reasons.push('you can earn while you learn'); } else if (t.fast === 'some') s += 1; else s -= 4; }
        else if (sp === 'mid') { if (t.fast !== 'no') s += 1; }
        else if (sp === 'later') { if (t.fast === 'no') { s += 1; reasons.push('you are happy to study longer'); } }
        const m = (ans.maths || [])[0];
        if (m === 'low' && t.maths === 'love') s -= 3; if (m === 'love' && t.maths === 'love') { s += 2; reasons.push('it uses the maths you enjoy'); }
        if (m === 'low' && t.maths === 'low') s += 1;
        if ((ans.style || [])[0] === t.style) { s += 2; reasons.push('it matches where you like to work'); }
        return { c, s, reasons: [...new Set(reasons)].slice(0, 3) };
      }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 5);
    };
    const results = () => {
      const top = score(), tight = (ans.budget || [])[0] === 'tight';
      const share = 'My top careers from Raasta: ' + top.map((r, i) => `${i + 1}. ${r.c.name}`).join(', ');
      el.innerHTML = `<span class="eyebrow">your results</span><br><h1 id="h-quiz">Your top 5</h1><p class="ur">آپ کے بہترین راستے</p>
        <div class="says" style="margin-bottom:var(--line)"><span class="buddy" data-buddy="cheer"></span><p class="lead" style="margin:0">These fit what you told us. Open each one, read the honest "not for you if", and talk it over with your family.</p></div>
        <div class="withspot"><div class="scrap gridded torn results">${top.map((r, i) => `<a class="rrow" href="#career-${esc(r.c.slug)}"><span class="rnum">${i + 1}</span><span class="cthumb">${art(r.c.art, 'art')}</span>
          <span><b>${esc(r.c.name)}</b><span class="rwhy">${r.reasons.length ? 'because ' + esc(r.reasons.join(', ')) : 'a good all-round match'}</span></span></a>`).join('')}</div><div class="spot" data-spot="kite"></div></div>
        ${tight ? `<div class="says" style="margin-top:var(--line)"><span class="buddy" data-buddy="wait"></span><p class="redpen">Money is tight? Look at the <a href="#scholarships">scholarships page</a> before you choose a university.</p></div>` : ''}
        <p class="quiznav"><a class="btnlink" href="https://wa.me/?text=${encodeURIComponent(share)}" target="_blank" rel="noopener">Share on WhatsApp</a>
          <button class="btnlink" type="button" id="qcopy">Copy my results</button><button class="btnlink ghost" type="button" id="qagain">Start over</button></p>
        <p class="small" id="qmsg" aria-live="polite"></p>
        <p class="small">How matching works: interests count 3 points, goals 2, matching work style 2, and "earn soon" favours careers you can start while studying. It's a starting point, not a verdict.</p>`;
      window.RaastaDecorate && RaastaDecorate(el);
      $('qagain').onclick = () => { Object.keys(ans).forEach(k => delete ans[k]); step = 0; render(); };
      $('qcopy').onclick = async () => { try { await navigator.clipboard.writeText(share); $('qmsg').textContent = 'Copied. Paste it anywhere.'; } catch (e) { $('qmsg').textContent = share; } };
    };
    const render = () => {
      if (step >= Q.length) return results();
      const q = Q[step], picked = ans[q.id] || [];
      el.innerHTML = `<span class="eyebrow">question ${step + 1} of ${Q.length}</span><br>
        <h1 id="h-quiz">${esc(q.q)}</h1><p class="ur">${esc(q.ur)}</p>
        <div class="qbar" aria-hidden="true"><i style="width:${Math.round(step / Q.length * 100)}%"></i></div>
        <div class="withspot" style="margin-bottom:var(--line)"><div class="says"><span class="buddy" data-buddy="point"></span><p class="lead" style="margin:0">${q.max > 1 ? `Star up to ${q.max}.` : 'Star one.'} There are no wrong answers.</p></div><div class="spot" data-spot="chai"></div></div>
        <div class="options">${q.opts.map(o => `<button class="opt" type="button" data-v="${esc(o.v)}" aria-pressed="${picked.includes(o.v)}"><span class="thumb">${art(o.art, 'art')}</span>${esc(o.t)}
          <span class="controls" aria-hidden="true"><svg class="heart"><use href="#i-heart"/></svg></span></button>`).join('')}</div>
        <p class="quiznav">${step ? '<button class="btnlink ghost" type="button" id="qback">← Back</button>' : ''}<button class="btnlink" type="button" id="qnext" ${picked.length ? '' : 'disabled'}>${step === Q.length - 1 ? 'See my results' : 'Next →'}</button></p>
        <p class="small" id="qmsg" aria-live="polite"></p>`;
      window.RaastaDecorate && RaastaDecorate(el);
      el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        let cur = ans[q.id] || []; const v = b.dataset.v;
        if (cur.includes(v)) cur = cur.filter(x => x !== v);
        else if (q.max === 1) cur = [v];
        else if (cur.length >= q.max) { $('qmsg').textContent = `You can pick ${q.max}. Untick one to change your mind.`; return; }
        else cur = [...cur, v];
        ans[q.id] = cur; $('qmsg').textContent = '';
        el.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', String(cur.includes(x.dataset.v))));
        $('qnext').disabled = !cur.length;
      }));
      $('qnext').onclick = () => { step++; render(); scrollTo({ top: 0 }); };
      if ($('qback')) $('qback').onclick = () => { step--; render(); };
    };
    render();
  };

  /* ---------------- courses ---------------- */
  const courses = () => {
    const { ref, list } = refs();
    $('v-courses').innerHTML = `
      <span class="eyebrow">learn for less</span><br>
      ${penTitle('h-crs', 'Courses', 'courses')}<p class="ur">کورسز</p>
      <div class="withspot"><p class="lead">Free and low-cost courses and certificates you can start now, alongside your studies or instead of an expensive degree. Pair them with real projects to show employers.</p><div class="spot" data-spot="cap"></div></div>
      <div class="courses">${D.courses.map((c, i) => `<article class="course"><span class="tape${i % 2 ? ' blue' : ''}"></span>
        <div class="chead"><span class="cthumb">${art(c.art, 'art')}</span><div><h3>${esc(c.name)}${ref(c.src)}</h3><span class="small">${esc(c.who)}</span></div></div>
        <p style="margin:0 0 10px"><span class="pill sun">${esc(c.cost)}</span></p>
        <p>${esc(c.what)}</p><p class="note" style="margin:0">${esc(c.when)}</p></article>`).join('')}</div>
      <div class="says" style="margin-top:var(--line)"><span class="buddy" data-buddy="wait"></span><p class="redpen">Deadlines and batches change often. Always apply on the official website, and never pay an agent to "reserve" a free seat.</p></div>
      <h2><span>Sources</span></h2>${list()}`;
  };

  catalogue(); scholarships(); quiz(); courses();
  window.RaastaPages = { renderCareer };
}
