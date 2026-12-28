// Trilha, efeitos e mixagem sintetizados no aparelho (porta de ia/som.py).
import {dado, limpa} from './direcao.js';
export const SR = 48000;
const DP = 2 * Math.PI, faz = (d, f) => { const n = Math.floor(d * SR), x = new Float32Array(n); for (let i = 0; i < n; i++) x[i] = f(i / SR, i); return x; };
const env = (t, a, d) => Math.min(1, t / a) * Math.exp(-t / d);
function bq(x, tipo, f, q = 0.7071, g = 0) {
  const w = (DP * f) / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q), A = 10 ** (g / 40); let b0, b1, b2, a0, a1, a2;
  if (tipo === 'low') { b0 = b2 = (1 - c) / 2; b1 = 1 - c; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (tipo === 'high') { b0 = b2 = (1 + c) / 2; b1 = -1 - c; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else { const s = 2 * Math.sqrt(A) * al; b0 = A * (A + 1 + (A - 1) * c + s); b1 = -2 * A * (A - 1 + (A + 1) * c); b2 = A * (A + 1 + (A - 1) * c - s); a0 = A + 1 - (A - 1) * c + s; a1 = 2 * (A - 1 - (A + 1) * c); a2 = A + 1 - (A - 1) * c - s; }
  const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) { const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; }
  return y;
}
const banda = (x, a, b) => bq(bq(x, 'high', a), 'low', b);

export function efeito(nome, r) {
  const ru = () => (r() + r() + r() - 1.5) * 2;
  if (nome === 'sopro') { const n = faz(0.5, ru), a = banda(n, 350, 1500), b = banda(n, 1400, 6500); return n.map((_, i) => { const f = Math.sin((Math.PI * i) / n.length) ** 2; return (a[i] * (1 - f) + b[i] * f) * f * 0.5; }); }
  if (nome === 'impacto') { const n = bq(faz(0.9, ru), 'low', 1800); return faz(0.9, (t, i) => Math.sin(DP * (46 * t + 5.5 * (1 - Math.exp(-t * 22)))) * env(t, 0.002, 0.2) * 0.95 + n[i] * env(t, 0.001, 0.05) * 0.7); }
  if (nome === 'estalo') return faz(0.13, (t) => Math.sin(DP * (420 * t + 1500 * t * t)) * env(t, 0.002, 0.03) * 0.5);
  if (nome === 'clique') { const n = bq(faz(0.04, ru), 'high', 2600); return n.map((v, i) => v * env(i / SR, 0.0005, 0.006) * 0.35); }
  if (nome === 'falha') { const f = Array.from({length: 14}, () => 90 + r() * 1800), l = Array.from({length: 10}, () => r() > 0.4); return faz(0.3, (t, i) => Math.sign(Math.sin(DP * f[Math.floor(i / 1200)] * t)) * l[Math.floor(i / 1800)] * 0.16); }
  if (nome === 'brilho') return faz(0.9, (t) => [1318, 1568, 2093].reduce((s, f, i) => (t >= i * 0.05 ? s + Math.sin(DP * f * t) * env(t - i * 0.05, 0.003, 0.22) : s), 0) * 0.12);
  throw Error(nome);
}
const CLIMAS = {tensao: [55, [[0, 3, 7], [0, 3, 7], [-4, 0, 3], [-2, 2, 5]]], energia: [61.74, [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]]], curioso: [65.41, [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, -1, 2]]], emocao: [58.27, [[0, 4, 7], [-5, -1, 2], [-3, 0, 4], [-7, -3, 0]]]};

function musica(dur, bpm, clima, trechos, r) {
  const [raiz, prog] = CLIMAS[clima] || CLIMAS.curioso, n = Math.floor(dur * SR), x = new Float32Array(n), b = 60 / bpm, cache = {}, ru = () => (r() + r() + r() - 1.5) * 2;
  const poe = (t, y, g) => { const i0 = Math.floor(t * SR), m = Math.min(y.length, n - i0); for (let i = 0; i < m; i++) x[i0 + i] += y[i] * g; };
  const gd = (k, f) => (cache[k] ||= f()), h = (s) => 2 ** (s / 12);
  const bumbo = faz(0.32, (t) => Math.sin(DP * (45 * t + 6 * (1 - Math.exp(-t * 30)))) * env(t, 0.002, 0.11)), palma = banda(faz(0.2, ru), 900, 5000).map((v, i) => v * env(i / SR, 0.001, 0.06) * 0.8), chim = bq(faz(0.05, ru), 'high', 7000).map((v, i) => v * env(i / SR, 0.0005, 0.013) * 0.4);
  const forca = (t) => { let v = trechos[0][1]; for (const [s, k] of trechos) if (t >= s - 1e-3) v = k; return v; };
  for (let i = 0; i <= dur / (b / 2); i++) {
    const t = (i * b) / 2, g = forca(t); if (g <= 0) continue; const ac = prog[Math.floor(i / 8) % prog.length];
    if (g > 0.3 && i % 4 === 0) poe(t, bumbo, 0.8); if (g > 0.75 && i % 8 === 5) poe(t, bumbo, 0.5); if (g > 0.5 && i % 4 === 2) poe(t, palma, 0.3); if (g > 0.4) poe(t, chim, i % 2 ? 0.5 : 0.25);
    if ([0, 3, 6].includes(i % 8)) { const f = raiz * h(ac[0]); poe(t, gd('b' + f, () => faz(b * 0.9, (s) => Math.tanh(2.2 * Math.sin(DP * f * s)) * env(s, 0.008, 0.3))), 0.3 * Math.min(1, g + 0.3)); }
    { const f = raiz * 8 * h(ac[(i * 2 + Math.floor(i / 3)) % 3]) * (i % 8 === 7 ? 2 : 1); poe(t, gd('a' + f, () => faz(0.5, (s) => (Math.sin(DP * f * s) + 0.35 * Math.sin(2 * DP * f * s + 0.3) + 0.12 * Math.sin(3 * DP * f * s)) * env(s, 0.004, 0.13))), 0.13 * (0.5 + g / 2)); }
    if (i % 8 === 0) poe(t, gd('p' + ac, () => { const T = b * 4.2; return faz(T, (s) => { const e = Math.sin(Math.PI * Math.min(1, s / T)) ** 0.6; let y = 0; for (const k of ac) for (const d of [-0.003, 0, 0.004]) y += Math.sin(DP * raiz * 4 * h(k) * (1 + d) * s); return y * (e || 0); }); }), 0.035);
  }
  trechos.forEach(([s, v], k) => { if (v <= 0) { const a = Math.floor(s * SR), e = Math.min(n, Math.floor((trechos[k + 1]?.[0] ?? dur) * SR)); for (let i = a; i < e; i++) x[i] *= Math.max(0, 1 - (i - a) / 960); } });
  const fim = Math.floor(0.6 * SR); for (let i = 0; i < fim; i++) x[n - 1 - i] *= (i / fim) ** 1.5;
  return x;
}
export function lufs(L, R) {
  const k = (x) => bq(bq(x, 'shelf', 1500, 0.7071, 4), 'high', 38, 0.5), a = k(L), b = k(R), P = [], m = Math.floor(0.4 * SR);
  for (let i = 0; i + m <= a.length; i += m >> 2) { let s = 0; for (let j = i; j < i + m; j++) s += a[j] * a[j] + b[j] * b[j]; P.push(s / m); }
  const db = (p) => -0.691 + 10 * Math.log10(p), md = (v) => v.reduce((x, y) => x + y, 0) / Math.max(1, v.length), p1 = P.filter((p) => db(p) > -70), lim = db(md(p1)) - 10; return db(md(p1.filter((p) => db(p) > lim)) || 1e-9);
}
const folga = () => new Promise((r) => setTimeout(r));

// vozes: [Float32Array em 48 kHz]. Devolve [esquerda, direita].
export async function mistura(s, vozes) {
  const r = dado(s.semente), n = Math.floor(s.dur * SR); let fala = new Float32Array(n);
  for (const [i, t] of s.falas) { const x = vozes[i], a = Math.floor(t * SR); for (let k = 0; k < x.length && a + k < n; k++) fala[a + k] += x[k]; }
  fala = bq(fala, 'high', 75); let e = 0, q = 0; for (const v of fala) if (Math.abs(v) > 0.02) { e += v * v; q++; }
  const gf = q ? 0.13 / Math.sqrt(e / q) : 1; for (let i = 0; i < n; i++) fala[i] = Math.tanh(fala[i] * gf * 1.25) / 1.25;
  await folga(); const m = musica(s.dur, s.bpm, s.clima, s.trechos, r); await folga();
  e = q = 0; for (const v of m) if (Math.abs(v) > 1e-3) { e += v * v; q++; } const gm = q ? (0.052 / Math.sqrt(e / q)) * 10 ** (s.ganho / 20) : 0;
  const L = new Float32Array(n), R = new Float32Array(n), at = Math.floor((0.75 * 60 * SR) / s.bpm); let pres = 0;
  for (let i = 0; i < n; i++) { const j = Math.min(n - 1, i + 4800); pres += (Math.abs(fala[j]) - pres) / 5000; const d = (1 - 0.5 * Math.min(1, pres / 0.03)) * gm, eco = i >= at ? m[i - at] * 0.22 : 0; L[i] = fala[i] + (m[i] + eco * 0.4) * d; R[i] = fala[i] + (m[i] * 0.97 + eco) * d; }
  const fx = {}; for (const [nome, t, g, lado] of s.fx) { const x = (fx[nome] ||= efeito(nome, r)), a = Math.max(0, Math.floor(t * SR)); for (let k = 0; k < x.length && a + k < n; k++) { L[a + k] += x[k] * g * 0.33 * (1 - Math.max(0, lado) * 0.6); R[a + k] += x[k] * g * 0.33 * (1 + Math.min(0, lado) * 0.6); } }
  await folga();
  for (let v = 0; v < 2; v++) { // volume de -14 LUFS com limitador antecipado
    const g = 10 ** ((-14 - lufs(L, R)) / 20), T = 0.82, W = 240; let red = 1;
    const pico = new Float32Array(n); for (let i = 0; i < n; i++) pico[i] = Math.max(Math.abs(L[i]), Math.abs(R[i])) * g;
    const fila = []; for (let i = 0; i < n; i++) { const j = i + W; if (j < n) { while (fila.length && pico[fila.at(-1)] <= pico[j]) fila.pop(); fila.push(j); } while (fila.length && fila[0] < i) fila.shift(); const mx = Math.max(pico[i], fila.length ? pico[fila[0]] : 0), alvo = mx > T ? T / mx : 1; red += (alvo - red) * (alvo < red ? 0.03 : 0.0004); L[i] = Math.max(-0.84, Math.min(0.84, L[i] * g * red)); R[i] = Math.max(-0.84, Math.min(0.84, R[i] * g * red)); }
    await folga();
  }
  return [L, R];
}

export function pcm(L, R) { const o = new Int16Array(L.length * 2); for (let i = 0; i < L.length; i++) { o[2 * i] = L[i] * 32767; o[2 * i + 1] = R[i] * 32767; } return new Uint8Array(o.buffer); }

// Tira o silêncio das pontas e dá o instante de cada palavra.
// marcas: [[posição no texto, segundos]] informadas pela voz do aparelho; podem faltar.
export function preparaVoz(x, texto, marcas = []) {
  let a = 0, b = x.length - 1, mx = 0; for (const v of x) mx = Math.max(mx, Math.abs(v)); const lim = mx * 0.03;
  while (a < b && Math.abs(x[a]) < lim) a++; while (b > a && Math.abs(x[b]) < lim) b--;
  a = Math.max(0, a - 800); b = Math.min(x.length, b + 3200); const y = x.slice(a, b), dur = y.length / SR, ps = [];
  for (const m of texto.matchAll(/\S+/g)) if (limpa(m[0])) ps.push({p: m[0], i: m.index, f: m.index + m[0].length});
  const usa = marcas.filter((m) => m[1] * SR >= a - SR * 0.3).length >= ps.length * 0.6 && marcas.at(-1)[1] > marcas[0][1];
  if (usa) for (const p of ps) { const m = marcas.find((k) => k[0] >= p.i && k[0] < p.f); if (m) p.t = Math.max(0, Math.min(dur - 0.05, m[1] - a / SR)); }
  else {
    // Sem marcas: reparte o som falado pelo tamanho das palavras, respeitando as pausas ouvidas.
    const W = 480, vivo = []; for (let i = 0; i < y.length; i += W) { let s = 0; for (let k = i; k < Math.min(y.length, i + W); k++) s += Math.abs(y[k]); vivo.push(s / W > mx * 0.018 ? 1 : 0.08); }
    const ac = [0]; for (const v of vivo) ac.push(ac.at(-1) + v); const peso = ps.map((p) => limpa(p.p).length * (/\d/.test(p.p) ? 2.6 : 1) + 1.6), tot = peso.reduce((s, v) => s + v, 0); let s = 0, j = 0;
    ps.forEach((p, k) => { const alvo = (s / tot) * ac.at(-1); while (j < ac.length - 1 && ac[j] < alvo) j++; p.t = (j * W) / SR; s += peso[k]; });
  }
  let u = 0; ps.forEach((p, i) => { if (p.t === undefined) { let j = i; while (j < ps.length && ps[j].t === undefined) j++; const e = j < ps.length ? ps[j].t : dur; p.t = u + (e - u) / (j - i + 1); } p.t = u = Math.max(u, p.t); });
  return {som: y, dur, marcado: usa, palavras: ps.map((p, i) => [p.p, p.t, ps[i + 1]?.t ?? dur])};
}
