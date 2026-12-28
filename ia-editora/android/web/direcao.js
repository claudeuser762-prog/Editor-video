// Direção no aparelho: roteiro -> cenas -> linha do tempo. Mesma lógica de ia/cerebro.py e ia/direcao.py.
import ICONES from './icones.json';
export const FPS = 30;
export const TIPOS = ['impacto', 'heroi', 'contador', 'comparacao', 'lista', 'grafico', 'fluxo', 'enxame', 'citacao'];
export const CAMERAS = ['aproxima', 'afasta', 'lateral', 'orbita', 'mergulho', 'grua', 'mao'];
export const TRANSICOES = ['corte', 'chicote', 'queda', 'atravessar', 'iris', 'persiana', 'varrer', 'glitch', 'clarao'];
export const ESTILOS = {
  cartaz: {fonte: 'anton', grao: 0.13, pares: [['#f2e8d5', '#1b1a17', '#e4401f'], ['#e4401f', '#fff4e0', '#1b1a17'], ['#1b1a17', '#f2e8d5', '#f5a81c']]},
  cobalto: {fonte: 'archivo', grao: 0.1, pares: [['#1f3fd6', '#fdf3df', '#ff6a3d'], ['#fdf3df', '#14205c', '#ff6a3d'], ['#14205c', '#fdf3df', '#ffc93c']]},
  floresta: {fonte: 'anton', grao: 0.14, pares: [['#12372a', '#f6f0dc', '#f2b134'], ['#f2b134', '#12372a', '#c8371b'], ['#f6f0dc', '#12372a', '#c8371b']]},
  alerta: {fonte: 'archivo', grao: 0.15, pares: [['#ffd21f', '#141414', '#d92316'], ['#141414', '#ffffff', '#ffd21f'], ['#d92316', '#fff3d1', '#141414']]},
  noturno: {fonte: 'anton', grao: 0.16, pares: [['#0d1b2a', '#f3efe4', '#ff8552'], ['#f3efe4', '#0d1b2a', '#d64527'], ['#28506b', '#f8f1de', '#ffc145']]},
};
const COMBINA = {impacto: ['aproxima', 'mergulho', 'mao', 'grua'], heroi: ['orbita', 'aproxima', 'grua', 'lateral'], contador: ['aproxima', 'grua', 'mao'], comparacao: ['mao', 'aproxima'], lista: ['mao', 'orbita', 'lateral'],
  grafico: ['orbita', 'lateral', 'aproxima', 'grua'], fluxo: ['mao', 'afasta', 'orbita'], enxame: ['mao', 'afasta'], citacao: ['lateral', 'aproxima', 'grua', 'mergulho'], midia: ['mao', 'aproxima']};
const SONS = {chicote: 'sopro', queda: 'sopro', varrer: 'sopro', persiana: 'sopro', atravessar: 'sopro', iris: 'estalo', glitch: 'falha', clarao: 'impacto'};
const DUR_TR = {corte: 0, clarao: 0, chicote: 5, queda: 5, glitch: 4, atravessar: 7, iris: 8, persiana: 8, varrer: 9};
const NUMS = new Set('zero one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion trillion half double um uma dois duas três quatro cinco seis sete oito nove dez vinte trinta quarenta cinquenta cem mil milhão milhões bilhões'.split(' '));
const COMUNS = new Set('the a an of to in on at is are was were be and or but so it its this that these those with for from as by you your we our they their there would will can could if what how then than not no have has had do does did just into first after before about all every never one more o os as um uma de do da dos das em no na e ou mas que se é são por para com seu sua seus suas como mais não já foi ser está isso esse essa este esta ele ela eles elas quando então depois antes sobre toda todo'.split(' '));

export const limpa = (p) => String(p).toLowerCase().replace(/’/g, "'").replace(/[^\p{L}\p{N}_']/gu, '').replace(/^'+|'+$/g, '');
const semAcento = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
export const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const sobre = (h) => (contraste('#141414', h) > contraste('#ffffff', h) ? '#141414' : '#ffffff');
export const dado = (semente) => {
  let a = 2166136261; for (const c of String(semente)) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};
const sorteia = (r, xs) => xs[Math.floor(r() * xs.length)];
const pesado = (r, xs, ps) => { let x = r() * ps.reduce((a, b) => a + b, 0); for (let i = 0; i < xs.length; i++) if ((x -= ps[i]) <= 0) return xs[i]; return xs.at(-1); };

// ---------- ícones ----------
const SIN = ICONES.sinonimos;
const formas = (x) => [x, x.replace(/s$/, ''), x.replace(/es$/, '')];
export function icone(nome, frouxo = true) {
  const p = semAcento(String(nome).toLowerCase()).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (ICONES.nos[p]) return p;
  const partes = p.split('-').filter((x) => x.length > 1);
  for (const x of [...partes].reverse()) for (const y of formas(x)) { if (SIN[y]) return SIN[y]; if (ICONES.nos[y]) return y; }
  if (!frouxo) return null;
  for (const x of [...partes].reverse()) if (x.length > 3) for (const y of formas(x)) if (ICONES.tags[y]) return ICONES.tags[y];
  return null;
}
const nosDe = (nome) => ICONES.nos[nome] || ICONES.nos.sparkles;

// ---------- roteiro ----------
const forte = (ps) => ps.reduce((m, p) => { const n = (COMUNS.has(limpa(p)) ? 0 : 100) + limpa(p).length; return n > m[0] ? [n, p] : m; }, [-1, ps[0] || ''])[1];
export function frases(t) {
  const out = [];
  for (let f of t.trim().split(/(?<=[.!?…])\s+|\n+/)) {
    f = f.trim(); if (!f) continue;
    let ps = f.split(/\s+/);
    while (ps.length > 18) { let c = 13; for (let i = Math.min(14, ps.length - 5); i > 5; i--) if (/[,;:]$/.test(ps[i])) { c = i + 1; break; } out.push(ps.slice(0, c).join(' ')); ps = ps.slice(c); }
    if (out.length && ps.length < 3 && out.at(-1).split(' ').length < 6) out[out.length - 1] += ' ' + ps.join(' '); else out.push(ps.join(' '));
  }
  return out;
}
const numero = (t) => { const m = String(t).match(/-?\d[\d.,]*/); if (!m) return null; let x = m[0].replace(/[.,]$/, ''); x = /^-?\d{1,3}([.,]\d{3})+$/.test(x) ? x.replace(/[.,]/g, '') : x.replace(/,(\d{3})(?!\d)/g, '$1').replace(',', '.'); return Number.isFinite(+x) ? +x : null; };

// Roteiro com indicações: fala | cena | palavras na tela | ícones. Sem barras, é só narração.
export function le(texto) {
  let titulo = '', clima = ''; const cenas = [], soltas = [];
  for (let l of texto.replace(/```\w*/g, '').split('\n')) {
    l = l.replace(/^\s*(\d+[.)]|[-*•])\s+/, '').replace(/\*\*/g, '').trim();
    let m;
    if ((m = l.match(/^(title|título|titulo)\s*:\s*(.+)/i))) { titulo = m[2].replace(/^["“]|["”]$/g, ''); continue; }
    if ((m = l.match(/^(mood|clima)\s*:\s*(\w+)/i))) { clima = semAcento(m[2].toLowerCase()); continue; }
    if (!l) continue;
    const cs = l.replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
    if (cs.length >= 3 && cs[0].split(' ').length > 1 && TIPOS.includes(semAcento(cs[1].toLowerCase()))) {
      const tela = cs[2], itens = tela.split(';').map((x) => x.trim()).filter(Boolean), tipo = semAcento(cs[1].toLowerCase());
      cenas.push({fala: cs[0].replace(/^["“]|["”]$/g, ''), tipo, texto: tipo === 'lista' || tipo === 'fluxo' || tipo === 'comparacao' || tipo === 'grafico' ? '' : tela, itens,
        icones: (cs[3] || '').split(/[;,]/).map((x) => x.trim()).filter(Boolean), numero: numero(tela), unidade: tela.replace(/^[^\d]*[\d.,]+\s*/, '').slice(0, 14),
        valores: tipo === 'grafico' ? itens.map((x) => x.split('=')).filter((x) => x.length === 2).map(([r, v]) => ({r: r.trim(), v: numero(v) ?? 0, t: v.trim()})) : [],
        virada: /twist|virada/i.test(cs[4] || '')});
    } else if (!/^[-|: ]+$/.test(l)) soltas.push(l);
  }
  return {titulo, clima, cenas: cenas.length >= 3 ? cenas : frases(soltas.concat(cenas.map((c) => c.fala)).join('\n')).map((fala) => ({fala}))};
}

// Sem indicação, lê a própria frase: número vira contador, enumeração vira cartões...
function sugere(fala) {
  const v = {itens: [], icones: [], valores: []}; const ps = fala.split(/\s+/);
  const kn = ps.findIndex((p) => /\d/.test(p));
  let m;
  if (kn >= 0 && numero(ps[kn]) > 1 && !/^(1[5-9]|20)\d\d\W*$/.test(ps[kn])) {
    const u = /%/.test(ps[kn]) ? '%' : limpa(ps[kn + 1] || ''); Object.assign(v, {tipo: 'contador', numero: numero(ps[kn]), unidade: COMUNS.has(u) ? '' : u.slice(0, 14), prefixo: (ps[kn].match(/^(US\$|R\$|\$|€)/) || [''])[0]});
    v.icones = [ps.map((p) => icone(p, false)).find(Boolean) || (u === '%' ? 'percent' : 'hash')]; return v;
  }
  if ((m = fala.match(/\b(?:from|de|do|da)\s+(.{3,24}?)\s+(?:to|para|a)\s+(.{3,24}?)[.!?]?$/i))) { v.tipo = 'comparacao'; v.itens = [m[1], m[2]]; }
  else if ((m = fala.match(/^((?:[^\s,]+(?:\s[^\s,]+){0,2},\s*)+)(.*)$/))) {
    const ini = m[1].split(',').map((x) => x.trim()).filter(Boolean), rs = m[2].match(/^(?:([^\s,]+(?:\s[^\s,]+){0,2}?)\s+)?(?:and|e|or|ou|then|depois|então)\s+(?:(?:the|a|o|as|os|um|uma)\s+)?([^\s,.!?]+)/i), segue = /\bthen\b|\bdepois\b|\bentão\b/i.test(m[0]);
    const it = [...ini, ...(rs ? [rs[1], rs[2]].filter(Boolean) : [])].map((x) => x.replace(/^(then|and|e|depois|então)\s+/i, ''));
    if (it.length >= 3 && it.length <= 4 && rs) { v.tipo = segue ? 'fluxo' : 'lista'; v.itens = it; }
  }
  const ic = ps.filter((p) => !COMUNS.has(limpa(p))).map((p) => [p, icone(p, false)]).filter((x) => x[1]);
  if (!v.tipo && ic.length) { v.tipo = /thousand|million|billion|hundred|every|crowd|milhares|milh|bilh|centenas|todos|todas|multid/i.test(fala) ? 'enxame' : 'heroi'; const [w, n] = v.tipo === 'enxame' ? ic[0] : ic.at(-1), k = ps.indexOf(w), fim = (p) => /[.,;:!?]$/.test(p); v.icones = [n]; v.texto = [k > 0 && !fim(ps[k - 1]) ? ps[k - 1] : '', w, !fim(w) && ps[k + 1] ? ps[k + 1] : ''].filter(Boolean).join(' '); }
  return v;
}

export function normaliza(v, anterior, usados, primeira) {
  const fala = v.fala; if (!v.tipo) v = {...v, ...sugere(fala)};
  const ps = fala.split(/\s+/), ditas = new Set(ps.map(limpa));
  const dito = (t) => { const w = String(t).split(/\s+/).map(limpa).filter(Boolean); return w.length > 0 && w.filter((x) => ditas.has(x)).length >= w.length * 0.6; };
  const c = {fala, tipo: v.tipo || 'impacto', texto: (v.texto || '').trim(), itens: [...new Set((v.itens || []).filter((x) => dito(x) && x.split(' ').length <= 4))], icones: v.icones || [], numero: v.numero || 0, unidade: v.unidade || '', prefixo: v.prefixo || '', valores: v.valores || []};
  if (v.virada) c.virada = true;
  const frase = c.tipo === 'impacto' || c.tipo === 'citacao', n = c.texto.split(/\s+/).filter(Boolean).length;
  const recorte = () => { const k = ps.indexOf(forte(ps)), a = Math.max(0, k - 3); let tr = ps.slice(a, Math.max(k + 2, a + 5)); while (tr.length > 1 && COMUNS.has(limpa(tr[0]))) tr = tr.slice(1); return tr.join(' '); };
  if (ps.length <= 7 && frase) c.texto = fala; else if (!dito(c.texto) || n > 8 || (frase && n < 3)) c.texto = recorte();
  if (c.tipo === 'lista' && c.itens.length === 2) c.tipo = 'fluxo';
  const nums = new Set(ps.map(numero).filter((x) => x !== null)), diz = (x) => nums.has(Math.abs(x));
  const todos = (a, b) => c.itens.length >= a && c.itens.length <= b;
  const ok = {contador: diz(c.numero), comparacao: todos(2, 2), lista: todos(3, 4), fluxo: todos(2, 4), grafico: c.valores.length >= 2 && c.valores.length <= 4 && c.valores.every((x) => diz(x.v)) && new Set(c.valores.map((x) => x.v)).size > 1,
    heroi: c.icones.some((x) => icone(x)), enxame: c.icones.some((x) => icone(x))}[c.tipo] ?? true;
  if (!ok || c.tipo === anterior) {
    const op = ['heroi', 'impacto', 'citacao'].filter((x) => x !== anterior && (x !== 'heroi' || c.icones.some((y) => icone(y))));
    c.tipo = op.sort((a, b) => usados.filter((x) => x === a).length - usados.filter((x) => x === b).length)[0];
    if (c.tipo !== 'heroi' && (c.texto.split(' ').length < 3 || ps.length <= 7)) c.texto = ps.length <= 9 ? fala : recorte();
  }
  if (primeira && c.tipo !== 'contador' && ps.length <= 9) { c.tipo = 'impacto'; c.texto = fala; }
  if (c.tipo === 'citacao' && ps.length <= 11) c.texto = fala.replace(/"/g, '');
  if (c.tipo === 'heroi' || c.tipo === 'enxame') { // rótulo curto, sem sobras como "de" ou "já" nas pontas
    let w = c.texto.split(' '); while (w.length > 1 && COMUNS.has(limpa(w[0]))) w.shift(); while (w.length > 1 && COMUNS.has(limpa(w.at(-1)))) w.pop(); c.texto = w.slice(-3).join(' ');
  }
  if (c.tipo === 'contador') { // o número já aparece grande: o rótulo diz do que se trata
    const k = ps.findIndex((p) => numero(p) === Math.abs(c.numero)), tira = (x) => x.filter((p) => numero(p) === null && limpa(p) !== limpa(c.unidade));
    if (tira(c.texto.split(' ')).every((p) => COMUNS.has(limpa(p))) || numero(c.texto) !== null) c.texto = tira(ps.slice(k + 1, k + 6)).slice(0, 4).join(' ') || tira(ps.slice(Math.max(0, k - 3), k)).join(' ');
  }
  c.texto = c.texto.replace(/[ .,;:!?]+$/, (x) => (/[?!]/.test(x) ? x.trim().slice(0, 1) : ''));
  c.forte = forte(c.texto.split(/\s+/));
  const porItem = ['lista', 'fluxo', 'comparacao'].includes(c.tipo);
  c.icones = porItem ? c.itens.map((it, i) => (c.icones[i] && icone(c.icones[i], false)) || icone(it) || icone(c.icones[i] || '') || 'sparkles') : c.icones.map((x) => icone(x)).filter(Boolean).slice(0, 1);
  if (c.tipo === 'contador' && !c.icones.length) c.icones = ['hash'];
  return c;
}

export function planeja(texto, op) {
  const r = le(texto), cenas = [];
  for (const v of r.cenas) cenas.push(normaliza(v, cenas.at(-1)?.tipo, cenas.map((c) => c.tipo), !cenas.length));
  if (cenas.length > 5 && !cenas.some((c) => c.virada)) {
    const k = cenas.findIndex((c, i) => i > 1 && i < cenas.length - 1 && /^(but|except|the strange|mas|só que|o estranho)\b/i.test(c.fala)); cenas[k > 0 ? k : Math.floor(cenas.length / 2)].virada = true;
  }
  return {titulo: r.titulo || cenas[0]?.fala.slice(0, 70) || 'Vídeo', idioma: op.idioma, formato: op.formato, musica: {clima: ['tensao', 'energia', 'curioso', 'emocao'].includes(r.clima) ? r.clima : 'curioso'}, cenas};
}

export function simples(c) {
  if (c.tipo === 'midia') return;
  c.tipo = c.tipo !== 'impacto' ? 'impacto' : 'citacao'; const ps = c.fala.split(/\s+/); c.texto = (ps.length <= 9 ? c.fala : c.texto || ps.slice(0, 5).join(' ')).replace(/[ .,;:]+$/, ''); c.forte = forte(c.texto.split(/\s+/)); delete c.cameras;
}

// ---------- escolhas criativas ----------
export function dirige(plano, mem, ref) {
  const r = dado(plano.titulo + (plano.semente || 0)), aj = mem.ajustes(), estilos = Object.keys(ESTILOS);
  const quer = (nomes, extra = {}, evita = []) => pesado(r, nomes, nomes.map((n) => mem.peso(n) * (extra[n] ?? 1) * (evita.includes(n) ? 0.12 : 1)));
  if (ref?.pares?.length) plano.cores = {fonte: plano.cores?.fonte || sorteia(r, ['anton', 'archivo']), grao: 0.12, pares: ref.pares};
  else plano.cores ||= ESTILOS[plano.estilo] || ESTILOS[sorteia(r, estilos)];
  const trR = ref && Object.keys(ref.transicoes).length ? Object.fromEntries(TRANSICOES.map((k) => [k, ref.transicoes[k] ? 0.3 + 4 * ref.transicoes[k] : 0.15])) : {corte: 1.1};
  const camR = ref ? Object.fromEntries(CAMERAS.map((k) => [k, 0.4 + 3 * (ref.cameras[k] || 0)])) : {};
  const ut = [], uc = [], np = plano.cores.pares.length;
  plano.cenas.forEach((c, i) => {
    const a = plano.cenas[i - 1];
    c.lado ??= r() < 0.5 ? -1 : 1; c.semente ??= i ? a.semente + 1 + Math.floor(r() * 3) : Math.floor(r() * 4);
    c.par ??= i && np > 1 ? (a.par + 1 + Math.floor(r() * (np - 1))) % np : 0;
    if (!TRANSICOES.includes(c.transicao)) c.transicao = i === 0 ? 'corte' : c.virada ? 'clarao' : quer(TRANSICOES, trR, ut.slice(-2));
    ut.push(c.transicao);
    if (!c.cameras) { const n = COMBINA[c.tipo], k = quer(n, camR, uc.slice(-1)); c.cameras = [k, quer(n, camR, [k]), quer(n, camR, [k])]; }
    uc.push(c.cameras[0]);
  });
  const m = plano.musica; if (ref?.bpm) m.bpm = ref.bpm; m.bpm ||= sorteia(r, [96, 100, 104, 108, 112]);
  plano.plano_max = Math.max(0.9, Math.min(6, (ref ? ref.media : plano.formato === 'vertical' ? 2.7 : 4.8) * aj.ritmo)); plano.ajustes = aj;
  return plano;
}

function marcasDe(c, ps) {
  const ditas = ps.map((p) => limpa(p[0])), q = (i) => Math.round(ps[i][1] * FPS); let alvos;
  if (c.tipo === 'impacto' || c.tipo === 'citacao') alvos = c.texto.split(/\s+/).map((x) => [limpa(x)]);
  else if (['lista', 'fluxo', 'comparacao'].includes(c.tipo)) alvos = c.itens.map((it) => { const a = it.split(' ').filter((x) => x.length > 2).map(limpa); return a.length ? a : [limpa(it)]; });
  else if (c.tipo === 'grafico') alvos = c.valores.map((v) => v.r.split(' ').map(limpa));
  else if (c.tipo === 'contador') { let k = -1; ps.forEach((p, i) => { if (/\d/.test(p[0]) || NUMS.has(ditas[i])) k = i; }); return k < 0 ? [] : [Math.round(ps[k][2] * FPS)]; }
  else alvos = [c.texto.split(' ').filter((x) => x.length > 2).map(limpa)];
  const igual = (a, b) => a === b || (Math.min(a.length, b.length) > 3 && (a.startsWith(b.slice(0, Math.max(4, b.length - 2))) || b.startsWith(a.slice(0, Math.max(4, a.length - 2)))));
  const out = []; let j = 0;
  for (const al of alvos) { let i = -1; for (let k = j; k < ditas.length; k++) if (al.some((a) => igual(ditas[k], a))) { i = k; break; } out.push(i < 0 ? null : q(i)); if (i >= 0) j = i + 1; }
  if (['heroi', 'enxame', 'midia'].includes(c.tipo)) return out.filter((x) => x !== null);
  if (out.every((x) => x === null)) return [];
  const fim = Math.round(ps.at(-1)[1] * FPS), pts = [[-1, 0], ...out.map((x, i) => [i, x]).filter((x) => x[1] !== null), [out.length, fim + 6]];
  for (let k = 0; k + 1 < pts.length; k++) { const [a, x] = pts[k], [b, y] = pts[k + 1]; for (let i = a + 1; i < b; i++) out[i] = Math.round(x + ((Math.max(x, y) - x) * (i - a)) / (b - a)); }
  return out;
}

// vozes[i] = {dur, palavras: [[palavra, início, fim]]}
export function monta(plano, vozes) {
  const aj = plano.ajustes, cores = plano.cores, vert = plano.formato === 'vertical', meio = 60 / plano.musica.bpm / 2, r = dado(plano.titulo + 'm');
  let t = 0; const cenas = [], falas = [], fx = [], grupos = [], trechos = [], N = plano.cenas.length;
  plano.cenas.forEach((c, i) => {
    const dv = vozes[i].dur, antes = i === 0 ? 0.06 : c.virada ? 0.42 : 0.1, ps = vozes[i].palavras.map(([p, s, e]) => [p, s + antes, e + antes]);
    const pausa = (vert ? 0.12 : 0.35) * aj.ritmo + Math.max(0, aj.ritmo - 1) * 1.8;
    let fim = Math.ceil((t + Math.max(1, antes + dv + pausa)) / meio) * meio; if (i === N - 1) fim += 0.5;
    const ini = Math.round(t * FPS), dur = Math.round(fim * FPS) - ini, [bg, fg, ac] = cores.pares[c.par % cores.pares.length];
    const n = Math.max(1, Math.min(4, Math.round(dur / FPS / plano.plano_max))), planos = [{ini: 0, camera: c.cameras[0], lado: c.lado, zoom: 1}];
    for (let k = 1; k < n; k++) {
      const alvo = (dur * k) / n, q = ps.map((p) => Math.round(p[1] * FPS)).reduce((a, b) => (Math.abs(b - alvo) < Math.abs(a - alvo) ? b : a));
      if (q - planos.at(-1).ini > FPS * 0.6 && dur - q > FPS * 0.6) planos.push({ini: q, camera: c.cameras[k % c.cameras.length], lado: -planos.at(-1).lado, zoom: [1, 0.87, 0.97, 0.84][k % 4]});
    }
    let marcas = marcasDe(c, ps);
    if (marcas.length && ['impacto', 'citacao', 'fluxo', 'lista', 'comparacao'].includes(c.tipo)) { marcas[0] = i === 0 ? 0 : Math.min(marcas[0], 7); if (i === 0 && c.tipo === 'impacto') marcas = marcas.map((m, k) => (k < 3 ? Math.min(m, 2 * k) : m)); }
    const pt = c.texto.split(/\s+/); let ft = pt.findIndex((p) => limpa(p) === limpa(c.forte)); if (ft < 0) ft = pt.length - 1;
    if (c.tipo === 'grafico') ft = c.valores.reduce((a, v, k) => (v.v > c.valores[a].v ? k : a), 0);
    let golpes = [];
    if (c.tipo === 'impacto') golpes = [marcas[ft] ?? ft * 3]; if (c.tipo === 'contador' && marcas.length) golpes = [marcas.at(-1)];
    if (c.tipo === 'enxame') golpes = [Math.min(marcas[0] ?? Math.round(FPS * 0.8), dur >> 1) + Math.round(FPS * 0.7)];
    const tr = i ? c.transicao : 'corte', meia = DUR_TR[tr]; if (cenas.length) cenas.at(-1).depois = meia;
    cenas.push({ini, dur, antes: meia, depois: 0, tipo: c.tipo, texto: c.texto, itens: c.itens, valores: c.valores, numero: c.numero, de: 0, prefixo: c.prefixo, unidade: c.unidade, icones: c.icones.map(nosDe), forte: ft, marcas, golpes: aj.energia > 0.75 ? golpes : [], planos,
      transicao: tr, lado: c.lado, semente: c.semente, fonte: cores.fonte, midia: c.midia, cores: {bg, fg, ac, sobreAc: sobre(ac), clara: '#fffaf0'}});
    falas.push([i, t + antes]);
    let g = [];
    ps.forEach(([p, s, e], k) => {
      g.push({t: p.replace(/^["“”]+|["“”]+$/g, ''), ini: Math.round((t + s) * FPS)});
      if (g.length === (vert ? 3 : 6) || /[.,!?;:]$/.test(p) || k === ps.length - 1 || g.reduce((a, x) => a + x.t.length, 0) > (vert ? 15 : 34)) {
        const prox = k + 1 < ps.length ? ps[k + 1][1] : Math.min(e + 0.35, fim - t);
        grupos.push({oculta: c.tipo === 'impacto' || c.tipo === 'citacao', ini: g[0].ini, fim: Math.round((t + Math.max(prox, e)) * FPS), p: g}); g = [];
      }
    });
    const lado = -0.6 * c.lado;
    if (SONS[tr]) fx.push([SONS[tr], t - (SONS[tr] === 'sopro' ? 0.22 : 0), 0.85, lado]);
    for (const q of golpes) fx.push(['impacto', t + q / FPS, 0.8 * Math.min(1, aj.energia), 0]);
    if (['lista', 'fluxo', 'comparacao', 'grafico'].includes(c.tipo)) for (const q of marcas) fx.push(['estalo', t + q / FPS, 0.8, 0]);
    if (c.tipo === 'contador' && marcas.length) for (let x = 0; x < 14; x++) fx.push(['clique', t + Math.max(0, marcas.at(-1) / FPS - 1.2) + 1.2 * (1 - (1 - x / 14) ** 0.6), 0.7, 0]);
    if (c.tipo === 'heroi' || c.tipo === 'enxame') fx.push(['brilho', t + (marcas.length ? marcas[0] / FPS : 0.3), 0.7, lado]);
    for (const p of planos.slice(1)) fx.push(['clique', t + p.ini / FPS, 0.5, 0]);
    if (c.virada) trechos.push([Math.max(0, t - meio), 0], [t + antes + dv * 0.6, 0.45]); else trechos.push([t, Math.min(1, 0.42 + (0.6 * i) / Math.max(1, N - 1))]);
    t = fim;
  });
  if (trechos[0][0] > 0) trechos.unshift([0, 0.4]);
  const d = cores.pares[0][2];
  return {linha: {largura: vert ? 1080 : 1920, altura: vert ? 1920 : 1080, fps: FPS, total: Math.round(t * FPS), cenas, legendas: grupos, estilo: {fonte: cores.fonte, grao: cores.grao, destaque: d, sobreDestaque: sobre(d), legendas: aj.legendas}},
    som: {falas, fx, dur: Math.round(t * FPS) / FPS, bpm: plano.musica.bpm, clima: plano.musica.clima, trechos, ganho: aj.musica, semente: Math.floor(r() * 1e9)}};
}

export function problemas(linha) {
  return linha.cenas.flatMap((c, i) => (contraste(c.cores.bg, c.cores.fg) < 3 ? [`cena ${i + 1}: texto com pouco contraste`] : []));
}
