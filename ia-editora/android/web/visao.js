// Mede no aparelho como um vídeo de referência foi editado (porta reduzida de ia/visao.py).
import {contraste} from './direcao.js';
const L = 120, FA = 15;
const med = (v) => { const s = [...v].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; }, media = (v) => v.reduce((a, b) => a + b, 0) / Math.max(1, v.length);
const hex = (c) => '#' + c.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');

function hist(d) { const h = new Float32Array(432); for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2], M = Math.max(r, g, b), m = Math.min(r, g, b), c = M - m; let u = 0; if (c) u = M === r ? ((g - b) / c + 6) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4; h[Math.min(11, Math.floor(u * 2)) * 36 + Math.min(5, Math.floor(M ? (c / M) * 6 : 0)) * 6 + Math.min(5, Math.floor((M / 256) * 6))]++; } const n = d.length / 4; for (let i = 0; i < 432; i++) h[i] /= n; return h; }
const bh = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.sqrt(a[i] * b[i]); return Math.sqrt(Math.max(0, 1 - s)); };
const dif = (a, b) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); return s / (a.length * 0.75); };
function borda(a, b, w, h) { const y = Math.max(2, h / 12 | 0), x = Math.max(2, w / 12 | 0), f = (x0, y0, x1, y1) => { let s = 0, n = 0; for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) { const k = (j * w + i) * 4; s += Math.abs(a[k] - b[k]) + Math.abs(a[k + 1] - b[k + 1]) + Math.abs(a[k + 2] - b[k + 2]); n += 3; } return s / n; }; return media([f(0, 0, w, y), f(0, h - y, w, h), f(0, 0, x, h), f(w - x, 0, w, h)].sort((p, q) => p - q).slice(1, 3)); }

// Movimento global: acha o deslocamento de 12 pedaços e ajusta deslocamento, zoom e giro.
function move(A, B, w, h) {
  const p = [], R = 7, T = 7;
  for (let gy = 0; gy < 4; gy++) for (let gx = 0; gx < 3; gx++) {
    const cx = Math.round(((gx + 1) * w) / 4), cy = Math.round(((gy + 1) * h) / 5); if (cx < R + T || cy < R + T || cx >= w - R - T || cy >= h - R - T) continue;
    let mi = 1e9, bx = 0, by = 0, mn = 255, mx = 0; for (let y = -T; y <= T; y += 2) for (let x = -T; x <= T; x += 2) { const v = A[(cy + y) * w + cx + x]; mn = Math.min(mn, v); mx = Math.max(mx, v); }
    if (mx - mn < 24) continue;
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { let s = (Math.abs(dx) + Math.abs(dy)) * 0.5; for (let y = -T; y <= T; y += 2) for (let x = -T; x <= T; x += 2) s += Math.abs(A[(cy + y) * w + cx + x] - B[(cy + dy + y) * w + cx + dx + x]); if (s < mi) { mi = s; bx = dx; by = dy; } }
    if (mi / 64 < 18) p.push([cx - w / 2, cy - h / 2, bx, by]);
  }
  if (p.length < 4) return null; const tx = med(p.map((q) => q[2])), ty = med(p.map((q) => q[3])); let z = 0, g = 0, n = 0; for (const [x, y, a, b] of p) { z += x * (a - tx) + y * (b - ty); g += x * (b - ty) - y * (a - tx); n += x * x + y * y; }
  return [tx / w, ty / w, z / n, ((g / n) * 180) / Math.PI];
}
function classe(q, i, j) {
  const luz = q.slice(Math.max(0, i - 1), j + 3).map((f) => media(f.g)), M = Math.max(...luz); if (M > 215 && M > Math.max(luz[0], luz.at(-1)) + 35) return 'clarao'; if (j - i < 1) return 'corte';
  // Borrão direcional: a imagem perde detalhe num eixo só.
  const nit = (f) => { let x = 0, y = 0; for (let a = 1; a < f.h; a++) for (let b = 1; b < f.w; b++) { const k = a * f.w + b; x += Math.abs(f.g[k] - f.g[k - 1]); y += Math.abs(f.g[k] - f.g[k - f.w]); } return [x + 1, y + 1]; };
  const base = nit(q[Math.max(0, i - 2)]), meio = nit(q[(i + j) >> 1]), rx = meio[0] / base[0], ry = meio[1] / base[1]; if (rx < 0.55 && rx < ry * 0.6) return 'chicote'; if (ry < 0.55 && ry < rx * 0.6) return 'queda'; if (rx < 0.5 && ry < 0.5) return 'atravessar'; return j - i > 2 ? 'iris' : 'corte';
}
function paleta(q) {
  const px = []; for (const f of q.filter((_, i) => i % Math.ceil(q.length / 40) === 0)) for (let i = 0; i < f.d.length; i += 4 * 37) px.push([f.d[i], f.d[i + 1], f.d[i + 2]]);
  const D = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2; let c = [px[0]]; while (c.length < 6) c.push(px.reduce((m, p) => { const d = Math.min(...c.map((x) => D(x, p))); return d > m[0] ? [d, p] : m; }, [-1, px[0]])[1]);
  let n; for (let k = 0; k < 12; k++) { const s = c.map(() => [0, 0, 0]); n = c.map(() => 0); for (const p of px) { let m = 0; for (let i = 1; i < 6; i++) if (D(p, c[i]) < D(p, c[m])) m = i; n[m]++; for (let z = 0; z < 3; z++) s[m][z] += p[z]; } c = c.map((x, i) => (n[i] ? s[i].map((v) => v / n[i]) : x)); }
  return c.map((x, i) => [hex(x), n[i]]).sort((a, b) => b[1] - a[1]).filter((x) => x[1]).map((x) => x[0]);
}
export function pares(cs) {
  const sat = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return Math.max(...v) - Math.min(...v); }, ac = [...cs].sort((a, b) => sat(b) - sat(a)), pr = (h) => contraste(h, '#000000');
  let claro = cs.reduce((a, b) => (pr(b) > pr(a) ? b : a)), escuro = cs.reduce((a, b) => (pr(b) < pr(a) ? b : a)); if (contraste(claro, escuro) < 7) [claro, escuro] = ['#f6f1e6', '#15171c']; const out = [];
  for (const bg of new Set([cs[0], ac[0], escuro, claro])) { const fg = [claro, escuro, '#ffffff', '#141414'].reduce((a, b) => (contraste(b, bg) > contraste(a, bg) + 0.8 ? b : a)), a = ac.find((c) => contraste(c, bg) > 2.2 && contraste(c, fg) > 1.4) || fg; if (contraste(fg, bg) >= 4.5) out.push([bg, fg, a]); }
  return out.slice(0, 3);
}
async function batida(arq) {
  try {
    const ctx = new OfflineAudioContext(1, 1, 11025), b = await ctx.decodeAudioData(await arq.slice(0, arq.size).arrayBuffer()), x = b.getChannelData(0).subarray(0, 11025 * 90), H = 128, on = []; let ant = [0, 0, 0];
    let lp = 0, mp = 0; const e = []; for (let i = 0; i < x.length; i++) { lp += (x[i] - lp) * 0.07; mp += (x[i] - mp) * 0.5; const f = Math.floor(i / H); e[f] ||= [0, 0, 0]; e[f][0] += lp * lp; e[f][1] += (mp - lp) ** 2; e[f][2] += (x[i] - mp) ** 2; }
    for (const v of e) { const l = v.map((y) => Math.log1p(200 * y)); on.push(l.reduce((s, y, k) => s + Math.max(0, y - ant[k]), 0)); ant = l; } if (Math.max(...on) < 1e-3) return null;
    const m = on.map((v, i) => Math.max(0, v - media(on.slice(Math.max(0, i - 20), i + 20)))), fr = 11025 / H, ac = (t) => { const k = Math.round(t); let s = 0; for (let i = k; i < m.length; i++) s += m[i] * m[i - k]; return s; }; let best = [0, 0];
    for (let p = 70; p < 180; p += 0.5) { const g = (60 * fr) / p, v = (ac(g) + ac(2 * g) + ac(4 * g)) * Math.exp(-0.5 * (Math.log2(p / 118) / 0.8) ** 2); if (v > best[0]) best = [v, p]; } return best[1] || null;
  } catch { return null; }
}
export async function analisa(arq, avisa = () => {}) {
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(arq);
  const evento = (n, ms = 8000) => new Promise((ok, no) => { const t = setTimeout(() => no(Error('Não consegui ler esse vídeo.')), ms); v.addEventListener(n, () => { clearTimeout(t); ok(); }, {once: true}); v.addEventListener('error', () => no(Error('Formato de vídeo não aceito.')), {once: true}); });
  await evento('loadeddata', 20000); if (!Number.isFinite(v.duration)) { v.currentTime = 1e7; await evento('seeked'); }
  const dur = Math.min(90, v.duration), w = L, h = Math.round((L * v.videoHeight) / v.videoWidth), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d', {willReadFrequently: true}), q = [];
  const total = Math.floor(dur * FA), pega = (i) => { x.drawImage(v, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, g = new Uint8Array(w * h); for (let k = 0; k < g.length; k++) g[k] = 0.3 * d[4 * k] + 0.59 * d[4 * k + 1] + 0.11 * d[4 * k + 2]; q[i] = {d, g, w, h, H: hist(d)}; };
  // Lê os quadros enquanto o vídeo toca: buscar um por um faria o celular decodificar tudo várias vezes.
  if (v.requestVideoFrameCallback) {
    v.currentTime = 0; v.playbackRate = 1; let ult = performance.now(), para = null;
    const cada = (_, m) => { ult = performance.now(); const i = Math.round(m.mediaTime * FA); if (i < total && !q[i]) pega(i); try { avisa(i / total); } catch (e) { para = e; } if (i < total) v.requestVideoFrameCallback(cada); };
    v.requestVideoFrameCallback(cada); await v.play().catch(() => {}); while (!v.ended && v.currentTime < dur && !para && performance.now() - ult < 3000) await new Promise((r) => setTimeout(r, 100)); v.pause(); if (para) throw para;
  }
  let faltam = 0; for (let i = 0; i < total; i++) if (!q[i]) faltam++;
  for (let i = 0; i < total; i++) if (!q[i]) { if (i && faltam < total * 0.15) { q[i] = q[i - 1]; continue; } const e = evento('seeked'); v.currentTime = i / FA + 0.001; await e; pega(i); avisa(i / total); }
  URL.revokeObjectURL(v.src); const n = q.length; if (n < 10) throw Error('O vídeo é curto demais.');
  const df = q.map((f, i) => (i ? dif(f.d, q[i - 1].d) : 0)), dh = q.map((f, i) => (i ? bh(f.H, q[i - 1].H) : 0)), tr = [];
  for (let i = 1; i < n; ) {
    const viz = [...df.slice(Math.max(1, i - 7), i), ...df.slice(i + 1, i + 8)];
    if (df[i] > Math.max(9, med(viz) * 2.4) && (dh[i] > 0.22 || df[i] > 32)) { let j = i, M = df[i]; while (j + 1 < n && df[j + 1] > Math.max(9, M * 0.28) && j - i < 13) M = Math.max(M, df[++j]); const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, j + 1)]; if (borda(a.d, b.d, w, h) > 7 && (bh(a.H, b.H) > 0.25 || dif(a.d, b.d) > 26)) tr.push([i, j, classe(q, i, j)]); i = j + 2; } else i++;
  }
  const K = 4, cand = []; for (let a = K; a < n - K; a++) { const D = bh(q[a - K].H, q[a + K].H); if (D > 0.55 && borda(q[a - K].d, q[a + K].d, w, h) > 9) cand.push([D, a]); }
  for (const [D, a] of cand.sort((p, r) => r[0] - p[0])) { if (tr.some(([s, e]) => s - K * 2 <= a && a <= e + K * 2)) continue; if (Math.max(bh(q[Math.max(0, a - 2 * K)].H, q[a - K].H), bh(q[a + K].H, q[Math.min(n - 1, a + 2 * K)].H)) < D * 0.75) tr.push([a - 2, a + 2, classe(q, a - 2, a + 2)]); }
  tr.sort((a, b) => a[0] - b[0]); const cortes = tr.map(([a, b]) => (a + b) / 2 / FA), lim = [0, ...tr.flatMap(([a, b]) => [a, b + 1]), n], cams = [];
  for (let k = 0; k < lim.length; k += 2) { const m = []; for (let i = lim[k] + 3; i < lim[k + 1]; i += 3) { const r = move(q[i - 3].g, q[i].g, w, h); if (r) m.push(r); } if (m.length < 2) continue; const s = [0, 1, 2, 3].map((z) => m.reduce((a, b) => a + b[z], 0)), seg = Math.max(0.3, (m.length * 3) / FA), f = [Math.abs(s[0]), Math.abs(s[1]), Math.abs(s[2]) * 1.4, Math.abs(s[3]) / 30], z = f.indexOf(Math.max(...f)); if (f[z] / seg > 0.015) cams.push(['lateral', 'grua', s[2] > 0 ? 'aproxima' : 'afasta', 'mergulho'][z]); }
  const prop = (xs) => { const o = {}; for (const k of xs) o[k] = (o[k] || 0) + 1 / xs.length; return o; }, ds = [0, ...cortes, dur], pl = paleta(q);
  return {duracao: +dur.toFixed(1), cortes: cortes.map((c) => +c.toFixed(2)), media: +(dur / (ds.length - 1)).toFixed(2), transicoes: prop(tr.map((t) => t[2])), cameras: prop(cams), pares: pares(pl), bpm: await batida(arq)};
}
