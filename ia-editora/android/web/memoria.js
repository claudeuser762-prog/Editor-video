// O que a IA aprendeu, guardado só neste aparelho.
import {CAMERAS, TIPOS, TRANSICOES} from './direcao.js';
const CH = 'nexus', REGRAS = [
  [/(muito|t[aã]o|mais) (r[aá]pid|aceler|corrid)|acelerad[oa] demais/, {ritmo: 1.2, voz: 0.95}], [/(muito|t[aã]o) (lent|parad|devagar)|arrastad/, {ritmo: 0.82, voz: 1.05}],
  [/m[uú]sica.{0,20}(alta|forte|encobr)|(abaix|diminu)\w* a m[uú]sica/, {musica: -4}], [/m[uú]sica.{0,20}(baixa|fraca)|aument\w* a m[uú]sica/, {musica: 3}],
  [/(muito|excesso|menos).{0,15}(efeito|treme|tremor|movimento)/, {energia: 0.7}], [/mais (movimento|efeito|din[aâ]mic|energia)/, {energia: 1.3}], [/sem legenda|tir\w* a legenda/, {legendas: false}], [/com legenda|coloc\w* legenda/, {legendas: true}]];
export const NOMES = {impacto: 'palavras de impacto', heroi: 'objeto 3D', contador: 'contador', comparacao: 'comparação', lista: 'cartões', grafico: 'gráfico', fluxo: 'causa e efeito', enxame: 'multidão', citacao: 'frase escrita', midia: 'sua mídia', aproxima: 'aproximação', afasta: 'afastamento', lateral: 'câmera lateral', orbita: 'órbita', mergulho: 'mergulho', grua: 'grua', mao: 'câmera na mão', corte: 'corte seco', atravessar: 'atravessar', clarao: 'clarão', iris: 'íris', persiana: 'persiana', varrer: 'varredura', glitch: 'falha de sinal', chicote: 'chicote', queda: 'queda'};

export function interpreta(texto) {
  const t = texto.toLowerCase(), aj = {};
  for (const [re, a] of REGRAS) if (re.test(t) && !(a.ritmo > 1 && /mais r[aá]pid/.test(t) && !/muito r|aceler|corrid/.test(t))) Object.assign(aj, a); else if (a.ritmo > 1 && /mais r[aá]pid/.test(t)) Object.assign(aj, {ritmo: 0.84});
  for (const n of [...TIPOS, ...CAMERAS, ...TRANSICOES]) for (const nome of new Set([n, NOMES[n]])) {
    if (new RegExp(`(sem|menos|tir\\w+|n[aã]o gostei d\\w)\\s+(a |o |as |os |de )?${nome}`).test(t)) (aj.menos ||= []).includes(n) || aj.menos.push(n);
    else if (new RegExp(`(mais|gostei d\\w|adorei)\\s+(a |o |as |os |de )?${nome}`).test(t)) (aj.mais ||= []).includes(n) || aj.mais.push(n);
  }
  return aj;
}
export class Memoria {
  constructor(ls = localStorage) { this.ls = ls; this.d = {pesos: {}, vistas: {}, usos: {}, ajustes: {ritmo: 1, voz: 1, musica: 0, energia: 1, legendas: true}, estilos: {}, videos: [], correcoes: [], ...JSON.parse(ls.getItem(CH) || '{}')}; }
  salva() { this.ls.setItem(CH, JSON.stringify(this.d)); }
  ajustes() { return {...this.d.ajustes}; }
  peso(n) { const rec = this.d.videos.slice(0, 3).filter((v) => v.usadas?.includes(n)).length; return Math.max(0.05, (this.d.pesos[n] ?? 1) * (1 + Math.min(1.5, this.d.vistas[n] || 0)) * 0.88 ** rec); }
  mexe(n, k, min = 0.2) { this.d.pesos[n] = Math.min(3, Math.max(min, (this.d.pesos[n] ?? 1) * k)); }
  guardaEstilo(nome, e) { this.d.estilos[nome] = e; for (const g of [e.transicoes, e.cameras]) for (const [k, v] of Object.entries(g)) this.d.vistas[k] = (this.d.vistas[k] || 0) * 0.7 + v; this.salva(); }
  guardaVideo(v) { this.d.videos = [v, ...this.d.videos.filter((x) => x.id !== v.id)]; for (const n of v.usadas) this.d.usos[n] = (this.d.usos[n] || 0) + 1; this.salva(); }
  avalia(id, nota) { const v = this.d.videos.find((x) => x.id === id), antes = v.nota ? 1 + (v.nota - 3) * 0.06 : 1; for (const n of v.usadas) this.mexe(n, (1 + (nota - 3) * 0.06) / antes); v.nota = nota; this.salva(); }
  corrige(texto) {
    const a = interpreta(texto), at = this.d.ajustes; if (!Object.keys(a).length) return a;
    for (const k of ['ritmo', 'voz', 'energia']) at[k] = Math.min(1.6, Math.max(0.6, at[k] * (a[k] ?? 1))); at.musica = Math.max(-14, Math.min(8, at.musica + (a.musica || 0))); if ('legendas' in a) at.legendas = a.legendas;
    for (const n of a.menos || []) this.mexe(n, 0.5, 0.05); for (const n of a.mais || []) this.mexe(n, 1.5); this.d.correcoes.unshift(texto); this.salva(); return a;
  }
}
export const usadas = (p) => [...new Set(p.cenas.flatMap((c) => [c.tipo, c.transicao, ...(c.cameras || [])]))];
