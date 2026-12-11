{
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = $('#app');
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = (s) => { let h = 5381; for (const c of s) h = (h * 33 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  const LIGHTS = window.LIGHTS, TOPICS = window.TOPICS, REGIONS = window.REGIONS;
  let C = 'uk', R = REGIONS.uk, SIGNS = window.SIGN_SETS.uk, THEORY = R.theory, LESSONS = [], BANK = [], BY = {};
  const lampHTML = (l) => `<div class="lamp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="c-${l.col}" aria-label="${esc(l.name)}">${l.svg}</svg></div>`;
  const signHTML = (s) => `<div class="signbox">${s.svg}</div>`;
  const COLNAME = { red: 'Red: stop safely', amber: 'Amber: check soon', green: 'Green: system on', blue: 'Blue: main beam / info', white: 'White: information' };
  const CARNAME = { all: 'All cars', diesel: 'Diesel', ev: 'Electric / hybrid', auto: 'Automatic', manual: 'Manual' };
  const FLAG = {
    uk: '<svg viewBox="0 0 60 36" aria-hidden="true"><rect width="60" height="36" fill="#012169"/><path d="M0 0L60 36M60 0L0 36" stroke="#fff" stroke-width="7"/><path d="M0 0L60 36M60 0L0 36" stroke="#c8102e" stroke-width="2.6"/><path d="M30 0V36M0 18H60" stroke="#fff" stroke-width="11"/><path d="M30 0V36M0 18H60" stroke="#c8102e" stroke-width="6"/></svg>',
    gh: '<svg viewBox="0 0 60 36" aria-hidden="true"><rect width="60" height="12" fill="#ce1126"/><rect y="12" width="60" height="12" fill="#fcd116"/><rect y="24" width="60" height="12" fill="#006b3f"/><path d="M30 12.6l1.6 4.3h4.5l-3.7 2.7 1.4 4.3-3.8-2.6-3.8 2.6 1.4-4.3-3.7-2.7h4.5z" fill="#000"/></svg>',
  };

  /* ---------------- Question bank (rebuilt per country) ---------------- */
  const pickOthers = (arr, item, n, same) => shuffle(arr.filter((x) => x !== item && (!same || same(x)))).slice(0, n);
  function buildBank() {
    BANK = [];
    for (const [t, q, a, e, r] of window.QUESTIONS) if (!r || r === C) BANK.push({ id: 'q' + hash(q), t, q: esc(q), a: a.map((x) => ({ h: esc(x) })), e: esc(e) });
    for (const s of SIGNS) {
      const o1 = pickOthers(SIGNS, s, 3, (x) => x.cat === s.cat);
      while (o1.length < 3) o1.push(...pickOthers(SIGNS, s, 3 - o1.length, (x) => !o1.includes(x)));
      BANK.push({ id: 's1-' + s.id, t: 'signs', q: 'What does this sign mean?', img: signHTML(s), a: [s, ...o1].map((x) => ({ h: esc(x.name) })), e: esc(s.means) });
      const o2 = pickOthers(SIGNS, s, 3, (x) => x.name !== s.name);
      BANK.push({ id: 's2-' + s.id, t: 'signs', q: `Which sign means "${esc(s.name)}"?`, imgOpts: true, a: [s, ...o2].map((x) => ({ h: signHTML(x), alt: esc(x.name) })), e: esc(s.means) });
    }
    for (const l of LIGHTS) {
      const o1 = pickOthers(LIGHTS, l, 3);
      BANK.push({ id: 'l1-' + l.id, t: 'lights', q: 'What does this dashboard light mean?', img: lampHTML(l), a: [l, ...o1].map((x) => ({ h: esc(x.name) })), e: esc(l.means + ' ' + l.act) });
      const o2 = pickOthers(LIGHTS, l, 3, (x) => x.svg !== l.svg);
      BANK.push({ id: 'l2-' + l.id, t: 'lights', q: `Which light shows "${esc(l.name)}"?`, imgOpts: true, a: [l, ...o2].map((x) => ({ h: lampHTML(x), alt: esc(x.name) })), e: esc(l.means) });
    }
    BY = Object.fromEntries(BANK.map((b) => [b.id, b]));
  }
  const inTopic = (t) => BANK.filter((b) => b.t === t);
  const liveTopics = () => Object.keys(TOPICS).filter((t) => BANK.some((b) => b.t === t));
  function applyCountry(c) {
    C = REGIONS[c] ? c : 'uk'; R = REGIONS[C]; SIGNS = window.SIGN_SETS[C]; THEORY = R.theory;
    LESSONS = window.LESSONS.filter((l) => !l.region || l.region === C);
    if (C === 'gh') { const order = ['gh-route', 'cockpit', 'manual', 'auto', 'parts', 'checks', 'lightsles', 'signsles', 'gh-rules', 'gh-speed', 'gh-users', 'gh-hazards', 'conditions', 'problems', 'gh-emergency', 'gh-law', 'eco', 'gh-test']; LESSONS.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); }
    document.documentElement.dataset.c = C;
    buildBank();
    lf = { col: 'all', car: 'all', q: '', sel: null }; sf = { cat: 'all', q: '', sel: null };
    const fb = document.getElementById('cbtn'); if (fb) fb.innerHTML = `${FLAG[C]}<span>${R.short}</span>`;
    const ft = document.getElementById('foottext'); if (ft) ft.textContent = R.foot;
  }

  /* ---------------- Progress store ---------------- */
  const KEY = 'roadready-progress-v1';
  const blank = () => ({ v: 1, c: null, q: {}, mocks: [], lessons: {}, sm: {}, fc: {}, days: {} });
  let P = blank();
  try { const s = localStorage.getItem(KEY); if (s) P = Object.assign(blank(), JSON.parse(s)); } catch (e) { }
  let syncNote = 'Progress is saved in this browser.';

  function merge(a, b) {
    if (!b) return a;
    for (const [id, r] of Object.entries(b.q || {})) { const m = a.q[id]; if (!m || r[0] > m[0] || (r[0] === m[0] && r[3] > m[3])) a.q[id] = r; }
    const seen = new Set(a.mocks.map((m) => m.d));
    for (const m of b.mocks || []) if (!seen.has(m.d)) a.mocks.push(m);
    a.mocks.sort((x, y) => x.d - y.d);
    for (const k of ['lessons', 'sm', 'fc']) Object.assign(a[k], b[k] || {}, a[k]);
    for (const [d, n] of Object.entries(b.days || {})) a.days[d] = Math.max(a.days[d] || 0, n);
    if (!a.c && b.c) a.c = b.c;
    return a;
  }

  let db = null, dbRef = null, remoteReady = false, saveTimer = null, writing = false, again = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { }
    if (!remoteReady) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(pushRemote, 2500);
  }
  async function pushRemote() {
    if (writing) { again = true; return; }
    writing = true;
    try { await dbRef.set({ p: JSON.stringify(P), at: Date.now() }); syncNote = 'Progress is saved to your Claude account, so it follows you across devices.'; }
    catch (e) { syncNote = 'Saved in this browser (account sync unavailable right now).'; }
    writing = false;
    if (again) { again = false; pushRemote(); }
  }
  async function initSync() {
    try {
      if (!window.claude || !window.claude.use) return;
      const [d, u] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!d || !u) return;
      const id = await u.id();
      if (!id) return;
      db = d; dbRef = db.doc('data/users/' + id + '/progress');
      const snap = await Promise.race([dbRef.get(), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000))]);
      if (snap.exists) { try { merge(P, JSON.parse(snap.data().p)); } catch (e) { } }
      const before = C;
      remoteReady = true;
      if (P.c && P.c !== before) { applyCountry(P.c); const md = document.querySelector('.modal'); if (md && md.querySelector('.cpick')) md.remove(); }
      syncNote = 'Progress is saved to your Claude account, so it follows you across devices.';
      try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { }
      save();
      if (!S || S.done) route();
    } catch (e) { /* stay local */ }
  }

  function record(id, ok) {
    const r = P.q[id] || [0, 0, 0, 0];
    P.q[id] = [r[0] + 1, r[1] + (ok ? 1 : 0), ok ? 1 : 0, Date.now()];
    P.days[today()] = (P.days[today()] || 0) + 1;
    save();
  }

  function topicStats(t) {
    const items = inTopic(t);
    let seen = 0, last = 0, right = 0, tries = 0;
    for (const b of items) { const r = P.q[b.id]; if (r) { seen++; last += r[2]; right += r[1]; tries += r[0]; } }
    return { total: items.length, seen, last, acc: seen ? last / seen : 0, mastery: items.length ? last / items.length : 0, tries, right };
  }
  const lightFor = (st) => (st.seen < 5 ? '' : st.acc >= 0.86 ? 'green' : st.acc >= 0.6 ? 'amber' : 'red');
  function readiness() {
    // blend of coverage-weighted mastery and recent accuracy over the theory topics
    let m = 0, a = 0, n = 0;
    for (const t of THEORY) { const s = topicStats(t); m += Math.min(1, s.last / Math.min(s.total, 12)); a += s.acc; n++; }
    const best = myMocks().slice(-3).reduce((x, k) => Math.max(x, k.score / k.total), 0);
    return Math.round(((m / n) * 0.55 + (a / n) * 0.25 + best * 0.2) * 100);
  }
  const myMocks = () => P.mocks.filter((m) => (m.c || 'uk') === C);
  const mockPassed = (m) => m.score >= (m.pass || 43);
  function streak() { let n = 0; const d = new Date(); for (; ;) { const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (P.days[k]) { n++; d.setDate(d.getDate() - 1); } else if (n === 0 && k === today()) { d.setDate(d.getDate() - 1); } else break; } return n; }

  /* ---------------- Session (quiz / mock) ---------------- */
  let S = null, tick = null;
  const SKEY = 'roadready-session-v1';
  const keepSession = () => { try { if (S && !S.done) localStorage.setItem(SKEY, JSON.stringify(S)); else localStorage.removeItem(SKEY); } catch (e) { } };

  function smartPick(pool, n) {
    const score = (b) => { const r = P.q[b.id]; return (r ? (r[2] ? 2 + Math.min(r[1], 3) * 0.3 : 0) : 1) + Math.random() * 0.9; };
    return pool.map((b) => [score(b), b]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]);
  }
  function startQuiz(items, opts) {
    S = { mode: opts.mode || 'practice', title: opts.title, back: opts.back || 'test', items: items.map((b) => ({ id: b.id, o: shuffle(b.a.map((_, i) => i)), p: null, f: false })), i: 0, t0: Date.now(), limit: opts.limit || 0, done: false };
    keepSession();
    if (location.hash.startsWith('#practice-')) location.replace('#quiz'); else if (location.hash !== '#quiz') location.hash = 'quiz'; else route();
  }
  const practiceTopic = (t, n = 10) => startQuiz(smartPick(inTopic(t), n), { title: TOPICS[t] + ' practice', back: 'test' });
  function startMock() {
    const pool = []; const used = new Set();
    for (const t of THEORY) for (const b of smartPick(inTopic(t), 3)) { pool.push(b); used.add(b.id); }
    const rest = shuffle(BANK.filter((b) => THEORY.includes(b.t) && !used.has(b.id))).slice(0, R.mock.n - pool.length);
    startQuiz(shuffle(pool.concat(rest)).slice(0, R.mock.n), { mode: 'mock', title: R.mock.title, limit: R.mock.min * 60 * 1000 });
  }
  function weakItems() { return BANK.filter((b) => { const r = P.q[b.id]; return r && (r[2] === 0 || r[1] / r[0] < 0.6); }).sort((a, b) => P.q[b.id][3] - P.q[a.id][3]); }

  /* ---------------- Views ---------------- */
  const ICON = {
    home: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 15l4-5"/><circle cx="12" cy="15.5" r="1"/>',
    learn: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
    lights: '<path d="M10.5 6.5C6.7 6.5 4 9 4 12s2.7 5.5 6.5 5.5z"/><path d="M13 8h7M13 12h7M13 16h7"/>',
    signs: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 9.5v4.5M12 16.8v.2"/>',
    test: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 9l2 2 4-4M8 16h8"/>',
    progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  };
  const ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  $('#tabs').innerHTML = [['home', 'Home'], ['learn', 'Learn'], ['lights', 'Lights'], ['signs', 'Signs'], ['test', 'Test'], ['progress', 'Progress']].map(([k, n]) => `<a href="#${k}" data-tab="${k}">${ico(k)}<span>${n}</span></a>`).join('');

  function gaugeSVG(v) {
    const ticks = []; for (let i = 0; i <= 10; i++) { const a = (-225 + i * 27) * Math.PI / 180; const r1 = 118, r2 = i % 5 ? 108 : 100; ticks.push(`<line x1="${150 + r1 * Math.cos(a)}" y1="${150 + r1 * Math.sin(a)}" x2="${150 + r2 * Math.cos(a)}" y2="${150 + r2 * Math.sin(a)}" stroke="${i >= 9 ? '#ff4545' : '#c8d3e3'}" stroke-width="${i % 5 ? 3 : 5}" stroke-linecap="round"/>`); if (i % 2 === 0) { const r3 = 86; ticks.push(`<text x="${150 + r3 * Math.cos(a)}" y="${155 + r3 * Math.sin(a)}" fill="#8c9bb3" font-size="14" font-weight="700" text-anchor="middle" font-family="Overpass,sans-serif">${i * 10}</text>`); } }
    const arc = (from, to, col, w) => { const a1 = (-225 + from * 2.7) * Math.PI / 180, a2 = (-225 + to * 2.7) * Math.PI / 180; const r = 128; return `<path d="M${150 + r * Math.cos(a1)} ${150 + r * Math.sin(a1)}A${r} ${r} 0 ${to - from > 66.6 ? 1 : 0} 1 ${150 + r * Math.cos(a2)} ${150 + r * Math.sin(a2)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
    const ang = -225 + v * 2.7;
    return `<svg viewBox="0 0 300 292" aria-label="Readiness ${v} percent"><defs><radialGradient id="gg" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#1a2638"/><stop offset="1" stop-color="#0a0f17"/></radialGradient></defs><circle cx="150" cy="150" r="140" fill="url(#gg)" stroke="#1f2a3c" stroke-width="2"/>${arc(0, 100, '#1c2638', 10)}${v > 0 ? arc(0, Math.max(v, 1), v >= 86 ? '#22c55e' : v >= 60 ? '#ffb000' : '#4b8dff', 10) : ''}${ticks.join('')}<g class="needle" style="transform-origin:150px 150px;transform:rotate(${ang + 225 - 225}deg)"><line x1="150" y1="150" x2="${150 + 104}" y2="150" stroke="#ff3b3b" stroke-width="4" stroke-linecap="round"/></g><circle cx="150" cy="150" r="10" fill="#2a374d" stroke="#ff3b3b" stroke-width="3"/></svg>`;
  }

  function viewHome() {
    const r = readiness();
    const lessonsRead = LESSONS.filter((l) => P.lessons[l.id]).length;
    const next = LESSONS.find((l) => !P.lessons[l.id]) || LESSONS[0];
    const weak = weakItems().length;
    const all = liveTopics();
    app.innerHTML = `<section class="hero"><div class="wrap">
      <div><div class="gauge">${gaugeSVG(r)}<div class="val">${r}%<small>theory readiness</small></div></div></div>
      <div><h1>Learn it, then prove it.</h1><p>Set up for <b style="color:#fff">${esc(R.name)}</b> (${C === 'uk' ? 'drive on the left, mph' : 'drive on the right, km/h'}) · <a href="#" data-act="country" style="color:#9cc3ff">change</a></p><p>Every ${C === 'uk' ? 'UK theory' : 'Ghana DVLA'} topic, every dashboard light and road sign, manual and automatic, with practice tests that learn what you get wrong. Each light below is a topic: aim to turn them all green.</p>
        <div class="cluster">${all.map((t) => { const s = topicStats(t); const c = lightFor(s); return `<a class="tl ${c ? 'on-' + c : ''}" href="#practice-${t}" title="Practise ${esc(TOPICS[t])}"><i></i>${esc(TOPICS[t])}</a>`; }).join('')}</div>
        <div class="legend"><span><i class="dot" style="background:#3a4558"></i>Not started</span><span><i class="dot red"></i>Under 60%</span><span><i class="dot amber"></i>60–85%</span><span><i class="dot green"></i>Pass level (86%+)</span></div>
      </div></div></section>
      <div class="wrap">
      <div class="tiles">
        <a class="tile" href="#lesson-${next.id}"><span class="ic">${ico('learn')}</span><span><b>${lessonsRead ? 'Continue: ' : 'Start: '}${esc(next.title)}</b><span>${lessonsRead} of ${LESSONS.length} lessons read</span></span></a>
        <button class="tile" data-act="quick"><span class="ic">${ico('test')}</span><span><b>Quick 10</b><span>Ten mixed questions, picked from what you need most</span></span></button>
        <button class="tile" data-act="mock"><span class="ic">${ico('progress')}</span><span><b>${esc(R.mock.title)}</b><span>${R.mock.n} questions, ${R.mock.min} minutes, pass mark ${R.mock.pass}</span></span></button>
        <a class="tile" href="#lights"><span class="ic">${ico('lights')}</span><span><b>Dashboard lights</b><span>${LIGHTS.length} lights: meaning and what to do</span></span></a>
        <a class="tile" href="#signs"><span class="ic">${ico('signs')}</span><span><b>Road signs</b><span>${SIGNS.length} signs by shape and colour</span></span></a>
        <button class="tile" data-act="weak"${weak ? '' : ' disabled'}><span class="ic">${ico('home')}</span><span><b>Fix weak spots</b><span>${weak ? weak + ' questions you got wrong' : 'Questions you get wrong will appear here'}</span></span></button>
      </div>
      <p class="small" style="margin-top:22px">${BANK.length} practice questions · ${streak()} day streak · ${esc(syncNote)}</p></div>`;
  }

  function viewLearn() {
    const groups = [...new Set(LESSONS.map((l) => l.group))];
    let n = 0;
    app.innerHTML = `<div class="wrap"><h1 style="margin-top:26px">Learn</h1><p class="small">${LESSONS.length} short lessons for ${esc(R.name)}, from first sitting in the car to test day. Each ends with a quick check.</p>
      ${groups.map((g) => `<section class="group"><h2>${esc(g)}</h2><div class="lessons">${LESSONS.filter((l) => l.group === g).map((l) => `<a class="lesson${P.lessons[l.id] ? ' done' : ''}" href="#lesson-${l.id}"><span class="n">${(++n, P.lessons[l.id] ? '✓' : n)}</span><span><b>${esc(l.title)}</b><span>${esc(l.sum)}</span></span></a>`).join('')}</div></section>`).join('')}</div>`;
  }

  function widget(w) {
    if (w === 'showme') return window.SHOWME.map(([k, q, a], i) => { const st = P.sm[i]; return `<div class="sm"><div class="kind">${k === 'tell' ? 'TELL ME · before you drive' : 'SHOW ME · while driving'}${st ? (st === 1 ? ' · ✓ got it' : ' · practise again') : ''}</div><p><b>${esc(q)}</b></p><details><summary class="btn ghost" style="min-height:40px">Show answer</summary><div class="ansx">${esc(a)}</div><div class="row" style="margin-top:10px"><button class="btn" data-sm="${i}" data-v="1">I knew this</button><button class="btn ghost" data-sm="${i}" data-v="2">Need practice</button></div></details></div>`; }).join('');
    if (w === 'lightsintro') return `<div class="lib">${LIGHTS.filter((l) => l.col === 'red').map((l) => `<a class="item" href="#lights" data-light="${l.id}">${lampHTML(l)}<b>${esc(l.name)}</b></a>`).join('')}</div>`;
    if (w === 'signsintro') return `<div class="lib" style="margin-top:14px">${(C === 'uk' ? ['o-stop', 'o-give', 'o-30', 'p-ahead', 'w-round', 'o-nsl', 'i-motorway', 'o-noentry'] : ['o-stop', 'o-give', 'gh-50', 'p-ahead', 'gh-round', 'gh-keepr', 'w-lights', 'o-noentry']).map((id) => SIGNS.find((s) => s.id === id)).map((s) => `<a class="item" href="#signs">${signHTML(s)}<b>${esc(s.name)}</b></a>`).join('')}</div>`;
    if (w === 'stopping') { const st = R.stop; return `<div class="stopw"><div class="chips">${st.rows.map(([v]) => `<button class="chip" data-spd="${v}" aria-pressed="${v === st.def}">${v} ${st.unit}</button>`).join('')}</div><div id="stopout"></div><table class="mini"><thead><tr><th>Speed</th><th>Thinking</th><th>Braking</th><th>Total</th><th>Car lengths</th></tr></thead><tbody>${st.rows.map(([v, t, b]) => `<tr><td>${v} ${st.unit}</td><td>${t} m</td><td>${b} m</td><td><b>${t + b} m</b></td><td>${Math.round((t + b) / 4)}</td></tr>`).join('')}</tbody></table><div class="keyfacts"><h4>Remember</h4><ul><li>Dry road: at least a 2-second gap</li><li>Wet: at least double (4 seconds)</li><li>${C === 'uk' ? 'Ice: up to 10 times further' : 'First rains after a dry spell make roads very slippery'}</li><li>Tiredness, alcohol, drugs and phones increase thinking distance</li></ul></div></div>`; }
    if (w === 'problems') return window.PROBLEMS.map(([s, c, a]) => `<details class="sm"><summary style="cursor:pointer;font-weight:700">${esc(s)}</summary><p><b>Likely cause:</b> ${esc(c)}</p><p><b>What to do:</b> ${esc(a)}</p></details>`).join('');
    return '';
  }
  function drawStop(v) {
    const o = $('#stopout'); if (!o) return;
    const [, t, b] = R.stop.rows.find((x) => x[0] === v); const last = R.stop.rows[R.stop.rows.length - 1], max = last[1] + last[2];
    o.innerHTML = `<div class="big">${t + b} m <span class="small">at ${v} ${R.stop.unit}</span></div><div class="sbar" style="width:${Math.max(28, ((t + b) / max) * 100)}%"><div class="think" style="width:${(t / (t + b)) * 100}%">${t} m</div><div class="brk" style="flex:1">${b} m</div></div><div class="legend" style="color:var(--mut)"><span><i class="dot" style="background:#ffd200"></i>Thinking distance</span><span><i class="dot red"></i>Braking distance</span></div>`;
  }

  function viewLesson(id) {
    const i = LESSONS.findIndex((l) => l.id === id);
    if (i < 0) return viewLearn();
    const L = LESSONS[i], prev = LESSONS[i - 1], next = LESSONS[i + 1];
    if (!P.lessons[id]) { P.lessons[id] = Date.now(); save(); }
    app.innerHTML = `<div class="wrap"><div class="article"><a class="crumb" href="#learn">← All lessons · ${esc(L.group)}</a><h1>${esc(L.title)}</h1>${L.html}${L.widget ? widget(L.widget) : ''}
      <div class="lesson-foot"><button class="btn pri" data-topic="${L.topic}">Check yourself: 10 questions</button><span class="row">${prev ? `<a class="btn ghost" href="#lesson-${prev.id}">← ${esc(prev.title)}</a>` : ''}${next ? `<a class="btn" href="#lesson-${next.id}">${esc(next.title)} →</a>` : ''}</span></div></div></div>`;
    for (const t of app.querySelectorAll('table.stack')) { const h = [...t.querySelectorAll('thead th')].map((x) => x.textContent); for (const tr of t.querySelectorAll('tbody tr')) [...tr.children].forEach((td, k) => td.setAttribute('data-l', h[k] || '')); }
    if (L.widget === 'stopping') drawStop(R.stop.def);
    scrollTo(0, 0);
  }

  let lf = { col: 'all', car: 'all', q: '', sel: null };
  function viewLights() {
    const list = LIGHTS.filter((l) => (lf.col === 'all' || l.col === lf.col || (lf.col === 'blue' && l.col === 'white')) && (lf.car === 'all' || l.car === lf.car) && (!lf.q || (l.name + ' ' + l.means).toLowerCase().includes(lf.q.toLowerCase())));
    const sel = LIGHTS.find((l) => l.id === lf.sel);
    app.innerHTML = `<div class="wrap"><h1 style="margin-top:26px">Dashboard warning lights</h1><p class="small">Red = stop safely. Amber = get it checked soon. Green = on and working. Blue = main beam. Tap any light for what it means and what to do.</p>
      <div class="row" style="margin:14px 0 0"><button class="btn pri" data-act="lightquiz">Test me on lights</button><button class="btn" data-act="flash-lights">Flashcards</button></div>
      <div class="chips">${['all', 'red', 'amber', 'green', 'blue'].map((c) => `<button class="chip" data-lcol="${c}" aria-pressed="${lf.col === c}">${c === 'all' ? 'All colours' : `<i class="dot ${c}"></i>${c[0].toUpperCase() + c.slice(1)}`}</button>`).join('')}<span style="width:8px"></span>${['all', 'diesel', 'ev', 'auto'].map((c) => `<button class="chip" data-lcar="${c}" aria-pressed="${lf.car === c}">${c === 'all' ? 'Every car' : CARNAME[c]}</button>`).join('')}</div>
      <input class="search" id="lsearch" type="search" placeholder="Search lights, e.g. oil, tyre, brake" value="${esc(lf.q)}" aria-label="Search lights">
      <div id="ldetail" style="margin-top:18px">${sel ? `<div class="detail">${lampHTML(sel)}<div><div class="tag">${COLNAME[sel.col]} · ${CARNAME[sel.car]}</div><h2>${esc(sel.name)}</h2><p><b>What it means:</b> ${esc(sel.means)}</p><p><b>What to do:</b> ${esc(sel.act)}</p></div></div>` : ''}</div>
      <div class="lib">${list.map((l) => `<button class="item" data-light="${l.id}">${lampHTML(l)}<b>${esc(l.name)}</b><span class="tag">${l.col[0].toUpperCase() + l.col.slice(1)}${l.car !== 'all' ? ' · ' + CARNAME[l.car] : ''}</span></button>`).join('') || '<div class="empty">No lights match that search.</div>'}</div></div>`;
  }

  let sf = { cat: 'all', q: '', sel: null };
  function viewSigns() {
    const list = SIGNS.filter((s) => (sf.cat === 'all' || s.cat === sf.cat) && (!sf.q || (s.name + ' ' + s.means).toLowerCase().includes(sf.q.toLowerCase())));
    const sel = SIGNS.find((s) => s.id === sf.sel);
    app.innerHTML = `<div class="wrap"><h1 style="margin-top:26px">Road signs</h1><p class="small">Circles give orders, triangles warn, rectangles inform. ${sf.cat !== 'all' ? esc(window.SIGN_CATS[sf.cat].note) : ''}</p>
      <div class="row" style="margin:14px 0 0"><button class="btn pri" data-act="signquiz">Test me on signs</button><button class="btn" data-act="flash-signs">Flashcards</button></div>
      <div class="chips"><button class="chip" data-scat="all" aria-pressed="${sf.cat === 'all'}">All signs</button>${Object.entries(window.SIGN_CATS).map(([k, c]) => `<button class="chip" data-scat="${k}" aria-pressed="${sf.cat === k}">${esc(c.name)}</button>`).join('')}</div>
      <input class="search" id="ssearch" type="search" placeholder="Search signs, e.g. roundabout, speed" value="${esc(sf.q)}" aria-label="Search signs">
      <div id="sdetail" style="margin-top:18px">${sel ? `<div class="detail">${signHTML(sel)}<div><div class="tag">${esc(window.SIGN_CATS[sel.cat].name)}</div><h2>${esc(sel.name)}</h2><p>${esc(sel.means)}</p></div></div>` : ''}</div>
      <div class="lib">${list.map((s) => `<button class="item" data-sign="${s.id}">${signHTML(s)}<b>${esc(s.name)}</b></button>`).join('') || '<div class="empty">No signs match that search.</div>'}</div>
      <p class="small" style="margin-top:20px">Drawn to show each sign's shape, colour and symbol. Official versions are in the Highway Code and "Know your traffic signs" on GOV.UK.</p></div>`;
  }

  function viewTest() {
    const weak = weakItems().length;
    app.innerHTML = `<div class="wrap"><h1 style="margin-top:26px">Test yourself</h1><p class="small">Practice modes show the answer and explanation straight away. The mock test works like the real one: answers are revealed at the end.</p>
      <div class="modes" style="margin-top:18px">
        <div class="mode feat"><h3>${esc(R.mock.title)}</h3><p>${esc(R.mock.blurb)}</p><button class="btn" data-act="mock">Start ${C === 'uk' ? 'mock test' : 'practice exam'}</button></div>
        <div class="mode"><h3>Quick 10</h3><p>Ten mixed questions, weighted towards new and wrong ones.</p><button class="btn pri" data-act="quick">Start</button></div>
        <div class="mode"><h3>Practise a topic</h3><p>Pick any of ${liveTopics().length} topics for 10 questions.</p><select class="sel" id="tsel" aria-label="Topic">${liveTopics().map((k) => { const n = TOPICS[k]; const s = topicStats(k); return `<option value="${k}">${esc(n)} (${s.seen}/${s.total} seen)</option>`; }).join('')}</select><button class="btn" data-act="topic">Start topic</button></div>
        <div class="mode"><h3>Fix weak spots</h3><p>${weak ? `${weak} questions you've got wrong or keep getting wrong.` : 'Nothing here yet. Questions you get wrong collect here.'}</p><button class="btn" data-act="weak"${weak ? '' : ' disabled'}>Review mistakes</button></div>
        <div class="mode"><h3>Road signs quiz</h3><p>Name the sign, and pick the sign from its meaning.</p><button class="btn" data-act="signquiz">Start</button></div>
        <div class="mode"><h3>Dashboard lights quiz</h3><p>Name the light, and find the light from its name.</p><button class="btn" data-act="lightquiz">Start</button></div>
        <div class="mode"><h3>Flashcards</h3><p>Flip through lights or signs. Cards you don't know come back round.</p><div class="row"><button class="btn" data-act="flash-lights">Lights</button><button class="btn" data-act="flash-signs">Signs</button></div></div>
        ${C === 'uk' ? '<div class="mode"><h3>Show me, tell me</h3><p>All 21 vehicle safety questions from the practical test, with answers.</p><a class="btn" href="#lesson-showme">Practise</a></div>' : '<div class="mode"><h3>The DVLA tests</h3><p>What happens in the theory test, the yard test and the road test, and common mistakes.</p><a class="btn" href="#lesson-gh-test">Read the guide</a></div>'}
        <div class="mode"><h3>Car knowledge</h3><p>Manual and auto controls, car parts, maintenance and the practical test.</p><div class="row"><button class="btn" data-topic="controls">Controls</button><button class="btn" data-topic="parts">Parts</button><button class="btn" data-topic="test">Test day</button></div></div>
      </div></div>`;
  }

  function viewQuiz() {
    if (!S) { location.hash = 'test'; return; }
    if (S.done) return viewResult();
    clearInterval(tick);
    const it = S.items[S.i], b = BY[it.id], mock = S.mode === 'mock', answered = it.p !== null;
    const reveal = !mock && answered;
    const opts = it.o.map((ai, k) => { const a = b.a[ai]; let cls = 'opt'; if (reveal) { if (ai === 0) cls += ' right'; else if (k === it.p) cls += ' wrong'; } else if (k === it.p) cls += ' sel'; return `<button class="${cls}" data-pick="${k}" ${reveal ? 'disabled' : ''} ${a.alt ? `aria-label="${a.alt}"` : ''}><span class="k">${'ABCD'[k]}</span>${a.h}</button>`; }).join('');
    const doneCount = S.items.filter((x) => x.p !== null).length;
    app.innerHTML = `<div class="wrap"><div class="qwrap">
      <div class="qhead"><div><b>${esc(S.title)}</b><div class="small">Question ${S.i + 1} of ${S.items.length} · ${esc(TOPICS[b.t])}</div></div>${S.limit ? `<div class="timer" id="timer"></div>` : ''}<button class="btn ghost" data-act="quit">${mock ? 'End test' : 'Finish'}</button></div>
      <div class="prog"><i style="width:${(mock ? doneCount : S.i + (answered ? 1 : 0)) / S.items.length * 100}%"></i></div>
      <div class="qcard"><p class="qt">${b.q}</p>${b.img ? `<div class="qimg">${b.img}</div>` : ''}<div class="opts${b.imgOpts ? ' imgs' : ''}">${opts}</div>
      ${reveal ? `<div class="explain"><b>${it.o[it.p] === 0 ? '✓ Correct' : '✗ Not quite'}</b>${b.e}</div>` : ''}</div>
      <div class="qnav">${mock ? `<button class="btn ghost" data-act="prev" ${S.i ? '' : 'disabled'}>← Back</button><button class="btn" data-act="flag" aria-pressed="${it.f}">${it.f ? '★ Flagged' : '☆ Flag for review'}</button>` : '<span></span>'}
        ${S.i < S.items.length - 1 ? `<button class="btn pri" data-act="next" ${!mock && !answered ? 'disabled' : ''}>Next →</button>` : `<button class="btn pri" data-act="finish" ${!mock && !answered ? 'disabled' : ''}>See results</button>`}</div>
      ${mock ? `<div class="grid-nav" aria-label="Jump to question">${S.items.map((x, k) => `<button data-go="${k}" class="${x.p !== null ? 'ans' : ''}${x.f ? ' flag' : ''}${k === S.i ? ' cur' : ''}">${k + 1}</button>`).join('')}</div><p class="small">${doneCount} of ${S.items.length} answered${S.items.some((x) => x.f) ? ' · flagged questions are underlined in yellow' : ''}</p>` : ''}
    </div></div>`;
    if (S.limit) { const upd = () => { const left = S.limit - (Date.now() - S.t0); const el = $('#timer'); if (left <= 0) { clearInterval(tick); finish(); return; } if (el) { const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000); el.textContent = `${m}:${String(s).padStart(2, '0')}`; el.classList.toggle('low', left < 5 * 60000); } }; upd(); tick = setInterval(upd, 1000); }
  }

  function finish() {
    clearInterval(tick);
    if (!S || S.done) return;
    S.done = true; S.t1 = Date.now();
    if (S.mode === 'mock') { for (const it of S.items) record(it.id, it.p !== null && it.o[it.p] === 0); const score = S.items.filter((it) => it.p !== null && it.o[it.p] === 0).length; P.mocks.push({ d: Date.now(), score, total: S.items.length, ms: S.t1 - S.t0, c: C, pass: R.mock.pass }); save(); }
    keepSession(); viewResult(); scrollTo(0, 0);
  }

  function viewResult() {
    const items = S.items.filter((it) => S.mode === 'mock' || it.p !== null);
    const right = items.filter((it) => it.p !== null && it.o[it.p] === 0).length, total = items.length;
    const mock = S.mode === 'mock', pass = mock ? right >= R.mock.pass : pct(right, total) >= 86;
    const byT = {}; for (const it of items) { const t = BY[it.id].t; byT[t] = byT[t] || [0, 0]; byT[t][1]++; if (it.p !== null && it.o[it.p] === 0) byT[t][0]++; }
    const wrongIds = items.filter((it) => !(it.p !== null && it.o[it.p] === 0)).map((it) => it.id);
    S.wrong = wrongIds;
    app.innerHTML = `<div class="wrap"><div class="qwrap">
      <div class="result ${total ? (pass ? 'pass' : 'fail') : ''}"><div class="score">${right}/${total}</div><h2 style="margin:8px 0 4px">${total ? (mock ? (pass ? 'Pass. Nice work.' : `Not a pass yet: you need ${R.mock.pass}.`) : (pass ? 'Pass level. Keep it up.' : pct(right, total) >= 60 ? 'Getting there.' : 'Keep practising: read the explanations below.')) : 'No questions answered'}</h2><p class="small">${esc(S.title)}${S.t1 && mock ? ` · ${Math.round((S.t1 - S.t0) / 60000)} min` : ''}</p>
        <div class="row" style="justify-content:center;margin-top:12px">${wrongIds.length ? `<button class="btn pri" data-act="retrywrong">Retry the ${wrongIds.length} I got wrong</button>` : ''}<a class="btn" href="#${S.back}">Done</a></div></div>
      ${Object.keys(byT).length > 1 ? `<h3>By topic</h3><div class="bars">${Object.entries(byT).map(([t, [r, n]]) => `<div class="bar"><span>${esc(TOPICS[t])}</span><span class="tr"><i style="width:${pct(r, n)}%;background:${pct(r, n) >= 86 ? 'var(--ok)' : pct(r, n) >= 60 ? '#e9a400' : 'var(--bad)'}"></i></span><span class="pc">${r}/${n}</span></div>`).join('')}</div>` : ''}
      <h3>Review answers</h3><div class="review">${items.map((it, k) => { const b = BY[it.id], ok = it.p !== null && it.o[it.p] === 0; const yours = it.p === null ? '<i>Not answered</i>' : b.a[it.o[it.p]].alt || b.a[it.o[it.p]].h; return `<details${ok ? '' : ' open'}><summary><span class="mk ${ok ? 'r' : 'w'}">${ok ? '✓' : '✗'}</span><span>${k + 1}. ${b.q}</span></summary>${b.img ? `<div class="qimg" style="margin-top:10px">${b.img}</div>` : ''}<p><b>Your answer:</b> ${yours}</p><p><b>Correct:</b> ${b.a[0].alt || b.a[0].h}</p>${b.imgOpts ? `<div class="qimg">${b.a[0].h}</div>` : ''}<p class="small">${b.e}</p></details>`; }).join('')}</div>
    </div></div>`;
  }

  /* flashcards */
  let F = null;
  function startFlash(kind) {
    const src = kind === 'lights' ? LIGHTS : SIGNS;
    const known = (x) => P.fc[kind + ':' + x.id] === 1;
    F = { kind, q: shuffle(src.filter((x) => !known(x))).concat(shuffle(src.filter(known))).map((x) => x.id), flip: false, done: 0, total: src.length };
    location.hash = 'flash';
  }
  function viewFlash() {
    if (!F) { location.hash = 'test'; return; }
    if (!F.q.length) { app.innerHTML = `<div class="wrap flash"><div class="result pass"><div class="score">✓</div><h2>Deck complete</h2><p>You marked all ${F.total} as known.</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="flash-${F.kind}">Go again</button><a class="btn" href="#test">Done</a></div></div></div>`; return; }
    const src = F.kind === 'lights' ? LIGHTS : SIGNS, x = src.find((y) => y.id === F.q[0]);
    app.innerHTML = `<div class="wrap flash"><div class="qhead"><div><b>${F.kind === 'lights' ? 'Dashboard lights' : 'Road signs'} flashcards</b><div class="small">${F.q.length} cards left in this round</div></div><a class="btn ghost" href="#test">Exit</a></div>
      <button class="fcard" data-act="flip">${F.kind === 'lights' ? lampHTML(x) : signHTML(x)}${F.flip ? `<h3>${esc(x.name)}</h3><p class="ans">${esc(x.means)}${x.act ? `<br><br><b>Do:</b> ${esc(x.act)}` : ''}</p>` : '<p class="hint">What is this? Say it out loud, then tap to check.</p>'}</button>
      <div class="row" style="justify-content:center;margin-top:16px">${F.flip ? '<button class="btn" data-fc="0">Didn\'t know it</button><button class="btn pri" data-fc="1">Knew it</button>' : '<button class="btn pri" data-act="flip">Show answer</button>'}</div></div>`;
  }

  function viewProgress() {
    let seen = 0, tries = 0, right = 0; for (const r of Object.values(P.q)) { seen++; tries += r[0]; right += r[1]; }
    const MM = myMocks(); const passes = MM.filter(mockPassed).length, best = MM.reduce((a, m) => Math.max(a, m.score), 0);
    app.innerHTML = `<div class="wrap"><h1 style="margin-top:26px">Your progress</h1><p class="small">${esc(syncNote)}</p>
      <div class="stats"><div class="stat"><b>${readiness()}%</b><span>Theory readiness</span></div><div class="stat"><b>${seen}<small style="font-size:16px">/${BANK.length}</small></b><span>Questions seen</span></div><div class="stat"><b>${pct(right, tries)}%</b><span>Accuracy (${tries} answers)</span></div><div class="stat"><b>${passes}<small style="font-size:16px">/${MM.length}</small></b><span>Mock tests passed${MM.length ? ` · best ${best}/${R.mock.n}` : ''}</span></div><div class="stat"><b>${LESSONS.filter((l) => P.lessons[l.id]).length}<small style="font-size:16px">/${LESSONS.length}</small></b><span>Lessons read</span></div><div class="stat"><b>${streak()}</b><span>Day streak</span></div></div>
      <h2>Topics</h2><p class="small">Bar = share of the topic's questions you last answered correctly. Tap a topic to practise it.</p>
      <div class="bars">${liveTopics().map((t) => { const n = TOPICS[t]; const s = topicStats(t); const v = pct(s.last, s.total); const c = lightFor(s); return `<a class="bar" href="#practice-${t}"><span>${esc(n)}</span><span class="tr"><i style="width:${v}%;background:${c === 'green' ? 'var(--ok)' : c === 'amber' ? '#e9a400' : c === 'red' ? 'var(--bad)' : 'var(--blue)'}"></i></span><span class="pc">${v}%</span></a>`; }).join('')}</div>
      <h2>Mock test history</h2>${MM.length ? `<div class="scroll"><table class="hist"><thead><tr><th>Date</th><th>Score</th><th>Time</th><th>Result</th></tr></thead><tbody>${MM.slice().reverse().map((m) => `<tr><td>${new Date(m.d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</td><td>${m.score}/${m.total}</td><td>${Math.max(1, Math.round(m.ms / 60000))} min</td><td>${mockPassed(m) ? '<b style="color:var(--ok)">Pass</b>' : '<span style="color:var(--bad)">Fail</span>'}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No mock tests yet. <button class="btn pri" data-act="mock" style="margin-left:8px">Take one now</button></div>'}
      <div style="margin-top:30px"><button class="btn ghost" data-act="reset">Reset all progress</button></div></div>`;
  }

  function pickCountry(first) {
    const m = modal(`<h3 style="margin-top:0">Where are you learning to drive?</h3><p class="small">This sets the road rules, signs, speed units, lessons and tests. You can change it any time from the flag at the top.</p><div class="cpick">${Object.entries(REGIONS).map(([k, r]) => `<button class="cbig${k === C && !first ? ' on' : ''}" data-c="${k}">${FLAG[k]}<b>${esc(r.name)}</b><span>${k === 'uk' ? 'Drive on the left · mph · DVSA theory test' : 'Drive on the right · km/h · DVLA Ghana'}</span></button>`).join('')}</div>${first ? '' : '<button class="btn ghost" data-close style="margin-top:12px">Cancel</button>'}`);
    for (const b of m.querySelectorAll('[data-c]')) b.onclick = () => { m.remove(); setCountry(b.dataset.c); };
  }
  function setCountry(c) {
    if (S && !S.done && c !== C) { S = null; keepSession(); }
    P.c = c; save(); applyCountry(c);
    if (location.hash.startsWith('#lesson-') || location.hash === '#quiz' || location.hash === '#flash') location.hash = 'home'; else route();
  }
  function modal(html) { const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div>${html}</div>`; document.body.appendChild(m); m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) m.remove(); }); return m; }

  /* ---------------- Router ---------------- */
  function route() {
    const h = location.hash.slice(1) || 'home';
    clearInterval(tick);
    if (h.startsWith('practice-')) { const t = h.slice(9); if (TOPICS[t]) { practiceTopic(t); return; } }
    const tab = h.startsWith('lesson-') ? 'learn' : h === 'quiz' || h === 'flash' ? 'test' : h;
    for (const a of document.querySelectorAll('#tabs a')) { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
    if (h === 'home') viewHome(); else if (h === 'learn') viewLearn(); else if (h.startsWith('lesson-')) viewLesson(h.slice(7));
    else if (h === 'lights') viewLights(); else if (h === 'signs') viewSigns(); else if (h === 'test') viewTest();
    else if (h === 'quiz') viewQuiz(); else if (h === 'flash') viewFlash(); else if (h === 'progress') viewProgress(); else viewHome();
    if (!h.startsWith('lesson-') && h !== 'quiz') scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  document.getElementById('cbtn').addEventListener('click', () => pickCountry(false));

  /* ---------------- Events ---------------- */
  app.addEventListener('click', (e) => {
    const t = e.target.closest('button,a'); if (!t) return;
    const d = t.dataset;
    if (d.pick !== undefined && S && !S.done) {
      const it = S.items[S.i]; const k = +d.pick;
      if (S.mode === 'mock') { it.p = k; keepSession(); viewQuiz(); return; }
      if (it.p !== null) return;
      it.p = k; record(it.id, it.o[k] === 0); keepSession(); viewQuiz(); return;
    }
    if (d.go !== undefined) { S.i = +d.go; keepSession(); viewQuiz(); return; }
    if (d.topic) { practiceTopic(d.topic); return; }
    if (d.light && t.tagName === 'BUTTON') { lf.sel = d.light; viewLights(); $('#ldetail').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (d.light) { lf.sel = d.light; return; }
    if (d.sign) { sf.sel = d.sign; viewSigns(); $('#sdetail').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (d.lcol) { lf.col = d.lcol; lf.sel = null; viewLights(); return; }
    if (d.lcar) { lf.car = d.lcar; lf.sel = null; viewLights(); return; }
    if (d.scat) { sf.cat = d.scat; sf.sel = null; viewSigns(); return; }
    if (d.spd) { for (const c of app.querySelectorAll('[data-spd]')) c.setAttribute('aria-pressed', c === t); drawStop(+d.spd); return; }
    if (d.sm !== undefined) { P.sm[d.sm] = +d.v; save(); const card = t.closest('.sm'); card.querySelector('.kind').textContent = (window.SHOWME[d.sm][0] === 'tell' ? 'TELL ME · before you drive' : 'SHOW ME · while driving') + (+d.v === 1 ? ' · ✓ got it' : ' · practise again'); card.querySelector('details').open = false; return; }
    if (d.fc !== undefined) { const id = F.q.shift(); P.fc[F.kind + ':' + id] = +d.fc; if (+d.fc === 0) F.q.push(id); F.flip = false; save(); viewFlash(); return; }
    const act = d.act; if (!act) return;
    if (act === 'country') { e.preventDefault(); pickCountry(false); return; }
    if (act === 'quick') startQuiz(smartPick(BANK, 10), { title: 'Quick 10' });
    else if (act === 'mock') startMock();
    else if (act === 'topic') practiceTopic($('#tsel').value);
    else if (act === 'weak') startQuiz(weakItems().slice(0, 20), { title: 'Weak spots' });
    else if (act === 'signquiz') startQuiz(smartPick(inTopic('signs').filter((b) => b.id[0] === 's'), 15), { title: 'Road signs quiz', back: 'signs' });
    else if (act === 'lightquiz') startQuiz(smartPick(inTopic('lights'), 15), { title: 'Dashboard lights quiz', back: 'lights' });
    else if (act === 'flash-lights') startFlash('lights');
    else if (act === 'flash-signs') startFlash('signs');
    else if (act === 'flip') { F.flip = !F.flip; viewFlash(); }
    else if (act === 'next') { S.i++; keepSession(); viewQuiz(); scrollTo(0, 0); }
    else if (act === 'prev') { S.i--; keepSession(); viewQuiz(); }
    else if (act === 'flag') { S.items[S.i].f = !S.items[S.i].f; keepSession(); viewQuiz(); }
    else if (act === 'finish') {
      const un = S.items.filter((x) => x.p === null).length;
      if (S.mode === 'mock' && un) { const m = modal(`<h3 style="margin-top:0">Finish the test?</h3><p>You have ${un} unanswered question${un > 1 ? 's' : ''}. Unanswered questions count as wrong.</p><div class="row"><button class="btn pri" id="mfin">Finish now</button><button class="btn" data-close>Keep going</button></div>`); $('#mfin', m).onclick = () => { m.remove(); finish(); }; }
      else finish();
    }
    else if (act === 'quit') {
      if (S.mode === 'mock') { const m = modal(`<h3 style="margin-top:0">End the mock test?</h3><p>You can mark it now (unanswered count as wrong) or leave without saving a score.</p><div class="row"><button class="btn pri" id="mfin">Mark it now</button><button class="btn" id="mleave">Leave without a score</button><button class="btn ghost" data-close>Cancel</button></div>`); $('#mfin', m).onclick = () => { m.remove(); finish(); }; $('#mleave', m).onclick = () => { m.remove(); clearInterval(tick); const b = S.back; S = null; keepSession(); location.hash = b; }; }
      else finish();
    }
    else if (act === 'retrywrong') { const ids = S.wrong.slice(); startQuiz(ids.map((id) => BY[id]), { title: 'Retry mistakes', back: S.back }); }
    else if (act === 'reset') { const m = modal('<h3 style="margin-top:0">Reset all progress?</h3><p>This clears every answer, mock result and lesson tick. It can\'t be undone.</p><div class="row"><button class="btn red" id="mreset">Reset everything</button><button class="btn" data-close>Cancel</button></div>'); $('#mreset', m).onclick = () => { m.remove(); P = blank(); save(); route(); }; }
  });
  app.addEventListener('input', (e) => {
    if (e.target.id === 'lsearch') { lf.q = e.target.value; const pos = e.target.selectionStart; viewLights(); const i = $('#lsearch'); i.focus(); i.setSelectionRange(pos, pos); }
    if (e.target.id === 'ssearch') { sf.q = e.target.value; const pos = e.target.selectionStart; viewSigns(); const i = $('#ssearch'); i.focus(); i.setSelectionRange(pos, pos); }
  });
  addEventListener('keydown', (e) => {
    if (location.hash !== '#quiz' || !S || S.done || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || (e.key === 'Enter' && e.target.tagName === 'BUTTON') || document.querySelector('.modal')) return;
    const k = 'abcd'.indexOf(e.key.toLowerCase()); const n = '1234'.indexOf(e.key);
    const idx = k >= 0 ? k : n;
    if (idx >= 0) { const b = app.querySelector(`[data-pick="${idx}"]`); if (b && !b.disabled) b.click(); }
    else if (e.key === 'Enter' || e.key === 'ArrowRight') { const b = app.querySelector('[data-act="next"],[data-act="finish"]'); if (b && !b.disabled) b.click(); }
    else if (e.key === 'ArrowLeft') { const b = app.querySelector('[data-act="prev"]'); if (b && !b.disabled) b.click(); }
  });

  /* ---------------- Boot ---------------- */
  function start(data) {
    applyCountry(P.c || 'uk');
    if (data && data.S) S = data.S;
    else { try { const s = localStorage.getItem(SKEY); if (s) S = JSON.parse(s); } catch (e) { } }
    if (S && S.items && S.items.some((it) => !BY[it.id])) S = null;
    if (S && !S.done && S.limit && Date.now() - S.t0 > S.limit) { location.hash = 'quiz'; finish(); }
    if (S && !S.done && !location.hash) location.hash = 'quiz';
    route();
    if (!P.c) pickCountry(true);
    setTimeout(initSync, 0);
  }
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ S }));
  if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
}
