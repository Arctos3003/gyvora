/* GYVORA – Barcode-Leser für EAN-13, EAN-8 und UPC-A.
   Eigene Umsetzung ohne externe Bibliothek: liest mehrere Bildzeilen,
   wandelt sie in Strich-/Lückenbreiten um und prüft die Prüfziffer. */
'use strict';
(function () {
  const L = ['3211', '2221', '2122', '1411', '1132', '1231', '1114', '1312', '1213', '3112'].map(s => [...s].map(Number));
  const G = L.map(p => p.slice().reverse());
  const PAR = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
  const MAXERR = 1.75;

  /* Eine Ziffer aus 4 Breiten lesen; Rückgabe [Ziffer, Parität, Fehler] oder null */
  function digit(w, i, withG) {
    const s = w[i] + w[i + 1] + w[i + 2] + w[i + 3]; if (!(s > 0)) return null;
    let best = null, be = 99, se = 99;
    const test = (pat, d, par) => {
      let e = 0; for (let j = 0; j < 4; j++) e += Math.abs(w[i + j] * 7 / s - pat[j]);
      if (e < be) { se = be; be = e; best = [d, par, e] } else if (e < se) se = e;
    };
    for (let d = 0; d < 10; d++) { test(L[d], d, 'L'); if (withG) test(G[d], d, 'G') }
    if (be > MAXERR || se - be < .25) return null;
    return best;
  }
  const near = (a, m, lo = .5, hi = 1.8) => a >= m * lo && a <= m * hi;
  function guard(w, i, n, m) { for (let k = 0; k < n; k++) if (!near(w[i + k], m)) return false; return true }

  /* alle Ziffern müssen ungefähr gleich breit sein (7 Module) */
  function even(w, i, n, starts) {
    let tot = 0; for (let k = i; k < i + n; k++) tot += w[k];
    const mod = tot / (n === 59 ? 95 : 67);
    for (const st of starts) { const s = w[st] + w[st + 1] + w[st + 2] + w[st + 3]; if (s < mod * 7 * .72 || s > mod * 7 * 1.32) return false }
    return mod;
  }
  function ean13(w, i) {
    if (i + 58 > w.length - 1) return null;
    const m = (w[i] + w[i + 1] + w[i + 2]) / 3;
    if (!guard(w, i, 3, m)) return null;
    if (i > 0 && w[i - 1] < m * 3) return null;
    const ds = [], par = []; let err = 0;
    for (let k = 0; k < 6; k++) { const r = digit(w, i + 3 + k * 4, true); if (!r) return null; ds.push(r[0]); par.push(r[1]); err += r[2] }
    const mm = (w[i + 27] + w[i + 28] + w[i + 29] + w[i + 30] + w[i + 31]) / 5;
    if (!guard(w, i + 27, 5, mm)) return null;
    for (let k = 0; k < 6; k++) { const r = digit(w, i + 32 + k * 4, false); if (!r) return null; ds.push(r[0]); err += r[2] }
    const me = (w[i + 56] + w[i + 57] + w[i + 58]) / 3;
    if (!guard(w, i + 56, 3, me)) return null;
    if (i + 59 < w.length && w[i + 59] < me * 3) return null;
    const mod = even(w, i, 59, [0, 1, 2, 3, 4, 5].flatMap(k => [i + 3 + k * 4, i + 32 + k * 4])); if (!mod) return null;
    if (err / 12 > .95) return null;
    const p = PAR.indexOf(par.join('')); if (p < 0) return null;
    const all = [p, ...ds];
    let sum = 0; for (let k = 0; k < 12; k++) sum += all[k] * (k % 2 ? 3 : 1);
    if ((10 - sum % 10) % 10 !== all[12]) return null;
    return { code: all.join(''), err };
  }
  function ean8(w, i) {
    if (i + 42 > w.length - 1) return null;
    const m = (w[i] + w[i + 1] + w[i + 2]) / 3;
    if (!guard(w, i, 3, m)) return null;
    if (i > 0 && w[i - 1] < m * 3) return null;
    const ds = []; let err = 0;
    for (let k = 0; k < 4; k++) { const r = digit(w, i + 3 + k * 4, false); if (!r) return null; ds.push(r[0]); err += r[2] }
    const mm = (w[i + 19] + w[i + 20] + w[i + 21] + w[i + 22] + w[i + 23]) / 5;
    if (!guard(w, i + 19, 5, mm)) return null;
    for (let k = 0; k < 4; k++) { const r = digit(w, i + 24 + k * 4, false); if (!r) return null; ds.push(r[0]); err += r[2] }
    const me = (w[i + 40] + w[i + 41] + w[i + 42]) / 3;
    if (!guard(w, i + 40, 3, me)) return null;
    if (i + 43 < w.length && w[i + 43] < me * 3) return null;
    if (!even(w, i, 43, [0, 1, 2, 3].flatMap(k => [i + 3 + k * 4, i + 24 + k * 4]))) return null;
    if (err / 8 > .85) return null;
    let sum = 0; for (let k = 0; k < 7; k++) sum += ds[k] * (k % 2 ? 1 : 3);
    if ((10 - sum % 10) % 10 !== ds[7]) return null;
    return { code: ds.join(''), err };
  }

  /* Breiten aus einer Zeile: Schwelle pro Pixel, Kanten mit Zwischenpixel-Genauigkeit.
     Rückgabe: { w: Breiten, dark0: ob die erste Breite ein Strich ist } */
  function runsOf(v, t, hy) {
    const n = v.length; let st = v[0] < t[0], last = 0; const pos = [];
    for (let x = 1; x < n; x++) {
      const dk = st ? v[x] < t[x] + hy : v[x] < t[x] - hy;
      if (dk !== st) {
        const a = v[x - 1] - t[x - 1], b = v[x] - t[x], f = a === b ? .5 : Math.min(1, Math.max(0, a / (a - b)));
        pos.push(x - 1 + f); st = dk;
      }
    }
    const dark0 = v[0] < t[0], w = []; let p0 = 0;
    for (const p of pos) { w.push(p - p0); p0 = p } w.push(n - p0); last = dark0;
    return { w, dark0: last };
  }
  /* Kanten über die Ableitung finden (robust bei Unschärfe und sehr schmalen Strichen) */
  function edgeRuns(s, rng) {
    const n = s.length, d = new Float32Array(n), th = rng * .07;
    for (let x = 1; x < n - 1; x++) d[x] = (s[x + 1] - s[x - 1]) / 2;
    const ex = [];
    for (let x = 2; x < n - 2; x++) {
      const a = Math.abs(d[x]); if (a < th) continue;
      const sg = Math.sign(d[x]), l = Math.sign(d[x - 1]) === sg ? Math.abs(d[x - 1]) : 0, r = Math.sign(d[x + 1]) === sg ? Math.abs(d[x + 1]) : 0;
      if (a >= l && a > r) {
        const den = l - 2 * a + r, off = den ? Math.max(-.5, Math.min(.5, (l - r) / (2 * den))) : 0;
        const e = { x: x + off, sg: Math.sign(d[x]), a };
        const p = ex[ex.length - 1];
        if (p && p.sg === e.sg) { if (e.a > p.a) ex[ex.length - 1] = e } else ex.push(e);
      }
    }
    if (ex.length < 40) return null;
    const w = [ex[0].x]; for (let k = 1; k < ex.length; k++) w.push(ex[k].x - ex[k - 1].x); w.push(n - ex[ex.length - 1].x);
    return { w, dark0: ex[0].sg > 0 };
  }
  function tryRuns(w, dark0) {
    let best = null;
    for (let i = dark0 ? 0 : 1; i < w.length - 42; i += 2) {
      const r = ean13(w, i) || ean8(w, i);
      if (r && (!best || r.err < best.err)) best = r;
    }
    return best;
  }
  function decodeLine(v) {
    const n = v.length; if (n < 60) return null;
    const s = new Float32Array(n);
    for (let x = 0; x < n; x++) s[x] = ((v[Math.max(0, x - 1)] + 2 * v[x] + v[Math.min(n - 1, x + 1)]) / 4);
    let lo = 255, hi = 0; for (let x = 0; x < n; x++) { if (s[x] < lo) lo = s[x]; if (s[x] > hi) hi = s[x] }
    if (hi - lo < 28) return null;
    const outs = [];
    /* 1) eine Schwelle für die ganze Zeile */
    outs.push(new Float32Array(n).fill((lo + hi) / 2));
    /* 2) gleitender Mittelwert (ungleichmäßiges Licht) */
    const W = Math.max(9, Math.round(n / 14)), pre = new Float64Array(n + 1);
    for (let x = 0; x < n; x++) pre[x + 1] = pre[x] + s[x];
    const t2 = new Float32Array(n);
    for (let x = 0; x < n; x++) { const a = Math.max(0, x - W), b = Math.min(n, x + W + 1); t2[x] = (pre[b] - pre[a]) / (b - a) }
    outs.push(t2);
    const hy = (hi - lo) * .03, sets = [];
    for (const t of outs) sets.push(runsOf(s, t, hy));
    const er = edgeRuns(v, hi - lo); if (er) sets.push(er);
    const er2 = edgeRuns(s, hi - lo); if (er2) sets.push(er2);
    for (const { w, dark0 } of sets) {
      if (w.length < 45) continue;
      let r = tryRuns(w, dark0); if (r) return r.code;
      const rw = w.slice().reverse(), rd = (w.length % 2 === 1) ? dark0 : !dark0;
      r = tryRuns(rw, rd); if (r) return r.code;
    }
    return null;
  }

  /* Graustufenbild (Uint8, Breite w, Höhe h) – liest bis zu `rows` Zeilen, gibt Zählung je Code zurück */
  function decodeGray(g, w, h, rows = 28) {
    const votes = {}, line = new Uint8Array(w);
    for (let k = 0; k < rows; k++) {
      const y = Math.round((h - 1) * (k + .5) / rows), o = y * w;
      for (let x = 0; x < w; x++) line[x] = g[o + x];
      const c = decodeLine(line); if (c) votes[c] = (votes[c] || 0) + 1;
    }
    /* zusätzlich schräge Linien durch die Mitte – falls das Handy leicht gekippt ist */
    for (const sl of [.05, -.05, .1, -.1, .15, -.15]) for (const fy of [.35, .5, .65]) {
      const yc = h * fy;
      for (let x = 0; x < w; x++) { const y = Math.round(yc + (x - w / 2) * sl); line[x] = y < 0 || y >= h ? 255 : g[y * w + x] }
      const c = decodeLine(line); if (c) votes[c] = (votes[c] || 0) + 1;
    }
    let best = null; for (const c in votes) if (!best || votes[c] > votes[best]) best = c;
    return best ? { code: best, votes: votes[best] } : null;
  }
  function grayOf(img) {
    const d = img.data, n = img.width * img.height, g = new Uint8Array(n);
    for (let i = 0, j = 0; i < n; i++, j += 4) g[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8;
    return g;
  }
  const valid = c => { c = String(c || '').replace(/\D/g, ''); if (![8, 12, 13].includes(c.length)) return false; const ds = [...c].map(Number), chk = ds.pop(); let s = 0; ds.reverse().forEach((d, k) => s += d * (k % 2 ? 1 : 3)); return (10 - s % 10) % 10 === chk };

  /* Kamera-Scanner: startet die Rückkamera im Element `video`, ruft onCode(code) auf */
  function Scanner(video, onCode, onError) {
    let stream = null, timer = 0, alive = true, det = null, pend = {}, busy = false;
    const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
    async function start() {
      try {
        if ('BarcodeDetector' in window) { try { const f = await window.BarcodeDetector.getSupportedFormats(); if (f.includes('ean_13')) det = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'].filter(x => f.includes(x)) }) } catch (e) { det = null } }
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
        if (!alive) { stop(); return }
        video.srcObject = stream; video.setAttribute('playsinline', ''); video.muted = true;
        await video.play();
        loop();
      } catch (e) { if (alive && onError) onError(e) }
    }
    function hit(c) {
      if (!valid(c)) return false;
      pend[c] = (pend[c] || 0) + 1;
      if (pend[c] >= 2) { alive = false; onCode(c.length === 12 ? '0' + c : c); stop(); return true }
      return false;
    }
    async function frame() {
      const vw = video.videoWidth, vh = video.videoHeight; if (!vw || !vh) return;
      if (det) { try { const r = await det.detect(video); for (const b of r) if (hit(b.rawValue)) return; } catch (e) { det = null } }
      /* mittleres Band des Bildes, auf max. 1200 px Breite */
      const bw = Math.round(vw * .9), bh = Math.round(vh * .42), sx = Math.round((vw - bw) / 2), sy = Math.round((vh - bh) / 2);
      const sc = Math.min(1, 1200 / bw), W = Math.round(bw * sc), H = Math.max(40, Math.round(bh * sc));
      cv.width = W; cv.height = H; cx.drawImage(video, sx, sy, bw, bh, 0, 0, W, H);
      const r = decodeGray(grayOf(cx.getImageData(0, 0, W, H)), W, H, 32);
      if (r) { if (r.votes >= 2) { pend[r.code] = 1 } hit(r.code) }
    }
    function loop() {
      if (!alive) return;
      timer = setTimeout(async () => { if (!busy) { busy = true; try { await frame() } catch (e) { } busy = false } loop() }, 90);
    }
    function stop() { alive = false; clearTimeout(timer); if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; try { video.srcObject = null } catch (e) { } }
    start();
    return { stop };
  }

  window.GVScan = { decodeGray, decodeLine, grayOf, valid, Scanner };
})();
