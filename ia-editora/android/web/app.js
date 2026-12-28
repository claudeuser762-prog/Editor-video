// Interface e linha de produção do aplicativo.
import {ESTILOS, FPS, dirige, le, monta, normaliza, planeja, problemas, simples} from './direcao.js';
import {SR, mistura, pcm, preparaVoz} from './som.js';
import {Memoria, NOMES, interpreta, usadas} from './memoria.js';
import {analisa} from './visao.js';

const $ = (s) => document.querySelector(s), mem = new Memoria(), N = window.Nativo, el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const pref = Object.assign({formato: 'vertical', idioma: 'en', voz: {}, estilo: ''}, JSON.parse(localStorage.getItem('pref') || '{}')), guarda = () => localStorage.setItem('pref', JSON.stringify(pref));
const espera = {}; let ocupado = false, cancelado = false, tAviso;
const avisa = (t) => { $('#aviso').textContent = t; $('#aviso').classList.add('v'); clearTimeout(tAviso); tAviso = setTimeout(() => $('#aviso').classList.remove('v'), 4500); };
const etapa = (t, d = '', v = 0) => { const p = $('#andamento'), abre = t && p.hidden; p.hidden = !t; document.body.classList.toggle('criando', !!t); if (abre) scrollTo(0, 0); $('#etapa').textContent = t; $('#det').textContent = d; $('#barra').value = v; };
let detalhe = '';
const falhou = (e, fase) => { $('#errotxt').textContent = e.message || 'Algo deu errado.'; detalhe = `NEXUS AI 0.3\nEtapa: ${fase}\nErro: ${e.message}\n${(e.stack || '').slice(0, 600)}\n${navigator.userAgent}`; $('#erro').hidden = false; scrollTo(0, 0); };
const checa = () => { if (cancelado) throw Error('cancelado'); };
const aba = (t) => { for (const s of ['criar', 'videos', 'aprende']) $('#' + s).hidden = s !== t; document.querySelectorAll('nav button').forEach((b) => (b.dataset.t === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))); if (t === 'videos') lista(); if (t === 'aprende') aprendizado(); scrollTo(0, 0); };

// ---------- arquivos ----------
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode(...u8.subarray(i, i + 32768)); return btoa(s); };
async function escreve(arq, dados) {
  const blob = dados instanceof Blob ? dados : new Blob([dados]); const P = 3 * 256 * 1024;
  for (let i = 0; i === 0 || i < blob.size; i += P) { if (!N.escreve(arq, b64(new Uint8Array(await blob.slice(i, i + P).arrayBuffer())), i > 0)) throw Error('sem espaço para guardar os arquivos'); }
}
function wav([L, R]) { const d = pcm(L, R), h = new DataView(new ArrayBuffer(44)), t = (o, s) => [...s].forEach((c, i) => h.setUint8(o + i, c.charCodeAt(0))); t(0, 'RIFF'); h.setUint32(4, 36 + d.length, true); t(8, 'WAVEfmt '); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 2, true); h.setUint32(24, SR, true); h.setUint32(28, SR * 4, true); h.setUint16(32, 4, true); h.setUint16(34, 16, true); t(36, 'data'); h.setUint32(40, d.length, true); return new Blob([h, d]); }

// ---------- voz ----------
const erroVoz = (idioma) => Error(idioma === 'en' ? 'A voz em inglês não respondeu. Instale os dados de voz em inglês nas configurações de voz.' : 'A voz em português não respondeu. Instale os dados de voz nas configurações de voz.');
function diz(id, texto, op, arq) {
  return new Promise((ok, no) => { const t = setTimeout(() => { delete espera[id]; no(erroVoz(op.idioma)); }, 90000); espera[id] = (certo, marcas) => { clearTimeout(t); delete espera[id]; certo ? ok(marcas) : no(erroVoz(op.idioma)); }; N.diz(id, texto, op.idioma, op.voz || '', op.vel, arq); });
}
async function narra(plano, pasta, op) {
  const out = [], n = plano.cenas.length;
  for (let i = 0; i < n; i++) {
    checa(); etapa('Gravando a voz', `Frase ${i + 1} de ${n}`, (0.15 * i) / n); const c = plano.cenas[i], arq = `${pasta}/voz/${i}.wav`;
    let v; for (let k = 0; k < 2 && !v; k++) {
      const marcas = await diz(`${pasta}-${i}-${k}-${Date.now()}`, c.fala, op, arq);
      try { const b = await new OfflineAudioContext(1, 1, SR).decodeAudioData(await (await fetch(`/d/${arq}`)).arrayBuffer()), x = b.getChannelData(0); if (x.some((s) => Math.abs(s) > 0.01)) v = preparaVoz(x, c.fala, marcas); } catch {}
    }
    if (!v || v.dur < 0.15) throw Error(`A voz não conseguiu falar a frase ${i + 1}.`); out.push(v);
  }
  return out;
}

// ---------- mídia do usuário ----------
async function guardaMidia(arqs, pasta) {
  const out = [];
  for (const [i, f] of arqs.entries()) {
    checa(); etapa('Preparando suas fotos e vídeos', f.name);
    if (f.type.startsWith('video/')) {
      const v = document.createElement('video'); v.muted = true; v.preload = 'auto'; v.src = URL.createObjectURL(f); const certo = await new Promise((r) => { v.onloadeddata = () => r(v.videoWidth > 0); v.onerror = () => r(false); setTimeout(() => r(false), 15000); });
      if (!certo) { avisa(`Não consegui abrir ${f.name}.`); continue; } const nome = `${i}.${f.type.includes('webm') ? 'webm' : 'mp4'}`; await escreve(`${pasta}/midia/${nome}`, f); out.push({arquivo: nome, video: true, w: v.videoWidth, h: v.videoHeight, nome: f.name}); URL.revokeObjectURL(v.src);
    } else {
      let b; try { b = await createImageBitmap(f); } catch { avisa(`Não consegui abrir ${f.name}.`); continue; }
      const k = Math.min(1, 2200 / Math.max(b.width, b.height)), c = el('canvas', {width: Math.round(b.width * k), height: Math.round(b.height * k)}); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); const nome = `${i}.jpg`;
      await escreve(`${pasta}/midia/${nome}`, await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92))); out.push({arquivo: nome, video: false, w: c.width, h: c.height, nome: f.name}); b.close();
    }
  }
  return out;
}
function espalha(plano, midias) { // primeira frase continua texto; as mídias ficam distribuídas pelo resto
  const livres = plano.cenas.map((c, i) => i).filter((i) => i > 0 || plano.cenas.length === 1), n = Math.min(midias.length, livres.length);
  for (let k = 0; k < n; k++) { const c = plano.cenas[livres[Math.floor(((k + 0.5) * livres.length) / n)]]; c.tipo = 'midia'; c.midia = midias[k]; c.texto = c.texto.split(' ').slice(-3).join(' ') || c.fala.split(' ').slice(0, 3).join(' '); delete c.cameras; }
}

// ---------- supervisor: mede o texto na página antes de gravar ----------
async function confere(pasta, linha, plano) {
  const f = el('iframe', {src: `/quadro.html?${Date.now()}#${pasta}`}); f.style.cssText = `position:fixed;left:-9999px;top:0;width:${linha.largura}px;height:${linha.altura + 32}px;border:0;visibility:visible`; document.body.append(f); const ruins = new Map();
  try {
    for (let i = 0; f.contentDocument?.title !== 'pronto'; i++) { if (i > 300) throw Error('A página de render não abriu.'); await new Promise((r) => setTimeout(r, 100)); }
    const w = f.contentWindow;
    for (const [i, c] of linha.cenas.entries()) {
      checa(); await w.quadro(Math.min(linha.total - 1, c.ini + Math.max(1, c.dur - c.depois - 3))); await new Promise((r) => setTimeout(r, 30));
      // Largura sem as transformações: os movimentos de câmera saem do quadro de propósito, o texto parado não pode.
      for (const e of w.document.querySelectorAll('#raiz div')) if (e.style.whiteSpace === 'nowrap' && e.style.fontSize && Math.max(e.scrollWidth, e.offsetWidth) > linha.largura * 1.06) ruins.set(i, `cena ${i + 1}: texto saindo da tela`);
    }
  } finally { f.remove(); }
  return ruins;
}

// ---------- produção ----------
let fimRender;
async function produz(plano, op, pasta, extra = {}) {
  const aj = mem.ajustes(), vozes = await narra(plano, pasta, {idioma: plano.idioma, voz: op.voz, vel: aj.voz}); checa();
  etapa('Montando as cenas', '', 0.17); dirige(plano, mem, plano.ref ? mem.d.estilos[plano.ref] : null);
  let r; const avisos = [];
  for (let k = 0; k < 3; k++) {
    r = monta(plano, vozes); await escreve(`${pasta}/linha.json`, JSON.stringify(r.linha)); const ruins = await confere(pasta, r.linha, plano); if (!ruins.size) break;
    if (k === 2) avisos.push(...ruins.values()); else for (const i of ruins.keys()) simples(plano.cenas[i]);
  }
  avisos.push(...problemas(r.linha)); if (r.linha.total / FPS > 185) throw Error('O vídeo passou de 3 minutos. Divida o roteiro em partes.');
  etapa('Criando música e efeitos', '', 0.2); await new Promise((x) => setTimeout(x, 50)); await escreve(`${pasta}/mix.wav`, wav(await mistura(r.som, vozes.map((v) => v.som)))); checa();
  etapa('Gravando o vídeo', 'Isso leva alguns minutos', 0.25);
  const g = await new Promise((ok) => { fimRender = ok; N.grava(pasta, r.linha.largura, r.linha.altura, r.linha.total, r.linha.estilo.grao); }); if (!g.ok) throw Error(g.erro);
  const v = {id: pasta, titulo: plano.titulo, quando: Date.now(), dur: +(r.linha.total / FPS).toFixed(1), usadas: usadas(plano), avisos: [...avisos, ...g.avisos], plano, voz: op.voz, levou: Math.round(g.seg), ...extra};
  N.apaga(`${pasta}/voz`); N.apaga(`${pasta}/mix.wav`); mem.guardaVideo(v); return v;
}
async function trabalha(f) {
  if (ocupado) return avisa('Já estou criando um vídeo.'); ocupado = true; cancelado = false; $('#gera').disabled = true; $('#erro').hidden = true; let pasta = null;
  try { await f((p) => (pasta = p)); pasta = null; etapa(''); aba('videos'); avisa('Vídeo pronto.'); }
  catch (e) { console.error(e); const fase = $('#etapa').textContent + ' ' + $('#det').textContent; etapa(''); if (pasta) N.apaga(pasta); e.message === 'cancelado' ? avisa('Cancelado.') : falhou(e, fase); }
  ocupado = false; $('#gera').disabled = false;
}
const novo = () => 'v' + Date.now().toString(36);

$('#gera').onclick = () => trabalha(async (dono) => {
  const texto = $('#roteiro').value.trim(); if (texto.split(/\s+/).length < 5) throw Error('Cole o roteiro primeiro.');
  if (N.estadoVoz() !== 0) throw Error('O celular está sem voz instalada. Veja o aviso no alto da tela.');
  const pasta = novo(); dono(pasta); const plano = planeja(texto, pref); if (plano.cenas.length > 60) throw Error('O roteiro passou de 3 minutos. Divida em partes.');
  plano.semente = Math.floor(Math.random() * 1e6); const e = pref.estilo; if (e.startsWith('ref:')) plano.ref = e.slice(4); else plano.estilo = e;
  espalha(plano, await guardaMidia([...$('#midia').files], pasta)); await produz(plano, {voz: pref.voz[pref.idioma]}, pasta);
});
function refaz(v, texto) {
  return trabalha(async (dono) => {
    const a = mem.corrige(texto), m = texto.match(/cena\s+(\d+)/i), plano = structuredClone(v.plano), i = m ? +m[1] - 1 : -1; let mudou = Object.keys(a).length > 0;
    if (i >= 0 && plano.cenas[i]) { simples(plano.cenas[i]); mudou = true; }
    if (/outr[ao]s? cor|cores? diferente|mud\w* as? cor/i.test(texto)) { delete plano.cores; delete plano.ref; const n = Object.keys(ESTILOS).filter((x) => x !== plano.estilo); plano.estilo = n[Math.floor(Math.random() * n.length)]; mudou = true; }
    if (!mudou) throw Error('Não entendi a correção. Tente: mais rápido, música mais baixa, menos glitch, outras cores ou cena 3.');
    for (const c of plano.cenas) { const f = a.menos || []; if (f.includes(c.tipo)) simples(c); if (f.includes(c.transicao)) delete c.transicao; if (c.cameras?.some((x) => f.includes(x))) delete c.cameras; }
    const pasta = novo(); dono(pasta); if (plano.cenas.some((c) => c.midia)) N.copiaPasta(`${v.id}/midia`, `${pasta}/midia`); await produz(plano, {voz: v.voz}, pasta, {corrigido: texto});
  });
}

// ---------- telas ----------
function lista() {
  const L = $('#lista'); L.replaceChildren(); if (!mem.d.videos.length) return L.append(el('p', {textContent: 'Nenhum vídeo ainda. Crie o primeiro na aba Criar.'}));
  for (const v of mem.d.videos) {
    const nome = v.titulo.replace(/[^\p{L}\p{N} -]/gu, '').slice(0, 50).trim() || 'video', notas = el('div', {className: 'linha notas'}), cor = el('input', {type: 'text', placeholder: 'O que mudar? Ex.: mais rápido, cena 3', ariaLabel: 'Correção'});
    for (let n = 1; n <= 5; n++) notas.append(el('button', {textContent: n, ariaLabel: `Nota ${n}`, className: v.nota >= n ? 'on' : '', onclick: () => { mem.avalia(v.id, n); lista(); avisa(n > 3 ? 'Vou repetir mais dessas escolhas.' : n < 3 ? 'Vou evitar essas escolhas.' : 'Anotado.'); }}));
    const capa = el('button', {className: 'capa', ariaLabel: 'Assistir'}, el('img', {src: `/d/${v.id}/capa.jpg`, alt: '', loading: 'lazy'}), el('span', {textContent: 'Assistir'}));
    capa.onclick = async () => { capa.disabled = true; try { const u = URL.createObjectURL(new Blob([await (await fetch(`/d/${v.id}/video.mp4`)).blob()], {type: 'video/mp4'})), p = el('video', {controls: true, playsInline: true, src: u, autoplay: true}); capa.replaceWith(p); } catch { capa.disabled = false; avisa('Não consegui abrir o vídeo.'); } };
    const d = el('div', {className: 'video'}, el('h3', {textContent: v.titulo}), el('p', {className: 'dica', textContent: `${v.dur}s, ${new Date(v.quando).toLocaleString('pt-BR', {dateStyle: 'short', timeStyle: 'short'})}${v.corrigido ? `, correção: ${v.corrigido}` : ''}`}), capa,
      el('div', {className: 'linha'}, el('button', {textContent: 'Salvar na galeria', onclick: () => N.galeria(v.id, nome)}), el('button', {textContent: 'Compartilhar', onclick: () => N.compartilha(v.id, nome)})),
      el('label', {textContent: 'Que nota você dá?'}), notas, el('label', {textContent: 'Corrigir'}), cor, el('div', {className: 'linha'}, el('button', {textContent: 'Refazer com a correção', onclick: () => (cor.value.trim() ? refaz(v, cor.value.trim()) : avisa('Escreva o que mudar.'))}),
        el('button', {textContent: 'Apagar', onclick: (e) => { if (e.target.dataset.ok) { N.apaga(v.id); mem.d.videos = mem.d.videos.filter((x) => x.id !== v.id); mem.salva(); lista(); } else { e.target.dataset.ok = 1; e.target.textContent = 'Toque de novo para apagar'; } }})));
    if (v.avisos.length) d.append(el('p', {textContent: 'Pontos para olhar: ' + v.avisos.join('; ')})); L.append(d);
  }
}
function aprendizado() {
  const R = $('#refs'); R.replaceChildren(); const pc = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, x]) => `${NOMES[k]} ${Math.round(x * 100)}%`).join(', ') || 'não identifiquei';
  for (const [n, e] of Object.entries(mem.d.estilos)) R.append(el('div', {className: 'video'}, el('h3', {textContent: n}), el('p', {textContent: `Um corte a cada ${e.media}s. Transições: ${pc(e.transicoes)}. Câmera: ${pc(e.cameras)}. ${e.bpm ? Math.round(e.bpm) + ' batidas por minuto.' : 'Sem batida clara.'}`}),
    el('span', {className: 'cores'}, ...[...new Set(e.pares.flat())].map((c) => { const i = el('i'); i.style.background = c; return i; })), el('div', {className: 'linha'}, el('button', {textContent: 'Usar no próximo vídeo', onclick: () => { pref.estilo = 'ref:' + n; guarda(); estilos(); aba('criar'); }}), el('button', {textContent: 'Esquecer', onclick: () => { delete mem.d.estilos[n]; mem.salva(); if (pref.estilo === 'ref:' + n) pref.estilo = ''; estilos(); aprendizado(); }}))));
  const p = Object.entries(mem.d.pesos).filter(([, x]) => Math.abs(x - 1) > 0.04).sort((a, b) => b[1] - a[1]), a = mem.d.ajustes, it = [];
  if (p.some((x) => x[1] > 1)) it.push('Você gosta de: ' + p.filter((x) => x[1] > 1).slice(0, 5).map((x) => NOMES[x[0]]).join(', ')); if (p.some((x) => x[1] < 1)) it.push('Você prefere menos: ' + p.filter((x) => x[1] < 1).slice(-5).map((x) => NOMES[x[0]]).join(', '));
  if (Math.abs(a.ritmo - 1) > 0.03) it.push(a.ritmo > 1 ? 'Ritmo mais calmo' : 'Ritmo mais rápido'); if (a.musica) it.push(`Música ${a.musica > 0 ? '+' : ''}${a.musica} dB`); if (Math.abs(a.energia - 1) > 0.03) it.push(a.energia > 1 ? 'Mais efeitos' : 'Menos efeitos'); if (!a.legendas) it.push('Sem legendas');
  $('#sabe').replaceChildren(it.length ? el('ul', {}, ...it.map((x) => el('li', {textContent: x}))) : el('p', {textContent: 'Ainda nada. Dê notas e correções aos vídeos.'}));
}
function estilos() {
  const S = $('#estilo'); S.replaceChildren(el('option', {value: '', textContent: 'A IA escolhe'}), ...Object.keys(mem.d.estilos).map((n) => el('option', {value: 'ref:' + n, textContent: 'Igual à referência: ' + n})), ...Object.keys(ESTILOS).map((n) => el('option', {value: n, textContent: n[0].toUpperCase() + n.slice(1)}))); S.value = pref.estilo; if (S.selectedIndex < 0) S.value = pref.estilo = '';
}
function vozes() {
  const est = N.estadoVoz(), vs = est === 0 ? JSON.parse(N.vozes(pref.idioma)).filter((v) => pref.idioma !== 'pt' || v.pais !== 'PT').sort((a, b) => b.q - a.q || a.rede - b.rede) : [], S = $('#voz');
  S.replaceChildren(el('option', {value: '', textContent: 'Voz padrão do celular'}), ...vs.map((v, i) => el('option', {value: v.nome, textContent: `Voz ${i + 1}${v.pais ? ' (' + v.pais + ')' : ''}${v.rede ? ', precisa de internet' : ''}`}))); S.value = pref.voz[pref.idioma] || ''; if (S.selectedIndex < 0) S.value = '';
  $('#semvoz').hidden = est === 1 || vs.length > 0; $('#vozmsg').textContent = est < 0 ? 'Este celular está sem voz instalada. Instale o app "Serviços de fala do Google" e escolha ele nas configurações de voz.' : `Não achei voz em ${pref.idioma === 'en' ? 'inglês' : 'português'}. Baixe essa voz nas configurações.`;
}
for (const id of ['formato', 'idioma']) { const pinta = () => document.querySelectorAll(`#${id} button`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === pref[id])); document.querySelectorAll(`#${id} button`).forEach((b) => (b.onclick = () => { pref[id] = b.dataset.v; guarda(); pinta(); if (id === 'idioma') vozes(); })); pinta(); }
$('#voz').onchange = (e) => { pref.voz[pref.idioma] = e.target.value; guarda(); }; $('#estilo').onchange = (e) => { pref.estilo = e.target.value; guarda(); };
$('#midia').onchange = (e) => { const n = e.target.files.length; $('#midiatxt').textContent = n ? `${n} arquivo${n > 1 ? 's' : ''} escolhido${n > 1 ? 's' : ''}` : 'Escolher arquivos'; };
$('#roteiro').value = localStorage.getItem('rascunho') || ''; $('#roteiro').oninput = (e) => localStorage.setItem('rascunho', e.target.value);
$('#cancela').onclick = () => { cancelado = true; N.para(); $('#det').textContent = 'Cancelando…'; }; $('#instalavoz').onclick = () => N.instalaVoz(); $('#tentavoz').onclick = () => N.religaVoz();
$('#fechaerro').onclick = () => ($('#erro').hidden = true); $('#copiaerro').onclick = () => { N.area(detalhe); avisa('Copiado. Cole na conversa.'); };
$('#copia').onclick = () => {
  const t = $('#tema').value.trim(); if (!t) return avisa('Escreva o tema primeiro.'); const lg = pref.idioma === 'en' ? 'inglês' : 'português do Brasil';
  N.area(`Escreva a narração de um vídeo ${pref.formato === 'vertical' ? 'curto vertical de 30 a 45 segundos' : 'horizontal de 60 a 90 segundos'} em ${lg} sobre: ${t}.

Regras: só fatos verdadeiros que você tenha certeza, com números exatos; a primeira frase precisa prender em até 9 palavras; frases curtas de 5 a 14 palavras, cada uma puxando a próxima; uma virada no meio; final que responde o começo.

Responda só neste formato, sem comentários. Primeira linha: "Title: ..." . Segunda linha: "Mood: " e uma destas: tensao, energia, curioso, emocao. Depois, uma linha por frase, com colunas separadas por |
frase falada | cena | palavras na tela | ícones em inglês

A coluna cena é uma destas:
impacto = 3 a 6 palavras da frase
heroi = 1 a 3 palavras e um objeto no ícone
contador = um número dito na frase com a unidade, ex.: 384000 km
comparacao = dois itens separados por ;
lista = três ou quatro itens separados por ;
grafico = nome=valor; nome=valor (valores ditos na frase)
fluxo = duas a quatro etapas separadas por ;
enxame = 1 a 3 palavras, para multidões ou grande quantidade
citacao = a frase escrita

Use nas palavras da tela só palavras que aparecem na frase. Não repita a mesma cena duas vezes seguidas. Nos ícones use nomes simples como moon, ship, brain, um por item. Na frase da virada, acrescente | twist no final.`); avisa('Pedido copiado. Cole no ChatGPT e traga a resposta para o Roteiro.');
};
$('#ref').onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (ocupado) return avisa('Espere o vídeo atual terminar.'); ocupado = true;
  try { etapa('Estudando a referência', f.name); const r = await analisa(f, (v) => { checa(); $('#barra').value = v; }); let n = f.name.replace(/\.\w+$/, '').slice(0, 40); mem.guardaEstilo(n, r); pref.estilo = 'ref:' + n; guarda(); estilos(); aprendizado(); avisa('Estilo aprendido e escolhido para o próximo vídeo.'); } catch (x) { avisa(x.message === 'cancelado' ? 'Cancelado.' : x.message); }
  etapa(''); ocupado = cancelado = false;
};
$('#ensinar').onclick = () => { const t = $('#ensina').value.trim(); if (!Object.keys(interpreta(t)).length) return avisa('Não entendi. Tente: mais rápido, sem legenda, menos glitch, adorei contador.'); mem.corrige(t); $('#ensina').value = ''; aprendizado(); avisa('Guardado.'); };
document.querySelectorAll('nav button').forEach((b) => (b.onclick = () => aba(b.dataset.t)));

// Chamadas que chegam do Android.
window.nexus = {avisa, vozPronta: vozes, fala: (id, ok, marcas) => espera[id]?.(ok, marcas), volta: () => { if (ocupado) { avisa('Espere terminar ou toque em Cancelar.'); return true; } if ($('#criar').hidden) { aba('criar'); return true; } return false; }, gravado: (ok, erro, avisos, seg) => fimRender?.({ok, erro, avisos, seg}),
  andamento: (p, seg) => { if (cancelado) return; const falta = Math.round((seg / p) * (1 - p)); etapa('Gravando o vídeo', `${Math.round(p * 100)}%${p > 0.04 ? `, faltam ${falta > 90 ? Math.round(falta / 60) + ' min' : falta + ' s'}` : ''}`, 0.25 + 0.75 * p); }, _: {le, normaliza, planeja, mem, analisa, mistura, monta, dirige, preparaVoz}};
estilos(); vozes(); N.arruma?.(mem.d.videos.map((v) => v.id).join(','));
