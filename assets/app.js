/* =========================================================
   Daily One-minute English — app
   Vanilla JS. Speech = Web Speech API (TTS + recognition).
   ========================================================= */

const DATA = window.APP_DATA;
const LS_KEY = 'dome_state_v1';
const ROUTES = ['today', 'path', 'plan', 'grammar', 'voice', 'progress'];
const DAY_MS = 86400000;

const MIC_SVG = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/></svg>`;
const STOP_SVG = `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5"/></svg>`;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- tiny helpers ---------- */

function pad2(n) { return String(n).padStart(2, '0'); }

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}
const attr = esc;

function dateKey(d = new Date()) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function dayOfYear(d = new Date()) {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - start) / DAY_MS);
}

function getLesson(id) {
  return DATA.lessons.find((l) => l.id === Number(id));
}
function getGrammar(id) {
  return DATA.grammar.find((g) => g.id === id);
}
function getCategory(id) {
  return DATA.categories[id] || DATA.categories.life;
}
function getFeaturedGrammar() {
  return DATA.grammar[dayOfYear() % DATA.grammar.length];
}
function getRecommendedDay() {
  const next = DATA.lessons.find((l) => !state.completedDays.includes(l.id));
  return next ? next.id : DATA.lessons[0].id;
}
function isDayDone(id) {
  return state.completedDays.includes(Number(id));
}
function allDaysDone() {
  return DATA.lessons.every((l) => state.completedDays.includes(l.id));
}

/* ---------- state ---------- */

function defaultState() {
  return {
    xp: 0,
    completedDays: [],
    mastered: [],
    awardedGrammar: [],
    quiz: {},
    activity: [],
    voiceAttempts: 0,
    bestScore: 0,
    settings: {
      muted: false,
      rate: 0.9,
      accent: 'en-US',
      voiceURI: ''
    },
    startedAt: dateKey()
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) }
    };
  } catch (err) {
    return defaultState();
  }
}

let state = loadState();
if (![0.7, 0.9, 1].includes(Number(state.settings.rate))) state.settings.rate = 0.9;
if (!Array.isArray(state.awardedGrammar)) state.awardedGrammar = [];

function save() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (err) {
    /* private mode / quota: practice still works for this session */
  }
}

function record(type, xp) {
  state.xp = (state.xp || 0) + xp;
  state.activity.push({ date: dateKey(), type, xp, ts: Date.now() });
  if (state.activity.length > 800) state.activity = state.activity.slice(-800);
  save();
}

function xpOn(date) {
  return state.activity
    .filter((a) => a.date === date)
    .reduce((sum, a) => sum + (a.xp || 0), 0);
}

function getStreak() {
  const dates = new Set(state.activity.map((a) => a.date));
  const cursor = new Date();
  if (!dates.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (dates.has(dateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function practiceXp() {
  const today = dateKey();
  const used = state.activity.filter(
    (a) => a.date === today && (a.type === 'voice' || a.type === 'timer')
  ).length;
  return used < 5 ? 5 : 0;
}

/* UI-only state (not persisted) */
const ui = {
  day: null,
  planFilter: 'all',
  grammarCat: 'all',
  grammarQuery: '',
  grammarOpen: null,
  voiceDay: null,
  voiceIndex: 0,
  practiced: new Set(),
  lastResult: null,
  timerId: null,
  timerLeft: 60,
  recognition: null,
  recToken: null,
  recording: false,
  ignoreRecognition: false,
  cleanup: null
};

/* ---------- mascot ---------- */

function mascotSVG() {
  return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="60" cy="108" rx="30" ry="5.5" fill="#EAD6C8" opacity=".55"/>
    <path d="M30 48 L24 24 L46 36 Z" fill="#FFFDF9" stroke="#4A3B45" stroke-width="4" stroke-linejoin="round"/>
    <path d="M90 48 L96 24 L74 36 Z" fill="#FFFDF9" stroke="#4A3B45" stroke-width="4" stroke-linejoin="round"/>
    <path d="M31 42 L28 30 L39 36 Z" fill="#FFC3D0"/>
    <path d="M89 42 L92 30 L81 36 Z" fill="#FFC3D0"/>
    <ellipse cx="60" cy="66" rx="36" ry="33" fill="#FFFDF9" stroke="#4A3B45" stroke-width="4"/>
    <ellipse cx="46" cy="63" rx="3.6" ry="4.6" fill="#4A3B45"/>
    <ellipse cx="74" cy="63" rx="3.6" ry="4.6" fill="#4A3B45"/>
    <circle cx="44.6" cy="61.4" r="1.2" fill="#fff"/>
    <circle cx="72.6" cy="61.4" r="1.2" fill="#fff"/>
    <ellipse cx="36" cy="74" rx="6" ry="3.4" fill="#FFC3D0" opacity=".8"/>
    <ellipse cx="84" cy="74" rx="6" ry="3.4" fill="#FFC3D0" opacity=".8"/>
    <path d="M55 72.5 Q60 77.5 65 72.5" stroke="#4A3B45" stroke-width="3" stroke-linecap="round"/>
    <path d="M60 77.5 L60 81" stroke="#4A3B45" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M52 82 Q56 85 60 81 Q64 85 68 82" stroke="#4A3B45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 64 L31 65 M22 72 L31 70 M98 64 L89 65 M98 72 L89 70" stroke="#4A3B45" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <path d="M60 34 l2.2 4.4 4.8.7 -3.5 3.4 .8 4.8 -4.3-2.3 -4.3 2.3 .8-4.8 -3.5-3.4 4.8-.7Z" fill="#FFD98E" stroke="#4A3B45" stroke-width="2" stroke-linejoin="round"/>
  </svg>`;
}

/* ---------- toast / confetti ---------- */

let toastTimer = null;
function toast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function confetti() {
  const colors = ['#FF9FB2', '#8EDCC0', '#FFD98E', '#C6B2F0', '#9CCBEA'];
  for (let i = 0; i < 16; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    piece.style.width = `${6 + Math.random() * 5}px`;
    piece.style.height = `${9 + Math.random() * 7}px`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

/* ---------- speech synthesis ---------- */

let voices = [];

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  voices = window.speechSynthesis.getVoices() || [];
}

function pickVoice() {
  if (!voices.length) return null;
  const want = state.settings.voiceURI;
  if (want) {
    const exact = voices.find((v) => v.voiceURI === want);
    if (exact) return exact;
  }
  const accent = (state.settings.accent || 'en-US').toLowerCase().replace('_', '-');
  const same = voices.filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith(accent));
  const names = ['Samantha', 'Google US English', 'Microsoft Aria', 'Karen', 'Daniel', 'Alex', 'Google UK English Female'];
  for (const name of names) {
    const found = same.find((v) => v.name && v.name.includes(name));
    if (found) return found;
  }
  return same[0] || voices.find((v) => /^en/i.test(v.lang || '')) || null;
}

function setWave(on) {
  $$('.wave').forEach((w) => w.classList.toggle('on', on));
}

function speak(text, rate) {
  if (!text) return;
  if (state.settings.muted) {
    toast('語音已關閉，點右上角開啟 🔊');
    return;
  }
  if (!('speechSynthesis' in window)) {
    toast('此瀏覽器不支援語音播放');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = state.settings.accent;
  utter.rate = rate || state.settings.rate;
  utter.pitch = 1.04;
  const voice = pickVoice();
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  }
  setWave(true);
  const finishWave = () => { if (!ui.recording) setWave(false); };
  utter.onend = finishWave;
  utter.onerror = finishWave;
  setTimeout(() => {
    try { window.speechSynthesis.speak(utter); } catch (err) { setWave(false); }
  }, 45);
}

function toggleMute() {
  state.settings.muted = !state.settings.muted;
  if (state.settings.muted && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  setWave(false);
  save();
  renderChrome();
  toast(state.settings.muted ? '已關閉語音 🔇' : '已開啟語音 🔊');
}

/* ---------- shell / router ---------- */

function currentRoute() {
  const raw = (location.hash || '#today').replace(/^#/, '').split('?')[0];
  return ROUTES.includes(raw) ? raw : 'today';
}

function renderChrome() {
  const now = new Date();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const dateEl = $('#topDate');
  if (dateEl) {
    dateEl.innerHTML = `<span class="d">${now.getMonth() + 1}月${now.getDate()}日</span>
      <span class="s">${now.getFullYear()} · 星期${weekdays[now.getDay()]}</span>`;
  }

  const streak = getStreak();
  const topStreak = $('#topStreak');
  if (topStreak) topStreak.textContent = streak;
  const sideFoot = $('#sideFoot');
  if (sideFoot) sideFoot.innerHTML = `連續 <b>${streak}</b> 天 · <b>${state.xp}</b> XP`;

  const sound = $('#soundToggle');
  if (sound) {
    sound.innerHTML = state.settings.muted ? '🔇 語音關閉' : '🔊 語音開啟';
    sound.setAttribute('aria-pressed', String(!state.settings.muted));
  }
}

function render() {
  clearTimer();
  stopRecognition(true);
  const route = currentRoute();
  $$('.nav a').forEach((a) => {
    const on = a.dataset.nav === route;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const view = $('#view');
  if (!view) return;
  if (route === 'today') renderToday(view);
  else if (route === 'path') renderPath(view);
  else if (route === 'plan') renderPlan(view);
  else if (route === 'grammar') renderGrammar(view);
  else if (route === 'voice') renderVoice(view);
  else renderProgress(view);
  renderChrome();
}

/* ---------- today ---------- */

function renderToday(view) {
  const recommended = getRecommendedDay();
  const lesson = getLesson(ui.day || recommended);
  const cat = getCategory(lesson.cat);
  const done = isDayDone(lesson.id);
  const isRecommended = lesson.id === recommended && !allDaysDone();
  const featured = getFeaturedGrammar();

  view.innerHTML = `
    <section class="hero">
      <span class="tape"></span>
      <div class="hero-grid">
        <div>
          <div class="kicker">
            <span class="dot"></span>
            Day ${pad2(lesson.id)} · ${esc(cat.label)}
            <span class="sticker ${isRecommended ? '' : 'sticker-soft'}">${isRecommended ? '今天建議' : '複習'}</span>
            ${done ? '<span class="sticker sticker-soft">✓ 已完成</span>' : ''}
          </div>
          <h1>${esc(lesson.theme)}</h1>
          <p class="goal">${esc(lesson.goal)}</p>
          <div class="tag-row" style="margin-bottom:15px">
            <span class="tag">⏱ 1 分鐘</span>
            <span class="tag">🎯 ${esc(lesson.focus)}</span>
            <span class="tag">🌱 ${esc(lesson.subtitle)}</span>
          </div>
          <div class="hero-actions">
            <button class="btn btn-primary" data-goto-voice="${lesson.id}">🎙 開始口說</button>
            <button class="btn" data-scroll="lesson">先看 3 句話</button>
            ${ui.day && ui.day !== recommended ? '<button class="btn btn-sm btn-ghost" data-reset-day>回到今天建議</button>' : ''}
          </div>
        </div>
        <div class="hero-art">
          <span class="sparkle s1">✦</span>
          <span class="sparkle s2">✦</span>
          <span class="sparkle s3">✦</span>
          <div class="mascot-wrap">
            <div class="bubble">今天也 1 分鐘！</div>
            ${mascotSVG()}
          </div>
        </div>
      </div>
    </section>

    <div class="steps">
      <div class="step"><b>1</b><div class="txt">聽 3 句<small>先抓旋律，不急著懂每個字</small></div></div>
      <div class="step"><b>2</b><div class="txt">一句一句跟讀<small>慢速 → 正常速度</small></div></div>
      <div class="step"><b>3</b><div class="txt">60 秒換你說<small>完成任務就算今天達標</small></div></div>
    </div>

    <div id="lesson">
      <div class="sec-head">
        <h2><span class="emoji">🎧</span>今天的 3 句話</h2>
        <span class="jp">きょうの3ぶん</span>
        <span class="rule"></span>
        <span class="tag">🔊 ${esc(lesson.sound)}</span>
      </div>
      <div class="sent-grid">
        ${lesson.sentences.map((sentence, index) => sentenceCard(sentence, index, lesson)).join('')}
      </div>
    </div>

    <div class="two-col">
      ${taskCard(lesson)}
      ${mistakeCard(featured)}
    </div>

    ${grammarLinks(lesson)}
    ${completeBar(lesson, done)}
  `;
}

function sentenceCard(sentence, index, lesson) {
  return `<article class="sent-card">
    <div class="sent-top">
      <span class="sent-num">Line 0${index + 1}</span>
      <button class="play" data-say="${attr(sentence.en)}" aria-label="播放句子">▶</button>
    </div>
    <p class="sent-en">${esc(sentence.en)}</p>
    <p class="sent-zh">${esc(sentence.zh)}</p>
    <div class="sent-tip">💡 ${esc(sentence.tip)}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:2px">
      <button class="btn btn-sm" data-say-slow="${attr(sentence.en)}">🐢 慢速</button>
      <button class="btn btn-sm btn-ghost" data-goto-voice="${lesson.id}" data-voice-index="${index}">🎙 換我唸</button>
    </div>
  </article>`;
}

function taskCard(lesson) {
  return `<div class="card task-card">
    <span class="tape" style="left:auto;right:22px;transform:rotate(2deg)"></span>
    <div class="task-head">
      <span class="badge">STEP 3</span>
      <h3>60 秒任務</h3>
      <span class="tag">換你說</span>
    </div>
    <p class="task-text">${esc(lesson.task)}</p>
    <div class="chunks">${lesson.chunks.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
    <div class="timer-row">
      <div class="timer" id="timerRing" style="--p:100">
        <div class="timer-in"><b id="timerNum">60</b><small>SEC</small></div>
      </div>
      <div>
        <button class="btn btn-primary" data-timer id="timerBtn">開始計時</button>
        <p style="font-size:10px;color:var(--muted);margin:7px 0 0;line-height:1.65">
          按下去就開口，不用完美。<br>完成一次 +5 XP。
        </p>
      </div>
    </div>
  </div>`;
}

function mistakeCard(grammar) {
  const shortWhy = `${grammar.why.split('。')[0]}。`;
  return `<div class="card mistake-card">
    <div class="mistake-top">
      <span class="sticker">TODAY'S FIX</span>
      <span class="jp">きょうの直し</span>
    </div>
    <p class="wrong"><span>✗</span><span>${esc(grammar.wrong)}</span></p>
    <p class="right"><span>✓</span><span>${esc(grammar.right)}</span></p>
    <p class="why">${esc(shortWhy)}</p>
    <div class="mistake-actions">
      <button class="btn btn-sm" data-say="${attr(grammar.right)}">🔊 聽正確句</button>
      <button class="btn btn-sm btn-ghost" data-goto-grammar="${grammar.id}">看解說 →</button>
    </div>
  </div>`;
}

function grammarLinks(lesson) {
  const items = lesson.grammar.map(getGrammar).filter(Boolean);
  if (!items.length) return '';
  return `<div class="grammar-links">
    <span style="font-size:10px;font-weight:800;color:var(--muted);align-self:center">本日文法連線</span>
    ${items.map((g) => `<button class="g-link" data-goto-grammar="${g.id}">${esc(g.tag)}</button>`).join('')}
  </div>`;
}

function completeBar(lesson, done) {
  return `<div class="complete-bar ${done ? 'done' : ''}">
    <div>
      <b>${done ? '今天完成了，給自己一個讚 🌷' : '完成今天的 1 分鐘'}</b>
      <span>${done ? '明天回來保持連續，或再練一次都可以。' : '按下完成，累積連續天數與 XP。'}</span>
    </div>
    <button class="btn ${done ? 'btn-ghost' : 'btn-mint'}" data-complete="${lesson.id}" ${done ? 'disabled' : ''}>
      ${done ? '✓ 已完成' : '完成 +20 XP'}
    </button>
  </div>`;
}

/* ---------- learning path ---------- */

function renderPath(view) {
  const recommended = getRecommendedDay();
  const stages = DATA.stages.map((stage) => {
    const doneCount = stage.days.filter((d) => isDayDone(d)).length;
    const next = stage.days.find((d) => !isDayDone(d));
    const pct = Math.round((doneCount / stage.days.length) * 100);
    const days = stage.days.map((id) => {
      const lesson = getLesson(id);
      const done = isDayDone(id);
      return `<button class="day-chip ${done ? 'done' : ''}" data-start-day="${id}">
        ${done ? '<span class="check">✓</span>' : ''} Day ${pad2(id)} · ${esc(lesson.subtitle)}
      </button>`;
    }).join('');
    const grammar = stage.grammar.map(getGrammar).filter(Boolean).map((g) =>
      `<button class="g-link" data-goto-grammar="${g.id}">${esc(g.tag)}</button>`
    ).join('');
    return `<article class="stage-card" style="--accent: var(--${stage.tone}); --soft: var(--${stage.tone}-soft)">
      <div class="stage-top">
        <span class="p-badge ${stage.p.toLowerCase()}">${stage.p}</span>
        <div class="stage-title">
          <h2>${esc(stage.title)}</h2>
          <span class="jp">${esc(stage.jp)}</span>
        </div>
        <span class="stage-count">${doneCount} / ${stage.days.length} 天</span>
      </div>
      <p class="stage-why">${esc(stage.why)}</p>
      <span class="stage-outcome">🌱 ${esc(stage.outcome)}</span>
      <div class="day-chips">${days}</div>
      <div class="stage-foot">
        <div class="bar"><span style="width:${pct}%"></span></div>
        <button class="btn btn-sm ${next ? '' : 'btn-ghost'}" data-start-stage="${stage.id}" ${next ? '' : 'disabled'}>
          ${next ? `開始 Day ${pad2(next)}` : '這一階完成了 ✓'}
        </button>
      </div>
      <div class="stage-grammar"><span>文法連線</span>${grammar}</div>
    </article>`;
  }).join('');

  view.innerHTML = `
    <div class="page-head">
      <div>
        <span class="jp">まなびのちず</span>
        <h1>學習地圖</h1>
        <p>先後順序比一次學完更重要。照著 P0 生活 → P1 商務／行銷 → P2 領導整合的順序走，每天只要 1 分鐘。</p>
      </div>
      <span class="sticker">建議從 P0 開始</span>
    </div>

    <div class="card priority-banner">
      <div class="priority-flow">
        <span class="p-badge p0">P0 生活</span>
        <span class="arrow">→</span>
        <span class="p-badge p1">P1 職場</span>
        <span class="arrow">→</span>
        <span class="p-badge p2">P2 領導</span>
      </div>
      <p>P0 先把生活感受說精準；P1 分成商務與行銷兩條線；P2 把提問、困難對話與願景放進真實場景。卡住時，回到 P0 複習就好。</p>
    </div>

    <div class="stage-list">${stages}</div>

    <div class="complete-bar" style="margin-top:18px">
      <div>
        <b>下一步：Day ${pad2(recommended)} · ${esc(getLesson(recommended).theme)}</b>
        <span>不用等準備好，先開口 1 分鐘。</span>
      </div>
      <button class="btn btn-primary" data-start-next>開始今天 →</button>
    </div>
  `;
}

/* ---------- 14-day plan ---------- */

function renderPlan(view) {
  const done = state.completedDays.length;
  const total = DATA.lessons.length;
  const pct = Math.round((done / total) * 100);
  const recommended = getRecommendedDay();
  const filtered = DATA.lessons.filter((l) => ui.planFilter === 'all' || l.cat === ui.planFilter);
  const weekNames = { 1: '生活覺察與精準表達', 2: '工作、行銷與領導' };
  const weeks = [1, 2].map((week) => {
    const items = filtered.filter((l) => l.week === week);
    if (!items.length) return '';
    return `<div class="week-label">WEEK ${week} · ${weekNames[week]}</div>
      <div class="day-grid">${items.map((l) => planCard(l, recommended)).join('')}</div>`;
  }).join('');

  const filters = [
    { id: 'all', label: '全部' },
    { id: 'life', label: '生活' },
    { id: 'business', label: '商務' },
    { id: 'marketing', label: '行銷' },
    { id: 'leadership', label: '領導' }
  ].map((f) => `<button class="filter ${ui.planFilter === f.id ? 'active' : ''}" data-plan-filter="${f.id}">${f.label}</button>`).join('');

  view.innerHTML = `
    <div class="page-head">
      <div>
        <span class="jp">14にちチャレンジ</span>
        <h1>14 天口說計畫</h1>
        <p>每天一個 B2–C1 主題、三句話、一個 60 秒任務。生活、商務、行銷與領導交錯，讓英文真的用得上。</p>
      </div>
      <span class="sticker">🔥 連續 ${getStreak()} 天</span>
    </div>

    <div class="card challenge-bar">
      <div class="ring" style="--p:${pct}">
        <div class="ring-in"><b>${done}/${total}</b><small>DAYS</small></div>
      </div>
      <div class="challenge-copy">
        <h2>每天 1 分鐘，14 天建立開口習慣</h2>
        <p>不用一次學完。完成一天就休息，明天再回來；連續比完美重要。</p>
      </div>
      <button class="btn btn-primary" data-start-next>繼續挑戰 →</button>
    </div>

    <div class="filters">${filters}</div>
    ${weeks || '<div class="card">這個分類目前沒有課程，換一個看看吧。</div>'}
  `;
}

function planCard(lesson, recommended) {
  const cat = getCategory(lesson.cat);
  const done = isDayDone(lesson.id);
  const isToday = lesson.id === recommended && !done;
  return `<article class="day-card ${done ? 'done' : ''} ${isToday ? 'is-today' : ''}"
      role="button" tabindex="0" data-start-day="${lesson.id}"
      aria-label="Day ${lesson.id} ${attr(lesson.theme)}">
    ${isToday ? '<span class="ribbon">今天</span>' : ''}
    <div class="day-top">
      <span class="day-num">${pad2(lesson.id)}<small>DAY</small></span>
      <span class="cat-tag ${cat.tone}">${esc(cat.label)}</span>
    </div>
    <h3>${esc(lesson.theme)}</h3>
    <p class="focus">${esc(lesson.focus)}</p>
    <div class="day-foot">
      <span>⏱ 1 min</span>
      <span>${done ? '✓ 完成' : '開始 →'}</span>
    </div>
  </article>`;
}

/* ---------- grammar clinic ---------- */

function renderGrammar(view) {
  const featured = getFeaturedGrammar();
  const mastered = state.mastered.length;
  const query = ui.grammarQuery.trim().toLowerCase();
  const items = DATA.grammar.filter((g) => {
    if (ui.grammarCat !== 'all' && g.cat !== ui.grammarCat) return false;
    if (!query) return true;
    return grammarSearchText(g).includes(query);
  });

  const chips = DATA.grammarCats.map((cat) => {
    const count = cat.id === 'all' ? DATA.grammar.length : DATA.grammar.filter((g) => g.cat === cat.id).length;
    return `<button class="filter ${ui.grammarCat === cat.id ? 'active' : ''}" data-grammar-cat="${cat.id}">${cat.label} <span style="opacity:.55">${count}</span></button>`;
  }).join('');

  view.innerHTML = `
    <div class="page-head">
      <div>
        <span class="jp">ぶんぽうのきゅうきゅうしつ</span>
        <h1>文法急救室</h1>
        <p>${DATA.grammar.length} 個 B2–C1 最常出現的進階錯誤，先改最關鍵的那一句。每張卡都有白話解說、例句與 30 秒小測驗。</p>
      </div>
      <span class="sticker">已攻克 ${mastered} / ${DATA.grammar.length}</span>
    </div>

    <div class="card featured-mistake">
      <span class="tape"></span>
      <div class="featured-grid">
        <div>
          <span class="sticker">TODAY'S FIX · 今日錯誤</span>
          <p class="feat-wrong"><span>✗</span><span>${esc(featured.wrong)}</span></p>
          <p class="feat-right"><span>✓</span><span>${esc(featured.right)}</span></p>
          <p class="why">${esc(featured.why)}</p>
          <div class="mistake-actions" style="margin-top:12px">
            <button class="btn btn-sm" data-say="${attr(featured.right)}">🔊 聽正確句</button>
            <button class="btn btn-sm btn-ghost" data-jump-grammar="${featured.id}">看完整解說 →</button>
          </div>
        </div>
        <div class="featured-side" style="text-align:center;min-width:100px">
          <div style="font-family:var(--font-display);font-size:42px;line-height:1;color:var(--pink-deep)">×1</div>
          <p style="font-size:10px;color:var(--muted);margin:4px 0 0;line-height:1.6">每天只改一句<br>比較記得住</p>
        </div>
      </div>
    </div>

    <div class="grammar-toolbar">
      <label class="search">
        <span>🔍</span>
        <input id="grammarSearch" type="search" placeholder="搜尋錯誤、單字或文法…" value="${attr(ui.grammarQuery)}" aria-label="搜尋文法">
      </label>
      <span class="tag" id="grammarCount">顯示 ${items.length} / ${DATA.grammar.length}</span>
    </div>
    <div class="filters" style="margin-top:0">${chips}</div>

    <div class="grammar-list" id="grammarList">
      ${items.map(grammarCard).join('')}
    </div>
    <div id="grammarEmpty" class="card" style="display:${items.length ? 'none' : 'block'};text-align:center;color:var(--muted);font-size:12px;margin-top:12px">
      找不到符合的錯誤，換個關鍵字試試看。
    </div>
  `;

  const search = $('#grammarSearch', view);
  if (search) {
    search.addEventListener('input', (event) => {
      ui.grammarQuery = event.target.value;
      applyGrammarFilter();
    });
  }

  if (ui.grammarOpen) {
    const card = view.querySelector(`.g-card[data-gid="${ui.grammarOpen}"]`);
    if (card) setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
  }
}

function grammarSearchText(g) {
  return [g.wrong, g.right, g.tag, g.why, g.tip, ...g.examples.map((e) => `${e.en} ${e.zh}`)]
    .join(' ')
    .toLowerCase();
}

function grammarCard(g) {
  const open = ui.grammarOpen === g.id;
  const mastered = state.mastered.includes(g.id);
  const cat = DATA.grammarCats.find((c) => c.id === g.cat);
  const answered = state.quiz[g.id];
  const search = grammarSearchText(g);
  const options = g.quiz.options.map((option, index) => {
    let cls = '';
    let mark = '';
    if (answered) {
      if (index === g.quiz.answer) {
        cls = 'correct';
        mark = '✓';
      } else if (answered.picked === index && !answered.correct) {
        cls = 'wrong';
        mark = '✕';
      }
    }
    return `<button class="quiz-opt ${cls}" data-quiz-opt="${index}">
      <span class="mark">${mark}</span><span>${esc(option)}</span>
    </button>`;
  }).join('');
  const feedback = answered
    ? (answered.correct ? '答對了！' : `正確答案是「${g.quiz.options[g.quiz.answer]}」。`) + g.quiz.why
    : '';
  const examples = g.examples.map((e) => `<div class="ex">
    <button class="mini-play" data-say="${attr(e.en)}" aria-label="播放例句">▶</button>
    <div><p>${esc(e.en)}</p><span>${esc(e.zh)}</span></div>
  </div>`).join('');

  return `<article class="g-card ${mastered ? 'mastered' : ''} ${open ? 'open' : ''}" data-gid="${g.id}" data-search="${attr(search)}">
    <div class="g-head" data-g-toggle role="button" tabindex="0" aria-expanded="${open}">
      <span class="g-tag">${esc(cat ? cat.label : '')}</span>
      <div class="g-sents">
        <p class="g-wrong">✗ ${esc(g.wrong)}</p>
        <p class="g-right">✓ ${esc(g.right)}</p>
      </div>
      ${mastered ? '<span class="mastered-badge">已攻克</span>' : ''}
      <span class="g-chev">⌄</span>
    </div>
    <div class="g-body">
      <div class="g-why">
        <h4>為什麼會錯？</h4>
        <p>${esc(g.why)}</p>
      </div>
      <div class="g-tip">💡 ${esc(g.tip)}</div>
      <div class="g-examples">
        <h4>換句話用</h4>
        ${examples}
      </div>
      <div class="quiz">
        <h4>30 秒小測驗</h4>
        <p class="q">${esc(g.quiz.q)}</p>
        <div class="quiz-opts">${options}</div>
        <p class="quiz-feedback">${esc(feedback)}</p>
      </div>
      <div class="g-actions">
        <button class="btn btn-sm" data-say="${attr(g.right)}">🔊 聽正確句</button>
        <button class="btn btn-sm ${mastered ? 'btn-ghost' : 'btn-mint'}" data-master="${g.id}">
          ${mastered ? '取消標記' : '我學會了 +10 XP'}
        </button>
      </div>
    </div>
  </article>`;
}

function applyGrammarFilter() {
  const view = $('#view');
  if (!view) return;
  const query = ui.grammarQuery.trim().toLowerCase();
  let visible = 0;
  $$('.g-card', view).forEach((card) => {
    const hit = !query || (card.dataset.search || '').includes(query);
    card.style.display = hit ? '' : 'none';
    if (hit) visible += 1;
  });
  const count = $('#grammarCount', view);
  if (count) count.textContent = `顯示 ${visible} / ${DATA.grammar.length}`;
  const empty = $('#grammarEmpty', view);
  if (empty) empty.style.display = visible ? 'none' : 'block';
}

function toggleGrammarCard(card) {
  if (!card) return;
  const willOpen = !card.classList.contains('open');
  $$('.g-card.open').forEach((c) => {
    c.classList.remove('open');
    const head = $('.g-head', c);
    if (head) head.setAttribute('aria-expanded', 'false');
  });
  if (willOpen) {
    card.classList.add('open');
    const head = $('.g-head', card);
    if (head) head.setAttribute('aria-expanded', 'true');
    ui.grammarOpen = card.dataset.gid;
  } else {
    ui.grammarOpen = null;
  }
}

function openGrammarCard(id) {
  const card = $(`.g-card[data-gid="${id}"]`);
  if (!card) return;
  $$('.g-card.open').forEach((c) => c.classList.remove('open'));
  card.classList.add('open');
  const head = $('.g-head', card);
  if (head) head.setAttribute('aria-expanded', 'true');
  ui.grammarOpen = id;
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function answerQuiz(id, picked, button) {
  const g = getGrammar(id);
  if (!g || !button) return;
  const previous = state.quiz[id];
  if (previous && previous.correct) return;
  const correct = picked === g.quiz.answer;
  state.quiz[id] = { picked, correct };
  const card = button.closest('.g-card');
  if (!card) return;
  $$('.quiz-opt', card).forEach((opt, index) => {
    opt.classList.remove('correct', 'wrong');
    const mark = $('.mark', opt);
    if (index === g.quiz.answer) {
      opt.classList.add('correct');
      if (mark) mark.textContent = '✓';
    } else if (index === picked && !correct) {
      opt.classList.add('wrong');
      if (mark) mark.textContent = '✕';
    } else if (mark) {
      mark.textContent = '';
    }
  });
  const feedback = $('.quiz-feedback', card);
  if (feedback) {
    feedback.textContent = correct
      ? `答對了！+5 XP。${g.quiz.why}`
      : `再想想，正確答案是「${g.quiz.options[g.quiz.answer]}」。${g.quiz.why}`;
  }
  if (correct && !(previous && previous.correct)) {
    record('quiz', 5);
    renderChrome();
    toast('答對了！+5 XP ✨');
  } else {
    save();
  }
}

function toggleMastered(id) {
  const index = state.mastered.indexOf(id);
  if (index >= 0) {
    state.mastered.splice(index, 1);
    save();
    toast('已取消標記，隨時可以再回來複習');
  } else {
    state.mastered.push(id);
    if (!state.awardedGrammar.includes(id)) {
      state.awardedGrammar.push(id);
      record('grammar', 10);
      toast('文法 +1，+10 XP 🌟');
    } else {
      save();
      toast('已標記為學會，隨時可以回來複習');
    }
  }
  render();
}

/* ---------- voice lab ---------- */

function currentVoiceDay() {
  return getLesson(ui.voiceDay || ui.day || getRecommendedDay()) || DATA.lessons[0];
}

function currentVoiceSentence() {
  const day = currentVoiceDay();
  const index = Math.min(Math.max(ui.voiceIndex, 0), day.sentences.length - 1);
  return day.sentences[index];
}

function renderVoice(view) {
  const day = currentVoiceDay();
  if (!ui.voiceDay) ui.voiceDay = day.id;
  if (ui.voiceIndex >= day.sentences.length) ui.voiceIndex = 0;
  const index = ui.voiceIndex;
  const sentence = day.sentences[index];
  const cat = getCategory(day.cat);
  const practiced = day.sentences.map((_, i) => ui.practiced.has(`${day.id}-${i}`));
  const practicedCount = practiced.filter(Boolean).length;
  const resultKey = `${day.id}-${index}`;
  const result = ui.lastResult && ui.lastResult.key === resultKey ? ui.lastResult : null;
  const srSupported = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  const options = DATA.lessons.map((l) =>
    `<option value="${l.id}" ${l.id === day.id ? 'selected' : ''}>Day ${pad2(l.id)} · ${esc(l.subtitle)}</option>`
  ).join('');

  const list = day.sentences.map((s, i) => `<button class="vs-btn ${i === index ? 'active' : ''}" data-voice-i="${i}">
    <span class="vs-num">${i + 1}</span>
    <span>${esc(s.en)}</span>
    ${practiced[i] ? '<span class="vs-check">✓</span>' : ''}
  </button>`).join('');

  const bars = Array.from({ length: 17 }, (_, i) => {
    const height = 6 + Math.round(Math.abs(Math.sin(i * 1.37)) * 22);
    return `<i style="height:${height}px;animation-delay:${(i * 0.055).toFixed(2)}s"></i>`;
  }).join('');

  view.innerHTML = `
    <div class="page-head">
      <div>
        <span class="jp">こえのラボ</span>
        <h1>語音實驗室</h1>
        <p>先聽一次，再換你唸。系統會比對你說的單字，給一個分數；重點是開口，不是滿分。</p>
      </div>
      <span class="sticker">🎧 跟讀模式</span>
    </div>

    <div class="voice-layout">
      <aside class="card voice-side">
        <label class="field-label" for="voiceDaySelect">選擇課程</label>
        <select id="voiceDaySelect">${options}</select>

        <div class="voice-sent-list">${list}</div>

        <div class="voice-settings">
          <div>
            <span class="field-label">口音</span>
            <select id="accentSelect" aria-label="口音">
              <option value="en-US" ${state.settings.accent === 'en-US' ? 'selected' : ''}>美式 en-US</option>
              <option value="en-GB" ${state.settings.accent === 'en-GB' ? 'selected' : ''}>英式 en-GB</option>
            </select>
          </div>
          <div>
            <span class="field-label">語速</span>
            <select id="rateSelect" aria-label="語速">
              <option value="0.7" ${Number(state.settings.rate) === 0.7 ? 'selected' : ''}>慢 0.7×</option>
              <option value="0.9" ${Number(state.settings.rate) === 0.9 ? 'selected' : ''}>中 0.9×</option>
              <option value="1" ${Number(state.settings.rate) === 1 ? 'selected' : ''}>正常 1.0×</option>
            </select>
          </div>
        </div>

        <button class="btn btn-sm btn-ghost" data-goto="plan">換一天課程</button>
      </aside>

      <section class="card voice-main">
        <div class="voice-top">
          <span class="sticker">SHADOWING</span>
          <span class="voice-count">本日 ${practicedCount} / ${day.sentences.length}</span>
        </div>
        <p class="voice-label">現在唸這句 · DAY ${pad2(day.id)} ${esc(cat.label)}</p>
        <h2 class="voice-target ${sentence.en.length > 90 ? 'long' : ''}">${esc(sentence.en)}</h2>
        <p class="voice-zh">${esc(sentence.zh)}</p>
        <p class="voice-tip">💡 ${esc(sentence.tip)}</p>

        <div class="wave" id="wave">${bars}</div>

        <div class="voice-controls">
          <button class="btn" data-say-voice="normal">🔊 聽一次</button>
          <button class="btn" data-say-voice="slow">🐢 慢速</button>
          <div class="mic-wrap">
            <button class="mic" id="micBtn" data-mic aria-label="開始錄音" aria-pressed="false">${MIC_SVG}</button>
            <small>換我唸</small>
          </div>
          <button class="btn" data-next-sentence>下一句 →</button>
        </div>

        <div class="voice-result" id="voiceResult">
          ${result ? voiceResultHTML(result) : emptyResultHTML(srSupported)}
        </div>
        <div class="live" id="liveTranscript" aria-live="polite"></div>
      </section>
    </div>

    <div class="pron-tips">
      ${DATA.pronTips.map((tip) => `<div class="pron-tip">
        <span class="ico">${tip.icon}</span>
        <b>${esc(tip.title)}</b>
        <p>${esc(tip.text)}</p>
      </div>`).join('')}
    </div>
  `;

  const daySelect = $('#voiceDaySelect', view);
  if (daySelect) {
    daySelect.addEventListener('change', (event) => {
      ui.voiceDay = Number(event.target.value);
      ui.voiceIndex = 0;
      ui.lastResult = null;
      render();
    });
  }
  const accent = $('#accentSelect', view);
  if (accent) {
    accent.addEventListener('change', (event) => {
      state.settings.accent = event.target.value;
      save();
      toast(`已切換為${event.target.value === 'en-GB' ? '英式' : '美式'}發音`);
    });
  }
  const rate = $('#rateSelect', view);
  if (rate) {
    rate.addEventListener('change', (event) => {
      state.settings.rate = Number(event.target.value);
      save();
      toast('語速已更新，按「聽一次」試試');
    });
  }
}

function emptyResultHTML(supported) {
  return `<div class="result-empty">${supported
    ? '按下麥克風，自然唸出上面的句子。系統會比對你說的單字，給一個參考分數。'
    : '此瀏覽器不支援語音辨識。建議用 Chrome 或 Edge；也可以先用「聽一次 → 慢速」做跟讀練習。'
  }</div>`;
}

function voiceResultHTML(result) {
  const msg = scoreMessage(result.score);
  const chips = result.words.map((word, i) =>
    `<span class="wchip ${result.matched[i] ? '' : 'miss'}">${esc(word)}</span>`
  ).join('');
  return `<div class="score-row">
      <div class="score-ring" style="--p:${result.score}">
        <div class="sr-in"><b>${result.score}</b><small>SCORE</small></div>
      </div>
      <div class="score-copy">
        <h3>${msg.title}</h3>
        <p>${msg.text}</p>
      </div>
    </div>
    <div class="word-chips">${chips}</div>
    <p class="transcript">你說的是：${esc(result.transcript || '—')}</p>
    <div style="display:flex;gap:7px;justify-content:center;margin-top:11px;flex-wrap:wrap">
      <button class="btn btn-sm" data-mic>再試一次</button>
      <button class="btn btn-sm btn-ghost" data-next-sentence>下一句 →</button>
    </div>`;
}

function scoreMessage(score) {
  if (score >= 90) return { title: '太自然了！', text: '單字與語調都很到位，換下一句吧。' };
  if (score >= 75) return { title: '很接近了！', text: '注意標成粉紅色的字，再唸一次會更順。' };
  if (score >= 55) return { title: '聽得懂，再順一點', text: '先按「慢速」聽一次，跟著重音與停頓。' };
  return { title: '先別急，慢慢來', text: '小聲跟著唸一次，再按麥克風；一次只練一句。' };
}

/* ---------- speech recognition ---------- */

function toggleRecording() {
  if (ui.recording) {
    try { if (ui.recognition) ui.recognition.stop(); } catch (err) { /* noop */ }
    return;
  }
  startRecognition();
}

function startRecognition() {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Ctor) {
    toast('此瀏覽器不支援語音辨識，請用 Chrome 或 Edge');
    return;
  }
  const sentence = currentVoiceSentence();
  if (!sentence) return;
  stopRecognition(true);

  const rec = new Ctor();
  rec.lang = state.settings.accent;
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;
  ui.recognition = rec;
  ui.recording = true;
  ui.ignoreRecognition = false;
  const token = {};
  ui.recToken = token;

  let finalText = '';
  let hadError = false;
  const live = $('#liveTranscript');
  updateMicUI(true);
  if (live) live.textContent = '正在聽… 請自然唸出句子';

  rec.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result.isFinal) finalText += `${result[0].transcript} `;
      else interim += `${result[0].transcript} `;
    }
    if (live) live.textContent = (finalText + interim).trim() || '正在聽…';
  };

  rec.onerror = (event) => {
    hadError = true;
    ui.recording = false;
    updateMicUI(false);
    if (live) live.textContent = '';
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      toast('請允許麥克風權限，再試一次');
    } else if (event.error === 'no-speech') {
      toast('沒有聽到聲音，靠近麥克風再試一次');
    } else if (event.error === 'audio-capture') {
      toast('找不到麥克風，請確認裝置');
    } else if (event.error === 'network') {
      toast('語音辨識需要網路，請檢查連線');
    } else {
      toast('語音辨識中斷，再試一次');
    }
  };

  rec.onend = () => {
    ui.recording = false;
    ui.recognition = null;
    updateMicUI(false);
    if (ui.ignoreRecognition || hadError || ui.recToken !== token) return;
    ui.recToken = null;
    const said = finalText.trim();
    if (!said) {
      if (live) live.textContent = '';
      toast('沒有聽清楚，再試一次');
      return;
    }
    handleSpeechResult(sentence.en, said);
  };

  try {
    rec.start();
  } catch (err) {
    ui.recording = false;
    ui.recognition = null;
    updateMicUI(false);
    toast('麥克風啟動失敗，請確認瀏覽器權限');
  }
}

function stopRecognition(abort) {
  if (ui.recognition) {
    ui.ignoreRecognition = true;
    ui.recToken = null;
    try {
      if (abort) ui.recognition.abort();
      else ui.recognition.stop();
    } catch (err) { /* noop */ }
    ui.recognition = null;
  }
  ui.recording = false;
  updateMicUI(false);
}

function updateMicUI(on) {
  const mic = $('#micBtn');
  if (mic) {
    mic.classList.toggle('rec', on);
    mic.setAttribute('aria-pressed', String(on));
    mic.setAttribute('aria-label', on ? '停止錄音' : '開始錄音');
    mic.innerHTML = on ? STOP_SVG : MIC_SVG;
  }
  const wave = $('#wave');
  if (wave) wave.classList.toggle('on', on);
}

function handleSpeechResult(target, transcript) {
  const day = currentVoiceDay();
  const index = ui.voiceIndex;
  const key = `${day.id}-${index}`;
  const scored = scoreSentence(target, transcript);
  ui.lastResult = {
    key,
    score: scored.score,
    words: scored.words,
    matched: scored.matched,
    transcript,
    target
  };
  ui.practiced.add(key);
  state.voiceAttempts = (state.voiceAttempts || 0) + 1;
  state.bestScore = Math.max(state.bestScore || 0, scored.score);
  const xp = practiceXp();
  if (xp) record('voice', xp);
  else save();
  render();
  if (scored.score >= 85) {
    confetti();
    toast(`發音 ${scored.score} 分，太棒了！${xp ? `+${xp} XP` : ''}`);
  } else {
    toast(`完成一次練習${xp ? `，+${xp} XP` : ''}${scored.score >= 70 ? ' 👏' : '，再試一次會更好'}`);
  }
}

/* ---------- scoring ---------- */

const CONTRACTIONS = {
  "i'm": 'i am', "i've": 'i have', "i'll": 'i will', "i'd": 'i would',
  "you're": 'you are', "you've": 'you have', "you'll": 'you will', "you'd": 'you would',
  "we're": 'we are', "we've": 'we have', "we'll": 'we will', "we'd": 'we would',
  "they're": 'they are', "they've": 'they have', "they'll": 'they will', "they'd": 'they would',
  "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is',
  "there's": 'there is', "here's": 'here is', "what's": 'what is', "let's": 'let us',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not',
  "cannot": 'can not', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not',
  "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "hasn't": 'has not', "haven't": 'have not', "hadn't": 'had not'
};

function normalizeWords(text) {
  return String(text)
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/[^a-z0-9' ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((word) => (CONTRACTIONS[word] ? CONTRACTIONS[word].split(' ') : [word]));
}

function editDistance(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp = Array.from({ length: rows }, () => new Array(cols).fill(0));
  for (let i = 0; i < rows; i += 1) dp[i][0] = i;
  for (let j = 0; j < cols; j += 1) dp[0][j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[a.length][b.length];
}

function sameWord(a, b) {
  if (a === b) return true;
  const min = Math.min(a.length, b.length);
  if (min >= 5 && Math.abs(a.length - b.length) <= 1 && editDistance(a, b) <= 1) return true;
  return false;
}

function scoreSentence(target, transcript) {
  const words = normalizeWords(target);
  const said = normalizeWords(transcript);
  const n = words.length;
  const m = said.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      dp[i][j] = sameWord(words[i - 1], said[j - 1])
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  const matched = new Array(n).fill(false);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (sameWord(words[i - 1], said[j - 1]) && dp[i][j] === dp[i - 1][j - 1] + 1) {
      matched[i - 1] = true;
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }
  const score = n ? Math.min(100, Math.round((dp[n][m] / n) * 100)) : 0;
  return { score, words, matched };
}

/* ---------- 60 second timer ---------- */

function clearTimer() {
  if (ui.timerId) {
    clearInterval(ui.timerId);
    ui.timerId = null;
  }
  ui.timerLeft = 60;
}

function updateTimerUI() {
  const ring = $('#timerRing');
  const number = $('#timerNum');
  if (!ring || !number) return;
  const pct = Math.max(0, Math.min(100, (ui.timerLeft / 60) * 100));
  ring.style.setProperty('--p', pct);
  number.textContent = String(ui.timerLeft);
}

function startTimer(button) {
  if (ui.timerId) {
    clearInterval(ui.timerId);
    ui.timerId = null;
    button.textContent = '繼續';
    return;
  }
  if (ui.timerLeft <= 0) ui.timerLeft = 60;
  button.textContent = '暫停';
  updateTimerUI();
  ui.timerId = setInterval(() => {
    ui.timerLeft -= 1;
    updateTimerUI();
    if (ui.timerLeft <= 0) {
      clearInterval(ui.timerId);
      ui.timerId = null;
      button.textContent = '完成了！';
      button.disabled = true;
      const xp = practiceXp();
      if (xp) record('timer', xp);
      else save();
      renderChrome();
      confetti();
      toast(`60 秒完成${xp ? `，+${xp} XP` : ''} 🎉`);
    }
  }, 1000);
}

/* ---------- progress ---------- */

function renderProgress(view) {
  const streak = getStreak();
  const done = state.completedDays.length;
  const total = DATA.lessons.length;
  const mastered = state.mastered.length;
  const totalGrammar = DATA.grammar.length;
  const voiceAttempts = state.voiceAttempts || 0;
  const bestScore = state.bestScore || 0;
  const businessDone = DATA.lessons.filter((l) => l.cat === 'business' && isDayDone(l.id)).length;
  const activityDates = new Set(state.activity.map((a) => a.date));

  const heatDays = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    heatDays.push(d);
  }
  const heatHTML = heatDays.map((d) => {
    const key = dateKey(d);
    const has = activityDates.has(key);
    const today = key === dateKey();
    return `<div class="heat-cell ${has ? 'has' : ''} ${today ? 'today' : ''}" title="${key}${has ? ' 有練習' : ''}">
      <b>${d.getDate()}</b><span>${['日', '一', '二', '三', '四', '五', '六'][d.getDay()]}</span>
    </div>`;
  }).join('');

  const barDays = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    barDays.push({ date: d, xp: xpOn(dateKey(d)) });
  }
  const maxXp = Math.max(10, ...barDays.map((b) => b.xp));
  const barsHTML = barDays.map((b) => {
    const isToday = dateKey(b.date) === dateKey();
    const height = Math.max(4, Math.round((b.xp / maxXp) * 82));
    return `<div class="bar-col ${isToday ? 'today' : ''}">
      <span class="v">${b.xp || ''}</span>
      <div class="b" style="height:${height}%"></div>
      <span class="d">${b.date.getMonth() + 1}/${b.date.getDate()}</span>
    </div>`;
  }).join('');
  const weekXp = barDays.reduce((sum, b) => sum + b.xp, 0);

  const badges = [
    { icon: '🌱', title: '第一次開口', desc: '完成 1 次口說', got: voiceAttempts >= 1 },
    { icon: '🔥', title: '連續 3 天', desc: '保持 3 天節奏', got: streak >= 3 },
    { icon: '🏆', title: '連續 7 天', desc: '一週不放棄', got: streak >= 7 },
    { icon: '📚', title: '完成 5 天', desc: '5 個主題達標', got: done >= 5 },
    { icon: '🧠', title: '文法 5 句', desc: '攻克 5 個錯誤', got: mastered >= 5 },
    { icon: '💼', title: '商務達人', desc: '完成 4 個商務日', got: businessDone >= 4 },
    { icon: '🎯', title: '高分口說', desc: '單句拿到 90 分', got: bestScore >= 90 },
    { icon: '🚀', title: '14 天完賽', desc: '完成全部課程', got: done >= total }
  ];

  view.innerHTML = `
    <div class="page-head">
      <div>
        <span class="jp">わたしのきろく</span>
        <h1>我的進度</h1>
        <p>不是追求完美，是讓「今天也開口了」變成一種習慣。資料只存在這個瀏覽器。</p>
      </div>
      <span class="sticker">本週 +${weekXp} XP</span>
    </div>

    <div class="stat-grid">
      <div class="stat-card">
        <span class="ico pink">🔥</span>
        <b>${streak}<small> 天</small></b>
        <span>連續練習</span>
      </div>
      <div class="stat-card">
        <span class="ico mint">📚</span>
        <b>${done}<small> / ${total}</small></b>
        <span>完成課程</span>
      </div>
      <div class="stat-card">
        <span class="ico sky">🧠</span>
        <b>${mastered}<small> / ${totalGrammar}</small></b>
        <span>攻克文法</span>
      </div>
      <div class="stat-card">
        <span class="ico yellow">🎙</span>
        <b>${voiceAttempts}<small> 次</small></b>
        <span>口說練習</span>
      </div>
      <div class="stat-card">
        <span class="ico lav">✨</span>
        <b>${state.xp}<small> XP</small></b>
        <span>累積經驗值</span>
      </div>
    </div>

    <div class="progress-grid">
      <div class="card">
        <h3>連續 ${streak} 天</h3>
        <p class="sub">${streak ? '保持這個節奏，明天再 1 分鐘。' : '今天開始，先完成 1 分鐘就好。'}</p>
        <div class="heat">${heatHTML}</div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:9px;color:var(--muted)">
          <span>14 天前</span><span>今天</span>
        </div>
      </div>
      <div class="card">
        <h3>最近 7 天 XP</h3>
        <p class="sub">長條越高，代表那天練得越多。</p>
        <div class="bars">${barsHTML}</div>
        <div class="bar-foot">
          <span>本週合計 <b>${weekXp}</b> XP</span>
          <span>平均 ${Math.round(weekXp / 7)} XP / 天</span>
        </div>
      </div>
    </div>

    <div class="sec-head">
      <h2><span class="emoji">🏅</span>小徽章</h2>
      <span class="jp">バッジ</span>
      <span class="rule"></span>
    </div>
    <div class="card" style="padding:17px">
      <div class="badge-grid">
        ${badges.map((b) => `<div class="badge-item ${b.got ? 'got' : ''}">
          <span class="bi">${b.icon}</span>
          <b>${b.title}</b>
          <span>${b.desc}</span>
        </div>`).join('')}
      </div>
    </div>

    <div class="sec-head">
      <h2><span class="emoji">⚙️</span>設定</h2>
      <span class="jp">せってい</span>
      <span class="rule"></span>
    </div>
    <div class="card">
      <div class="settings-list">
        <div class="setting-row">
          <div><div class="label">語音播放</div><div class="hint">關閉後，所有播放鍵都會靜音</div></div>
          <button class="switch ${state.settings.muted ? '' : 'on'}" data-toggle-mute aria-label="切換語音播放" aria-pressed="${!state.settings.muted}"></button>
        </div>
        <div class="setting-row">
          <div><div class="label">口音</div><div class="hint">預設美式，可切換英式</div></div>
          <select id="progressAccent" aria-label="口音">
            <option value="en-US" ${state.settings.accent === 'en-US' ? 'selected' : ''}>美式 en-US</option>
            <option value="en-GB" ${state.settings.accent === 'en-GB' ? 'selected' : ''}>英式 en-GB</option>
          </select>
        </div>
        <div class="setting-row">
          <div><div class="label">預設語速</div><div class="hint">跟讀與播放時使用</div></div>
          <select id="progressRate" aria-label="預設語速">
            <option value="0.7" ${Number(state.settings.rate) === 0.7 ? 'selected' : ''}>慢 0.7×</option>
            <option value="0.9" ${Number(state.settings.rate) === 0.9 ? 'selected' : ''}>中 0.9×</option>
            <option value="1" ${Number(state.settings.rate) === 1 ? 'selected' : ''}>正常 1.0×</option>
          </select>
        </div>
        <div class="setting-row">
          <div><div class="label">學習紀錄</div><div class="hint">只存在這個瀏覽器，不會上傳</div></div>
          <button class="btn btn-sm" data-export>下載 JSON</button>
        </div>
        <div class="setting-row">
          <div><div class="label">重新開始</div><div class="hint">清除連續天數、XP 與完成紀錄</div></div>
          <button class="btn btn-sm danger-btn" data-reset-progress>清除紀錄</button>
        </div>
      </div>
    </div>
  `;

  const accent = $('#progressAccent', view);
  if (accent) {
    accent.addEventListener('change', (event) => {
      state.settings.accent = event.target.value;
      save();
      toast('口音設定已更新');
    });
  }
  const rate = $('#progressRate', view);
  if (rate) {
    rate.addEventListener('change', (event) => {
      state.settings.rate = Number(event.target.value);
      save();
      toast('語速設定已更新');
    });
  }
}

/* ---------- actions ---------- */

function completeDay(id) {
  const number = Number(id);
  if (isDayDone(number)) return;
  state.completedDays.push(number);
  record('lesson', 20);
  ui.voiceDay = null;
  confetti();
  toast(`Day ${pad2(number)} 完成！+20 XP 🌟`);
  render();
  if (allDaysDone()) {
    setTimeout(() => toast('14 天全部完成！你已經建立開口習慣 🎓'), 1500);
  }
}

function nextSentence() {
  const day = currentVoiceDay();
  ui.voiceIndex = (ui.voiceIndex + 1) % day.sentences.length;
  ui.lastResult = null;
  render();
}

function exportProgress() {
  const payload = { exportedAt: new Date().toISOString(), version: 1, ...state };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'daily-one-minute-progress.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast('已下載學習紀錄 📥');
}

function resetProgress() {
  const ok = window.confirm('確定要清除所有學習紀錄嗎？連續天數、XP 與已完成的課程都會歸零。');
  if (!ok) return;
  try { localStorage.removeItem(LS_KEY); } catch (err) { /* noop */ }
  state = defaultState();
  save();
  ui.day = null;
  ui.voiceDay = null;
  ui.voiceIndex = 0;
  ui.lastResult = null;
  ui.practiced.clear();
  ui.grammarOpen = null;
  ui.grammarCat = 'all';
  ui.grammarQuery = '';
  ui.planFilter = 'all';
  location.hash = 'today';
  render();
  toast('已重新開始，今天就是 Day 1 🌱');
}

/* ---------- events ---------- */

function onClick(event) {
  const target = event.target.closest ? event.target : event.target.parentElement;
  if (!target) return;

  const say = target.closest('[data-say]');
  if (say) {
    speak(say.getAttribute('data-say'));
    return;
  }
  const slow = target.closest('[data-say-slow]');
  if (slow) {
    speak(slow.getAttribute('data-say-slow'), 0.62);
    return;
  }
  const sayVoice = target.closest('[data-say-voice]');
  if (sayVoice) {
    const sentence = currentVoiceSentence();
    if (sentence) speak(sentence.en, sayVoice.getAttribute('data-say-voice') === 'slow' ? 0.62 : undefined);
    return;
  }
  const mic = target.closest('[data-mic]');
  if (mic) {
    toggleRecording();
    return;
  }
  const next = target.closest('[data-next-sentence]');
  if (next) {
    nextSentence();
    return;
  }
  const voiceItem = target.closest('[data-voice-i]');
  if (voiceItem) {
    ui.voiceIndex = Number(voiceItem.getAttribute('data-voice-i'));
    ui.lastResult = null;
    render();
    return;
  }
  const gotoVoice = target.closest('[data-goto-voice]');
  if (gotoVoice) {
    ui.voiceDay = Number(gotoVoice.getAttribute('data-goto-voice'));
    const index = gotoVoice.getAttribute('data-voice-index');
    ui.voiceIndex = index !== null ? Number(index) : 0;
    ui.lastResult = null;
    if (currentRoute() === 'voice') render();
    else location.hash = 'voice';
    return;
  }
  const gotoGrammar = target.closest('[data-goto-grammar]');
  if (gotoGrammar) {
    ui.grammarOpen = gotoGrammar.getAttribute('data-goto-grammar');
    ui.grammarCat = 'all';
    ui.grammarQuery = '';
    if (currentRoute() === 'grammar') render();
    else location.hash = 'grammar';
    return;
  }
  const jumpGrammar = target.closest('[data-jump-grammar]');
  if (jumpGrammar) {
    openGrammarCard(jumpGrammar.getAttribute('data-jump-grammar'));
    return;
  }
  const complete = target.closest('[data-complete]');
  if (complete) {
    completeDay(complete.getAttribute('data-complete'));
    return;
  }
  const startDay = target.closest('[data-start-day]');
  if (startDay) {
    ui.day = Number(startDay.getAttribute('data-start-day'));
    ui.voiceDay = null;
    if (currentRoute() === 'today') render();
    else location.hash = 'today';
    return;
  }
  const startStage = target.closest('[data-start-stage]');
  if (startStage) {
    const stage = DATA.stages.find((s) => s.id === startStage.getAttribute('data-start-stage'));
    if (stage) {
      const nextDay = stage.days.find((d) => !isDayDone(d)) || stage.days[0];
      ui.day = nextDay;
      ui.voiceDay = null;
      if (currentRoute() === 'today') render();
      else location.hash = 'today';
    }
    return;
  }
  const resetDay = target.closest('[data-reset-day]');
  if (resetDay) {
    ui.day = null;
    ui.voiceDay = null;
    render();
    return;
  }
  const startNext = target.closest('[data-start-next]');
  if (startNext) {
    ui.day = getRecommendedDay();
    ui.voiceDay = null;
    if (currentRoute() === 'today') render();
    else location.hash = 'today';
    return;
  }
  const gToggle = target.closest('[data-g-toggle]');
  if (gToggle) {
    toggleGrammarCard(gToggle.closest('.g-card'));
    return;
  }
  const quiz = target.closest('[data-quiz-opt]');
  if (quiz) {
    const card = quiz.closest('.g-card');
    if (card) answerQuiz(card.dataset.gid, Number(quiz.getAttribute('data-quiz-opt')), quiz);
    return;
  }
  const master = target.closest('[data-master]');
  if (master) {
    toggleMastered(master.getAttribute('data-master'));
    return;
  }
  const planFilter = target.closest('[data-plan-filter]');
  if (planFilter) {
    ui.planFilter = planFilter.getAttribute('data-plan-filter');
    render();
    return;
  }
  const grammarCat = target.closest('[data-grammar-cat]');
  if (grammarCat) {
    ui.grammarCat = grammarCat.getAttribute('data-grammar-cat');
    ui.grammarOpen = null;
    render();
    return;
  }
  const timer = target.closest('[data-timer]');
  if (timer) {
    startTimer(timer);
    return;
  }
  const scroll = target.closest('[data-scroll]');
  if (scroll) {
    const el = document.getElementById(scroll.getAttribute('data-scroll'));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const mute = target.closest('[data-toggle-mute]');
  if (mute) {
    toggleMute();
    return;
  }
  const exportBtn = target.closest('[data-export]');
  if (exportBtn) {
    exportProgress();
    return;
  }
  const reset = target.closest('[data-reset-progress]');
  if (reset) {
    resetProgress();
    return;
  }
  const goto = target.closest('[data-goto]');
  if (goto) {
    location.hash = goto.getAttribute('data-goto');
  }
}

function onKey(event) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const target = event.target;
  if (target && (target.matches('[data-start-day]') || target.matches('[data-g-toggle]'))) {
    event.preventDefault();
    target.click();
  }
}

/* ---------- boot ---------- */

function init() {
  const art = $('#sideMascotArt');
  if (art) art.innerHTML = mascotSVG();
  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  loadVoices();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  if (!location.hash) {
    try { history.replaceState(null, '', `${location.pathname}#today`); } catch (err) { location.hash = 'today'; }
  }
  render();
  window.scrollTo(0, 0);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}




