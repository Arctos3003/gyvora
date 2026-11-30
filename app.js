/* GYVORA – App-Logik */
'use strict';
(() => {
const VERSION = '1.2.0';
const CFG = window.GYVORA_CONFIG || {};
const DEMO = !(CFG.supabaseUrl && CFG.supabaseAnonKey) || /[?&]demo\b/.test(location.search);
const EMBED = (() => { try { return window.top !== window.self } catch (e) { return true } })();

/* ===== Hilfen ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : 0 };
const fmt = (n, d = 1) => (+n || 0).toLocaleString('de-DE', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const arr = v => Array.isArray(v) ? v : [];
const low = s => String(s || '').trim().toLowerCase();
const uuid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16) });
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } }
};
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const DAY = 864e5;

/* ===== Icons ===== */
const IP = {
  dumbbell: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  chevup: '<path d="M6 15l6-6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  flame: '<path d="M12 3c.6 3.2 5 5.4 5 10.2A5 5 0 0 1 7 13.5c0-2 .9-3.4 2-4.4.2 1.8 1 2.9 2.2 3.2C11 9.3 10.6 6.2 12 3z"/>',
  bolt: '<path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>',
  share: '<path d="M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0V4zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 14v3M8.5 20.5h7M10 17h4v3.5h-4z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  logout: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  crew: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.6a3.3 3.3 0 0 1 0 6.6M18 14.8c1.8.7 3 2.4 3.5 5.2"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z"/>',
  plate: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v3M12 18v3"/>',
  wifi: '<path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0M12 19h.01"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IP[n] || ''}</svg>`;
const LOGO_D = 'M55.50 18.60L30.67 18.60Q27.27 18.60 25.66 21.59L11.98 47.01Q10.37 50.00 11.98 52.99L25.66 78.41Q27.27 81.40 30.67 81.40L66.33 81.40Q69.73 81.40 71.34 78.41L87.93 47.59Q89.54 44.60 86.14 44.60L55.50 44.60L55.50 55.40L68.06 55.40Q71.46 55.40 69.85 58.39L64.89 67.61Q63.27 70.60 59.87 70.60L37.13 70.60Q33.73 70.60 32.11 67.61L24.25 52.99Q22.63 50.00 24.25 47.01L32.11 32.39Q33.73 29.40 37.13 29.40L55.50 29.40Z';
const LOGO = (c = '', anim = false) => `<svg class="logo ${c}${anim ? ' anim' : ''}" viewBox="0 0 100 100" aria-hidden="true">${anim ? '<path class="ls" d="M55.5 24H30.5L16.5 50l14 26h36l14-26H55.5" pathLength="100"/>' : ''}<path class="lf" d="${LOGO_D}"/></svg>`;

/* ===== Übungen ===== */
const GROUPS = ['Brust', 'Rücken', 'Schultern', 'Arme', 'Beine', 'Bauch'];
const LIB = [
  ['Bankdrücken', 'Brust'], ['Schrägbankdrücken', 'Brust'], ['Kurzhantel-Bankdrücken', 'Brust'], ['Butterfly', 'Brust'], ['Kabelzug-Flys', 'Brust'], ['Dips', 'Brust'], ['Liegestütze', 'Brust'],
  ['Kreuzheben', 'Rücken'], ['Klimmzüge', 'Rücken'], ['Latzug', 'Rücken'], ['Rudern vorgebeugt', 'Rücken'], ['Kabelrudern', 'Rücken'], ['Kurzhantelrudern', 'Rücken'], ['T-Bar-Rudern', 'Rücken'], ['Hyperextensions', 'Rücken'],
  ['Schulterdrücken', 'Schultern'], ['Kurzhantel-Schulterdrücken', 'Schultern'], ['Seitheben', 'Schultern'], ['Face Pulls', 'Schultern'], ['Reverse Flys', 'Schultern'], ['Frontheben', 'Schultern'],
  ['Bizepscurls', 'Arme'], ['Hammercurls', 'Arme'], ['SZ-Curls', 'Arme'], ['Trizepsdrücken', 'Arme'], ['French Press', 'Arme'], ['Überkopf-Trizeps', 'Arme'],
  ['Kniebeuge', 'Beine'], ['Frontkniebeuge', 'Beine'], ['Beinpresse', 'Beine'], ['Rumänisches Kreuzheben', 'Beine'], ['Ausfallschritte', 'Beine'], ['Bulgarian Split Squats', 'Beine'], ['Beinstrecker', 'Beine'], ['Beinbeuger', 'Beine'], ['Hip Thrust', 'Beine'], ['Wadenheben', 'Beine'],
  ['Plank', 'Bauch'], ['Crunches', 'Bauch'], ['Beinheben hängend', 'Bauch'], ['Cable Crunch', 'Bauch'], ['Russian Twists', 'Bauch']
];
function groupOf(n) {
  const l = low(n), hit = LIB.find(x => low(x[0]) === l); if (hit) return hit[1];
  if (/bein|knie|squat|wade|hip|glute|ausfall|lunge|leg|po\b/.test(l)) return 'Beine';
  if (/curl|bizeps|trizeps|french|arm|skull/.test(l)) return 'Arme';
  if (/bank|brust|fly|butterfly|dips|liegest|chest|push/.test(l)) return 'Brust';
  if (/rudern|klimm|lat|kreuzheb|pull|row|rücken|deadlift/.test(l)) return 'Rücken';
  if (/schulter|seit|front|military|press|delt|shoulder/.test(l)) return 'Schultern';
  if (/bauch|crunch|plank|abs|sit/.test(l)) return 'Bauch';
  return 'Sonstige';
}
const X = (n, s, r) => ({ n, s: String(s), r: String(r), kg: '' });
const TPL = {
  ppl: { name: 'Push / Pull / Beine', note: '3 Tage, gern 2× pro Woche', days: [
    { name: 'Push', ex: [X('Bankdrücken', 4, '6-8'), X('Schulterdrücken', 3, '8-10'), X('Schrägbankdrücken', 3, '8-12'), X('Seitheben', 3, '12-15'), X('Trizepsdrücken', 3, '10-12')] },
    { name: 'Pull', ex: [X('Kreuzheben', 3, '5'), X('Klimmzüge', 4, '6-10'), X('Rudern vorgebeugt', 3, '8-10'), X('Face Pulls', 3, '12-15'), X('Bizepscurls', 3, '10-12')] },
    { name: 'Beine', ex: [X('Kniebeuge', 4, '6-8'), X('Rumänisches Kreuzheben', 3, '8-10'), X('Beinpresse', 3, '10-12'), X('Beinbeuger', 3, '10-12'), X('Wadenheben', 4, '12-15')] }] },
  ou: { name: 'Ober- / Unterkörper', note: '4 Tage pro Woche', days: [
    { name: 'Oberkörper A', ex: [X('Bankdrücken', 4, '6-8'), X('Rudern vorgebeugt', 4, '6-8'), X('Schulterdrücken', 3, '8-10'), X('Latzug', 3, '10-12'), X('Bizepscurls', 2, '10-12'), X('Trizepsdrücken', 2, '10-12')] },
    { name: 'Unterkörper A', ex: [X('Kniebeuge', 4, '5-7'), X('Rumänisches Kreuzheben', 3, '8-10'), X('Beinpresse', 3, '10-12'), X('Wadenheben', 4, '12-15'), X('Plank', 3, '45')] },
    { name: 'Oberkörper B', ex: [X('Schrägbankdrücken', 4, '8-10'), X('Klimmzüge', 4, '6-10'), X('Kurzhantel-Schulterdrücken', 3, '10-12'), X('Kabelrudern', 3, '10-12'), X('Seitheben', 3, '12-15'), X('Hammercurls', 2, '10-12')] },
    { name: 'Unterkörper B', ex: [X('Kreuzheben', 3, '4-6'), X('Bulgarian Split Squats', 3, '8-10'), X('Beinbeuger', 3, '10-12'), X('Hip Thrust', 3, '8-12'), X('Beinheben hängend', 3, '10-15')] }] },
  gk: { name: 'Ganzkörper A/B', note: '3× pro Woche, abwechselnd', days: [
    { name: 'Ganzkörper A', ex: [X('Kniebeuge', 3, '5'), X('Bankdrücken', 3, '5'), X('Rudern vorgebeugt', 3, '8'), X('Plank', 3, '45')] },
    { name: 'Ganzkörper B', ex: [X('Kreuzheben', 3, '5'), X('Schulterdrücken', 3, '6-8'), X('Klimmzüge', 3, '6-10'), X('Ausfallschritte', 3, '10')] }] }
};

/* ===== Einstellungen & Zustand ===== */
const P = Object.assign({ reps: true, prev: true, autoRest: true, restLen: 90, sound: true, wake: true, inc: 2.5, theme: 'dark' }, ls.get('gv-prefs', {}));
function applyTheme() {
  const r = document.documentElement;
  if (P.theme === 'system') r.removeAttribute('data-theme'); else r.dataset.theme = P.theme;
  document.body.classList.toggle('noreps', !P.reps);
  document.body.classList.toggle('noprev', !P.prev);
}
const saveP = () => { ls.set('gv-prefs', P); applyTheme() };

const S = {
  view: 'home', me: null, email: '', profile: null, crew: null, members: [], plans: [], workouts: [], kudos: [], bw: [],
  loaded: false, offline: false, fatal: '', edit: null, pick: null, sheet: null, arm: null, exSel: '', authMode: 'login',
  authMsg: '', afEmail: '', animate: true, lbMode: 'n', pq: '', pg: 'Alle', openH: new Set(), tmpColor: null,
  skipCrew: ls.get('gv-skipcrew', false)
};
let api = null, W = ls.get('gv-draft', null), pending = false, lastLoad = 0, subscribed = false;
const main = $('#main');

/* ===== Abgeleitete Daten ===== */
const ts = w => Date.parse(w.finished_at) || 0;
const outbox = () => ls.get('gv-outbox', []);
function WK() { const ob = outbox().filter(w => w.owner === S.me && !S.workouts.some(x => x.id === w.id)); return [...ob, ...S.workouts].sort((a, b) => ts(b) - ts(a)) }
const mine = () => WK().filter(w => w.owner === S.me);
const prof = id => S.members.find(p => p.id === id);
const PAL = ['#e8202e', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];
function colorOf(id) { const p = id === S.me ? S.profile : prof(id); if (p && /^#[0-9a-f]{6}$/i.test(p.color || '')) return p.color; let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PAL[h % PAL.length] }
const nameOf = id => id === S.me ? (S.profile?.name || 'Du') : (prof(id)?.name || 'Jemand');
const first = n => String(n || '').trim().split(/\s+/)[0] || '';
const av = (id, sz = 36, col) => `<span class="av" style="--c:${col || colorOf(id)};--s:${sz}px" aria-hidden="true">${esc((nameOf(id)[0] || '?').toUpperCase())}</span>`;
function weekStart(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime() }
const dayFmt = t => new Date(t).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
function ago(t) {
  const m = Math.round((Date.now() - t) / 60000); if (m < 1) return 'gerade eben'; if (m < 60) return `vor ${m} Min.`;
  const h = Math.round(m / 60); if (h < 24) return `vor ${h} Std.`;
  const d = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / DAY);
  if (d <= 1) return 'gestern'; if (d < 7) return `vor ${d} Tagen`; return dayFmt(t);
}
function streak(list) { const keys = new Set(list.map(w => weekStart(ts(w)))); const d = new Date(weekStart(Date.now())); if (!keys.has(d.getTime())) d.setDate(d.getDate() - 7); let n = 0; while (keys.has(weekStart(d.getTime()))) { n++; d.setDate(d.getDate() - 7) } return n }
const work = s => arr(s).filter(x => !x.w);
const e1 = (kg, r) => r <= 1 ? kg : kg * (1 + r / 30);
function bestOf(e) { let b = 0; for (const s of work(e && e.sets)) if (num(s.kg) > 0 && num(s.r) > 0) b = Math.max(b, e1(num(s.kg), num(s.r))); return b }
function bestIn(n, list) { let b = 0; for (const w of list) { const e = arr(w.exercises).find(x => low(x.n) === low(n)); if (e) b = Math.max(b, bestOf(e)) } return b }
function lastSets(n) { for (const w of mine()) { const e = arr(w.exercises).find(x => low(x.n) === low(n)); if (e && arr(e.sets).length) return arr(e.sets) } return null }
function range(t) { const m = String(t || '').match(/(\d+)\s*[-–]\s*(\d+)/); if (m) return [+m[1], +m[2]]; const n = parseInt(t, 10); return isFinite(n) ? [n, n] : [0, 0] }
function suggest(n, tr) {
  const l = lastSets(n); if (!l) return null;
  const ws = work(l).filter(s => num(s.kg) > 0); if (!ws.length) return null;
  const [lo, hi] = range(tr), kg = Math.max(...ws.map(s => num(s.kg))), rr = ws.filter(s => num(s.kg) === kg).map(s => num(s.r));
  if (hi && rr.every(r => r >= hi)) return { kg: Math.round((kg + P.inc) * 100) / 100, r: lo || hi, up: true };
  return { kg, r: hi ? Math.min(hi, Math.min(...rr) + 1) : Math.min(...rr), up: false };
}
const volOf = exs => arr(exs).reduce((a, e) => a + work(e.sets).reduce((b, s) => b + num(s.kg) * num(s.r), 0), 0);
const setsCount = exs => arr(exs).reduce((a, e) => a + work(e.sets).length, 0);
function sumEx(e) { const s = work(e.sets), mx = Math.max(0, ...s.map(x => num(x.kg))); return `${e.n}: ${s.length} ${s.length === 1 ? 'Satz' : 'Sätze'}${mx ? ', bis ' + fmt(mx) + ' kg' : ''}` }
const wTitle = w => w.day_name ? w.day_name + (w.plan_name ? ' · ' + w.plan_name : '') : 'Freies Training';
const liveVol = () => W ? W.ex.reduce((a, e) => a + e.sets.filter(s => s.done && !s.w).reduce((b, s) => b + num(s.kg) * num(s.r), 0), 0) : 0;

/* ===== UI-Hilfen ===== */
let tT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => el.classList.remove('on'), 3400) }
function armed(k) { if (S.arm === k) { S.arm = null; return true } S.arm = k; render(); if (S.sheet) renderSheet(); return false }
const isTyping = () => { const a = document.activeElement; return !!(a && a.matches && a.matches('input,select,textarea')) };
function soft() { if (isTyping()) { pending = true; return } render() }
const isNet = e => !navigator.onLine || /fetch|network|load failed|timeout/i.test(String(e && e.message || e));
function fail(e) { console.warn(e); toast(isNet(e) ? 'Keine Verbindung – bitte später nochmal.' : 'Das hat nicht geklappt: ' + String(e && e.message || e)) }
function countUp(root) {
  if (RM.matches) return;
  $$('[data-count]', root).forEach(el => {
    const to = +el.dataset.count, d = +(el.dataset.dec || 0), t0 = performance.now(), D = 900;
    el.textContent = fmt(0, d);
    const f = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * e, d); if (k < 1) requestAnimationFrame(f) };
    requestAnimationFrame(f);
  });
}
function confetti(n = 120) {
  if (RM.matches) return;
  const c = $('#confetti'), x = c.getContext('2d'), dpr = devicePixelRatio || 1, Wd = innerWidth, H = innerHeight;
  c.width = Wd * dpr; c.height = H * dpr; x.scale(dpr, dpr); c.classList.add('on');
  const cols = ['#e8202e', '#ff5a63', '#ffffff', '#f5a524', '#8f8f98'];
  const ps = Array.from({ length: n }, () => ({ x: Wd / 2 + (Math.random() - .5) * 120, y: H * .32, vx: (Math.random() - .5) * 13, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[Math.random() * cols.length | 0] }));
  const t0 = performance.now();
  (function f(t) {
    const el = t - t0; x.clearRect(0, 0, Wd, H);
    for (const p of ps) { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - el / 2800); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore() }
    if (el < 2800) requestAnimationFrame(f); else { x.clearRect(0, 0, Wd, H); c.classList.remove('on') }
  })(t0);
}

/* ===== Backend: Demo (lokal) ===== */
function seed() {
  const me = 'demo-me', now = Date.now();
  const people = [{ id: me, name: 'Alex', color: '#e8202e', f: 1, tpl: 'ppl' }, { id: 'demo-lena', name: 'Lena', color: '#8b5cf6', f: .62, tpl: 'ou' }, { id: 'demo-jonas', name: 'Jonas', color: '#3b82f6', f: 1.18, tpl: 'ppl' }, { id: 'demo-tim', name: 'Tim', color: '#f59e0b', f: .88, tpl: 'gk' }];
  const BASE = { 'Bankdrücken': 70, 'Schulterdrücken': 42, 'Schrägbankdrücken': 26, 'Seitheben': 10, 'Trizepsdrücken': 25, 'Kreuzheben': 115, 'Klimmzüge': 0, 'Rudern vorgebeugt': 62, 'Face Pulls': 20, 'Bizepscurls': 14, 'Kniebeuge': 92, 'Rumänisches Kreuzheben': 80, 'Beinpresse': 150, 'Beinbeuger': 40, 'Wadenheben': 60, 'Latzug': 58, 'Plank': 0, 'Kurzhantel-Schulterdrücken': 22, 'Kabelrudern': 55, 'Hammercurls': 16, 'Bulgarian Split Squats': 20, 'Hip Thrust': 90, 'Beinheben hängend': 0, 'Ausfallschritte': 20 };
  let s = 11; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const plans = [], workouts = [], kudos = [];
  for (const p of people) {
    const T = TPL[p.tpl], plan = { id: uuid(), owner: p.id, name: T.name, note: T.note, days: JSON.parse(JSON.stringify(T.days)), updated_at: new Date(now - 30 * DAY).toISOString() };
    plans.push(plan);
    let t = now - 40 * DAY + R() * DAY, k = 0; const best = {};
    while (t < now - (p.id === me ? 30 : 4) * 3600e3) {
      const di = k % plan.days.length, d = plan.days[di];
      const exs = d.ex.map(x => { const [lo, hi] = range(x.r), b = BASE[x.n] ?? 20, kg = b ? Math.round(b * p.f * (1 + .012 * k) / 2.5) * 2.5 : 0, n = +x.s || 3, top = hi || lo || 8; return { n: x.n, sets: Array.from({ length: n }, (_, j) => ({ kg, r: Math.max(1, top - Math.floor(R() * ((hi - lo) + 1) + j * .45)) })) } });
      const dur = Math.round(46 + R() * 32), prs = [];
      for (const e of exs) { const b = bestOf(e); if (best[e.n] && b > best[e.n] + .01) prs.push(e.n); best[e.n] = Math.max(best[e.n] || 0, b) }
      workouts.push({ id: uuid(), owner: p.id, plan_id: plan.id, plan_name: plan.name, day_name: d.name, day_idx: di, started_at: new Date(t).toISOString(), finished_at: new Date(t + dur * 60e3).toISOString(), duration_min: dur, exercises: exs, volume: Math.round(volOf(exs)), prs: prs.slice(0, 2), note: null });
      t += (1.7 + R() * 1.3) * DAY; k++;
    }
  }
  workouts.sort((a, b) => ts(b) - ts(a));
  const fw = workouts.find(w => w.owner === 'demo-lena'); if (fw) fw.note = 'Knie fühlt sich wieder richtig gut an.';
  for (const w of workouts.slice(0, 26)) for (const p of people) if (p.id !== w.owner && R() > .45) kudos.push({ workout_id: w.id, user_id: p.id });
  const bw = []; for (let i = 0; i < 14; i++) { const d = new Date(now - (58 - i * 4.2) * DAY); bw.push({ id: uuid(), owner: me, day: d.toISOString().slice(0, 10), kg: Math.round((82.6 - i * .13 + (R() - .5) * .6) * 10) / 10 }) }
  return { v: 1, me, crew: { id: 'demo-crew', name: 'Montagsgang', code: 'GYV42K' }, profiles: people.map(p => ({ id: p.id, name: p.name, color: p.color, crew_id: 'demo-crew' })), plans, workouts, kudos, bw };
}
function makeLocal() {
  const K = 'gv-demo'; let D = ls.get(K, null); if (!D || D.v !== 1) { D = seed(); ls.set(K, D) }
  const sv = () => ls.set(K, D), me = D.me, meP = () => D.profiles.find(x => x.id === me);
  const up = (a, o) => { const i = a.findIndex(x => x.id === o.id); i < 0 ? a.unshift(o) : a[i] = o };
  const inCrew = id => { const p = meP(), o = D.profiles.find(x => x.id === id); return id === me || (p.crew_id && o && o.crew_id === p.crew_id) };
  return {
    demo: true, me,
    async load() { const p = meP(); return JSON.parse(JSON.stringify({ profile: p, crew: p.crew_id ? D.crew : null, members: D.profiles.filter(x => inCrew(x.id)), plans: D.plans.filter(x => inCrew(x.owner)), workouts: D.workouts.filter(x => inCrew(x.owner)), kudos: D.kudos, bw: D.bw })) },
    async savePlan(p) { up(D.plans, p); sv() },
    async deletePlan(id) { D.plans = D.plans.filter(x => x.id !== id); sv() },
    async saveWorkout(w) { up(D.workouts, w); D.workouts.sort((a, b) => ts(b) - ts(a)); sv() },
    async deleteWorkout(id) { D.workouts = D.workouts.filter(x => x.id !== id); D.kudos = D.kudos.filter(k => k.workout_id !== id); sv() },
    async kudos(wid, on) { D.kudos = D.kudos.filter(k => !(k.workout_id === wid && k.user_id === me)); if (on) D.kudos.push({ workout_id: wid, user_id: me }); sv() },
    async addBw(e) { D.bw = D.bw.filter(x => x.day !== e.day); D.bw.push({ id: uuid(), owner: me, ...e }); sv() },
    async deleteBw(id) { D.bw = D.bw.filter(x => x.id !== id); sv() },
    async updateProfile(f) { Object.assign(meP(), f); sv() },
    async createCrew(name) { D.crew = { id: 'demo-crew', name, code: 'GYV42K' }; meP().crew_id = 'demo-crew'; sv(); return D.crew.code },
    async joinCrew(code) { if (String(code).trim().toUpperCase() !== D.crew.code) throw new Error('Code ungültig – in der Demo lautet er ' + D.crew.code); meP().crew_id = 'demo-crew'; sv(); return D.crew.name },
    async leaveCrew() { meP().crew_id = null; sv() },
    subscribe() { }, reset() { ls.set(K, null) }
  };
}

/* ===== Backend: Supabase ===== */
async function makeSupa() {
  const mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  const sb = mod.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'gyvora-auth' } });
  const chk = r => { if (r.error) throw r.error; return r.data };
  return {
    demo: false, sb,
    async session() { const { data } = await sb.auth.getSession(); return data.session },
    onAuth(cb) { sb.auth.onAuthStateChange(cb) },
    async signIn(email, password) { chk(await sb.auth.signInWithPassword({ email, password })) },
    async signUp(email, password, name) { const d = chk(await sb.auth.signUp({ email, password, options: { data: { name } } })); return !!d.session },
    async signOut() { await sb.auth.signOut() },
    async resetPw(email) { chk(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })) },
    async updatePw(password) { chk(await sb.auth.updateUser({ password })) },
    async load(uid) {
      const rs = await Promise.all([
        sb.from('profiles').select('*'),
        sb.from('plans').select('*').order('updated_at', { ascending: false }),
        sb.from('workouts').select('*').order('finished_at', { ascending: false }).limit(1000),
        sb.from('kudos').select('workout_id,user_id'),
        sb.from('body_weights').select('*').order('day', { ascending: true })]);
      rs.forEach(r => { if (r.error) throw r.error });
      const profile = rs[0].data.find(p => p.id === uid) || null;
      let crew = null;
      if (profile && profile.crew_id) { const c = await sb.from('crews').select('*').eq('id', profile.crew_id).maybeSingle(); if (c.error) throw c.error; crew = c.data }
      return { profile, crew, members: rs[0].data, plans: rs[1].data, workouts: rs[2].data, kudos: rs[3].data, bw: rs[4].data };
    },
    async savePlan(p) { chk(await sb.from('plans').upsert(p)) },
    async deletePlan(id) { chk(await sb.from('plans').delete().eq('id', id)) },
    async saveWorkout(w) { chk(await sb.from('workouts').upsert(w)) },
    async deleteWorkout(id) { chk(await sb.from('workouts').delete().eq('id', id)) },
    async kudos(wid, on) { if (on) chk(await sb.from('kudos').insert({ workout_id: wid })); else chk(await sb.from('kudos').delete().eq('workout_id', wid).eq('user_id', S.me)) },
    async addBw(e) { chk(await sb.from('body_weights').upsert({ owner: S.me, day: e.day, kg: e.kg }, { onConflict: 'owner,day' })) },
    async deleteBw(id) { chk(await sb.from('body_weights').delete().eq('id', id)) },
    async updateProfile(f) { chk(await sb.from('profiles').update(f).eq('id', S.me)) },
    async createCrew(name) { return chk(await sb.rpc('create_crew', { p_name: name })) },
    async joinCrew(code) { return chk(await sb.rpc('join_crew', { p_code: code })) },
    async leaveCrew() { chk(await sb.rpc('leave_crew')) },
    subscribe(cb) {
      try { sb.channel('gyvora-live').on('postgres_changes', { event: '*', schema: 'public', table: 'workouts' }, cb).on('postgres_changes', { event: '*', schema: 'public', table: 'kudos' }, cb).on('postgres_changes', { event: '*', schema: 'public', table: 'plans' }, cb).subscribe() } catch (e) { }
    }
  };
}

/* ===== Daten laden & synchronisieren ===== */
async function reload() {
  if (!api || !S.me) return;
  lastLoad = Date.now();
  try {
    const d = await api.load(S.me);
    Object.assign(S, d); S.offline = false; S.loaded = true;
    if (!api.demo) ls.set('gv-cache:' + S.me, d);
  } catch (e) {
    console.warn(e); S.offline = true;
    if (!S.loaded) { const c = ls.get('gv-cache:' + S.me, null); if (c) { Object.assign(S, c); S.loaded = true } else S.fatal = 'Keine Verbindung zum Server. Prüfe dein Internet und lade neu.' }
  }
  soft();
}
let rT; const debReload = () => { clearTimeout(rT); rT = setTimeout(reload, 500) };
async function flushOutbox() {
  const q = outbox(); if (!q.length || !api || !S.me || !navigator.onLine) return;
  const left = [];
  for (const w of q) { try { await api.saveWorkout(w) } catch (e) { left.push(w) } }
  ls.set('gv-outbox', left);
  if (left.length < q.length) { toast('Offline gespeicherte Trainings sind jetzt hochgeladen.'); await reload() }
}
addEventListener('online', () => { flushOutbox(); reload() });
addEventListener('offline', () => { S.offline = true; appbarUpdate() });

/* ===== Timer, Ton, Display ===== */
const RT = { end: 0, len: 90, beeped: false };
let AC = null;
function unlockAudio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)() } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume().catch(() => { }) }
function beep() {
  try { navigator.vibrate && navigator.vibrate([200, 80, 200]) } catch (e) { }
  if (!P.sound || !AC) return;
  try { const t = AC.currentTime; [0, .22, .44].forEach((d, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = i === 2 ? 1320 : 880; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.25, t + d + .02); g.gain.exponentialRampToValueAtTime(.001, t + d + .18); o.connect(g); g.connect(AC.destination); o.start(t + d); o.stop(t + d + .2) }) } catch (e) { }
}
function restStart() { RT.len = P.restLen; RT.end = Date.now() + RT.len * 1000; RT.beeped = false; tickRest() }
function restStop() { RT.end = 0; tickRest() }
function tickRest() {
  const bar = $('#restbar'), left = (RT.end - Date.now()) / 1000;
  if (!RT.end || left < -5 || !W) { bar.classList.remove('show', 'over'); if (RT.end && left < -5) RT.end = 0; return }
  bar.classList.add('show');
  const l = Math.max(0, Math.ceil(left));
  $('#restT').textContent = left > 0 ? `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}` : 'Los!';
  $('#restRing').style.strokeDashoffset = String(100 - Math.max(0, left) / RT.len * 100);
  bar.classList.toggle('over', left <= 0);
  if (left <= 0 && !RT.beeped) { RT.beeped = true; beep() }
}
function tickClock() {
  const c = $('#wclock'); if (!c || !W) return;
  const s = Math.max(0, Math.floor((Date.now() - W.start) / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
  c.textContent = h ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}` : `${m}:${String(ss).padStart(2, '0')}`;
}
setInterval(() => { tickClock(); tickRest() }, 500);
let wl = null;
async function wake() { if (!W || !P.wake || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return; try { wl = await navigator.wakeLock.request('screen') } catch (e) { } }
function releaseWake() { try { wl && wl.release() } catch (e) { } wl = null }
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if (W) wake();
  if (api && S.me && !api.demo && Date.now() - lastLoad > 30000) reload();
});

/* ===== Ansichten ===== */
function banners() {
  let h = '';
  if (api && api.demo && S.view === 'home' && !W) h += `<div class="banner">${ic('info')}<p><b>Demo-Modus</b> mit Beispieldaten. Alles bleibt auf diesem Gerät. Für deine echte Crew trägst du Supabase in <b>config.js</b> ein.</p></div>`;
  const ob = outbox().length;
  if (S.offline || ob) h += `<div class="note warn">${ic('wifi')}<p>${S.offline ? 'Du bist offline. ' : ''}${ob ? `${ob} ${ob === 1 ? 'Training wartet' : 'Trainings warten'} auf den Upload.` : 'Änderungen werden synchronisiert, sobald du wieder Netz hast.'}</p></div>`;
  return h;
}
function installHint() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const sa = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (!ios || sa || EMBED || ls.get('gv-hint-off', false)) return '';
  return `<div class="banner">${ic('share')}<p><b>Als App installieren:</b> In Safari unten auf Teilen tippen, dann „Zum Home-Bildschirm“.</p><button class="btn icon sm ghost" data-act="hintoff" aria-label="Hinweis ausblenden">${ic('close')}</button></div>`;
}

function vAuth() {
  const su = S.authMode === 'signup';
  return `<section class="auth">
  <div class="auth-hero"><div class="auth-logo">${LOGO('', true)}</div><h1 class="wordmark">GYVORA</h1><p>Eigene Trainingspläne, echter Fortschritt – und deine Crew immer dabei.</p></div>
  <form class="card auth-form" id="authForm" novalidate>
    <div class="seg"><button type="button" data-act="authmode" data-id="login" aria-pressed="${!su}">Anmelden</button><button type="button" data-act="authmode" data-id="signup" aria-pressed="${su}">Registrieren</button></div>
    ${S.authMsg ? `<p class="okmsg">${esc(S.authMsg)}</p>` : ''}
    ${su ? `<label for="an">Name</label><input id="an" name="name" autocomplete="given-name" maxlength="30" placeholder="So sehen dich deine Freunde">` : ''}
    <label for="ae">E-Mail</label><input id="ae" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" value="${esc(S.afEmail)}" required>
    <label for="ap">Passwort</label><input id="ap" name="password" type="password" autocomplete="${su ? 'new-password' : 'current-password'}" minlength="6" required${su ? ' placeholder="Mindestens 6 Zeichen"' : ''}>
    <p class="err" id="authErr" role="alert"></p>
    <button class="btn pri big" type="submit" style="margin-top:18px">${su ? 'Konto erstellen' : 'Anmelden'}</button>
    ${su ? '' : '<button type="button" class="btn ghost wide" data-act="forgot">Passwort vergessen?</button>'}
  </form></section>`;
}
function vOnboard() {
  return `<section class="onb"><div class="auth-logo sm">${LOGO('', true)}</div>
  <h1>Hey ${esc(first(S.profile?.name) || 'du')}, mit wem trainierst du?</h1>
  <p class="muted">Gründe eine Crew und schick den Code an deine Freunde – oder tritt mit einem Code bei.</p>
  <form class="card" id="crewJoin"><h3>${ic('crew')}Mit Code beitreten</h3><label for="cj">Einladungscode</label><input id="cj" name="code" class="code-in" maxlength="6" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="4F9A2C" required><p class="err" id="joinErr" role="alert"></p><button class="btn pri wide">Beitreten</button></form>
  <form class="card" id="crewCreate"><h3>${ic('plus')}Neue Crew gründen</h3><label for="cc">Name der Crew</label><input id="cc" name="cname" maxlength="40" placeholder="z. B. Montagsgang" required><p class="err" id="createErr" role="alert"></p><button class="btn sec wide">Crew gründen</button></form>
  <button class="btn ghost wide" data-act="skipcrew">Erst mal allein trainieren</button></section>`;
}
const vSkeleton = () => `<div class="skel"><i style="height:48px;width:55%"></i><i style="height:104px"></i><i style="height:320px"></i><i style="height:56px"></i></div>`;

function vHome() {
  if (W) return vActive();
  const my = S.plans.filter(p => p.owner === S.me), days = my.flatMap(p => arr(p.days).map((d, i) => ({ p, d, i, key: p.id + '|' + i })));
  const mw = mine(), last = mw.find(w => w.plan_id && my.some(p => p.id === w.plan_id));
  let sug = null; if (last) { const p = my.find(x => x.id === last.plan_id); if (p && arr(p.days).length) sug = p.id + '|' + (((+last.day_idx || 0) + 1) % arr(p.days).length) }
  if (!days.some(x => x.key === S.pick)) S.pick = days.some(x => x.key === sug) ? sug : (days[0] && days[0].key);
  const cur = days.find(x => x.key === S.pick), ws = weekStart(Date.now()), wk = mw.filter(w => ts(w) >= ws);
  const tr = new Set(wk.map(w => (new Date(ts(w)).getDay() + 6) % 7)), today = (new Date().getDay() + 6) % 7, st = streak(mw);
  const hr = new Date().getHours(), greet = hr < 11 ? 'Guten Morgen' : hr < 18 ? 'Hallo' : 'Guten Abend';
  const cx = cur ? arr(cur.d.ex).filter(x => x && x.n) : [], sg = cx.map(x => suggest(x.n, x.r)), ups = sg.filter(s => s && s.up).length;
  const others = WK().filter(w => w.owner !== S.me).slice(0, 2);
  return `${banners()}${installHint()}
  <div class="hello"><div><p class="muted">${greet}</p><h1>${esc(first(S.profile?.name) || 'Willkommen')}</h1></div>${st ? `<div class="streak" title="Wochen in Folge mit Training">${ic('flame')}<b>${st}</b>${st === 1 ? 'Woche' : 'Wochen'}</div>` : ''}</div>
  <div class="card week">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((n, i) => `<div class="wd${tr.has(i) ? ' on' : ''}${i === today ? ' td' : ''}${i > today ? ' fut' : ''}"><span>${n}</span><i>${tr.has(i) ? ic('check') : ''}</i></div>`).join('')}
    <p class="wk-sum"><b>${wk.length}</b> ${wk.length === 1 ? 'Training' : 'Trainings'} diese Woche · <b>${fmt(volOf(wk.flatMap(w => arr(w.exercises))) / 1000)} t</b> bewegt</p></div>
  ${cur ? `<article class="hero">${LOGO('hero-mark')}
    <div class="hero-top"><span class="pill">${S.pick === sug ? 'Als Nächstes' : 'Ausgewählt'}</span><span>${esc(cur.p.name)}</span></div>
    <h2>${esc(cur.d.name)}</h2>
    <div class="hero-meta"><span>${ic('dumbbell')}${cx.length} Übungen</span><span>${ic('layers')}${cx.reduce((a, x) => a + (num(x.s) || 3), 0)} Sätze</span>${ups ? `<span class="up">${ic('up')}${ups} ${ups === 1 ? 'Steigerung' : 'Steigerungen'}</span>` : ''}</div>
    <ul class="hero-list">${cx.map((x, k) => `<li><span>${esc(x.n)}</span><span>${sg[k] && sg[k].up ? `<em>${ic('up')}${fmt(sg[k].kg)} kg</em>` : ''}${P.reps ? `${esc(x.s || 3)} × ${esc(x.r || '–')}` : `${esc(x.s || 3)} Sätze`}</span></li>`).join('')}</ul>
    <button class="btn light big" data-act="start">${ic('play')}Training starten</button></article>
    ${days.length > 1 ? `<div class="sec-h"><h3>Anderen Tag wählen</h3></div><div class="chips">${days.map(x => `<button class="chip${x.key === S.pick ? ' sel' : ''}" data-act="pick" data-id="${esc(x.key)}">${esc(x.d.name)}<small>${esc(x.p.name)}</small></button>`).join('')}</div>` : ''}`
  : `<article class="card empty">${LOGO()}<h3>Leg deinen ersten Plan an</h3><p class="muted">Bau dir deinen eigenen Plan oder starte mit einer Vorlage.</p><div class="row"><button class="btn pri" data-act="newplan">${ic('plus')}Eigener Plan</button><button class="btn" data-act="tpl" data-id="ppl">Push / Pull / Beine</button><button class="btn" data-act="tpl" data-id="ou">Ober- / Unterkörper</button></div></article>`}
  <button class="btn sec wide" data-act="startfree">${ic('plus')}Freies Training starten</button>
  ${others.length ? `<div class="sec-h"><h3>Aus deiner Crew</h3><a href="#crew">Alle ansehen</a></div>${others.map(feedCard).join('')}` : ''}`;
}

function vActive() {
  const all = W.ex.flatMap(e => e.sets), dn = all.filter(s => s.done).length;
  return `<div class="wkhead">
    <div class="wk-top"><div><p class="muted">${esc(W.plan_name || 'Training')}</p><h1>${esc(W.title)}</h1></div><button class="btn pri" data-act="finish">Beenden</button></div>
    <div class="wk-stats"><span>${ic('timer')}<b id="wclock">0:00</b></span><span><b id="wdone">${dn}</b>&nbsp;/ <span id="wall">${all.length}</span> Sätze</span><span>${ic('layers')}<b id="wvol">${fmt(liveVol() / 1000, 2)}</b> t</span><button class="rt-tg" data-act="togglereps" aria-pressed="${P.reps}" aria-label="Wiederholungen vorher anzeigen (aus = Blind-Modus)">Wdh.<i></i></button></div>
    <div class="prog"><i id="wprog" style="width:${all.length ? dn / all.length * 100 : 0}%"></i></div></div>
  ${W.ex.map(exCard).join('') || '<p class="hint">Noch keine Übung – füg unten eine hinzu.</p>'}
  <button class="btn dashed wide addex" data-act="openpick" data-id="w">${ic('plus')}Übung hinzufügen</button>
  <label for="wnote">Notiz zum Training</label><textarea id="wnote" rows="2" placeholder="Wie lief’s? (optional, sieht deine Crew)">${esc(W.note || '')}</textarea>
  <p class="hint">Tipp: Auf die Satznummer tippen markiert einen Aufwärmsatz (W) – der zählt nicht ins Volumen.</p>
  <button class="btn wide ${S.arm === 'cancel' ? 'danger' : 'ghost'}" style="margin-top:14px" data-act="cancel">${S.arm === 'cancel' ? 'Wirklich verwerfen? Nochmal tippen' : 'Training verwerfen'}</button>`;
}
function ringH(p, inner) { return `<span class="ring"><svg viewBox="0 0 44 44"><circle class="rt" cx="22" cy="22" r="19"/><circle class="rp" cx="22" cy="22" r="19" pathLength="100" style="stroke-dashoffset:${100 - p * 100};opacity:${p ? 1 : 0}"/></svg><b>${inner}</b></span>` }
function exCard(e, i) {
  const st = e.sets, d = st.filter(s => s.done).length, t = st.length, fin = t > 0 && d === t, prev = P.prev ? lastSets(e.n) : null;
  let wn = 0;
  return `<section class="card exc${fin ? ' fin' : ''}" data-ex="${i}">
  <button class="exhd" data-act="toggle" data-i="${i}" aria-expanded="${!e.c}">
    ${ringH(t ? d / t : 0, fin ? ic('check') : d)}
    <span class="ext"><b>${esc(e.n)}</b><small><span class="cnt">${d} von ${t} Sätzen</span>${e.tr && P.reps ? ' · Ziel ' + esc(e.tr) + ' Wdh.' : ''}</small>${e.sg && e.sg.up ? `<span class="upchip">${ic('up')}Steigerung auf ${fmt(e.sg.kg)} kg</span>` : ''}</span>
    ${ic('chev', 'chev')}</button>
  ${e.c ? '' : `<div class="sets"><div class="sr sh"><span>Satz</span><span class="cp">Vorher</span><span>kg</span><span class="cr">Wdh.</span><span></span></div>
  ${st.map((s, j) => { const pv = prev && prev[j], pt = pv ? (num(pv.kg) ? (P.reps && num(pv.r) ? `${fmt(pv.kg)} × ${fmt(pv.r, 0)}` : `${fmt(pv.kg)} kg`) : (P.reps && num(pv.r) ? `${fmt(pv.r, 0)} Wdh.` : 'ohne kg')) : '–'; if (!s.w) wn++;
    return `<div class="sr${s.done ? ' done' : ''}${s.w ? ' wu' : ''}" data-i="${i}" data-j="${j}">
    <button class="sn" data-act="warm" data-i="${i}" data-j="${j}" aria-label="Satz ${j + 1}: Aufwärmsatz umschalten">${s.w ? 'W' : wn}</button>
    ${s.done && !P.reps && !s.w ? `<button class="cp pv dr" data-act="editreps" data-i="${i}" data-j="${j}" aria-label="Wiederholungen ändern">${fmt(s.r, 0)} Wdh.</button>` : `<button class="cp pv" data-act="copyprev" data-i="${i}" data-j="${j}"${pv ? '' : ' disabled'} aria-label="Gewicht vom letzten Mal übernehmen">${esc(pt)}</button>`}
    <input type="number" inputmode="decimal" step="0.5" min="0" aria-label="Gewicht Satz ${j + 1}" data-f="kg" data-i="${i}" data-j="${j}" value="${esc(s.kg)}" placeholder="kg">
    <input class="cr" type="number" inputmode="numeric" min="0" aria-label="Wiederholungen Satz ${j + 1}" data-f="r" data-i="${i}" data-j="${j}" value="${esc(s.r)}" placeholder="${esc(s.tr || 'Wdh.')}">
    <button class="chk" data-act="tick" data-i="${i}" data-j="${j}" aria-pressed="${!!s.done}" aria-label="Satz ${j + 1} erledigt">${ic('check')}</button></div>` }).join('')}</div>
  <div class="exact"><button class="btn sm" data-act="addset" data-i="${i}">${ic('plus')}Satz</button>${t > 1 ? `<button class="btn icon sm ghost" data-act="rmset" data-i="${i}" aria-label="Letzten Satz entfernen">${ic('minus')}</button>` : ''}<span class="sp"></span>
  <button class="btn icon sm ghost" data-act="plates" data-i="${i}" aria-label="Scheibenrechner">${ic('plate')}</button>
  <button class="btn icon sm ghost" data-act="exup" data-i="${i}" aria-label="Übung nach oben"${i ? '' : ' disabled'}>${ic('chevup')}</button>
  <button class="btn icon sm ghost" data-act="exdown" data-i="${i}" aria-label="Übung nach unten"${i < W.ex.length - 1 ? '' : ' disabled'}>${ic('chev')}</button>
  <button class="btn icon sm ${S.arm === 'x' + i ? 'danger' : 'ghost'}" data-act="rmex" data-i="${i}" aria-label="${S.arm === 'x' + i ? 'Wirklich entfernen? Nochmal tippen' : 'Übung entfernen'}">${ic('trash')}</button></div>`}
  </section>`;
}

function planCard(p) {
  const ds = arr(p.days), nEx = ds.reduce((a, d) => a + arr(d.ex).length, 0);
  return `<article class="card plan"><div class="plan-h"><div><h3>${esc(p.name)}</h3><p class="muted">${ds.length} ${ds.length === 1 ? 'Tag' : 'Tage'} · ${nEx} Übungen${p.note ? ' · ' + esc(p.note) : ''}</p></div><button class="btn icon sm ghost" data-act="editplan" data-id="${esc(p.id)}" aria-label="Plan bearbeiten">${ic('edit')}</button></div>
  <div class="days">${ds.map((d, i) => `<button class="dayrow" data-act="startplan" data-id="${esc(p.id)}|${i}" aria-label="${esc(d.name)} starten"><span><b>${esc(d.name)}</b><small>${arr(d.ex).map(x => esc(x.n)).join(' · ') || 'Keine Übungen'}</small></span><i class="go">${ic('play')}</i></button>`).join('')}</div>
  <div class="plan-f"><button class="btn sm ${S.arm === 'p' + p.id ? 'danger' : 'ghost'}" data-act="delplan" data-id="${esc(p.id)}">${ic('trash')}${S.arm === 'p' + p.id ? 'Wirklich löschen?' : 'Löschen'}</button></div></article>`;
}
function vPlans() {
  if (S.edit) return vEdit();
  const my = S.plans.filter(p => p.owner === S.me), oth = S.plans.filter(p => p.owner !== S.me);
  return `<div class="vh"><h1 class="vt">Pläne</h1><button class="btn pri sm" data-act="newplan">${ic('plus')}Neuer Plan</button></div>
  ${my.map(planCard).join('') || `<div class="card empty">${LOGO()}<h3>Noch kein eigener Plan</h3><p class="muted">Bau dir deinen Plan selbst oder nimm unten eine Vorlage.</p></div>`}
  <div class="sec-h"><h3>Vorlagen</h3></div>
  <div class="tpls">${Object.entries(TPL).map(([k, t]) => `<article class="tpl"><b>${esc(t.name)}</b><small>${esc(t.note)}</small><p>${t.days.map(d => esc(d.name)).join(' · ')}</p><button class="btn sm sec" data-act="tpl" data-id="${k}">Übernehmen</button></article>`).join('')}</div>
  ${oth.length ? `<div class="sec-h"><h3>Pläne der Crew</h3></div>${oth.map(p => `<article class="card plan"><div class="plan-h">${av(p.owner, 38)}<div><h3>${esc(p.name)}</h3><p class="muted">von ${esc(nameOf(p.owner))} · ${arr(p.days).length} Tage</p></div></div><p class="plan-days">${arr(p.days).map(d => `<b>${esc(d.name)}:</b> ${arr(d.ex).map(x => esc(x.n)).join(', ')}`).join('<br>')}</p><button class="btn sm sec" data-act="copyplan" data-id="${esc(p.id)}">${ic('copy')}In meine Pläne kopieren</button></article>`).join('')}` : ''}`;
}
function vEdit() {
  const E = S.edit;
  return `<h1 class="vt">${E.isNew ? 'Neuer Plan' : 'Plan bearbeiten'}</h1>
  <div class="card"><label for="pn" style="margin-top:0">Name</label><input id="pn" data-e="name" value="${esc(E.name)}" maxlength="50" placeholder="z. B. Oberkörper / Unterkörper">
  <label for="pno">Notiz (optional)</label><input id="pno" data-e="note" value="${esc(E.note)}" maxlength="80" placeholder="z. B. 4× pro Woche"></div>
  ${E.days.map((d, di) => `<div class="card ed-day"><div class="row"><input class="dname" data-e="dname" data-d="${di}" value="${esc(d.name)}" aria-label="Name des Trainingstags" maxlength="40">${E.days.length > 1 ? `<button class="btn icon ghost" data-act="rmday" data-d="${di}" aria-label="Tag entfernen">${ic('trash')}</button>` : ''}</div>
    <div class="pe-h"><span>Übung</span><span>Sätze</span><span>Wdh.</span><span>Start-kg</span><span></span></div>
    ${d.ex.map((x, k) => `<div class="pe"><input data-e="n" data-d="${di}" data-k="${k}" value="${esc(x.n)}" placeholder="Übung" aria-label="Übung"><input type="number" min="1" max="12" inputmode="numeric" data-e="s" data-d="${di}" data-k="${k}" value="${esc(x.s)}" placeholder="Sätze" aria-label="Sätze"><input data-e="r" data-d="${di}" data-k="${k}" value="${esc(x.r)}" placeholder="8-12" aria-label="Wiederholungen"><input type="number" step="0.5" min="0" inputmode="decimal" data-e="kg" data-d="${di}" data-k="${k}" value="${esc(x.kg)}" placeholder="kg" aria-label="Startgewicht in kg">
      <div class="pe-btn"><button class="btn icon sm ghost" data-act="rowup" data-d="${di}" data-k="${k}" aria-label="Nach oben"${k ? '' : ' disabled'}>${ic('chevup')}</button><button class="btn icon sm ghost" data-act="rmrow" data-d="${di}" data-k="${k}" aria-label="Übung entfernen">${ic('close')}</button></div></div>`).join('')}
    <button class="btn sm dashed" data-act="openpick" data-id="p" data-d="${di}">${ic('plus')}Übung</button></div>`).join('')}
  <button class="btn sec wide" data-act="addday">${ic('plus')}Trainingstag hinzufügen</button>
  <div class="savebar"><button class="btn ghost" data-act="canceledit">Abbrechen</button><button class="btn pri" data-act="saveplan">Plan speichern</button></div>`;
}

function stat(icon, val, dec, label) { return `<div class="stat">${ic(icon)}<b data-count="${val}" data-dec="${dec}">${fmt(val, dec)}</b><span>${label}</span></div>` }
function heat(mw) {
  const N = 17, byDay = {};
  for (const w of mw) { const d = new Date(ts(w)); d.setHours(0, 0, 0, 0); const k = d.getTime(); byDay[k] = (byDay[k] || 0) + (+w.volume || 1) }
  const mx = Math.max(1, ...Object.values(byDay)), today = new Date(); today.setHours(0, 0, 0, 0);
  const d = new Date(weekStart(Date.now())); d.setDate(d.getDate() - (N - 1) * 7);
  let cells = '', months = '', lastM = -1;
  for (let c = 0; c < N; c++) {
    const m = d.getMonth(); months += `<span>${m !== lastM ? esc(d.toLocaleDateString('de-DE', { month: 'short' })) : ''}</span>`; lastM = m;
    for (let r = 0; r < 7; r++) { const k = d.getTime(), v = byDay[k] || 0, l = v ? Math.min(4, 1 + Math.floor(v / mx * 3.999)) : 0; cells += `<i class="l${l}${k > today.getTime() ? ' f' : ''}${k === today.getTime() ? ' t' : ''}"></i>`; d.setDate(d.getDate() + 1) }
  }
  return `<div class="heat-m" aria-hidden="true">${months}</div><div class="heat" role="img" aria-label="Trainingstage der letzten ${N} Wochen">${cells}</div><div class="legend"><span>weniger</span><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>mehr</span></div>`;
}
function bwCard() {
  const b = S.bw.slice().sort((a, c) => a.day < c.day ? -1 : 1), last = b[b.length - 1];
  const base = b.find(x => Date.parse(x.day) >= Date.now() - 31 * DAY), dl = last && base && base !== last ? num(last.kg) - num(base.kg) : null;
  return `<div class="card"><div class="card-h"><h3>Körpergewicht</h3><small>nur für dich sichtbar</small></div>
  ${last ? `<div class="bw-top"><b>${fmt(last.kg)}<small> kg</small></b>${dl !== null ? `<span class="dl">${dl > 0 ? '+' : ''}${fmt(dl)} kg in 30 Tagen</span>` : ''}</div><div class="fig sm"><svg id="bwchart" role="img" aria-label="Verlauf Körpergewicht"></svg></div>` : '<p class="muted">Trag dein Gewicht ein, dann siehst du hier den Verlauf.</p>'}
  <form id="bwForm" class="bw-form"><input name="kg" type="number" step="0.1" min="20" max="400" inputmode="decimal" placeholder="z. B. 80,5" aria-label="Körpergewicht in kg" required><input name="day" type="date" value="${todayStr()}" max="${todayStr()}" aria-label="Datum" required><button class="btn pri">Eintragen</button></form></div>`;
}
function histCard(w) {
  const ex = arr(w.exercises), open = S.openH.has(w.id), prs = arr(w.prs);
  return `<details class="card hist" data-id="${esc(w.id)}"${open ? ' open' : ''}><summary><div><b>${esc(wTitle(w))}</b><small>${esc(dayFmt(ts(w)))} · ${fmt(w.duration_min, 0)} min · ${fmt((+w.volume || 0) / 1000)} t</small></div>${prs.length ? `<span class="pr">${ic('trophy')}${prs.length}</span>` : ''}${ic('chev', 'chev')}</summary>
  <div class="hist-b">${ex.map(e => `<div class="he"><b>${esc(e.n)}</b><span>${arr(e.sets).map(s => `<i${s.w ? ' class="w"' : ''}>${num(s.kg) ? fmt(s.kg) + '×' : ''}${fmt(s.r, 0)}</i>`).join('')}</span></div>`).join('')}
  ${w.note ? `<p class="fnote">„${esc(w.note)}“</p>` : ''}
  <div class="plan-f"><button class="btn sm ${S.arm === 'l' + w.id ? 'danger' : 'ghost'}" data-act="dellog" data-id="${esc(w.id)}">${ic('trash')}${S.arm === 'l' + w.id ? 'Wirklich löschen?' : 'Löschen'}</button></div></div></details>`;
}
function vProgress() {
  const mw = mine();
  if (!mw.length) return `<h1 class="vt">Fortschritt</h1><div class="card empty">${ic('trophy', 'big-i')}<h3>Noch keine Trainings</h3><p class="muted">Nach deinem ersten Training siehst du hier Kurven, Rekorde und deine Trainingstage.</p><div class="row"><a class="btn pri" href="#home">Training starten</a></div></div>${bwCard()}`;
  const ws = weekStart(Date.now()), wk = mw.filter(w => ts(w) >= ws), st = streak(mw);
  const freq = {}; for (const w of mw) for (const e of arr(w.exercises)) freq[e.n] = (freq[e.n] || 0) + 1;
  const names = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
  if (!names.includes(S.exSel)) S.exSel = names.find(n => bestIn(n, mw) > 0) || names[0];
  const gs = {}; GROUPS.forEach(g => gs[g] = 0);
  const d7 = Date.now() - 7 * DAY; for (const w of mw.filter(w => ts(w) >= d7)) for (const e of arr(w.exercises)) { const g = groupOf(e.n); if (g in gs) gs[g] += work(e.sets).length }
  const gmax = Math.max(10, ...Object.values(gs));
  const recs = names.map(n => ({ n, b: bestIn(n, mw), mx: Math.max(0, ...mw.flatMap(w => arr(w.exercises).filter(e => low(e.n) === low(n)).flatMap(e => work(e.sets).map(s => num(s.kg))))) })).filter(r => r.b > 0).sort((a, b) => b.b - a.b).slice(0, 8);
  return `<h1 class="vt">Fortschritt</h1>
  <div class="stats">${stat('dumbbell', mw.length, 0, 'Trainings gesamt')}${stat('check', wk.length, 0, 'diese Woche')}${stat('layers', volOf(wk.flatMap(w => arr(w.exercises))) / 1000, 1, 'Tonnen diese Woche')}${stat('flame', st, 0, st === 1 ? 'Woche am Stück' : 'Wochen am Stück')}</div>
  <div class="card"><div class="card-h"><h3>Trainingstage</h3><small>letzte 17 Wochen</small></div>${heat(mw)}</div>
  <div class="card"><div class="card-h"><h3>Kraftkurve</h3><small>geschätztes 1RM</small></div>
    <div class="chips">${names.slice(0, 14).map(n => `<button class="chip${n === S.exSel ? ' sel' : ''}" data-act="exsel" data-id="${esc(n)}">${esc(n)}</button>`).join('')}</div>
    <div class="fig"><svg id="chart" role="img" aria-label="Kraftverlauf ${esc(S.exSel)}"></svg></div>
    <p class="muted small" style="margin-top:8px">Bester Satz je Training, umgerechnet auf eine Wiederholung (Epley-Formel).</p></div>
  <div class="card"><div class="card-h"><h3>Sätze pro Muskelgruppe</h3><small>letzte 7 Tage</small></div><div class="bars">${GROUPS.map(g => `<div class="bar"><span>${g}</span><div class="tr"><i style="width:${gs[g] / gmax * 100}%"></i></div><b>${gs[g]}</b></div>`).join('')}</div></div>
  ${bwCard()}
  ${recs.length ? `<div class="card"><div class="card-h"><h3>Rekorde</h3><small>bestes 1RM</small></div>${recs.map(r => `<div class="rec"><span class="ti">${ic('trophy')}</span><div><b>${esc(r.n)}</b><small>Max. Gewicht ${fmt(r.mx)} kg</small></div><span class="v">${fmt(r.b)} kg</span></div>`).join('')}</div>` : ''}
  <div class="sec-h"><h3>Alle Trainings</h3></div>
  ${mw.slice(0, 60).map(histCard).join('')}`;
}

/* ===== Crew-Rekorde ===== */
let CREV = {};
const crewIdsNow = () => { if (!S.crew) return [S.me]; const ids = S.members.filter(p => p.crew_id === S.crew.id).map(p => p.id); if (!ids.includes(S.me)) ids.push(S.me); return ids };
const topKg = e => Math.max(0, ...work(e.sets).filter(s => num(s.r) > 0).map(s => num(s.kg)));
function crewBoard(ids, mode) {
  const map = {};
  for (const w of WK()) {
    if (!ids.includes(w.owner)) continue;
    for (const e of arr(w.exercises)) {
      const k = low(e.n), m = map[k] || (map[k] = { n: e.n, per: {} });
      for (const s of work(e.sets)) {
        const kg = num(s.kg), r = num(s.r); if (kg <= 0 || r <= 0) continue;
        const v = mode === 'e1' ? e1(kg, r) : kg, cur = m.per[w.owner], t = ts(w);
        if (!cur || v > cur.v + 1e-9 || (Math.abs(v - cur.v) < 1e-9 && (r > cur.r || (r === cur.r && t < cur.t)))) m.per[w.owner] = { v, kg, r, t };
      }
    }
  }
  return Object.values(map).map(m => ({ n: m.n, rank: Object.entries(m.per).map(([id, x]) => ({ id, ...x })).sort((a, b) => b.v - a.v || b.r - a.r || a.t - b.t) }))
    .filter(x => x.rank.length).sort((a, b) => b.rank.length - a.rank.length || b.rank[0].v - a.rank[0].v);
}
function crewEvents(ids) {
  const ev = {}, best = {};
  for (const w of WK().filter(w => ids.includes(w.owner)).sort((a, b) => ts(a) - ts(b))) {
    for (const e of arr(w.exercises)) {
      const k = low(e.n), mx = topKg(e); if (!mx) continue; const b = best[k];
      if (b && mx > b.kg + 1e-9) (ev[w.id] || (ev[w.id] = [])).push({ n: e.n, kg: mx, prev: b.owner });
      if (!b || mx > b.kg + 1e-9) best[k] = { kg: mx, owner: w.owner };
    }
  }
  return ev;
}
function recRow(b, mode) {
  const top = b.rank[0], me = top.id === S.me, key = 'r:' + low(b.n), open = S.openH.has(key);
  const val = x => `${fmt(mode === 'e1' ? x.v : x.kg)} kg`, sub = x => mode === 'e1' ? `aus ${fmt(x.kg)} × ${fmt(x.r, 0)}` : `× ${fmt(x.r, 0)} Wdh.`;
  return `<details class="crec${me ? ' me' : ''}" data-id="${esc(key)}"${open ? ' open' : ''}><summary><span class="ti crown">${ic('crown')}</span><div><b>${esc(b.n)}</b><small>${av(top.id, 18)}${esc(nameOf(top.id))}${me ? ' (du)' : ''} · ${esc(dayFmt(top.t))}</small></div><span class="v">${val(top)}<small>${sub(top)}</small></span>${ic('chev', 'chev')}</summary>
  <ol class="podium">${b.rank.map((x, k) => `<li class="${x.id === S.me ? 'me' : ''}"><span class="rk">${k + 1}</span>${av(x.id, 30)}<span class="pn">${esc(nameOf(x.id))}</span><span class="v">${val(x)}<small>${sub(x)}</small></span></li>`).join('')}</ol></details>`;
}

function feedCard(w) {
  const own = w.owner === S.me, ks = S.kudos.filter(k => k.workout_id === w.id), on = ks.some(k => k.user_id === S.me), ex = arr(w.exercises), prs = arr(w.prs);
  const pend = outbox().some(o => o.id === w.id), cr = CREV[w.id] || [];
  return `<article class="card feed"><div class="fhead">${av(w.owner, 42)}<div><b>${esc(nameOf(w.owner))}</b><small>${esc(ago(ts(w)))}${pend ? ' · wartet auf Upload' : ''}</small></div>${cr.length ? `<span class="pr">${ic('crown')}Crew-Rekord</span>` : prs.length ? `<span class="pr">${ic('trophy')}${prs.length} ${prs.length === 1 ? 'Rekord' : 'Rekorde'}</span>` : ''}</div>
  <h4 class="ftitle">${esc(wTitle(w))}</h4>
  ${cr.length ? `<div class="crline">${cr.map(c => `<p>${ic('crown')}<span><b>${esc(c.n)}</b> · ${fmt(c.kg)} kg${c.prev !== w.owner ? ' – vorher ' + esc(first(nameOf(c.prev))) : ''}</span></p>`).join('')}</div>` : ''}
  <div class="fstats"><span><b>${fmt(w.duration_min, 0)} min</b>Dauer</span><span><b>${setsCount(ex)}</b>Sätze</span><span><b>${fmt((+w.volume || 0) / 1000)} t</b>Volumen</span></div>
  <ul class="fex">${ex.slice(0, 3).map(e => `<li>${esc(sumEx(e))}</li>`).join('')}${ex.length > 3 ? `<li>+ ${ex.length - 3} weitere</li>` : ''}</ul>
  ${w.note ? `<p class="fnote">„${esc(w.note)}“</p>` : ''}
  <div class="ffoot"><button class="kudo${on ? ' on' : ''}" data-act="kudo" data-id="${esc(w.id)}"${own ? ' disabled' : ''} aria-pressed="${on}">${ic('bolt')}<span class="kn">${ks.length || ''}</span>Respekt</button>${ks.length ? `<div class="stack sm">${ks.slice(0, 5).map(k => av(k.user_id, 26)).join('')}</div>` : ''}</div></article>`;
}
function vCrew() {
  if (!S.crew) return `<h1 class="vt">Crew</h1><div class="card empty">${ic('crew', 'big-i')}<h3>Noch keine Crew</h3><p class="muted">Gründe eine Crew oder tritt mit einem Code bei – dann seht ihr gegenseitig eure Trainings, Pläne und Rekorde.</p><div class="row"><button class="btn pri" data-act="crewsetup">Crew gründen oder beitreten</button></div></div>`;
  const ids = S.members.filter(p => p.crew_id === S.crew.id).map(p => p.id); if (!ids.includes(S.me)) ids.push(S.me);
  const ws = weekStart(Date.now()), all = WK(), key = S.lbMode === 'v' ? 'v' : 'n';
  const rows = ids.map(id => { const l = all.filter(w => w.owner === id && ts(w) >= ws); return { id, n: l.length, v: volOf(l.flatMap(w => arr(w.exercises))), st: streak(all.filter(w => w.owner === id)) } }).sort((a, b) => b[key] - a[key] || b.n - a.n || b.v - a.v);
  const mx = Math.max(1, ...rows.map(r => r[key])), feed = all.filter(w => ids.includes(w.owner)).slice(0, 30);
  const rmode = S.recMode === 'e1' ? 'e1' : 'kg', board = crewBoard(ids, rmode), held = board.filter(b => b.rank[0].id === S.me).length, show = S.recAll ? board : board.slice(0, 8);
  return `<h1 class="vt">Crew</h1>
  <section class="card crewcard"><div class="crew-h"><div><small class="muted">Deine Crew</small><h2>${esc(S.crew.name)}</h2><p class="muted small">${ids.length} ${ids.length === 1 ? 'Mitglied' : 'Mitglieder'}</p></div><div class="stack">${ids.slice(0, 5).map(id => av(id, 38)).join('')}</div></div>
    <div class="code"><div><small>Einladungscode</small><b>${esc(S.crew.code)}</b></div><button class="btn pri sm" data-act="share">${ic('share')}Einladen</button></div></section>
  <div class="sec-h"><h3>Diese Woche</h3><div class="seg mini"><button data-act="lbmode" data-id="n" aria-pressed="${key === 'n'}">Trainings</button><button data-act="lbmode" data-id="v" aria-pressed="${key === 'v'}">Volumen</button></div></div>
  <div class="card lbc">${rows.map((r, k) => `<div class="lb"><span class="rk">${k === 0 && r[key] > 0 ? ic('trophy') : k + 1}</span>${av(r.id, 38)}<div class="nm"><b>${esc(nameOf(r.id))}${r.id === S.me ? ' <small>(du)</small>' : ''}</b><div class="tr"><i style="width:${r[key] / mx * 100}%"></i></div></div><span class="v">${key === 'n' ? r.n : fmt(r.v / 1000) + ' t'}<small>${r.st ? r.st + (r.st === 1 ? ' Woche' : ' Wochen') + ' Serie' : 'keine Serie'}</small></span></div>`).join('')}</div>
  <div class="sec-h"><h3>Crew-Rekorde</h3><div class="seg mini"><button data-act="recmode" data-id="kg" aria-pressed="${rmode === 'kg'}">Gewicht</button><button data-act="recmode" data-id="e1" aria-pressed="${rmode === 'e1'}">1RM</button></div></div>
  ${board.length ? `<p class="muted small rec-sum">Du hältst <b>${held}</b> von ${board.length} ${board.length === 1 ? 'Rekord' : 'Rekorden'}. Tipp auf eine Übung für die Rangliste.</p>
  <div class="card crecs">${show.map(b => recRow(b, rmode)).join('')}${board.length > 8 ? `<button class="btn ghost wide sm" data-act="recall">${S.recAll ? 'Weniger anzeigen' : `Alle ${board.length} Übungen anzeigen`}</button>` : ''}</div>` : '<p class="muted">Sobald jemand mit Gewicht trainiert, erscheinen hier die Bestwerte pro Übung.</p>'}
  <div class="sec-h"><h3>Aktivität</h3></div>
  ${feed.map(feedCard).join('') || '<p class="muted">Noch keine Trainings in der Crew.</p>'}`;
}

/* ===== Sheets ===== */
const swH = (k, t, s) => `<div class="sw"><div><b id="sw-${k}">${t}</b><small>${s}</small></div><button class="tg" role="switch" aria-labelledby="sw-${k}" aria-checked="${!!P[k]}" data-act="pref" data-id="${k}"></button></div>`;
function shMe() {
  const p = S.profile || {}, col = S.tmpColor || colorOf(S.me);
  return `<div class="grab"></div>
  <div class="me-head">${av(S.me, 58, col)}<div><h2 id="shT">${esc(p.name || 'Profil')}</h2><small class="muted">${esc(S.email)}${api && api.demo ? ' · Demo' : ''}</small></div></div>
  <form id="profForm" class="card flat"><label for="pfn" style="margin-top:0">Name</label><input id="pfn" name="name" value="${esc(p.name || '')}" maxlength="30" required>
    <span class="lbl">Farbe</span><div class="colors">${PAL.map(c => `<button type="button" class="cdot" style="--c:${c}" data-act="color" data-id="${c}" aria-label="Farbe wählen" aria-pressed="${c === col}"></button>`).join('')}</div>
    <button class="btn sec wide" style="margin-top:16px">Profil speichern</button></form>
  <h3 class="sh-h">Training</h3>
  ${swH('reps', 'Wiederholungen vorher anzeigen', 'Aus = Blind-Modus: Ziel und letzte Wiederholungen bleiben verborgen. Erst beim Abhaken trägst du ein, wie viele du geschafft hast, und siehst den Vergleich.')}
  ${swH('prev', 'Werte vom letzten Mal', 'Zeigt die Spalte „Vorher“. Antippen übernimmt die Werte.')}
  ${swH('autoRest', 'Pausentimer automatisch', 'Startet nach jedem abgehakten Arbeitssatz.')}
  ${swH('sound', 'Ton bei Pausenende', 'Kurzer Signalton, wenn die Pause vorbei ist.')}
  ${swH('wake', 'Display anlassen', 'Das iPhone geht während des Trainings nicht in den Ruhezustand.')}
  <span class="lbl">Pausenlänge</span><div class="chips">${[60, 90, 120, 150, 180, 240].map(s => `<button class="chip${P.restLen === s ? ' sel' : ''}" data-act="restlen" data-id="${s}">${s < 120 ? s + ' s' : fmt(s / 60) + ' min'}</button>`).join('')}</div>
  <span class="lbl">Steigerung, wenn du das Wiederholungsziel schaffst</span><div class="seg">${[1, 2.5, 5].map(v => `<button data-act="inc" data-id="${v}" aria-pressed="${P.inc === v}">+${fmt(v)} kg</button>`).join('')}</div>
  <h3 class="sh-h">Darstellung</h3><div class="seg">${[['dark', 'Dunkel'], ['light', 'Hell'], ['system', 'Wie iPhone']].map(([k, l]) => `<button data-act="theme" data-id="${k}" aria-pressed="${P.theme === k}">${l}</button>`).join('')}</div>
  <h3 class="sh-h">Crew</h3>
  ${S.crew ? `<div class="code"><div><small>${esc(S.crew.name)}</small><b>${esc(S.crew.code)}</b></div><button class="btn pri sm" data-act="share">${ic('share')}Einladen</button></div><button class="btn wide ${S.arm === 'leave' ? 'danger' : 'ghost'}" style="margin-top:8px" data-act="leavecrew">${S.arm === 'leave' ? 'Wirklich verlassen? Nochmal tippen' : 'Crew verlassen'}</button>` : `<button class="btn sec wide" data-act="crewsetup">Crew gründen oder beitreten</button>`}
  <h3 class="sh-h">Konto</h3>
  ${api && api.demo ? `<button class="btn wide ${S.arm === 'reset' ? 'danger' : 'sec'}" data-act="resetdemo">${S.arm === 'reset' ? 'Wirklich alles zurücksetzen?' : 'Demo-Daten zurücksetzen'}</button>` : `<button class="btn sec wide" data-act="logout">${ic('logout')}Abmelden</button>`}
  <p class="muted small center" style="margin-top:18px">GYVORA ${VERSION}</p>`;
}
function allEx() {
  const m = new Map(); for (const [n, g] of LIB) m.set(low(n), { n, g });
  for (const w of mine()) for (const e of arr(w.exercises)) if (!m.has(low(e.n))) m.set(low(e.n), { n: e.n, g: groupOf(e.n) });
  for (const p of S.plans) for (const d of arr(p.days)) for (const x of arr(d.ex)) if (x && x.n && !m.has(low(x.n))) m.set(low(x.n), { n: x.n, g: groupOf(x.n) });
  return [...m.values()];
}
function plist() {
  const q = low(S.pq), all = allEx(), used = {};
  for (const w of mine()) for (const e of arr(w.exercises)) used[low(e.n)] = (used[low(e.n)] || 0) + 1;
  const L = all.filter(x => (S.pg === 'Alle' || x.g === S.pg) && (!q || low(x.n).includes(q))).sort((a, b) => (used[low(b.n)] || 0) - (used[low(a.n)] || 0) || a.n.localeCompare(b.n, 'de'));
  let h = '';
  if (q && !all.some(x => low(x.n) === q)) h += `<button class="pitem own" data-act="pickex" data-id="${esc(S.pq.trim())}"><span class="gdot">${ic('plus')}</span><span><b>„${esc(S.pq.trim())}“</b><small>Als eigene Übung hinzufügen</small></span></button>`;
  h += L.map(x => { const l = lastSets(x.n), w = l && work(l)[0]; return `<button class="pitem" data-act="pickex" data-id="${esc(x.n)}"><span class="gdot">${esc(x.g.slice(0, 2))}</span><span><b>${esc(x.n)}</b><small>${esc(x.g)}${w ? (P.reps ? ` · zuletzt ${num(w.kg) ? fmt(w.kg) + ' kg × ' : ''}${fmt(w.r, 0)}` : (num(w.kg) ? ` · zuletzt ${fmt(w.kg)} kg` : '')) : ''}</small></span>${ic('plus')}</button>` }).join('');
  return h || '<p class="muted center" style="padding:30px 0">Nichts gefunden – tipp den Namen ein, um sie als eigene Übung anzulegen.</p>';
}
function shPick() {
  return `<div class="grab"></div><h2 id="shT">Übung wählen</h2>
  <div class="search">${ic('search')}<input id="pq" type="search" placeholder="Suchen oder eigene Übung eingeben" value="${esc(S.pq)}" autocomplete="off" enterkeyhint="done"></div>
  <div class="chips" style="margin-top:12px">${['Alle', ...GROUPS].map(g => `<button class="chip${S.pg === g ? ' sel' : ''}" data-act="pg" data-id="${g}">${g}</button>`).join('')}</div>
  <div class="plist" id="plist">${plist()}</div>`;
}
const PL = [[25, '#d42a2a', 120, 22], [20, '#1f5fbf', 120, 19], [15, '#f2b705', 106, 17], [10, '#2f9e44', 92, 15], [5, '#f4f4f1', 66, 11], [2.5, '#2b2d31', 52, 9], [1.25, '#b9bcc2', 44, 7]];
function drawBar(kg) {
  const svg = $('#bar'), tx = $('#barTxt'); if (!svg) return;
  let g = '<rect x="10" y="64" width="580" height="12" rx="6" fill="#8d9097"/><rect x="186" y="54" width="12" height="32" rx="2" fill="#5f6269"/><rect x="402" y="54" width="12" height="32" rx="2" fill="#5f6269"/>';
  let r = (kg - 20) / 2; const out = []; if (r > 0) for (const p of PL) while (r >= p[0] - 1e-9) { out.push(p); r -= p[0] }
  let xr = 414, xl = 186;
  for (const [, c, h, t] of out) { const y = 70 - h / 2; for (const x of [xr, xl - t]) g += `<rect x="${x}" y="${y}" width="${t}" height="${h}" rx="3" fill="${c}" stroke="rgba(0,0,0,.35)"/><rect x="${x + 2}" y="${y + 4}" width="2" height="${h - 8}" fill="#fff" opacity=".3"/>`; xr += t + 1; xl -= t + 1 }
  svg.innerHTML = g;
  tx.textContent = !kg ? 'Gewicht eingeben' : kg < 20 ? `${fmt(kg)} kg – leichter als die Stange` : `Je Seite: ${out.length ? out.map(p => fmt(p[0])).join(' + ') + ' kg' : 'keine Scheiben'}${r > .01 ? ` (Rest ${fmt(r * 2)} kg passt nicht)` : ''}`;
}
function shPlates() {
  const e = W && W.ex[S.sheet.i]; if (!e) return '';
  const s = e.sets.find(x => !x.done && num(x.kg) > 0) || [...e.sets].reverse().find(x => num(x.kg) > 0);
  return `<div class="grab"></div><h2 id="shT">Scheibenrechner</h2><p class="muted">${esc(e.n)} · Langhantelstange 20 kg</p>
  <div class="barfig"><svg id="bar" viewBox="0 0 600 140" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Beladung der Langhantel"></svg></div><p id="barTxt" class="bartxt"></p>
  <label for="pcKg">Gesamtgewicht in kg</label><input id="pcKg" type="number" inputmode="decimal" step="0.5" min="0" value="${s ? num(s.kg) : ''}">
  <button class="btn pri wide" style="margin-top:16px" data-act="closesheet">Schließen</button>`;
}
function shReps() {
  const { i, j, edit } = S.sheet, e = W && W.ex[i], s = e && e.sets[j]; if (!s) return '';
  const pv = (lastSets(e.n) || [])[j], pr = pv ? num(pv.r) : 0, n = e.sets.slice(0, j + 1).filter(x => !x.w).length, cur = edit ? num(s.r) : 0;
  return `<div class="grab"></div><h2 id="shT">Wie viele hast du geschafft?</h2>
  <p class="muted">${esc(e.n)} · Satz ${n}${num(s.kg) ? ' · ' + fmt(s.kg) + ' kg' : ''}</p>
  ${pr ? `<div class="reveal">${ic('timer')}<span>Letztes Mal: <b>${fmt(pr, 0)} Wdh.</b>${num(pv.kg) ? ' mit ' + fmt(pv.kg) + ' kg' : ''}</span></div>` : ''}
  ${e.tr ? `<p class="muted small" style="margin-top:6px">Ziel laut Plan: ${esc(e.tr)} Wdh.</p>` : ''}
  <div class="rgrid">${Array.from({ length: 24 }, (_, k) => k + 1).map(v => `<button class="rnum${v === cur ? ' sel' : ''}${v === pr ? ' last' : ''}" data-act="setreps" data-id="${v}" aria-label="${v} Wiederholungen${v === pr ? ' (letztes Mal)' : ''}">${v}</button>`).join('')}</div>
  <form id="repsForm" class="row" style="margin-top:12px;flex-wrap:nowrap"><input name="r" type="number" inputmode="numeric" min="0" max="300" placeholder="Andere Zahl" aria-label="Andere Anzahl Wiederholungen"><button class="btn sec">OK</button></form>
  <button class="btn ghost wide" style="margin-top:8px" data-act="closesheet">Abbrechen</button>`;
}
function shNewPw() { return `<div class="grab"></div><h2 id="shT">Neues Passwort</h2><p class="muted">Leg ein neues Passwort für dein Konto fest.</p><form id="pwForm"><label for="npw">Neues Passwort</label><input id="npw" name="pw" type="password" minlength="6" autocomplete="new-password" required><p class="err" id="pwErr"></p><button class="btn pri wide" style="margin-top:16px">Speichern</button></form>` }
function shSum() {
  const { w, queued } = S.sheet, crs = S.sheet.crs || [], ex = arr(w.exercises), prs = arr(w.prs), reps = ex.reduce((a, e) => a + work(e.sets).reduce((b, s) => b + num(s.r), 0), 0), nm = first(S.profile?.name);
  return `<div class="grab"></div><div class="sum"><div class="sum-badge">${LOGO('', true)}</div>
  <h2 id="shT">${crs.length ? 'Neuer Crew-Rekord' : prs.length ? 'Neuer Rekord' : 'Stark gemacht'}${nm ? ', ' + esc(nm) : ''}!</h2><p class="muted">${esc(wTitle(w))} · ${esc(dayFmt(ts(w)))}</p>
  <div class="sum-grid"><div><b data-count="${w.duration_min}">${w.duration_min}</b><span>Minuten</span></div><div><b data-count="${setsCount(ex)}">${setsCount(ex)}</b><span>Arbeitssätze</span></div><div><b data-count="${(+w.volume || 0) / 1000}" data-dec="2">${fmt((+w.volume || 0) / 1000, 2)}</b><span>Tonnen bewegt</span></div><div><b data-count="${reps}">${reps}</b><span>Wiederholungen</span></div></div>
  ${crs.length ? `<div class="prbox">${crs.map(c => `<div class="rec"><span class="ti crown">${ic('crown')}</span><div><b>${esc(c.n)} · ${fmt(c.kg)} kg</b><small>${c.prev === S.me ? 'Du hast deinen eigenen Crew-Rekord verbessert.' : `Du hast ${esc(first(nameOf(c.prev)))} vom Thron gestoßen!`}</small></div></div>`).join('')}</div>` : ''}
  ${prs.length ? `<div class="prbox">${prs.map(n => `<div class="rec"><span class="ti gold">${ic('trophy')}</span><div><b>${esc(n)}</b><small>Neues geschätztes 1RM: ${fmt(bestOf(ex.find(e => e.n === n)))} kg</small></div></div>`).join('')}</div>` : ''}
  ${queued ? `<div class="note warn">${ic('wifi')}<p>Du bist offline – das Training wird automatisch hochgeladen, sobald du wieder Netz hast.</p></div>` : ''}
  <button class="btn pri big" data-act="sumdone">Fertig</button></div>`;
}
function renderSheet() {
  const p = $('#panel'), k = S.sheet && (S.sheet.k || S.sheet);
  if (!k) return;
  p.innerHTML = k === 'me' ? shMe() : k === 'pick' ? shPick() : k === 'plates' ? shPlates() : k === 'newpw' ? shNewPw() : k === 'reps' ? shReps() : k === 'sum' ? shSum() : '';
  if (k === 'plates') drawBar(num($('#pcKg') && $('#pcKg').value));
}
function openSheet(x) { S.sheet = x; renderSheet(); const sh = $('#sheet'); $('#panel').scrollTop = 0; requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('open'))) }
function closeSheet() { $('#sheet').classList.remove('open'); const was = S.sheet; S.sheet = null; S.tmpColor = null; setTimeout(() => { if (!S.sheet) $('#panel').innerHTML = '' }, 460); return was }

/* ===== Rendern ===== */
const needsCrew = () => !!(S.me && S.loaded && !S.profile?.crew_id && !S.skipCrew);
function appbarUpdate() {
  if (S.me) $('#meBtn').innerHTML = av(S.me, 34);
  const s = $('#sync'), ob = outbox().length;
  s.className = 'sync' + (api && api.demo ? ' demo' : (S.offline || ob ? ' off' : ''));
  s.lastElementChild.textContent = api && api.demo ? 'Demo' : S.offline ? 'Offline' : ob ? 'Upload ausstehend' : 'Live';
}
function render() {
  const bare = !!S.fatal || !S.me || !S.loaded || needsCrew();
  document.body.classList.toggle('bare', bare);
  let h;
  if (S.fatal) h = `<div class="center-msg">${LOGO()}<p>${esc(S.fatal)}</p><button class="btn pri" data-act="reload">Neu laden</button></div>`;
  else if (!S.me) h = vAuth();
  else if (!S.loaded) h = vSkeleton();
  else if (needsCrew()) h = vOnboard();
  else { CREV = S.crew ? crewEvents(crewIdsNow()) : {}; h = ({ home: vHome, plaene: vPlans, fortschritt: vProgress, crew: vCrew })[S.view]() }
  main.innerHTML = h;
  if (S.animate) { main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter'); S.animate = false; countUp(main) }
  else main.classList.remove('enter');
  $$('.tabs a').forEach(a => a.getAttribute('href') === '#' + S.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  appbarUpdate();
  chartRO.disconnect(); ['chart', 'bwchart'].forEach(id => { const s = $('#' + id); if (s) chartRO.observe(s) }); drawCharts();
  tickClock(); tickRest();
}

/* ===== Diagramme ===== */
function exSeries(n) { return mine().slice().reverse().map(w => { const e = arr(w.exercises).find(x => low(x.n) === low(n)), b = e ? bestOf(e) : 0; return b ? { t: ts(w), v: b } : null }).filter(Boolean) }
function drawLine(svg, pts, unit, small) {
  const Wd = svg.clientWidth, H = svg.clientHeight; if (!Wd || !H) return;
  if (!pts.length) { svg.innerHTML = `<text class="ax" x="${Wd / 2}" y="${H / 2}" text-anchor="middle">Noch keine Sätze mit Gewicht</text>`; return }
  const L = small ? 6 : 40, R = small ? 8 : 14, T = small ? 10 : 24, B = small ? 8 : 26, vs = pts.map(p => p.v);
  let lo = Math.min(...vs), hi = Math.max(...vs); if (hi - lo < (small ? 2 : 6)) { const m = (hi + lo) / 2, h = small ? 1 : 3; lo = m - h; hi = m + h }
  const pad = (hi - lo) * .15; lo -= pad; hi += pad; if (!small) lo = Math.max(0, lo);
  const x = i => pts.length === 1 ? L + (Wd - L - R) / 2 : L + i * (Wd - L - R) / (pts.length - 1), y = v => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
  const gid = 'g-' + svg.id, line = pts.map((p, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join('');
  let g = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:#e8202e;stop-opacity:.35"/><stop offset="1" style="stop-color:#e8202e;stop-opacity:0"/></linearGradient></defs>`;
  if (!small) for (let k = 0; k <= 3; k++) { const v = lo + (hi - lo) * k / 3; g += `<line class="gl" x1="${L}" x2="${Wd - R}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${fmt(Math.round(v), 0)}</text>` }
  if (pts.length > 1) g += `<path d="${line}L${x(pts.length - 1).toFixed(1)} ${H - B}L${x(0).toFixed(1)} ${H - B}Z" fill="url(#${gid})"/>`;
  g += `<path class="ln" d="${line}" pathLength="100"/>`;
  const lp = pts[pts.length - 1];
  if (!small && pts.length <= 30) g += pts.slice(0, -1).map((p, i) => `<circle class="dt" cx="${x(i)}" cy="${y(p.v)}" r="3"/>`).join('');
  g += `<circle class="dt last" cx="${x(pts.length - 1)}" cy="${y(lp.v)}" r="5.5"/>`;
  if (!small) {
    const dl = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
    g += `<text class="lab" x="${Math.min(x(pts.length - 1), Wd - R)}" y="${y(lp.v) - 13}" text-anchor="end">${fmt(lp.v)} ${unit}</text>`;
    g += `<text class="ax" x="${x(0)}" y="${H - 6}" text-anchor="${pts.length === 1 ? 'middle' : 'start'}">${esc(dl(pts[0].t))}</text>`;
    if (pts.length > 1) g += `<text class="ax" x="${x(pts.length - 1)}" y="${H - 6}" text-anchor="end">${esc(dl(lp.t))}</text>`;
  }
  svg.innerHTML = g;
}
function drawCharts() {
  const a = $('#chart'); if (a) drawLine(a, exSeries(S.exSel), 'kg');
  const b = $('#bwchart'); if (b) drawLine(b, S.bw.slice().sort((p, q) => p.day < q.day ? -1 : 1).map(e => ({ t: Date.parse(e.day), v: num(e.kg) })), 'kg', true);
}
const chartRO = new ResizeObserver(() => drawCharts());

/* ===== Routing ===== */
const VIEWS = ['home', 'plaene', 'fortschritt', 'crew'];
function route() { const h = location.hash.slice(1); S.view = VIEWS.includes(h) ? h : 'home'; S.arm = null; S.animate = true; render(); scrollTo({ top: 0 }) }
addEventListener('hashchange', route);
function go(v) { if (location.hash === '#' + v) { S.animate = true; render(); scrollTo({ top: 0 }) } else location.hash = '#' + v }

/* ===== Training-Aktionen ===== */
const saveDraft = () => ls.set('gv-draft', W);
function mkEx(n, count, tr, kg0) {
  const sg = suggest(n, tr), l = lastSets(n), wl_ = l ? work(l) : [];
  const sets = Array.from({ length: Math.max(1, Math.min(12, count)) }, (_, k) => { const p = wl_[Math.min(k, wl_.length - 1)]; return { kg: String((sg ? sg.kg : (p && num(p.kg))) || kg0 || ''), r: '', tr: String(sg ? sg.r : (range(tr)[0] || (p && num(p.r)) || '')), w: false, done: false } });
  return { n: String(n), tr: String(tr || ''), c: false, sg, sets };
}
function startFrom(p, i) {
  const d = arr(p.days)[i]; if (!d) return; unlockAudio();
  W = { id: uuid(), title: d.name, plan_id: p.id, plan_name: p.name, day_name: d.name, day_idx: i, start: Date.now(), note: '', ex: arr(d.ex).filter(x => x && x.n).map(x => mkEx(x.n, num(x.s) || 3, x.r, x.kg)) };
  saveDraft(); wake(); go('home');
}
function tick(i, j) {
  const e = W.ex[i], s = e && e.sets[j]; if (!s) return; unlockAudio();
  if (!s.done && !P.reps && !s.w) { openSheet({ k: 'reps', i, j }); return }
  if (!s.done) {
    if (!s.r) { const pv = (lastSets(e.n) || [])[j]; s.r = String(num(s.tr) || (pv && num(pv.r)) || '') }
    if (!s.kg && j > 0) s.kg = e.sets[j - 1].kg;
    if (P.autoRest && !s.w) restStart();
    try { navigator.vibrate && navigator.vibrate(12) } catch (_) { }
  }
  s.done = !s.done; saveDraft();
  if (!P.reps && !s.w) { render(); updTotals(); return }
  const row = $(`.sr[data-i="${i}"][data-j="${j}"]`);
  if (row) {
    row.classList.toggle('done', s.done);
    const ki = row.querySelector('[data-f="kg"]'), ri = row.querySelector('[data-f="r"]'); if (ki) ki.value = s.kg; if (ri) ri.value = s.r;
    const b = row.querySelector('.chk'); b.setAttribute('aria-pressed', s.done); b.classList.remove('pop'); void b.offsetWidth; if (s.done) b.classList.add('pop');
  }
  updEx(i); updTotals();
  if (s.done && e.sets.every(x => x.done)) setTimeout(() => { if (W && W.ex[i] === e && e.sets.every(x => x.done) && !isTyping()) { e.c = true; saveDraft(); render() } }, 900);
}
function updEx(i) {
  const e = W.ex[i], card = $(`.exc[data-ex="${i}"]`); if (!card) return;
  const d = e.sets.filter(s => s.done).length, t = e.sets.length, fin = t > 0 && d === t;
  card.classList.toggle('fin', fin);
  const rp = card.querySelector('.rp'); rp.style.strokeDashoffset = String(100 - (t ? d / t * 100 : 0)); rp.style.opacity = d ? 1 : 0;
  card.querySelector('.ring b').innerHTML = fin ? ic('check') : d;
  card.querySelector('.cnt').textContent = `${d} von ${t} Sätzen`;
}
function updTotals() {
  const all = W.ex.flatMap(e => e.sets), dn = all.filter(s => s.done).length;
  const a = $('#wdone'); if (a) a.textContent = dn;
  const b = $('#wprog'); if (b) b.style.width = (all.length ? dn / all.length * 100 : 0) + '%';
  const v = $('#wvol'); if (v) v.textContent = fmt(liveVol() / 1000, 2);
}
function saveReps(r) {
  const { i, j, edit } = S.sheet || {}, e = W && W.ex[i], s = e && e.sets[j]; if (!s) return;
  s.r = String(Math.max(0, Math.round(r)));
  if (!edit) { if (!s.kg && j > 0) s.kg = e.sets[j - 1].kg; s.done = true; if (P.autoRest) restStart(); try { navigator.vibrate && navigator.vibrate(12) } catch (_) { } }
  saveDraft(); closeSheet(); render();
  const b = $(`.sr[data-i="${i}"][data-j="${j}"] .chk`); if (b) b.classList.add('pop');
  repsFeedback(e, j, s);
  if (!edit && e.sets.every(x => x.done)) setTimeout(() => { if (W && W.ex[i] === e && e.sets.every(x => x.done) && !isTyping()) { e.c = true; saveDraft(); render() } }, 1100);
}
function repsFeedback(e, j, s) {
  const pv = (lastSets(e.n) || [])[j]; if (!pv || s.w || !num(pv.r)) return;
  const dk = Math.round((num(s.kg) - num(pv.kg)) * 100) / 100, dr = num(s.r) - num(pv.r);
  if (dk > 0) toast(`${fmt(dk)} kg mehr als letztes Mal – stark!`);
  else if (dk === 0 && dr > 0) toast(`+${dr} ${dr === 1 ? 'Wiederholung' : 'Wiederholungen'} mehr als letztes Mal – stark!`);
  else if (dk === 0 && dr === 0) toast('Genauso viele wie letztes Mal.');
  else if (dk === 0) toast(`${-dr} weniger als letztes Mal – dranbleiben.`);
}
async function finish() {
  const exs = W.ex.map(e => ({ n: e.n, sets: e.sets.filter(s => s.done).map(s => { const o = { kg: num(s.kg), r: num(s.r) }; if (s.w) o.w = true; return o }) })).filter(e => e.sets.length);
  if (!exs.length) { toast('Hak mindestens einen Satz ab, bevor du speicherst.'); return }
  const prev = mine();
  const prs = exs.filter(e => { const b = bestOf(e); return b > 0 && prev.some(w => arr(w.exercises).some(x => low(x.n) === low(e.n))) && b > bestIn(e.n, prev) + .01 }).map(e => e.n);
  const cprev = S.crew ? WK().filter(x => crewIdsNow().includes(x.owner)) : [];
  const crs = exs.map(e => { const mx = topKg(e); if (!mx) return null; let b = 0, bo = null; for (const x of cprev) for (const y of arr(x.exercises)) if (low(y.n) === low(e.n)) { const t = topKg(y); if (t > b) { b = t; bo = x.owner } } return b > 0 && mx > b + 1e-9 ? { n: e.n, kg: mx, prev: bo } : null }).filter(Boolean);
  const now = Date.now();
  const w = { id: W.id || uuid(), owner: S.me, plan_id: W.plan_id || null, plan_name: W.plan_name || null, day_name: W.day_name || null, day_idx: W.day_idx ?? null, started_at: new Date(W.start).toISOString(), finished_at: new Date(now).toISOString(), duration_min: Math.max(1, Math.round((now - W.start) / 60000)), exercises: exs, volume: Math.round(volOf(exs)), prs, note: (W.note || '').trim() || null };
  let queued = false;
  try { await api.saveWorkout(w) }
  catch (e) { if (isNet(e)) { ls.set('gv-outbox', [...outbox().filter(o => o.id !== w.id), w]); queued = true } else { fail(e); return } }
  W = null; ls.set('gv-draft', null); restStop(); releaseWake();
  S.animate = true; render(); scrollTo({ top: 0 });
  openSheet({ k: 'sum', w, queued, crs }); countUp($('#panel')); confetti(crs.length ? 280 : prs.length ? 200 : 110);
  reload();
}

/* ===== Plan-Aktionen ===== */
function openEdit(p, isNew) {
  S.edit = { id: isNew ? uuid() : p.id, isNew, name: String(p.name || ''), note: String(p.note || ''),
    days: (arr(p.days).length ? arr(p.days) : [{ name: 'Tag A', ex: [] }]).map(d => ({ name: String(d.name || ''), ex: arr(d.ex).map(x => ({ n: String(x.n || ''), s: String(x.s || ''), r: String(x.r || ''), kg: String(x.kg || '') })) })) };
  go('plaene');
}
function cleanPlan(E) {
  return { id: E.id, owner: S.me, name: E.name.trim() || 'Mein Plan', note: E.note.trim() || null, updated_at: new Date().toISOString(),
    days: E.days.map((d, i) => ({ name: d.name.trim() || 'Tag ' + (i + 1), ex: d.ex.filter(x => x.n.trim()).map(x => ({ n: x.n.trim(), s: String(x.s || '3').trim(), r: String(x.r || '').trim(), kg: String(x.kg || '').trim() })) })) };
}

async function shareCrew() {
  if (!S.crew) return;
  const url = location.origin + location.pathname, text = `Trainier mit mir bei GYVORA! Crew „${S.crew.name}“ – Einladungscode: ${S.crew.code}`;
  try { if (navigator.share) { await navigator.share({ title: 'GYVORA', text, url }); return } } catch (e) { if (e && e.name === 'AbortError') return }
  try { await navigator.clipboard.writeText(text + '\n' + url); toast('Einladung kopiert – schick sie deinen Freunden.') } catch (e) { toast('Dein Code: ' + S.crew.code) }
}
function authErr(e) {
  const m = String(e && e.message || e || '');
  if (/invalid login/i.test(m)) return 'E-Mail oder Passwort stimmt nicht.';
  if (/already registered|already been registered|already exists/i.test(m)) return 'Mit dieser E-Mail gibt es schon ein Konto.';
  if (/not confirmed/i.test(m)) return 'Bitte bestätige zuerst den Link in deiner E-Mail.';
  if (/password/i.test(m) && /6|short|least/i.test(m)) return 'Das Passwort braucht mindestens 6 Zeichen.';
  if (/valid email|invalid email|email address/i.test(m)) return 'Bitte gib eine gültige E-Mail-Adresse ein.';
  if (/rate limit|too many/i.test(m)) return 'Zu viele Versuche – warte kurz und probier es dann nochmal.';
  if (isNet(e)) return 'Keine Verbindung. Bist du online?';
  return m || 'Unbekannter Fehler.';
}
async function afterLogin() {
  const s = await api.session(); if (!s) return;
  S.me = s.user.id; S.email = s.user.email || ''; S.loaded = false; S.authMsg = ''; S.animate = true; render();
  await reload(); if (!subscribed) { api.subscribe(debReload); subscribed = true }
  S.animate = true; render(); flushOutbox();
}

/* ===== Events ===== */
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-act]'); if (!b || b.disabled) return;
  const a = b.dataset.act, i = +b.dataset.i, j = +b.dataset.j, d = +b.dataset.d, k = +b.dataset.k, id = b.dataset.id;
  if (!['cancel', 'rmex', 'delplan', 'dellog', 'leavecrew', 'resetdemo'].includes(a) && S.arm) { S.arm = null; if (!['pref', 'color', 'restlen', 'inc', 'theme'].includes(a)) { render(); if (S.sheet) renderSheet() } }
  switch (a) {
    case 'reload': location.reload(); break;
    case 'menu': if (S.me && S.loaded) openSheet('me'); break;
    case 'closesheet': closeSheet(); break;
    case 'sumdone': closeSheet(); go('fortschritt'); break;
    case 'togglereps': P.reps = !P.reps; saveP(); render(); toast(P.reps ? 'Wiederholungen werden wieder angezeigt.' : 'Blind-Modus: Du siehst die Wiederholungen erst beim Abhaken.'); break;
    case 'setreps': saveReps(+id); break;
    case 'editreps': openSheet({ k: 'reps', i, j, edit: true }); break;
    case 'pref': P[id] = !P[id]; saveP(); b.setAttribute('aria-checked', P[id]); if (W && (id === 'reps' || id === 'prev')) render(); if (id === 'wake') P.wake ? wake() : releaseWake(); break;
    case 'restlen': P.restLen = +id; saveP(); renderSheet(); break;
    case 'inc': P.inc = +id; saveP(); renderSheet(); break;
    case 'theme': P.theme = id; saveP(); renderSheet(); break;
    case 'color': S.tmpColor = id; renderSheet(); break;
    case 'hintoff': ls.set('gv-hint-off', true); render(); break;
    case 'authmode': S.authMode = id; S.authMsg = ''; render(); break;
    case 'forgot': {
      const em = ($('#ae') || {}).value || '', err = $('#authErr');
      if (!em.trim()) { err.textContent = 'Gib oben deine E-Mail ein, dann schicken wir dir einen Link.'; break }
      try { await api.resetPw(em.trim()); S.authMsg = 'Wir haben dir einen Link zum Zurücksetzen geschickt.'; S.afEmail = em; render() } catch (e) { err.textContent = authErr(e) }
      break;
    }
    case 'logout': try { await api.signOut() } catch (e) { } ls.set('gv-cache:' + S.me, null); Object.assign(S, { me: null, profile: null, crew: null, members: [], plans: [], workouts: [], kudos: [], bw: [], loaded: false, authMode: 'login' }); W = null; ls.set('gv-draft', null); closeSheet(); render(); break;
    case 'resetdemo': if (armed('reset')) { api.reset(); ls.set('gv-draft', null); location.reload() } break;
    case 'skipcrew': S.skipCrew = true; ls.set('gv-skipcrew', true); S.animate = true; render(); break;
    case 'crewsetup': S.skipCrew = false; ls.set('gv-skipcrew', false); if (S.sheet) closeSheet(); if (S.crew) break; S.animate = true; render(); scrollTo({ top: 0 }); break;
    case 'share': shareCrew(); break;
    case 'leavecrew': if (armed('leave')) { try { await api.leaveCrew(); closeSheet(); S.skipCrew = false; ls.set('gv-skipcrew', false); await reload(); S.animate = true; render() } catch (e) { fail(e) } } break;
    case 'pick': S.pick = id; render(); break;
    case 'start': { const [pid, di] = String(S.pick || '').split('|'), p = S.plans.find(x => x.id === pid); if (p) { startFrom(p, +di); scrollTo({ top: 0 }) } break }
    case 'startplan': { const [pid, di] = String(id).split('|'), p = S.plans.find(x => x.id === pid); if (p) { if (W) { toast('Beende erst dein laufendes Training.'); go('home'); break } S.pick = id; startFrom(p, +di) } break }
    case 'startfree': unlockAudio(); W = { id: uuid(), title: 'Freies Training', plan_id: null, plan_name: null, day_name: null, day_idx: null, start: Date.now(), note: '', ex: [] }; saveDraft(); wake(); render(); openSheet({ k: 'pick', t: 'w' }); break;
    case 'toggle': W.ex[i].c = !W.ex[i].c; saveDraft(); render(); break;
    case 'warm': W.ex[i].sets[j].w = !W.ex[i].sets[j].w; saveDraft(); render(); break;
    case 'tick': tick(i, j); break;
    case 'copyprev': { const pv = (lastSets(W.ex[i].n) || [])[j], s = W.ex[i].sets[j]; if (pv && s) { s.kg = String(num(pv.kg) || ''); if (P.reps) s.r = String(num(pv.r) || ''); saveDraft(); render() } break }
    case 'addset': { const st = W.ex[i].sets, l = st[st.length - 1] || {}; st.push({ kg: l.kg || '', r: '', tr: l.tr || l.r || '', w: false, done: false }); W.ex[i].c = false; saveDraft(); render(); break }
    case 'rmset': W.ex[i].sets.pop(); saveDraft(); render(); break;
    case 'exup': if (i > 0) { [W.ex[i - 1], W.ex[i]] = [W.ex[i], W.ex[i - 1]]; saveDraft(); render() } break;
    case 'exdown': if (i < W.ex.length - 1) { [W.ex[i + 1], W.ex[i]] = [W.ex[i], W.ex[i + 1]]; saveDraft(); render() } break;
    case 'rmex': if (armed('x' + i)) { W.ex.splice(i, 1); saveDraft(); render() } break;
    case 'plates': openSheet({ k: 'plates', i }); break;
    case 'openpick': S.pq = ''; S.pg = 'Alle'; openSheet({ k: 'pick', t: id, d }); break;
    case 'pg': S.pg = id; renderSheet(); break;
    case 'pickex': {
      const t = S.sheet && S.sheet.t, dd = S.sheet && S.sheet.d; closeSheet(); S.pq = '';
      if (t === 'p' && S.edit && S.edit.days[dd]) { S.edit.days[dd].ex.push({ n: id, s: '3', r: '8-12', kg: '' }); render() }
      else if (W) { W.ex.push(mkEx(id, 3, '', '')); saveDraft(); render(); const c = $$('.exc'); c.length && c[c.length - 1].scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'center' }) }
      break;
    }
    case 'restm': RT.end = Math.max(Date.now() + 1000, RT.end - 15000); tickRest(); break;
    case 'restp': RT.end = Math.max(RT.end, Date.now()) + 15000; RT.len += 15; RT.beeped = false; tickRest(); break;
    case 'restskip': restStop(); break;
    case 'cancel': if (armed('cancel')) { W = null; ls.set('gv-draft', null); restStop(); releaseWake(); S.animate = true; render() } break;
    case 'finish': b.disabled = true; await finish(); b.disabled = false; break;
    case 'newplan': openEdit({ name: '', days: [{ name: 'Tag A', ex: [{ n: '', s: '3', r: '8-12', kg: '' }] }] }, true); break;
    case 'tpl': openEdit(TPL[id], true); break;
    case 'editplan': { const p = S.plans.find(x => x.id === id); if (p) openEdit(p, false); break }
    case 'copyplan': { const p = S.plans.find(x => x.id === id); if (p) openEdit({ ...p, name: p.name + ' (von ' + first(nameOf(p.owner)) + ')' }, true); break }
    case 'delplan': if (armed('p' + id)) { try { await api.deletePlan(id); toast('Plan gelöscht.'); await reload() } catch (e) { fail(e) } } break;
    case 'addday': S.edit.days.push({ name: 'Tag ' + String.fromCharCode(65 + S.edit.days.length), ex: [{ n: '', s: '3', r: '8-12', kg: '' }] }); render(); break;
    case 'rmday': S.edit.days.splice(d, 1); render(); break;
    case 'rowup': { const ex = S.edit.days[d].ex; if (k > 0) { [ex[k - 1], ex[k]] = [ex[k], ex[k - 1]]; render() } break }
    case 'rmrow': S.edit.days[d].ex.splice(k, 1); render(); break;
    case 'saveplan': {
      const p = cleanPlan(S.edit); if (!p.days.some(x => x.ex.length)) { toast('Trag mindestens eine Übung ein.'); break }
      b.disabled = true;
      try { await api.savePlan(p); S.edit = null; toast('Plan gespeichert.'); await reload(); S.animate = true; render(); scrollTo({ top: 0 }) } catch (e) { fail(e); b.disabled = false }
      break;
    }
    case 'canceledit': S.edit = null; S.animate = true; render(); break;
    case 'exsel': S.exSel = id; render(); break;
    case 'dellog': if (armed('l' + id)) { try { if (outbox().some(o => o.id === id)) ls.set('gv-outbox', outbox().filter(o => o.id !== id)); else await api.deleteWorkout(id); toast('Training gelöscht.'); await reload() } catch (e) { fail(e) } } break;
    case 'lbmode': S.lbMode = id; render(); break;
    case 'recmode': S.recMode = id; render(); break;
    case 'recall': S.recAll = !S.recAll; render(); break;
    case 'kudo': {
      const w = WK().find(x => x.id === id); if (!w || w.owner === S.me) break;
      const on = S.kudos.some(x => x.workout_id === id && x.user_id === S.me), before = S.kudos;
      S.kudos = on ? S.kudos.filter(x => !(x.workout_id === id && x.user_id === S.me)) : [...S.kudos, { workout_id: id, user_id: S.me }];
      const n = S.kudos.filter(x => x.workout_id === id).length;
      b.classList.toggle('on', !on); b.setAttribute('aria-pressed', !on); b.querySelector('.kn').textContent = n || ''; b.classList.remove('pop'); void b.offsetWidth; if (!on) b.classList.add('pop');
      try { navigator.vibrate && navigator.vibrate(10) } catch (_) { }
      try { await api.kudos(id, !on) } catch (e) { S.kudos = before; fail(e); render() }
      break;
    }
  }
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'pq') { S.pq = t.value; $('#plist').innerHTML = plist(); return }
  if (t.id === 'pcKg') { drawBar(num(t.value)); return }
  if (t.id === 'wnote' && W) { W.note = t.value; saveDraft(); return }
  if (t.id === 'ae') { S.afEmail = t.value; return }
  if (t.dataset.f && W) {
    const i = +t.dataset.i, j = +t.dataset.j, e = W.ex[i], s = e && e.sets[j]; if (!s) return;
    const f = t.dataset.f, old = s[f]; s[f] = t.value;
    if (f === 'kg' && !s.w) for (let k = j + 1; k < e.sets.length; k++) { const o = e.sets[k]; if (!o.done && !o.w && (o.kg === old || o.kg === '')) { o.kg = t.value; const inp = $(`.sr[data-i="${i}"][data-j="${k}"] [data-f="kg"]`); if (inp) inp.value = t.value } }
    saveDraft(); if (s.done) updTotals(); return;
  }
  if (t.dataset.e && S.edit) {
    const E = S.edit, f = t.dataset.e;
    if (f === 'name' || f === 'note') E[f] = t.value; else if (f === 'dname') E.days[+t.dataset.d].name = t.value; else E.days[+t.dataset.d].ex[+t.dataset.k][f] = t.value;
  }
});
document.addEventListener('toggle', ev => { const d = ev.target; if (d.classList && (d.classList.contains('hist') || d.classList.contains('crec'))) { d.open ? S.openH.add(d.dataset.id) : S.openH.delete(d.dataset.id) } }, true);
document.addEventListener('focusout', () => setTimeout(() => { if (pending && !isTyping()) { pending = false; render() } }, 0));
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && S.sheet) { const w = closeSheet(); if (w && w.k === 'sum') go('fortschritt') } if (ev.key === 'Enter' && ev.target.id === 'pq') { ev.preventDefault(); const f = $('#plist .pitem'); f && f.click() } });
document.addEventListener('submit', async ev => {
  const f = ev.target; ev.preventDefault();
  const fd = Object.fromEntries(new FormData(f)), btn = f.querySelector('button:not([type=button])');
  const busy = on => { if (btn) btn.disabled = on };
  if (f.id === 'authForm') {
    const err = $('#authErr'); err.textContent = '';
    const em = String(fd.email || '').trim(), pw = String(fd.password || '');
    if (!em || !pw) { err.textContent = 'Bitte E-Mail und Passwort eingeben.'; return }
    busy(true);
    try {
      if (S.authMode === 'signup') {
        const nm = String(fd.name || '').trim(); if (!nm) throw new Error('Bitte gib einen Namen ein.');
        const has = await api.signUp(em, pw, nm);
        if (!has) { S.authMode = 'login'; S.afEmail = em; S.authMsg = 'Fast geschafft! Bestätige den Link in deiner E-Mail und melde dich dann hier an.'; render(); return }
      } else await api.signIn(em, pw);
      await afterLogin();
    } catch (e) { err.textContent = authErr(e); busy(false) }
  }
  if (f.id === 'crewCreate') {
    const nm = String(fd.cname || '').trim(), err = $('#createErr'); if (!nm) { err.textContent = 'Gib deiner Crew einen Namen.'; return }
    busy(true);
    try { const code = await api.createCrew(nm); await reload(); S.animate = true; render(); toast(`Crew „${nm}“ gegründet – dein Code: ${code}`); go('crew') } catch (e) { err.textContent = String(e.message || e); busy(false) }
  }
  if (f.id === 'crewJoin') {
    const code = String(fd.code || '').trim().toUpperCase(), err = $('#joinErr'); if (code.length < 4) { err.textContent = 'Der Code hat 6 Zeichen.'; return }
    busy(true);
    try { const nm = await api.joinCrew(code); await reload(); S.animate = true; render(); toast(`Willkommen in „${nm || 'deiner Crew'}“!`); go('crew') } catch (e) { err.textContent = /ungültig|invalid/i.test(String(e.message)) ? String(e.message) : 'Beitritt hat nicht geklappt: ' + String(e.message || e); busy(false) }
  }
  if (f.id === 'repsForm') { const r = num(fd.r); if (String(fd.r || '').trim() === '' || r < 0) return; saveReps(r); return }
  if (f.id === 'profForm') {
    const nm = String(fd.name || '').trim(); if (!nm) return;
    busy(true);
    try { await api.updateProfile({ name: nm.slice(0, 30), color: S.tmpColor || colorOf(S.me) }); await reload(); toast('Profil gespeichert.'); renderSheet() } catch (e) { fail(e); busy(false) }
  }
  if (f.id === 'bwForm') {
    const kg = num(fd.kg), day = String(fd.day || todayStr()); if (!(kg > 20 && kg < 400)) { toast('Bitte ein gültiges Gewicht eingeben.'); return }
    busy(true);
    try { await api.addBw({ day, kg }); await reload(); toast('Gewicht eingetragen.') } catch (e) { fail(e); busy(false) }
  }
  if (f.id === 'pwForm') {
    const err = $('#pwErr'); busy(true);
    try { await api.updatePw(String(fd.pw || '')); closeSheet(); toast('Passwort geändert.') } catch (e) { err.textContent = authErr(e); busy(false) }
  }
});

/* ===== Start ===== */
function hideSplash() { const s = $('#splash'); if (!s || s.classList.contains('out')) return; const wait = Math.max(0, 1300 - performance.now()); setTimeout(() => { s.classList.add('out'); setTimeout(() => s.remove(), 600) }, wait) }
async function boot() {
  applyTheme();
  const h = location.hash.slice(1); S.view = VIEWS.includes(h) ? h : 'home';
  try { api = DEMO ? makeLocal() : await makeSupa() }
  catch (e) { console.error(e); S.fatal = 'GYVORA konnte nicht starten. Prüfe deine Internetverbindung und lade neu.'; render(); hideSplash(); return }
  if (api.demo) { S.me = api.me; S.email = 'demo@gyvora.app'; await reload() }
  else {
    api.onAuth((evn, sess) => {
      if (evn === 'PASSWORD_RECOVERY') openSheet('newpw');
      if (evn === 'SIGNED_OUT' && S.me) { S.me = null; S.loaded = false; render() }
    });
    let s = null; try { s = await api.session() } catch (e) { }
    if (s) {
      S.me = s.user.id; S.email = s.user.email || '';
      const c = ls.get('gv-cache:' + S.me, null); if (c) { Object.assign(S, c); S.loaded = true }
      render(); await reload(); api.subscribe(debReload); subscribed = true;
    }
  }
  S.animate = true; render(); hideSplash(); flushOutbox(); if (W) wake();
}
boot();

if ('serviceWorker' in navigator && !EMBED && location.protocol === 'https:') {
  addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { }) });
}
})();
