// Tela do criador: projetos, prévia editável, painel e publicação.
{
  const $ = (s, r = document) => r.querySelector(s), { esc, ic, TIPOS, FUNDOS, FONTES } = MOTOR;
  const el = (t, p = {}, ...f) => { const n = document.createElement(t); for (const [k, v] of Object.entries(p)) k in n && k !== 'list' ? n[k] = v : n.setAttribute(k, v); n.append(...f.flat().filter(x => x != null && x !== false)); return n; };
  const svg = (n, t = 20) => el('span', { innerHTML: ic(n, t), style: 'display:inline-grid' }).firstChild;
  const bic = (n, rot, fn) => { const b = el('button', { type: 'button', className: 'ico', title: rot, onclick: fn }, svg(n)); b.setAttribute('aria-label', rot); return b; };
  const avisar = (m, t = 4500) => { const a = $('#aviso'); a.textContent = m; a.hidden = false; clearTimeout(avisar.t); avisar.t = setTimeout(() => a.hidden = true, t); };
  const dialogo = (tit, ...f) => { const d = $('#dlg'), x = bic('x', 'Fechar', () => d.close()); d.replaceChildren(el('div', {}, el('div', { className: 'linha', style: 'align-items:center' }, el('h2', { textContent: tit }), x), ...f)); if (!d.open) d.showModal(); return d; };
  const confirmar = (tit, txt, acao, fn) => { const d = dialogo(tit, el('p', { textContent: txt }), el('div', { className: 'linha' }, el('button', { textContent: 'Cancelar', onclick: () => d.close() }), el('button', { className: 'pri', textContent: acao, onclick: () => { d.close(); fn(); } }))); };

  let P = null, aba = 'ia', pag = 'index', sel = '', temIA = false, ocupado = null, testando = false, celular = innerWidth <= 820, passado = [], futuro = [], rascunho = '';

  // ---------- Guardar: neste aparelho (IndexedDB) e, quando houver, na conta (db + assets) ----------
  const banco = new Promise(ok => { try { const r = indexedDB.open('criador-de-sites', 1); r.onupgradeneeded = () => r.result.createObjectStore('p', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch (e) { ok(null); } });
  const local = async (modo, m, a) => { const b = await banco; if (!b) return null; return new Promise((ok, no) => { const r = b.transaction('p', modo).objectStore('p')[m](...(a === undefined ? [] : [a])); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
  let nuvem = null, midia = null;
  const conta = (async () => { try { const [db, u, a] = await Promise.all(['db', 'user', 'assets'].map(n => window.claude?.use?.(n))); const id = db && u && await u.id(); if (id) { nuvem = db.collection('data/users/' + id); midia = a || null; } } catch (e) { } })();
  const usarFotos = p => { const u = new Set(MOTOR.usadas(p.site)); return u; };
  let tSalvar, salvando = null, denovo = false;
  const estado = t => $('#salvo').textContent = t;
  const agendar = () => { P.em = Date.now(); estado('Salvando…'); clearTimeout(tSalvar); tSalvar = setTimeout(salvar, 1200); };
  async function salvar() {
    clearTimeout(tSalvar); if (!P) return; if (salvando) { denovo = true; return salvando; }
    const p = P;
    salvando = (async () => {
      let ok = false, nv = false;
      try { ok = await local('readwrite', 'put', structuredClone(p)) != null; } catch (e) { }
      if (nuvem) try {
        for (const id of usarFotos(p)) if (midia && p.fotos[id] && !p.ativos[id]) p.ativos[id] = (await midia.upload(await bytes(p.fotos[id]))).id;
        await nuvem.doc(p.id).set({ nome: p.site.nome, em: p.em, site: JSON.stringify(p.site), ativos: { ...p.ativos }, rede: p.rede || null }); nv = true;
      } catch (e) { console.warn(e); }
      if (P === p) estado(nv ? 'Salvo na sua conta' : ok ? 'Salvo neste aparelho' : 'Não foi possível salvar. Baixe uma cópia em Publicar.');
    })(); await salvando; salvando = null; if (denovo) { denovo = false; return salvar(); }
  }
  const bytes = async u => { const [c, d] = u.split(','); return new Blob([Uint8Array.from(atob(d), x => x.charCodeAt(0))], { type: c.slice(5).split(';')[0] }); };
  const arqUrl = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
  const fotoOk = v => typeof v === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
  const redeOk = r => r && /^[0-9a-f-]{36}$/.test(r.id) && /^https:\/\/[a-z0-9.-]+\/?$/i.test(r.url);
  const projeto = o => ({ id: typeof o.id === 'string' && /^[a-z0-9]{6,20}$/.test(o.id) ? o.id : MOTOR.novoId() + MOTOR.novoId(), em: +o.em || Date.now(), site: MOTOR.normalizar(o.site), fotos: Object.fromEntries(Object.entries(o.fotos || {}).filter(([k, v]) => /^[a-z0-9]+$/.test(k) && fotoOk(v))), ativos: Object.fromEntries(Object.entries(o.ativos || {}).filter(([k, v]) => /^[a-z0-9]+$/.test(k) && /^[\w-]+$/.test(v))), ...(redeOk(o.rede) ? { rede: { id: o.rede.id, url: o.rede.url, em: +o.rede.em || 0 } } : {}), conversa: Array.isArray(o.conversa) ? o.conversa.slice(-20) : [] });
  async function todos() {
    const m = new Map(); try { for (const p of await local('readonly', 'getAll') || []) m.set(p.id, projeto(p)); } catch (e) { }
    if (nuvem) try { (await nuvem.get()).docs.forEach(d => { const x = d.data(), l = m.get(d.id); if (!l || x.em > l.em) m.set(d.id, projeto({ id: d.id, em: x.em, site: JSON.parse(x.site), ativos: x.ativos, rede: x.rede, fotos: l?.fotos })); }); } catch (e) { console.warn(e); }
    return [...m.values()].sort((a, b) => b.em - a.em);
  }
  async function trazerFotos(p) { for (const id of usarFotos(p)) if (!p.fotos[id] && p.ativos[id]) try { const u = await arqUrl(await (await fetch('/_blob/' + p.ativos[id])).blob()); if (fotoOk(u)) p.fotos[id] = u; } catch (e) { } }

  // ---------- Início ----------
  const mini = (site, fotos, abrir, extra) => {
    const f = el('iframe', { title: '', tabIndex: -1 }); f.setAttribute('sandbox', ''); f.setAttribute('aria-hidden', 'true');
    const t = el('button', { className: 'tela', type: 'button', onclick: abrir }, f); t.setAttribute('aria-label', 'Abrir ' + site.nome); olho.observe(t);
    t.pinta = () => f.srcdoc = MOTOR.unico(site, site.paginas[0], { estatico: true, previa: true, foto: id => fotos[id] });
    return el('div', { className: 'mini' }, t, el('div', { className: 'li' }, ...extra));
  };
  const olho = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.pinta?.(); x.target.pinta = null; olho.unobserve(x.target); } }), { rootMargin: '300px' });
  const regua = new ResizeObserver(l => l.forEach(x => x.target.querySelectorAll('.tela iframe').forEach(f => f.style.transform = `scale(${f.parentNode.clientWidth / 1200})`)));
  regua.observe($('#lista')); regua.observe($('#modelos'));
  const medir = g => g.querySelectorAll('.tela iframe').forEach(f => f.style.transform = `scale(${f.parentNode.clientWidth / 1200})`);
  async function listar() {
    const l = await todos(); $('#meus').hidden = !l.length;
    $('#lista').replaceChildren(...l.map(p => mini(p.site, p.fotos, () => abrir(p), [
      el('div', {}, el('h3', { textContent: p.site.nome }), el('p', { className: 'peq', textContent: 'Editado em ' + new Date(p.em).toLocaleDateString('pt-BR') })),
      bic('copy', 'Duplicar ' + p.site.nome, async () => { await trazerFotos(p); const c = projeto({ ...structuredClone(p), id: '', ativos: {}, rede: null, em: Date.now() }); c.site.nome = (c.site.nome + ' (cópia)').slice(0, 80); P = c; await salvar(); P = null; listar(); }),
      bic('trash-2', 'Excluir ' + p.site.nome, () => confirmar('Excluir este site?', `"${p.site.nome}" será apagado para sempre, com as fotos.`, 'Excluir', async () => { try { await local('readwrite', 'delete', p.id); } catch (e) { } if (nuvem) try { await nuvem.doc(p.id).delete(); for (const a of Object.values(p.ativos)) await midia?.delete(a); } catch (e) { avisar('Não foi possível apagar a cópia da conta. Tente de novo.'); } listar(); }))
    ]))); medir($('#lista'));
  }
  $('#modelos').replaceChildren(...Object.entries(MODELOS.R).map(([k, r]) => { const s = MODELOS.gerar('', {}, k); return mini(s, {}, () => abrir(projeto({ site: s }), true), [el('h3', { textContent: r.n })]); })); medir($('#modelos'));
  $('#ideias').replaceChildren(...['Site para uma pizzaria com pedido pelo WhatsApp', 'Página de vendas de um curso de inglês on-line', 'Clínica com várias páginas e agendamento', 'Site com calculadora de orçamento para pintor'].map(t => el('button', { type: 'button', textContent: t, onclick: () => { $('#desc').value = t; $('#desc').focus(); } })));

  function abrir(p, novo) { P = p; pag = 'index'; sel = ''; passado = []; futuro = []; testando = false; aba = temIA ? 'ia' : 'secoes'; $('#inicio').hidden = true; $('#oficina').hidden = false; estado(''); desenharTudo(); trazerFotos(p).then(() => P === p && render()); if (novo) agendar(); }
  async function sair() { if (ocupado) return avisar('Espere a IA terminar ou toque em Parar.'); const e = salvar(); $('#oficina').hidden = true; $('#inicio').hidden = false; await e; P = null; listar(); scrollTo(0, 0); }

  $('#fcriar').onsubmit = async e => {
    e.preventDefault(); const d = $('#desc').value.trim(), dados = { nome: $('#dnome').value.trim(), whatsapp: $('#dzap').value.trim() };
    if (!d && !dados.nome) { $('#desc').focus(); return avisar('Escreva em uma frase o que é o site.'); }
    const base = MODELOS.gerar(d || dados.nome, dados);
    if (!temIA) { abrir(projeto({ site: base }), true); return avisar('Site montado. Toque em qualquer texto da página para trocar.'); }
    abrir(projeto({ site: { nome: dados.nome || base.nome, tema: base.tema } })); const p = P;
    const fim = obra('Criando o site', 'Lendo o pedido e escolhendo o estilo');
    let ult = 0;
    const mostrar = v => { const s = MOTOR.normalizar(v); if (dados.nome) s.nome = dados.nome; if (dados.whatsapp) s.contato.whatsapp = dados.whatsapp; p.site = s; };
    try {
      const { v } = await IA.criar(d, dados, { signal: ocupado.signal, onText: ({ text }) => { if (Date.now() - ult < 700) return; ult = Date.now(); const x = IA.parcial(text); if (!x?.paginas?.length) return; mostrar(x); const b = p.site.paginas.flatMap(q => q.blocos); if (b.length) $('#obrap').textContent = `${b.length} ${b.length === 1 ? 'seção pronta' : 'seções prontas'}, última: ${TIPOS[b.at(-1).t].nome.toLowerCase()}`; render(); } });
      mostrar(v); if (!p.site.paginas.some(q => q.blocos.length)) throw { code: 'resposta' };
      p.conversa.push({ q: d, r: 'Site criado. Peça ajustes aqui ou toque nos textos da página.' }); avisar('Site pronto. Toque em qualquer texto para editar.');
    } catch (err) {
      const veio = p.site.paginas.some(q => q.blocos.length > 2);
      if (!veio) p.site = base;
      avisar((ocupado?.signal.aborted ? 'Criação interrompida. ' : IA.erro(err) + ' ') + (veio ? 'Ficou o que já estava pronto.' : 'Montei a partir de um modelo pronto para você não começar do zero.'), 8000);
    }
    fim(); agendar(); desenharTudo();
  };
  function obra(t, p) { ocupado = new AbortController(); $('#obrat').textContent = t; $('#obrap').textContent = p; $('#obra').hidden = false; const ini = Date.now(), r = setInterval(() => $('#obrat').textContent = `${t} (${(Date.now() - ini) / 1000 | 0} s)`, 1000); return () => { clearInterval(r); ocupado = null; $('#obra').hidden = true; }; }
  $('#parar').onclick = () => ocupado?.abort();

  // ---------- Mudanças com desfazer ----------
  let ultimaChave = '', ultimoT = 0;
  function mudar(fn, chave = '') { // chave igual em sequência = um só passo de desfazer
    if (ocupado) { avisar('Espere a IA terminar para editar.'); return false; }
    const ant = JSON.stringify(P.site); fn(P.site); if (JSON.stringify(P.site) === ant) return false;
    if (!chave || chave !== ultimaChave || Date.now() - ultimoT > 4000) { passado.push(ant); if (passado.length > 80) passado.shift(); }
    ultimaChave = chave; ultimoT = Date.now(); futuro = []; agendar(); botoes(); return true;
  }
  const voltarA = (de, para) => { if (ocupado || !de.length) return; para.push(JSON.stringify(P.site)); P.site = JSON.parse(de.pop()); ultimaChave = ''; agendar(); desenharTudo(); };
  const paginaAtual = () => P.site.paginas.find(p => p.slug === pag) || P.site.paginas[0];
  const achar = id => { for (const p of P.site.paginas) { const i = p.blocos.findIndex(b => b.id === id); if (i >= 0) return { p, i, b: p.blocos[i] }; } };
  function acao(a, id) {
    const w = achar(id); if (!w) return; const l = w.p.blocos;
    if (a === 'ia') { sel = id; aba = 'ia'; painel(); $('#pedido')?.focus(); return; }
    if (a === 'novo') { sel = id; return escolherTipo(id); }
    if (mudar(() => { if (a === 'cima' && w.i) l.splice(w.i - 1, 0, l.splice(w.i, 1)[0]); if (a === 'baixo' && w.i < l.length - 1) l.splice(w.i + 1, 0, l.splice(w.i, 1)[0]); if (a === 'forma') w.b.v = (w.b.v + 1) % TIPOS[w.b.t].vars.length; if (a === 'copiar') { const c = structuredClone(w.b); c.id = MOTOR.novoId(); delete c.menu; l.splice(w.i + 1, 0, c); sel = c.id; } if (a === 'apagar') { l.splice(w.i, 1); sel = ''; } if (a === 'ocultar') { w.b.oculto ? delete w.b.oculto : w.b.oculto = true; } })) { render(true); painel(); if (a === 'apagar') avisar('Seção apagada. Use Desfazer para trazer de volta.'); }
  }

  // ---------- Prévia ----------
  const quadro = $('#previa'); let quadroOk = false;
  function editorNaPagina(icones) { // roda dentro da prévia, isolada da ferramenta
    const D = document, manda = o => parent.postMessage({ cv: 1, ...o }, '*'); let ed = null, barra = null, id = '';
    const st = D.createElement('style'); st.textContent = `body[data-editar="1"] [data-e]{cursor:text;border-radius:3px}body[data-editar="1"] [data-e]:hover{outline:2px dashed currentColor;outline-offset:4px}[contenteditable]{outline:3px solid #ff4a1c!important;outline-offset:4px;min-width:1ch}body[data-editar="1"] [data-i]{cursor:pointer}body[data-editar="1"] [data-i]:hover{filter:brightness(.88)}section.selec::after{content:"";position:absolute;inset:0;border:3px solid #ff4a1c;pointer-events:none;z-index:9}.barra{position:absolute;right:8px;top:8px;z-index:19;display:flex;flex-wrap:wrap;justify-content:flex-end;background:#0f0f10;border-radius:6px;padding:3px}.barra button{width:42px;height:42px;border:0;background:none;color:#fff;display:grid;place-items:center;cursor:pointer;border-radius:4px}.barra button:hover{background:#ff4a1c;color:#140500}`; D.head.append(st);
    const solta = () => { if (ed) { ed.removeAttribute('contenteditable'); ed = null; manda({ a: 'fim' }); } };
    const marca = rola => { D.querySelectorAll('.selec').forEach(x => x.classList.remove('selec')); barra?.remove(); const s = id && D.querySelector(`[data-b="${id}"]`); if (!s) return; s.classList.add('selec'); barra = D.createElement('div'); barra.className = 'barra'; for (const [a, r, i] of icones) { const b = D.createElement('button'); b.type = 'button'; b.title = r; b.setAttribute('aria-label', r); b.innerHTML = i; b.dataset.a = a; barra.append(b); } s.append(barra); if (rola) s.scrollIntoView({ block: 'start' }); };
    addEventListener('message', e => { if (e.source !== parent) return; const m = e.data; if (m.tipo === 'marca') { id = m.id; return marca(true); } if (m.tipo !== 'pinta') return;
      ed = null; let f = D.getElementById('fonte'); if (f.href !== m.fonte) f.href = m.fonte; D.getElementById('css').textContent = m.css; D.documentElement.lang = m.lang; const y = scrollY, r = D.getElementById('raiz'); r.innerHTML = m.html; Object.assign(D.body.dataset, m.attrs);
      r.querySelectorAll('script').forEach(s => { const n = D.createElement('script'); n.textContent = s.textContent; s.replaceWith(n); }); id = m.id; marca(false); D.querySelectorAll('body>dialog').forEach(d => d.remove()); scrollTo({ top: m.topo ? 0 : y, behavior: 'instant' }); if (m.ancora) D.getElementById(m.ancora)?.scrollIntoView(); window.__pronto?.(); });
    D.addEventListener('click', e => { const t = e.target, l = t.closest('a');
      if (D.body.dataset.editar !== '1') { if (l) { const h = l.getAttribute('href'); if (h[0] === '#') return; e.preventDefault(); manda({ a: 'ir', h }); } return; }
      if (t.closest('.barra')) { const b = t.closest('button'); if (b) { solta(); manda({ a: b.dataset.a, id }); } return; }
      const tx = t.closest('[data-e]') || t.closest('.bt')?.querySelector('[data-e]'), im = t.closest('[data-i]'), s = t.closest('[data-b]');
      if (l || tx || t.closest('button,label') ) e.preventDefault(); if (ed && ed !== tx) solta();
      if (s && s.dataset.b !== id) { id = s.dataset.b; marca(false); manda({ a: 'sel', id }); } if (im) return manda({ a: 'img', p: im.dataset.i });
      if (tx && tx !== ed) { ed = tx; tx.contentEditable = 'true'; tx.focus(); const g = getSelection(); if (g.isCollapsed) { const q = D.createRange(); q.selectNodeContents(tx); q.collapse(false); g.removeAllRanges(); g.addRange(q); } } }, true);
    D.addEventListener('input', e => { if (e.target === ed) manda({ a: 'txt', p: ed.dataset.e, v: ed.innerText.replace(/\n$/, '') }); });
    D.addEventListener('paste', e => { if (!ed) return; e.preventDefault(); D.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
    D.addEventListener('keydown', e => { if (!ed) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); manda({ a: e.shiftKey ? 'refaz' : 'desfaz' }); } return; } if (e.key === 'Escape') solta(); else if (e.key === 'Enter' && !e.shiftKey && !/\.(texto|corpo)$/.test(ed.dataset.e)) { e.preventDefault(); solta(); } else if (e.key === ' ' && ed.closest('summary')) { e.preventDefault(); D.execCommand('insertText', false, ' '); } });
    D.addEventListener('submit', e => { if (D.body.dataset.editar === '1') { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    manda({ a: 'pronto' });
  }
  const BARRA = [['cima', 'Subir seção', 'arrow-up'], ['baixo', 'Descer seção', 'arrow-down'], ['forma', 'Trocar formato', 'layout-template'], ['ia', 'Pedir à IA', 'wand-sparkles'], ['novo', 'Adicionar seção abaixo', 'plus'], ['copiar', 'Duplicar', 'copy'], ['apagar', 'Apagar', 'trash-2']];
  quadro.srcdoc = `<!DOCTYPE html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link id="fonte" rel="stylesheet"><style id="css"></style><body><div id="raiz"></div><script>${MOTOR.js()}</` + `script><script>(${editorNaPagina})(${JSON.stringify(BARRA.map(([a, r, i]) => [a, r, ic(i, 20)])).replace(/</g, '\\u003c')})</` + `script></body></html>`;
  let ultPag = '';
  function render(_, ancora) {
    if (!P || !quadroOk) return; const pg = paginaAtual(), r = MOTOR.pagina(P.site, pg, { previa: true, editar: !testando && !ocupado, foto: id => P.fotos[id] });
    quadro.contentWindow.postMessage({ tipo: 'pinta', html: r.html, attrs: r.attrs, css: MOTOR.css(P.site), fonte: MOTOR.fontesUrl(P.site.tema.fonte), lang: P.site.idioma, id: testando || ocupado ? '' : sel, topo: ultPag !== P.id + pag, ancora }, '*'); ultPag = P.id + pag; $('#titulo').textContent = P.site.nome;
  }
  const lento = (f => { let t; return () => { clearTimeout(t); t = setTimeout(f, 180); }; })(() => render());
  function encaixar() { const c = $('#palco'), w = c.clientWidth, h = c.clientHeight; if (!w) return; const L = celular ? Math.min(390, w) : Math.max(w, 1160), e = celular ? 1 : w / L; Object.assign(quadro.style, { width: L + 'px', height: h / e + 'px', transform: `scale(${e})`, left: celular ? (w - L) / 2 + 'px' : 0 }); }
  const reguaPalco = new ResizeObserver(encaixar); reguaPalco.observe($('#palco'));
  // grava num caminho "id.campo" ou "id.itens.2.campo"; ou "nome"/"descricao"
  const gravar = (p, v) => { v = String(v).slice(0, 30000); if (p === 'nome' || p === 'descricao') return s => { s[p] = v; }; const m = /^([a-z0-9]+)\.(?:itens\.(\d+)\.)?([a-z0-9]+)$/.exec(p), w = m && achar(m[1]); if (!w) return null; const d = TIPOS[w.b.t]; if (!(m[2] ? d.item : d.campos)?.includes(m[3])) return null; return () => { const o = m[2] ? w.b.itens[+m[2]] : w.b; if (o) { o[m[3]] = v; } }; };
  addEventListener('message', e => {
    if (e.source !== quadro.contentWindow || !e.data?.cv) return; const m = e.data;
    if (m.a === 'pronto') { quadroOk = true; return render(); } if (!P) return;
    if (m.a === 'txt') { const g = gravar(m.p, m.v); if (g) mudar(g, m.p); }
    else if (m.a === 'fim') { $('#titulo').textContent = P.site.nome; if (aba === 'secoes') painel(); }
    else if (m.a === 'sel') { sel = String(m.id); if (aba !== 'ia' && !testando) { aba = 'secoes'; } painel(); }
    else if (m.a === 'img') { const g = gravar(m.p, ''); if (g) escolherImagem(v => { mudar(gravar(m.p, v)); render(); painel(); }); }
    else if (m.a === 'ir') { const [f, a] = String(m.h).split('#'), s = f.replace('.html', ''); if (P.site.paginas.some(x => x.slug === s)) { pag = s; render(true, a); painel(); } else avisar('Prévia: no site publicado, este botão abre ' + String(m.h).slice(0, 60)); }
    else if (m.a === 'desfaz') voltarA(passado, futuro); else if (m.a === 'refaz') voltarA(futuro, passado);
    else if (BARRA.some(b => b[0] === m.a)) acao(m.a, String(m.id));
  });

  // ---------- Fotos ----------
  let recebe = null;
  function escolherImagem(fn, vazio) {
    recebe = async f => { try { const id = await reduzir(f); $('#dlg').close(); fn('foto:' + id); } catch (e) { avisar('Não consegui abrir essa imagem. Use JPG, PNG ou WebP.'); } };
    const op = (v, h) => { const b = el('button', { type: 'button', onclick: () => { $('#dlg').close(); fn(v); } }); typeof h === 'string' ? b.innerHTML = h : b.append(h); return b; }, t = P.site.tema;
    const arte = Object.entries(ARTES).map(([k, a]) => { const b = op(k, `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">${a[1]}</svg>`); b.setAttribute('aria-label', a[0]); return b; });
    dialogo('Escolher imagem', el('button', { className: 'pri', type: 'button', textContent: 'Enviar foto do aparelho', onclick: () => $('#arqfoto').click() }), Object.keys(P.fotos).length ? el('div', { className: 'imgs' }, Object.entries(P.fotos).map(([k, u]) => op('foto:' + k, el('img', { src: u, alt: 'Foto enviada' })))) : null, el('h3', { textContent: 'Ilustrações nas cores do site' }), el('div', { className: 'imgs', style: `--t-pri:${t.pri};--t-acc:${t.acc};--t-ink:${t.ink};--t-bg:${t.bg}` }, arte), vazio ? el('button', { type: 'button', textContent: 'Ficar sem imagem', onclick: () => { $('#dlg').close(); fn(''); } }) : null);
  }
  $('#arqfoto').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) recebe?.(f); };
  async function reduzir(f) {
    const u = URL.createObjectURL(f), i = new Image(); i.src = u; await i.decode(); const e = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)), c = el('canvas', { width: Math.max(1, i.naturalWidth * e | 0), height: Math.max(1, i.naturalHeight * e | 0) }), x = c.getContext('2d'); x.drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
    let alfa = false; if (!/jpe?g/.test(f.type)) { const d = x.getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 16) if (d[k] < 250) { alfa = true; break; } }
    const s = c.toDataURL(alfa ? 'image/webp' : 'image/jpeg', .84); if (!fotoOk(s)) throw 0; const id = MOTOR.novoId() + MOTOR.novoId(); P.fotos[id] = s; return id;
  }

  // ---------- Painel ----------
  const ABAS = { ia: 'IA', secoes: 'Seções', visual: 'Visual', dados: 'Dados', paginas: 'Páginas', publicar: 'Publicar' };
  const ROT = { titulo: 'Título', texto: 'Texto', botao: 'Texto do botão', link: 'Link do botão', botao2: 'Segundo botão', link2: 'Link do segundo botão', preco: 'Preço', icone: 'Ícone', data: 'Data', corpo: 'Texto completo', destaque: 'Plano em destaque', horarios: 'Horário de atendimento', intervalo: 'Minutos por horário', html: 'HTML', css: 'CSS (use RAIZ no início de cada seletor)', js: 'JavaScript (raiz é o elemento do bloco)' };
  const campo = (rot, v, fn, op = {}) => { const id = 'c' + MOTOR.novoId(), i = el(op.area ? 'textarea' : 'input', { id, value: v, rows: op.linhas || 3, type: op.tipo || 'text', placeholder: op.dica || '' }); if (op.code) { i.spellcheck = false; i.style.fontFamily = 'monospace'; } i.oninput = () => fn(i.value); return el('label', { htmlFor: id }, rot, i); };
  const lista = (rot, ops, v, fn) => { const s = el('select', { id: 'c' + MOTOR.novoId() }, ops.map(([k, t]) => el('option', { value: k, textContent: t }))); s.value = v; s.onchange = () => fn(s.value); return el('label', {}, rot, s); };
  const linkCampo = (rot, v, fn) => {
    const fixos = [['', 'Automático (WhatsApp ou contato)'], ['whatsapp', 'WhatsApp'], ['telefone', 'Ligar'], ['email', 'E-mail'], ...P.site.paginas.map(p => ['pagina:' + p.slug, 'Página: ' + p.titulo]), ...[...new Set(paginaAtual().blocos.map(b => b.t))].map(t => ['#' + t, 'Seção: ' + TIPOS[t].nome]), ['url', 'Outro endereço…']], tem = fixos.some(f => f[0] === v), cx = el('div', { style: 'display:grid;gap:8px' });
    const u = campo('Endereço', tem ? '' : v, x => fn(x), { dica: 'https://' }); u.hidden = tem; cx.append(lista(rot, fixos, tem ? v : 'url', x => { u.hidden = x !== 'url'; if (x !== 'url') fn(x); }), u); return cx;
  };
  const imgBotao = (v, fn, vazio) => { const b = el('button', { type: 'button', className: 'imgb', style: `--t-pri:${P.site.tema.pri};--t-acc:${P.site.tema.acc};--t-ink:${P.site.tema.ink};--t-bg:${P.site.tema.bg}`, onclick: () => escolherImagem(x => { fn(x); painel(); }, vazio) }), f = v.startsWith('foto:') && P.fotos[v.slice(5)]; if (f) b.append(el('img', { src: f, alt: '' })); else if (ARTES[v]) b.append(el('span', { innerHTML: `<svg viewBox="0 0 800 600">${ARTES[v][1]}</svg>` }).firstChild); b.append(v ? 'Trocar imagem' : 'Escolher imagem'); return b; };

  function camposDe(o, nomes, base, tipo) {
    return nomes.map(c => { const p = base + '.' + c, g = v => { if (mudar(() => { o[c] = v; }, p)) lento(); };
      if (c === 'img') return imgBotao(o.img, g, tipo === 'depoimentos' || tipo === 'links'); if (c === 'link' && tipo !== 'video' || c === 'link2') return linkCampo(tipo === 'produtos' ? 'Link de pagamento (vazio usa a sacola)' : ROT[c], o[c], g);
      if (c === 'destaque') { const i = el('input', { type: 'checkbox', checked: o[c], onchange: () => g(i.checked) }); return el('label', { className: 'chk', style: 'grid-template-columns:auto 1fr' }, i, ROT[c]); }
      if (c === 'icone') { const b = el('button', { type: 'button', className: 'linha', onclick: () => dialogo('Escolher ícone', el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(48px,1fr));gap:6px' }, Object.keys(ICONS).slice(0, 95).map(n => bic(n, n, () => { $('#dlg').close(); g(n); painel(); })))) }, svg(o.icone, 24), el('span', { textContent: 'Trocar ícone' })); b.style.alignItems = 'center'; return b; }
      if (c === 'data' && tipo === 'contador') return campo('Data e hora', o.data, g, { tipo: 'datetime-local' }); if (c === 'link') return campo('Link do YouTube ou Vimeo', o.link, g);
      const rot = c === 'titulo' && base.includes('.') ? ({ numeros: 'Número', depoimentos: 'Nome da pessoa', faq: 'Pergunta', galeria: 'Legenda' })[tipo] || 'Título' : c === 'texto' && base.includes('.') ? ({ faq: 'Resposta', equipe: 'Cargo', precos: 'Benefícios (um por linha)', numeros: 'O que significa' })[tipo] || 'Texto' : ROT[c];
      return campo(rot, o[c], g, { area: ['texto', 'corpo', 'html', 'css', 'js'].includes(c), code: ['html', 'css', 'js'].includes(c), linhas: ['corpo', 'html', 'css', 'js'].includes(c) || tipo === 'texto' ? 9 : 3 }); });
  }
  function escolherTipo(depois) {
    const add = t => { const b = MODELOS.blocoNovo(t); mudar(() => { const l = paginaAtual().blocos, i = l.findIndex(x => x.id === depois); l.splice(i < 0 ? l.length : i + 1, 0, b); }); sel = b.id; $('#dlg').close(); aba = t === 'livre' && temIA ? 'ia' : 'secoes'; render(); painel(); setTimeout(() => quadro.contentWindow.postMessage({ tipo: 'marca', id: sel }, '*'), 60); };
    dialogo('Adicionar seção', el('div', { className: 'tipos' }, Object.entries(TIPOS).map(([t, d]) => el('button', { type: 'button', onclick: () => add(t) }, svg(d.icone, 22), d.nome))));
  }
  const PAINEIS = {
    ia() {
      if (!temIA) return [el('h2', { textContent: 'Peça mudanças por escrito' }), el('p', { textContent: 'A IA funciona quando esta ferramenta é aberta dentro do Claude, na sua conta. Aqui, use as abas Seções, Visual e Dados: tudo continua editável.' })];
      const w = achar(sel), t = el('textarea', { id: 'pedido', rows: 4, value: rascunho, placeholder: w ? 'O que mudar nesta seção?' : 'Ex.: crie uma página de depoimentos e deixe o visual mais sofisticado' }); t.oninput = () => rascunho = t.value; t.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) pedir(t.value); };
      const ps = w ? ['Reescreva para vender mais', 'Acrescente mais itens', 'Outro formato e fundo'] : ['Melhore todos os textos', 'Deixe o visual mais sofisticado', 'Prepare para o Google', 'Crie uma página Sobre', 'Adicione uma calculadora de orçamento', 'Crie a política de privacidade', 'Traduza o site para inglês'];
      return [el('h2', { textContent: 'Peça qualquer mudança' }), w ? el('div', { className: 'linha', style: 'align-items:center' }, el('span', { textContent: 'Sobre a seção: ' + TIPOS[w.b.t].nome }), el('button', { type: 'button', textContent: 'Falar do site todo', onclick: () => { sel = ''; render(); painel(); } })) : null, t, el('button', { className: 'pri', type: 'button', disabled: !!ocupado, textContent: ocupado ? 'Trabalhando…' : 'Fazer mudança', onclick: () => pedir(t.value) }), el('div', { className: 'chips' }, ps.map(x => el('button', { type: 'button', textContent: x, onclick: () => { t.value = rascunho = x; t.focus(); } }))), ...P.conversa.slice(-8).reverse().map(c => el('div', { className: 'msg' }, el('b', { textContent: String(c.q) }), el('p', { textContent: String(c.r) })))];
    },
    secoes() {
      const w = achar(sel), pg = paginaAtual();
      if (w && w.p === pg) { const b = w.b, d = TIPOS[b.t], por = (c, v, k) => { if (mudar(() => { v === '' || v === false ? delete b[c] : b[c] = v; }, k)) lento(); };
        return [el('div', { className: 'linha', style: 'align-items:center' }, bic('arrow-left', 'Todas as seções', () => { sel = ''; render(); painel(); }), el('h2', { textContent: d.nome })),
          b.exemplo ? el('div', { className: 'msg' }, el('p', { textContent: 'O conteúdo desta seção é de exemplo. Troque pelo seu antes de publicar.' }), el('button', { type: 'button', textContent: 'Já conferi, está certo', onclick: () => { mudar(() => delete b.exemplo); painel(); } })) : null,
          d.vars.length > 1 ? lista('Formato', d.vars.map((v, i) => [i, v]), b.v, v => { mudar(() => b.v = +v); render(); }) : null, lista('Fundo', Object.entries(FUNDOS), b.fundo, v => { mudar(() => b.fundo = v); render(); }), ...camposDe(b, d.campos, b.id, b.t),
          d.item ? el('h3', { textContent: 'Itens' }) : null, ...(b.itens || []).map((x, i) => { const mv = n => () => { mudar(() => b.itens.splice(i + n, 0, b.itens.splice(i, 1)[0])); render(); painel(); }; return el('details', { className: 'itx' }, el('summary', { textContent: x.titulo || x.texto?.slice(0, 40) || 'Item ' + (i + 1) }), el('div', {}, ...camposDe(x, d.item, `${b.id}.itens.${i}`, b.t), el('div', { className: 'linha' }, i ? bic('arrow-up', 'Subir item', mv(-1)) : null, i < b.itens.length - 1 ? bic('arrow-down', 'Descer item', mv(1)) : null, bic('trash-2', 'Apagar item', () => { mudar(() => b.itens.splice(i, 1)); render(); painel(); })))); }),
          d.item ? el('button', { type: 'button', textContent: 'Adicionar item', onclick: () => { mudar(() => b.itens.push(MOTOR.bloco({ t: b.t, itens: [{ ...(b.itens.at(-1) || {}), titulo: 'Novo item', texto: '' }] }).itens[0])); render(); painel(); $('#painel').querySelectorAll('.itx').item(b.itens.length - 1).open = true; } }) : null,
          pg === P.site.paginas[0] && P.site.paginas.length === 1 ? campo('Nome no menu (vazio não aparece)', b.menu || '', v => por('menu', v.slice(0, 30), b.id + 'menu')) : null,
          el('div', { className: 'linha' }, el('button', { type: 'button', textContent: b.oculto ? 'Mostrar no site' : 'Ocultar do site', onclick: () => acao('ocultar', b.id) }), el('button', { type: 'button', textContent: 'Apagar seção', onclick: () => acao('apagar', b.id) }))]; }
      return [el('h2', { textContent: 'Seções de ' + pg.titulo }), el('p', { className: 'peq', textContent: 'Toque numa seção para editar, ou direto nos textos e imagens da página.' }), el('div', {}, pg.blocos.map(b => el('div', { className: 'sec' + (b.oculto ? ' off' : '') }, el('button', { type: 'button', onclick: () => { sel = b.id; painel(); quadro.contentWindow.postMessage({ tipo: 'marca', id: sel }, '*'); } }, svg(TIPOS[b.t].icone), el('span', {}, b.titulo || TIPOS[b.t].nome, el('br'), el('small', { textContent: TIPOS[b.t].nome + (b.oculto ? ', oculta' : b.exemplo ? ', exemplo' : '') }))), bic('arrow-up', 'Subir', () => acao('cima', b.id)), bic('arrow-down', 'Descer', () => acao('baixo', b.id))))), el('button', { className: 'pri', type: 'button', textContent: 'Adicionar seção', onclick: () => escolherTipo(pg.blocos.at(-1)?.id) })];
    },
    visual() {
      const t = P.site.tema, por = (o, k) => { if (mudar(s => Object.assign(s.tema, o), k)) render(); }, pals = [...new Map(Object.values(MODELOS.R).map(r => [r.tema.pri, r.tema])).values()], cor = (k, r) => { const i = el('input', { type: 'color', value: t[k], id: 'cor' + k }); i.oninput = () => { if (mudar(s => { s.tema[k] = i.value; }, 'cor' + k)) lento(); }; return el('label', {}, i, r); };
      const fonteCss = el('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?' + Object.values(FONTES).map(f => 'family=' + f[1].replace(/ /g, '+') + (f[3] === 400 ? '' : ':wght@' + f[3])).join('&') + '&display=swap' });
      return [fonteCss, el('h2', { textContent: 'Visual' }), el('button', { type: 'button', textContent: 'Sortear outro visual', onclick: () => { const q = a => a[Math.random() * a.length | 0], p = q(pals.filter(x => x.pri !== t.pri)); por({ pri: p.pri, acc: p.acc, bg: p.bg, ink: p.ink, fonte: q(Object.keys(FONTES)), raio: q([0, 4, 10, 18, 26]) }); painel(); } }), el('h3', { textContent: 'Paletas' }), el('div', { className: 'pal' }, pals.map(p => { const b = el('button', { type: 'button', onclick: () => { por({ pri: p.pri, acc: p.acc, bg: p.bg, ink: p.ink }); painel(); } }, [p.pri, p.acc, p.bg].map(c => el('i', { style: 'background:' + c }))); b.setAttribute('aria-label', `Paleta ${p.pri} com ${p.acc}`); b.setAttribute('aria-pressed', p.pri === t.pri && p.acc === t.acc); return b; })), el('div', { className: 'cores' }, cor('pri', 'Principal'), cor('acc', 'Destaque'), cor('bg', 'Fundo'), cor('ink', 'Texto')), MOTOR.contraste(t.ink, t.bg) < 4.5 ? el('p', { textContent: 'O texto está difícil de ler sobre este fundo. Escureça ou clareie a cor do texto.' }) : null,
        el('h3', { textContent: 'Letras' }), el('div', { className: 'fts' }, Object.entries(FONTES).map(([k, f]) => { const b = el('button', { type: 'button', textContent: f[0], style: `font:${f[3]} 19px "${f[1]}",sans-serif`, onclick: () => { por({ fonte: k }); painel(); } }); b.setAttribute('aria-pressed', t.fonte === k); return b; })), (() => { const i = el('input', { type: 'range', min: 0, max: 28, id: 'raio' }); i.value = t.raio; i.oninput = () => { if (mudar(s => { s.tema.raio = +i.value; }, 'raio')) lento(); }; return el('label', {}, 'Cantos arredondados', i); })()];
    },
    dados() {
      const s = P.site, c = (o, k, r, op) => campo(r, o[k], v => { if (mudar(() => { o[k] = v; }, 'd' + k)) lento(); }, op), z = el('input', { type: 'checkbox', checked: s.flutuante, onchange: () => { mudar(() => { s.flutuante = z.checked; }); render(); } });
      return [el('h2', { textContent: 'Dados do negócio' }), c(s, 'nome', 'Nome'), c(s, 'descricao', 'Descrição para o Google', { area: 1, dica: 'Até 155 caracteres' }), el('h3', { textContent: 'Logo' }), imgBotao(s.logo, v => { mudar(() => { s.logo = v.startsWith('foto:') ? v : ''; }); render(); }, true), c(s.contato, 'whatsapp', 'WhatsApp com DDD', { tipo: 'tel', dica: '31 99999-9999' }), el('label', { className: 'chk', style: 'grid-template-columns:auto 1fr' }, z, 'Botão flutuante do WhatsApp'), c(s.contato, 'telefone', 'Telefone', { tipo: 'tel' }), c(s.contato, 'email', 'E-mail', { tipo: 'email' }), c(s.contato, 'endereco', 'Endereço'), c(s.contato, 'horario', 'Horário de funcionamento'), ...['instagram', 'facebook', 'youtube', 'tiktok'].map(k => c(s.contato, k, { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', tiktok: 'TikTok' }[k], { dica: '@seuperfil' })), el('h3', { textContent: 'Botão do topo' }), c(s.topo, 'botao', 'Texto (vazio esconde)'), linkCampo('Destino', s.topo.link, v => { mudar(() => { s.topo.link = v; }, 'topo'); lento(); }), lista('Idioma do site', [['pt-BR', 'Português'], ['en', 'Inglês'], ['es', 'Espanhol'], ...(['pt-BR', 'en', 'es'].includes(s.idioma) ? [] : [[s.idioma, s.idioma]])], s.idioma, v => { mudar(() => { s.idioma = v; }); render(); })];
    },
    paginas() {
      const l = P.site.paginas, red = () => { render(); painel(); };
      return [el('h2', { textContent: 'Páginas' }), ...l.map((p, i) => el('details', { className: 'itx', open: p.slug === pag }, el('summary', { textContent: p.titulo + (p.slug === pag ? ' (aberta)' : '') }), el('div', {}, p.slug !== pag ? el('button', { type: 'button', textContent: 'Abrir esta página', onclick: () => { pag = p.slug; sel = ''; red(); } }) : null, campo('Título', p.titulo, v => { if (mudar(() => { p.titulo = v; }, 'pt' + i)) lento(); }), campo('Descrição para o Google', p.descricao, v => mudar(() => { p.descricao = v; }, 'pd' + i), { area: 1 }), (() => { const c = el('input', { type: 'checkbox', checked: p.noMenu, onchange: () => { mudar(() => { p.noMenu = c.checked; }); render(); } }); return el('label', { className: 'chk', style: 'grid-template-columns:auto 1fr' }, c, 'Mostrar no menu'); })(), i ? el('div', { className: 'linha' }, i > 1 ? bic('arrow-up', 'Subir página', () => { mudar(() => l.splice(i - 1, 0, l.splice(i, 1)[0])); red(); }) : null, el('button', { type: 'button', textContent: 'Apagar página', onclick: () => { mudar(() => l.splice(i, 1)); pag = 'index'; sel = ''; red(); avisar('Página apagada. Use Desfazer para trazer de volta.'); } })) : null))), el('button', { className: 'pri', type: 'button', textContent: 'Nova página', onclick: () => { const i = el('input', { id: 'novapag', placeholder: 'Ex.: Serviços' }), cria = ia => { const t = i.value.trim(); if (!t) return i.focus(); $('#dlg').close(); if (ia) { aba = 'ia'; sel = ''; return pedir(`Crie uma página nova chamada "${t}", completa e coerente com o restante do site.`); } let g = MOTOR.slug(t) || 'pagina', n = 2; const b = g; while (l.some(p => p.slug === g) || g === '404') g = b + '-' + n++; mudar(s => { s.paginas.push(MOTOR.normalizar({ paginas: [{}, { slug: g, titulo: t, blocos: [{ t: 'texto', titulo: t, texto: 'Escreva aqui.' }] }] }).paginas[1]); }); pag = g; sel = ''; red(); }; dialogo('Nova página', el('label', {}, 'Título da página', i), el('div', { className: 'linha' }, el('button', { textContent: 'Criar em branco', onclick: () => cria(false) }), temIA ? el('button', { className: 'pri', textContent: 'Criar com IA', onclick: () => cria(true) }) : null)); i.focus(); } })];
    },
    publicar() {
      const f = MOTOR.conferir(P.site).filter(x => !(SERVIDOR.st.publicar && x.t.startsWith('Sem domínio'))), s = P.site, ir = x => () => { if (x.id) { const w = achar(x.id); pag = w.p.slug; sel = x.id; aba = 'secoes'; render(); setTimeout(() => quadro.contentWindow.postMessage({ tipo: 'marca', id: sel }, '*'), 60); } else aba = x.aba; painel(); };
      const a = (h, t) => el('a', { href: h, target: '_blank', rel: 'noopener', textContent: t });
      return [el('h2', { textContent: 'Publicar' }), f.length ? el('ul', { className: 'conf' }, f.map(x => el('li', { className: x.grave ? 'g' : '' }, svg(x.grave ? 'bell' : 'lightbulb', 18), el('span', { textContent: x.t }), el('button', { type: 'button', textContent: 'Resolver', onclick: ir(x) })))) : el('p', { textContent: 'Tudo conferido. O site está pronto.' }),
        campo('Domínio próprio (opcional)', s.dominio, v => mudar(x => { x.dominio = v.trim().replace(/^https?:\/\//i, '').replace(/[^a-z0-9.-].*$/i, '').toLowerCase(); }, 'dom'), { dica: 'meunegocio.com.br' }),
        ...noAr(f),
        el('button', { className: SERVIDOR.st.publicar ? '' : 'pri', type: 'button', textContent: 'Baixar site (ZIP)', onclick: () => baixar(MOTOR.slug(s.nome) + '-site.zip', MOTOR.zip(MOTOR.arquivos(MOTOR.normalizar(s), P.fotos))) }), el('h3', { textContent: SERVIDOR.st.publicar ? 'Publicar em outro lugar' : 'Como colocar no ar' }),
        el('ol', { className: 'como' }, el('li', {}, 'Baixe o ZIP e extraia a pasta.'), el('li', {}, 'Mais rápido: abra o ', a('https://app.netlify.com/drop', 'Netlify Drop'), ' e arraste a pasta. O site ganha um endereço na hora.'), el('li', {}, 'Hospedagem com cPanel (Hostinger, Locaweb e outras): envie o ZIP para a pasta public_html e extraia lá.'), el('li', {}, 'GitHub Pages: envie os arquivos para um repositório e ative em Settings, Pages.')),
        el('h3', { textContent: 'Outras formas' }), el('div', { className: 'linha' }, el('button', { type: 'button', textContent: 'Baixar página única (HTML)', onclick: () => baixar(paginaAtual().slug + '.html', MOTOR.unico(s, paginaAtual(), { foto: id => P.fotos[id] })) }), el('button', { type: 'button', textContent: 'Copiar HTML', onclick: async () => { try { await navigator.clipboard.writeText(MOTOR.unico(s, paginaAtual(), { foto: id => P.fotos[id] })); avisar('HTML da página copiado.'); } catch (e) { avisar('O navegador não deixou copiar. Use o download.'); } } }), el('button', { type: 'button', textContent: 'Baixar cópia do projeto', onclick: () => baixar(MOTOR.slug(s.nome) + '-projeto.json', JSON.stringify({ criadorDeSites: 1, site: s, fotos: P.fotos, rede: P.rede })) })), el('p', { className: 'peq', textContent: 'A cópia do projeto abre de novo aqui, em Abrir projeto salvo.' })];
    }
  };
  // Publicação direta, só com o servidor próprio
  function noAr(faltas) {
    const e = SERVIDOR.st, r = P.rede; if (!e.existe) return [];
    if (!e.dentro) return [el('button', { type: 'button', className: 'pri', textContent: 'Entrar para colocar no ar', onclick: entrar })];
    if (!e.publicar) return [el('p', { textContent: 'Para publicar com um toque, defina a variável PUBLICAR_TOKEN na Netlify e publique a ferramenta de novo.' })];
    const graves = faltas.filter(x => x.grave).length, ir = () => graves ? confirmar('Publicar assim mesmo?', `Ainda há ${graves} ${graves === 1 ? 'aviso importante' : 'avisos importantes'} na lista. O site ficará visível para qualquer pessoa.`, 'Publicar', publicarJa) : publicarJa();
    return [r?.em ? el('p', {}, 'No ar em ', el('a', { href: r.url, target: '_blank', rel: 'noopener', textContent: r.url.replace(/^https:\/\/|\/$/g, '') }), el('br'), el('small', { className: 'peq', textContent: 'Última publicação: ' + new Date(r.em).toLocaleString('pt-BR') })) : null, el('button', { type: 'button', className: 'pri', disabled: !!ocupado, textContent: r?.em ? 'Atualizar site no ar' : 'Colocar no ar', onclick: ir }), el('p', { className: 'peq', textContent: 'Cada publicação gasta créditos da sua conta Netlify. Junte as mudanças e publique de uma vez.' })].filter(Boolean);
  }
  async function publicarJa() {
    if (ocupado) return; const p = P, s = MOTOR.normalizar(p.site), fotos = p.fotos, fim = obra('Publicando', 'Preparando'); $('#parar').hidden = true; painel(); render();
    try {
      p.rede = await SERVIDOR.publicar(p.rede, MOTOR.slug(s.nome), url => MOTOR.zip(MOTOR.arquivos(s.dominio ? s : { ...s, dominio: new URL(url).host }, fotos).filter(a => a.nome !== 'CNAME')), (t, rede) => { if (t) $('#obrap').textContent = t; if (rede) { p.rede = { ...rede, em: rede.em || 0 }; salvar(); } });
      avisar('Site no ar: ' + p.rede.url.replace('https://', ''), 9000);
    } catch (e) { avisar(e.mensagem || 'Não foi possível publicar. Tente de novo.', 9000); }
    fim(); $('#parar').hidden = false; await salvar(); if (P === p) desenharTudo();
  }
  function entrar() {
    if (!SERVIDOR.st.configurado) return dialogo('Falta a senha', el('p', { textContent: 'Na Netlify, crie a variável SENHA com 12 caracteres ou mais e publique a ferramenta de novo.' }));
    const i = el('input', { id: 'senha', type: 'password', autocomplete: 'current-password' }), m = el('p', { role: 'alert' }), b = el('button', { className: 'pri', textContent: 'Entrar' });
    const d = dialogo('Entrar', el('form', { style: 'display:grid;gap:14px', onsubmit: async e => { e.preventDefault(); b.disabled = true; try { await SERVIDOR.entrar(i.value); d.close(); servidorMudou(); } catch (x) { m.textContent = x.mensagem || 'Não foi possível entrar.'; b.disabled = false; } } }, el('label', {}, 'Senha da ferramenta', i), m, b)); i.focus();
  }
  function servidorMudou() { const e = SERVIDOR.st, b = $('#entrar'); b.hidden = !e.existe; b.textContent = e.dentro ? 'Sair' : 'Entrar'; if (e.existe) temIA = e.ia; modo(); if (P) painel(); }
  $('#entrar').onclick = () => { if (SERVIDOR.st.dentro) { SERVIDOR.sair(); servidorMudou(); } else entrar(); };

  function painel() { const c = $('#painel'), y = c.dataset.k === aba + sel + pag ? c.scrollTop : 0, abertos = [...c.querySelectorAll('.itx')].map(d => d.open), mesmo = c.dataset.k === aba + sel + pag; c.replaceChildren(...PAINEIS[aba]().filter(Boolean)); if (mesmo && aba === 'secoes') c.querySelectorAll('.itx').forEach((d, i) => { if (abertos[i]) d.open = true; }); c.dataset.k = aba + sel + pag; c.scrollTop = y; $('#abas').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.k === aba)); }
  $('#abas').append(...Object.entries(ABAS).map(([k, t]) => { const b = el('button', { type: 'button', textContent: t, onclick: () => { aba = k; painel(); } }); b.dataset.k = k; b.setAttribute('role', 'tab'); return b; })); $('#painel').setAttribute('role', 'tabpanel');
  function botoes() { $('#desfazer').disabled = !passado.length; $('#refazer').disabled = !futuro.length; const d = $('#disp'); d.replaceChildren(svg(celular ? 'monitor' : 'smartphone')); d.title = celular ? 'Ver no computador' : 'Ver no celular'; d.setAttribute('aria-label', d.title); $('#testar').setAttribute('aria-pressed', testando); }
  function desenharTudo() { if (!P.site.paginas.some(p => p.slug === pag)) pag = 'index'; if (sel && !achar(sel)) sel = ''; botoes(); encaixar(); render(); painel(); }

  async function pedir(q) {
    q = String(q).trim(); if (!q) return $('#pedido')?.focus(); if (ocupado) return avisar('A IA ainda está no pedido anterior.');
    const p = P, fim = obra('Fazendo a mudança', q), antes = p.site; painel(); render(); let r;
    try {
      const { v, cortado } = await IA.mudar(p.site, pag, sel, q, p.conversa.slice(-5), { signal: ocupado.signal }); if (cortado) throw { code: 'resposta' };
      const { site, n } = IA.aplicar(antes, v.ops); fim();
      if (n) { const novas = site.paginas.filter(x => !antes.paginas.some(y => y.slug === x.slug)); mudar(s => { for (const k of Object.keys(s)) delete s[k]; Object.assign(s, site); }); if (novas.length) pag = novas[0].slug; }
      r = String(v.resposta || (n ? 'Mudança feita.' : 'Não encontrei o que mudar. Explique com mais detalhes.')).slice(0, 1200); rascunho = ''; p.conversa.push({ q, r }); if (n) avisar('Mudança feita. Use Desfazer se não gostar.');
    } catch (e) { const par = ocupado?.signal.aborted; fim(); avisar(par ? 'Pedido cancelado.' : IA.erro(e), 7000); rascunho = q; }
    if (P === p) { agendar(); desenharTudo(); }
  }

  let salvarArq = null; const down = (async () => { try { salvarArq = await window.claude?.use?.('downloads') || null; } catch (e) { } })();
  async function baixar(nome, dados) {
    try { if (salvarArq) { await salvarArq.save({ filename: nome, data: dados }); return avisar('Arquivo entregue ao seu aparelho.'); }
      if (window.claude) return avisar('O download não está disponível nesta visualização. Use Copiar HTML ou abra no navegador.', 7000);
      const a = el('a', { href: URL.createObjectURL(dados instanceof Blob ? dados : new Blob([dados])), download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
    } catch (e) { avisar(({ declined: 'Download cancelado.', host_unavailable: 'Este aplicativo não salva arquivos. Abra a ferramenta no navegador para baixar.', rate_limited: 'Espere um instante e tente de novo.' })[e?.code] || 'Não foi possível baixar. Tente pelo navegador.', 7000); }
  }

  for (const [id, n] of [['voltar', 'arrow-left'], ['desfazer', 'undo-2'], ['refazer', 'redo-2']]) $('#' + id).append(svg(n));
  $('#voltar').onclick = sair; $('#desfazer').onclick = () => voltarA(passado, futuro); $('#refazer').onclick = () => voltarA(futuro, passado);
  $('#disp').onclick = () => { celular = !celular; botoes(); encaixar(); }; $('#testar').onclick = () => { testando = !testando; botoes(); render(); }; $('#publicar').onclick = () => { aba = 'publicar'; painel(); };
  addEventListener('keydown', e => { if (P && !$('#oficina').hidden && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { e.preventDefault(); e.shiftKey ? voltarA(futuro, passado) : voltarA(passado, futuro); } });
  $('#importar').onclick = () => $('#arqproj').click();
  $('#arqproj').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const o = JSON.parse(await f.text()); if (!o.site?.paginas) throw 0; abrir(projeto({ site: o.site, fotos: o.fotos, rede: o.rede }), true); } catch (x) { avisar('Este arquivo não é um projeto do Criador de sites.'); } };
  addEventListener('pagehide', () => { if (P) salvar(); });

  const modo = () => $('#modo').textContent = temIA ? 'A IA escreve, desenha e monta as páginas. Leva cerca de um minuto ou dois.' : 'Montagem automática por ramo de negócio, na hora.';
  modo(); IA.pronta.then(v => { temIA = v; modo(); if (P) painel(); }); SERVIDOR.pronto.then(() => SERVIDOR.st.existe && servidorMudou()); listar(); conta.then(() => { if (nuvem) listar(); });
  // Se a página recarregar por uma versão nova, volta para onde estava
  const hot = window.claude?.hot; hot?.snapshot?.(() => ({ id: P?.id, aba, pag, desc: $('#desc').value, nome: $('#dnome').value, zap: $('#dzap').value, rascunho }));
  hot?.ready?.(async d => { d ||= {}; for (const [k, i] of [['desc', 'desc'], ['nome', 'dnome'], ['zap', 'dzap']]) if (d[k]) $('#' + i).value = d[k]; rascunho = d.rascunho || ''; if (d.id) { const p = (await todos()).find(x => x.id === d.id); if (p && !P) { abrir(p); if (ABAS[d.aba]) aba = d.aba; pag = d.pag || 'index'; desenharTudo(); } } });
}
