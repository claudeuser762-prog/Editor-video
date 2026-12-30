// Motor: recebe a descrição do site (objeto JS) e devolve HTML, CSS e o pacote pronto para publicar.
// Não depende da tela do editor. Todo texto é escapado; só o bloco "livre" aceita código.
const MOTOR = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ic = (n, t = 24) => `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.star}</svg>`;
  const novoId = () => Math.random().toString(36).slice(2, 8);
  const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);

  // ---------- Catálogo de blocos: fonte única para o desenho, os formulários e as instruções da IA ----------
  const T = (nome, icone, usa, campos, item, vars) => ({ nome, icone, usa, campos, item, vars });
  const TIPOS = {
    hero: T('Abertura', 'panel-top', 'primeira dobra', ['titulo', 'texto', 'botao', 'link', 'botao2', 'link2', 'img'], null, ['Lado a lado', 'Imagem inteira', 'Centralizado', 'Faixa de cor']),
    recursos: T('Diferenciais', 'layout-template', 'vantagens ou serviços sem preço', ['titulo', 'texto'], ['icone', 'titulo', 'texto', 'img'], ['Cartões', 'Lista', 'Linhas com imagem']),
    sobre: T('Sobre', 'image', 'texto com imagem; itens são tópicos curtos', ['titulo', 'texto', 'botao', 'link', 'img'], ['titulo'], ['Imagem à direita', 'Imagem à esquerda', 'Só texto']),
    lista: T('Cardápio ou tabela', 'list', 'cardápio, serviços com preço', ['titulo', 'texto'], ['titulo', 'texto', 'preco', 'img'], ['Lista', 'Cartões com imagem']),
    produtos: T('Loja', 'shopping-bag', 'produtos com carrinho; link opcional de pagamento', ['titulo', 'texto'], ['titulo', 'texto', 'preco', 'img', 'link'], ['Vitrine', 'Compacta']),
    galeria: T('Galeria', 'camera', 'fotos', ['titulo', 'texto'], ['img', 'titulo'], ['Grade', 'Mosaico', 'Carrossel']),
    passos: T('Passo a passo', 'compass', 'como funciona', ['titulo', 'texto'], ['titulo', 'texto'], ['Colunas', 'Linha vertical']),
    numeros: T('Números', 'hash', 'só números reais informados pela pessoa; titulo é o número', ['titulo'], ['titulo', 'texto'], ['Faixa']),
    depoimentos: T('Depoimentos', 'quote', 'só depoimentos reais informados; titulo é o nome da pessoa', ['titulo'], ['texto', 'titulo', 'img'], ['Grade', 'Carrossel']),
    equipe: T('Equipe', 'users', 'pessoas; texto é o cargo', ['titulo', 'texto'], ['img', 'titulo', 'texto'], ['Retratos']),
    precos: T('Planos', 'credit-card', 'planos; texto tem um benefício por linha', ['titulo', 'texto'], ['titulo', 'preco', 'texto', 'botao', 'link', 'destaque'], ['Cartões']),
    faq: T('Perguntas', 'circle-help', 'perguntas frequentes', ['titulo', 'texto'], ['titulo', 'texto'], ['Sanfona']),
    cta: T('Chamada', 'megaphone', 'convite final', ['titulo', 'texto', 'botao', 'link'], null, ['Faixa', 'Caixa']),
    contato: T('Contato', 'mail', 'formulário que chega no WhatsApp ou e-mail, mais os dados do negócio', ['titulo', 'texto', 'botao'], null, ['Formulário e dados', 'Só dados']),
    agendar: T('Agendamento', 'calendar', 'marcar horário; itens são os serviços; horarios como 09:00-18:00', ['titulo', 'texto', 'horarios', 'intervalo'], ['titulo', 'preco'], ['Formulário']),
    blog: T('Artigos', 'file-text', 'artigos; corpo é o texto completo', ['titulo', 'texto'], ['titulo', 'texto', 'data', 'img', 'corpo'], ['Cartões']),
    eventos: T('Agenda de eventos', 'ticket', 'programação com data', ['titulo', 'texto'], ['data', 'titulo', 'texto', 'botao', 'link'], ['Lista']),
    contador: T('Contagem regressiva', 'timer', 'data no formato 2027-05-20T19:00', ['titulo', 'texto', 'data'], null, ['Faixa']),
    video: T('Vídeo', 'video', 'link do YouTube ou Vimeo', ['titulo', 'texto', 'link'], null, ['Largo']),
    links: T('Página de links', 'link', 'botões de link, estilo link na bio', ['titulo', 'texto', 'img'], ['icone', 'titulo', 'link'], ['Coluna']),
    texto: T('Texto', 'type', 'texto corrido, políticas, história', ['titulo', 'texto'], null, ['Coluna']),
    livre: T('Bloco sob medida', 'code', 'qualquer coisa que os outros não fazem: calculadora, quiz, jogo, simulador, tabela, mapa ilustrado', ['titulo', 'html', 'css', 'js'], null, ['Livre'])
  };
  const FUNDOS = { claro: 'Fundo da página', suave: 'Tom suave', cor: 'Cor principal', escuro: 'Escuro' };

  const FONTES = {
    moderna: ['Moderna', 'Sora', 'Inter', 700, '-.03em'], tecnica: ['Técnica', 'Space Grotesk', 'Inter', 600, '-.03em'],
    geometrica: ['Geométrica', 'Outfit', 'Outfit', 600, '-.02em'], amigavel: ['Amigável', 'Nunito', 'Nunito', 800, '-.02em'],
    redonda: ['Divertida', 'Baloo 2', 'Nunito Sans', 700, '-.01em'], elegante: ['Elegante', 'Cormorant Garamond', 'Jost', 600, '-.01em'],
    classica: ['Clássica', 'Playfair Display', 'Source Sans 3', 600, '-.01em'], editorial: ['Editorial', 'Newsreader', 'Instrument Sans', 500, '-.025em'],
    institucional: ['Institucional', 'Libre Caslon Text', 'Public Sans', 400, '-.02em'], impacto: ['Impacto', 'Anton', 'Barlow', 400, '0'],
    esportiva: ['Esportiva', 'Barlow Condensed', 'Barlow', 700, '-.01em'], marcante: ['Marcante', 'Archivo', 'Archivo', 800, '-.035em'],
    artesanal: ['Artesanal', 'Yeseva One', 'Karla', 400, '-.01em']
  };
  const fontesUrl = k => { const f = FONTES[k], q = n => n.replace(/ /g, '+'); const fam = f[1] === f[2] ? [`${q(f[1])}:wght@${[...new Set([400, 600, f[3]])].sort().join(';')}`] : [`${q(f[1])}${f[3] === 400 ? '' : ':wght@' + f[3]}`, `${q(f[2])}:wght@400;600`]; return 'https://fonts.googleapis.com/css2?' + fam.map(x => 'family=' + x).join('&') + '&display=swap'; };

  // ---------- Cores ----------
  const hex = (c, d) => { c = String(c || '').trim(); if (/^#[0-9a-f]{3}$/i.test(c)) c = '#' + [...c.slice(1)].map(x => x + x).join(''); return /^#[0-9a-f]{6}$/i.test(c) ? c.toLowerCase() : d; };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const mistura = (a, b, p) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v * p + y[i] * (1 - p)).toString(16).padStart(2, '0')).join(''); };
  const sobre = f => contraste('#ffffff', f) >= 4.5 ? '#ffffff' : contraste('#11131a', f) >= contraste('#ffffff', f) ? '#11131a' : '#ffffff';
  // aproxima a cor do texto até ficar legível (4,5:1) no fundo dado
  const legivel = (c, f) => { const alvo = lum(f) > .3 ? '#000000' : '#ffffff'; for (let p = 1; p > 0; p -= .08) { const m = mistura(c, alvo, p); if (contraste(m, f) >= 4.5) return m; } return alvo; };

  // ---------- Normalização: nada que venha da IA ou de arquivo entra sem passar aqui ----------
  const txt = (v, n = 1500) => (v == null || typeof v === 'object') ? '' : String(v).replace(/\u0000/g, '').slice(0, n);
  const imgOk = v => { v = txt(v, 60); return ARTES[v] || /^foto:[a-z0-9]+$/.test(v) ? v : ''; };
  function bloco(b) {
    if (!b || typeof b !== 'object' || !Object.hasOwn(TIPOS, b.t)) return null;
    const d = TIPOS[b.t], o = { id: typeof b.id === 'string' && /^[a-z0-9]{3,12}$/.test(b.id) ? b.id : novoId(), t: b.t, v: Math.min(d.vars.length - 1, Math.max(0, b.v | 0)), fundo: Object.hasOwn(FUNDOS, b.fundo) ? b.fundo : 'claro' };
    if (b.menu) o.menu = txt(b.menu, 30);
    if (b.exemplo) o.exemplo = true;
    if (b.oculto) o.oculto = true;
    const lim = c => ({ html: 60000, css: 30000, js: 60000, corpo: 20000 })[c] || (b.t === 'texto' && c === 'texto' ? 30000 : 1500);
    const campo = (x, c) => c === 'img' ? imgOk(x[c]) : c === 'icone' ? (Object.hasOwn(ICONS, x[c]) ? x[c] : 'star') : c === 'destaque' ? !!x[c] : txt(x[c], lim(c));
    for (const c of d.campos) o[c] = campo(b, c);
    if (d.item) o.itens = (Array.isArray(b.itens) ? b.itens : []).filter(x => x && typeof x === 'object').slice(0, 80).map(x => Object.fromEntries(d.item.map(c => [c, campo(x, c)])));
    return o;
  }
  function normalizar(s) {
    s = s && typeof s === 'object' ? s : {};
    const t = s.tema || {}, c = s.contato || {}, o = {
      nome: txt(s.nome, 80) || 'Meu site', descricao: txt(s.descricao, 300), idioma: /^[a-z]{2}(-[A-Za-z]{2})?$/.test(s.idioma) ? s.idioma : 'pt-BR',
      logo: imgOk(s.logo), dominio: txt(s.dominio, 100).replace(/^https?:\/\//i, '').replace(/[^a-z0-9.-].*$/i, '').toLowerCase(),
      tema: { pri: hex(t.pri, '#1f5f8b'), acc: hex(t.acc, '#ff9f1c'), bg: hex(t.bg, '#ffffff'), ink: hex(t.ink, '#14202b'), fonte: Object.hasOwn(FONTES, t.fonte) ? t.fonte : 'moderna', raio: Math.min(32, Math.max(0, Number.isFinite(+t.raio) ? +t.raio : 12)) },
      contato: Object.fromEntries(['whatsapp', 'telefone', 'email', 'endereco', 'horario', 'instagram', 'facebook', 'youtube', 'tiktok'].map(k => [k, txt(c[k], 200)])),
      topo: { botao: txt(s.topo?.botao, 40), link: txt(s.topo?.link, 300) }, flutuante: s.flutuante !== false, paginas: []
    };
    if (contraste(o.tema.ink, o.tema.bg) < 7) o.tema.ink = lum(o.tema.bg) > .3 ? '#14161c' : '#f4f4f2';
    const ids = new Set(), sl = new Set();
    for (const p of (Array.isArray(s.paginas) ? s.paginas : []).slice(0, 30)) {
      if (!p || typeof p !== 'object') continue;
      let g = o.paginas.length ? slug(p.slug || p.titulo) || 'pagina' : 'index'; const base = g; let n = 2; while (sl.has(g) || g === '404') g = base + '-' + n++; sl.add(g);
      const bl = (Array.isArray(p.blocos) ? p.blocos : []).map(bloco).filter(Boolean).slice(0, 40);
      bl.forEach(b => { while (ids.has(b.id)) b.id = novoId(); ids.add(b.id); });
      o.paginas.push({ slug: g, titulo: txt(p.titulo, 60) || (g === 'index' ? 'Início' : 'Página'), descricao: txt(p.descricao, 300), noMenu: p.noMenu !== false, blocos: bl });
    }
    if (!o.paginas.length) o.paginas.push({ slug: 'index', titulo: 'Início', descricao: '', noMenu: true, blocos: [] });
    return o;
  }

  // ---------- CSS do site gerado ----------
  function css(s) {
    const t = s.tema, f = FONTES[t.fonte], suave = mistura(t.pri, t.bg, .08), escBase = lum(t.ink) < .2 ? t.ink : mistura(t.pri, '#0b0d12', .18);
    const faixa = (bg, ink, forte) => { const p = legivel(t.pri, bg), bt = forte ? (contraste(t.acc, bg) >= 2 ? t.acc : ink) : t.pri; return `--bg:${bg};--ink:${ink};--mut:${legivel(mistura(ink, bg, .74), bg)};--ln:${mistura(ink, bg, .16)};--sup:${mistura(ink, bg, forte ? .08 : .04)};--pri:${p};--bt:${bt};--btx:${sobre(bt)}`; };
    return `:root{--t-pri:${t.pri};--t-acc:${t.acc};--t-ink:${t.ink};--t-bg:${t.bg};--acc:${t.acc};--raio:${t.raio}px;--ft:"${f[1]}",Georgia,sans-serif;--fc:"${f[2]}",system-ui,sans-serif;${faixa(t.bg, t.ink)}}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:84px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 var(--fc);overflow-x:clip}
h1,h2,h3{font-family:var(--ft);font-weight:${f[3]};letter-spacing:${f[4]};line-height:1.08;margin:0;text-wrap:balance;overflow-wrap:break-word}
h1{font-size:clamp(2.3rem,5.6vw,4.3rem)}h2{font-size:clamp(1.8rem,3.8vw,2.9rem)}h3{font-size:1.22rem;line-height:1.25}
p{margin:0;white-space:pre-line;text-wrap:pretty}img,svg{max-width:100%}a{color:var(--pri)}ul{list-style:none;margin:0;padding:0}
button,input,select,textarea{font:inherit;color:inherit}:focus-visible{outline:3px solid var(--acc);outline-offset:3px}[hidden]{display:none!important}
.w{width:100%;max-width:1200px;margin-inline:auto;padding-inline:clamp(18px,5vw,48px)}
section{background:var(--bg);color:var(--ink);padding-block:clamp(56px,8.5vw,112px);position:relative}
.f-suave{${faixa(suave, t.ink)}}.f-cor{${faixa(t.pri, sobre(t.pri), 1)}}.f-escuro{${faixa(escBase, '#ffffff', 1)}}
.f-suave,.f-cor,.f-escuro{color:var(--ink)}
.cab{max-width:44rem;display:grid;gap:14px;margin-bottom:clamp(28px,4vw,52px)}.cab p,.sub{color:var(--mut);font-size:1.1rem;max-width:40rem}
.bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:12px 26px;border:0;border-radius:min(var(--raio),26px);background:var(--bt);color:var(--btx);font-weight:600;text-decoration:none;cursor:pointer;transition:filter .15s}.bt:hover{filter:brightness(1.1)}
.bt.sec{background:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ln)}.bts{display:flex;flex-wrap:wrap;gap:12px;margin-top:10px}
.im{display:block;width:100%;height:100%;object-fit:cover;border-radius:var(--raio);overflow:hidden}svg.im{background:var(--sup)}
.g{display:grid;gap:clamp(18px,2.4vw,30px);grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}
.ct{background:var(--sup);border-radius:var(--raio);padding:clamp(22px,2.6vw,32px);display:flex;flex-direction:column;gap:10px;align-items:flex-start}.ct p{color:var(--mut)}
.ico{display:grid;place-items:center;width:52px;height:52px;border-radius:min(var(--raio),18px);background:var(--bt);color:var(--btx);flex:none;margin-bottom:6px}
.preco{font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--pri)}.f-cor .preco,.f-escuro .preco{color:var(--ink)}
header.top{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--ln)}
.top .w{display:flex;align-items:center;gap:24px;min-height:70px}.marca{font:${f[3]} 1.3rem/1.1 var(--ft);letter-spacing:${f[4]};color:var(--ink);text-decoration:none;margin-right:auto;display:flex;align-items:center;gap:10px}.marca img{height:44px;width:auto;max-width:180px;object-fit:contain}
.nav{display:flex;align-items:center;gap:24px}.nav a:not(.bt){color:var(--ink);text-decoration:none;font-weight:600;font-size:1rem;padding-block:10px}.nav a:not(.bt):hover,.nav [aria-current]{color:var(--pri)!important}.nav .bt{min-height:44px;padding:8px 20px}
.mn{display:none;width:46px;height:46px;border:0;background:none;place-items:center;cursor:pointer}
.hero .w{display:grid;gap:clamp(30px,5vw,72px);align-items:center}.hero .tx{display:grid;gap:20px;justify-items:start}.hero .sub{font-size:clamp(1.08rem,1.6vw,1.28rem)}
.hero.v0 .w,.sobre.v0 .w,.sobre.v1 .w{grid-template-columns:1.05fr 1fr}.hero .fig{aspect-ratio:4/3}
.hero.v1{padding:0;display:grid;min-height:min(86vh,760px)}.hero.v1>*{grid-area:1/1}.hero.v1>.im{border-radius:0;position:absolute;inset:0}.hero.v1 .veu{position:relative;background:linear-gradient(90deg,color-mix(in srgb,${escBase} 92%,transparent),color-mix(in srgb,${escBase} 66%,transparent) 55%,color-mix(in srgb,${escBase} 12%,transparent));display:grid;align-items:center;padding-block:72px}.hero.v1 .tx{max-width:40rem}
.hero.v2{padding-bottom:0}.hero.v2 .tx{justify-items:center;text-align:center;max-width:54rem;margin:auto}.hero.v2 .fig{aspect-ratio:21/9}.hero.v2 .im{border-radius:var(--raio) var(--raio) 0 0}.hero.v2 .bts{justify-content:center}
.hero.v3{padding:0}.hero.v3 .w{max-width:none;padding:0;gap:0;grid-template-columns:1fr 1fr;align-items:stretch;min-height:min(80vh,700px)}.hero.v3 .tx{align-content:center;padding:clamp(48px,7vw,104px) clamp(18px,5vw,72px);padding-left:max(clamp(18px,5vw,48px),calc((100vw - 1200px)/2 + 48px))}.hero.v3 .fig{aspect-ratio:auto;min-height:320px;position:relative}.hero.v3 .im{border-radius:0;position:absolute;inset:0}
.li{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:0 clamp(28px,5vw,72px)}.li>li{display:flex;gap:18px;padding-block:22px;border-top:1px solid var(--ln)}.li p{color:var(--mut);margin-top:4px}.li .ico{margin:0}.li .gr{flex:1}
.ln{display:grid;gap:clamp(28px,5vw,64px)}.ln>li{display:grid;grid-template-columns:1fr 1fr;gap:clamp(22px,5vw,64px);align-items:center}.ln .fig{aspect-ratio:16/10}.ln>li:nth-child(even) .fig{order:2}.ln p{color:var(--mut);margin-top:10px}
.sobre .w{display:grid;gap:clamp(28px,5vw,72px);align-items:center}.sobre .tx{display:grid;gap:18px;justify-items:start}.sobre .tx>p{color:var(--mut)}.sobre .fig{aspect-ratio:1/1;max-height:560px;width:100%}.sobre.v1 .fig{order:-1}.sobre.v2 .tx{max-width:46rem}
.tk{display:grid;gap:10px}.tk li{display:flex;gap:12px;align-items:flex-start}.tk .ic{color:var(--pri);flex:none;margin-top:2px}.f-cor .tk .ic,.f-escuro .tk .ic{color:var(--ink)}
.pd{display:flex;flex-direction:column;gap:12px}.pd .fig{aspect-ratio:4/3}.pd p{color:var(--mut)}.pd .pe{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto;flex-wrap:wrap}.pd .preco{font-size:1.2rem}.pd .bt{min-height:44px;padding:8px 18px}
.produtos.v1 .g{grid-template-columns:repeat(auto-fill,minmax(min(46%,210px),1fr))}.produtos.v0 .g,.lista.v1 .g{grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr))}
.gl{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(46%,280px),1fr))}.gl button{border:0;padding:0;background:none;cursor:zoom-in;aspect-ratio:4/3;display:block;width:100%}.gl figcaption{font-size:.95rem;color:var(--mut);margin-top:8px}.gl figure{margin:0}
.galeria.v1 .gl{grid-template-columns:repeat(4,1fr);grid-auto-flow:dense}.galeria.v1 figure:nth-child(5n+1){grid-column:span 2;grid-row:span 2}.galeria.v1 figure{display:flex;flex-direction:column}.galeria.v1 figure button{flex:1}
.car{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:14px}.car>*{flex:0 0 min(84%,420px);scroll-snap-align:start}
.ps{counter-reset:p;display:grid;gap:clamp(22px,3vw,40px);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))}.ps li{counter-increment:p;border-top:3px solid var(--bt);padding-top:18px}.ps li::before{content:counter(p);font:${f[3]} 2.6rem/1 var(--ft);display:block;margin-bottom:12px}.ps p{color:var(--mut);margin-top:8px}
.passos.v1 .ps{grid-template-columns:1fr;max-width:46rem;gap:0}.passos.v1 .ps li{border-top:0;border-left:3px solid var(--bt);padding:0 0 34px 28px}
.numeros .g{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.nu b{display:block;font:${f[3]} clamp(2.6rem,6vw,4.4rem)/1 var(--ft);letter-spacing:${f[4]}}.nu p{color:var(--mut);margin-top:8px}
.dp{margin:0;display:flex;flex-direction:column;gap:18px;background:var(--sup);border-radius:var(--raio);padding:28px}.dp p{font-size:1.12rem}.dp footer{display:flex;align-items:center;gap:12px;font-weight:600;margin-top:auto}.dp .im{width:48px;height:48px;border-radius:50%}
.eq .fig{aspect-ratio:1}.eq h3{margin-top:14px}.eq p{color:var(--mut)}.equipe .g{grid-template-columns:repeat(auto-fill,minmax(min(46%,230px),1fr))}
.pl{align-items:stretch}.pl .preco{font:${f[3]} 2.1rem/1.1 var(--ft);white-space:normal}.pl .bt{margin-top:auto}.pl .tk{margin-block:8px 18px}.pl.top1{background:var(--bt);color:var(--btx)}.pl.top1 :is(.preco,.tk .ic){color:inherit}.pl.top1 .bt{background:var(--btx);color:var(--bt)}
details{border-top:1px solid var(--ln)}details:last-child{border-bottom:1px solid var(--ln)}summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:20px;padding-block:20px;font-weight:600;font-size:1.1rem}summary::-webkit-details-marker{display:none}summary .ic{flex:none;transition:transform .2s}details[open] summary .ic{transform:rotate(180deg)}details p{color:var(--mut);padding-bottom:22px;max-width:44rem}
.faq .w{display:grid;grid-template-columns:1fr 1.6fr;gap:24px clamp(28px,5vw,72px)}
.cta .cx{display:grid;gap:18px;justify-items:center;text-align:center}.cta .cx p{color:var(--mut);font-size:1.12rem;max-width:38rem}.cta.v1 .cx{background:var(--bt);color:var(--btx);border-radius:calc(var(--raio)*1.5);padding:clamp(36px,6vw,80px) 24px}.cta.v1 .cx p{color:inherit}.cta.v1 .bt{background:var(--btx);color:var(--bt)}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,72px);align-items:start}.dados{display:grid;gap:18px}.dados li{display:flex;gap:14px}.dados .ic{color:var(--pri);flex:none;margin-top:2px}.dados a{color:inherit}.f-cor .dados .ic,.f-escuro .dados .ic{color:var(--ink)}
form{display:grid;gap:14px;background:var(--sup);padding:clamp(20px,3vw,34px);border-radius:var(--raio)}label{display:grid;gap:6px;font-weight:600;font-size:.98rem}input,select,textarea{width:100%;min-height:50px;padding:12px 14px;border:1px solid var(--mut);border-radius:min(var(--raio),12px);background:var(--bg);color:var(--ink);font-size:16px;font-weight:400}textarea{min-height:120px;resize:vertical}.par{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ev{display:grid}.ev li{display:grid;grid-template-columns:minmax(90px,150px) 1fr auto;gap:22px;align-items:center;padding-block:24px;border-top:1px solid var(--ln)}.ev time{font:${f[3]} 1.3rem/1.15 var(--ft)}.ev p{color:var(--mut)}
.cd{display:flex;flex-wrap:wrap;gap:clamp(18px,4vw,56px)}.cd b{display:block;font:${f[3]} clamp(2.8rem,8vw,5.4rem)/1 var(--ft);font-variant-numeric:tabular-nums}.cd span{color:var(--mut)}
.vd{aspect-ratio:16/9;border:0;width:100%;border-radius:var(--raio);background:var(--t-ink);color:#fff;display:grid;place-items:center;text-align:center;padding:20px}
.lk{max-width:480px;margin:auto;display:grid;gap:14px;justify-items:center;text-align:center}.lk .im{width:128px;height:128px;border-radius:50%}.lk ul{width:100%;display:grid;gap:12px;margin-top:14px}.lk .bt{width:100%;min-height:58px}.lk p{color:var(--mut)}
.prosa{max-width:44rem}.prosa p{margin-top:20px}.bl{display:flex;flex-direction:column;gap:12px}.bl .fig{aspect-ratio:16/10}.bl p,.bl time{color:var(--mut)}.bl button{align-self:flex-start;border:0;background:none;padding:10px 0;color:var(--pri);font-weight:600;cursor:pointer;text-decoration:underline;text-underline-offset:4px}
dialog{border:0;border-radius:var(--raio);padding:clamp(20px,4vw,44px);width:min(760px,calc(100% - 24px));max-height:88vh;background:var(--bg);color:var(--ink);overscroll-behavior:contain}dialog::backdrop{background:rgb(0 0 0/.6)}dialog .x{position:sticky;top:0;float:right;width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:50%;background:var(--sup);cursor:pointer}dialog.lb{width:min(1100px,calc(100% - 24px));padding:12px}dialog.lb .im{height:auto;max-height:80vh;object-fit:contain}dialog p{margin-top:16px}
.zap,.sac{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:30}.zap{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:#1a9e52;color:#fff;box-shadow:0 6px 20px rgb(0 0 0/.25)}.sac{right:auto;left:18px;box-shadow:0 6px 20px rgb(0 0 0/.25)}
.it{display:grid;grid-template-columns:1fr auto auto;gap:12px;align-items:center;padding-block:12px;border-bottom:1px solid var(--ln)}.it .q{display:flex;align-items:center;gap:8px}.it .q button{width:44px;height:44px;border:1px solid var(--ln);background:none;border-radius:8px;cursor:pointer}
.av{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);background:var(--t-ink);color:var(--t-bg);padding:12px 20px;border-radius:12px;z-index:60;width:max-content;max-width:90vw;text-align:center}
footer.pe{${faixa(escBase, '#ffffff', 1)};background:var(--bg);color:var(--ink);padding-block:clamp(44px,6vw,72px) 100px}footer.pe .w>div{display:flex;flex-wrap:wrap;gap:32px clamp(32px,7vw,96px)}footer.pe .d{flex:1 1 280px}footer.pe .d p{color:var(--mut);margin-top:12px;max-width:26rem}footer.pe ul{display:grid;gap:4px}footer.pe a{color:var(--ink);text-decoration:none;display:inline-block;padding-block:6px;overflow-wrap:anywhere}footer.pe a:hover{text-decoration:underline}footer.pe small{display:block;color:var(--mut);margin-top:40px;font-size:.92rem}
@media(max-width:860px){.hero.v0 .w,.hero.v3 .w,.sobre .w,.sobre.v0 .w,.sobre.v1 .w,.duo,.faq .w,.ln>li{grid-template-columns:minmax(0,1fr)}.ln>li:nth-child(even) .fig,.sobre.v1 .fig{order:0}.hero.v2 .fig{aspect-ratio:4/3}.hero.v3 .tx{padding-left:clamp(18px,5vw,48px)}.galeria.v1 .gl{grid-template-columns:1fr 1fr}.faq .cab{margin-bottom:8px}
.hero.v1 .veu{background:color-mix(in srgb,${escBase} 74%,transparent)}.mn{display:grid}.nav{display:none;position:absolute;inset:100% 0 auto;background:var(--bg);flex-direction:column;align-items:stretch;gap:4px;padding:14px clamp(18px,5vw,48px) 26px;border-bottom:1px solid var(--ln)}.nav.ab{display:flex}.nav a:not(.bt){font-size:1.15rem}}
@media(max-width:560px){.par{grid-template-columns:minmax(0,1fr)}.ev li{grid-template-columns:minmax(0,1fr);gap:8px}.ev .bt{justify-self:start}.sobre .fig{aspect-ratio:4/3}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}`;
  }

  // ---------- Comportamento do site publicado (delegação: sobrevive a redesenhos na prévia) ----------
  function runtime() {
    const D = document, $ = (s, r = D) => r.querySelector(s), cfg = () => D.body.dataset, previa = () => cfg().previa === '1';
    let sacola = []; const chave = () => 'sacola-' + (cfg().site || '');
    try { sacola = JSON.parse(localStorage.getItem(chave())) || []; } catch (e) { }
    const el = (t, p, ...f) => { const n = D.createElement(t); Object.assign(n, p); n.append(...f); return n; };
    const aviso = m => { const a = el('div', { className: 'av', textContent: m }); a.setAttribute('role', 'status'); D.body.append(a); setTimeout(() => a.remove(), 4200); };
    const num = s => { const m = String(s).replace(/[^\d.,]/g, ''); if (!m) return null; const v = parseFloat(/,\d{1,2}$/.test(m) ? m.replace(/\./g, '').replace(',', '.') : /\.\d{3}(\D|$)/.test(m) ? m.replace(/\./g, '') : m.replace(/,/g, '')); return isFinite(v) ? v : null; };
    const moeda = v => { const s = (sacola.find(i => /\D/.test(i.preco))?.preco.match(/^\s*([^\d\s]+)/) || [])[1] || 'R$'; return s + ' ' + v.toFixed(2).replace('.', D.documentElement.lang.startsWith('en') ? '.' : ','); };
    const enviar = (texto, assunto) => {
      if (previa()) return aviso('Prévia: no site publicado, isto abre o ' + (cfg().zap ? 'WhatsApp' : 'e-mail') + ' com a mensagem pronta.');
      if (cfg().zap) window.open('https://wa.me/' + cfg().zap + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
      else if (cfg().email) location.href = 'mailto:' + cfg().email + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(texto);
      else aviso('Contato ainda não configurado.');
    };
    const caixa = (cls, ...f) => { const d = el('dialog', { className: cls }), x = el('button', { className: 'x', type: 'button', textContent: '×' }); x.setAttribute('aria-label', 'Fechar'); x.onclick = () => d.close(); d.append(x, ...f); d.onclick = e => e.target === d && d.close(); d.onclose = () => d.remove(); D.body.append(d); d.showModal(); return d; };
    const pintar = () => { $('.sac')?.remove(); try { localStorage.setItem(chave(), JSON.stringify(sacola)); } catch (e) { } const n = sacola.reduce((a, i) => a + i.q, 0); if (n) D.body.append(el('button', { className: 'bt sac', type: 'button', textContent: 'Sacola (' + n + ')' })); };
    const abrir = () => {
      const corpo = el('div'), d = caixa('', el('h2', { textContent: 'Sua sacola' }), corpo);
      const desenha = () => {
        corpo.replaceChildren(...sacola.map((i, k) => { const q = v => () => { i.q += v; if (i.q < 1) sacola.splice(k, 1); pintar(); sacola.length ? desenha() : d.close(); }; const b = (t, v, l) => { const x = el('button', { type: 'button', textContent: t, onclick: q(v) }); x.setAttribute('aria-label', l + ' ' + i.nome); return x; }; return el('div', { className: 'it' }, el('span', { textContent: i.nome }), el('span', { className: 'preco', textContent: i.preco || 'Consulte' }), el('span', { className: 'q' }, b('−', -1, 'Tirar'), i.q + '', b('+', 1, 'Adicionar'))); }));
        const tot = sacola.reduce((a, i) => a + (num(i.preco) || 0) * i.q, 0), falta = sacola.some(i => num(i.preco) == null);
        corpo.append(el('p', { textContent: 'Total: ' + moeda(tot) + (falta ? ' mais os itens sob consulta' : '') }), el('p', {}, el('button', { className: 'bt', type: 'button', textContent: 'Enviar pedido', onclick: () => enviar('Olá! Quero fazer este pedido:\n' + sacola.map(i => i.q + 'x ' + i.nome + (i.preco ? ' (' + i.preco + ')' : '')).join('\n') + '\nTotal: ' + moeda(tot) + (falta ? ' + itens sob consulta' : ''), 'Pedido pelo site') })));
      }; desenha();
    };
    D.addEventListener('click', e => {
      if (D.body.dataset.editar === '1' && !e.target.closest('dialog')) return;
      const t = e.target, m = t.closest('.mn'); if (m) { const a = $('.nav').classList.toggle('ab'); m.setAttribute('aria-expanded', a); return; }
      if (t.closest('.nav a')) $('.nav').classList.remove('ab');
      const c = t.closest('[data-comprar]'); if (c) { const p = JSON.parse(c.dataset.comprar), i = sacola.find(x => x.nome === p.nome); i ? i.q++ : sacola.push({ ...p, q: 1 }); pintar(); aviso(p.nome + ' está na sacola'); return; }
      if (t.closest('.sac')) return abrir();
      const g = t.closest('.gl button'); if (g) { caixa('lb', g.firstElementChild.cloneNode(true)); return; }
      const l = t.closest('[data-ler]'); if (l) { const a = l.closest('article'); caixa('', el('h2', { textContent: $('h3', a).textContent }), el('p', { textContent: $('template', a).content.textContent })); }
    });
    D.addEventListener('submit', e => { const f = e.target; if (!f.dataset.form) return; e.preventDefault(); enviar((f.dataset.form === 'agendar' ? 'Olá! Quero agendar um horário:' : 'Olá! Vim pelo site:') + '\n' + [...new FormData(f)].filter(([, v]) => v).map(([k, v]) => k + ': ' + (/^\d{4}-\d\d-\d\d$/.test(v) ? v.split('-').reverse().join('/') : v)).join('\n'), 'Contato pelo site'); });
    const tique = () => D.querySelectorAll('[data-ate]').forEach(c => { const s = Math.max(0, (new Date(c.dataset.ate) - Date.now()) / 1000 | 0), v = [s / 86400 | 0, (s / 3600 | 0) % 24, (s / 60 | 0) % 60, s % 60]; c.querySelectorAll('b').forEach((b, i) => { const x = String(v[i]).padStart(2, '0'); if (b.textContent !== x) b.textContent = x; }); });
    const datas = () => { const h = new Date(), hoje = [h.getFullYear(), String(h.getMonth() + 1).padStart(2, '0'), String(h.getDate()).padStart(2, '0')].join('-'); D.querySelectorAll('form input[type=date]').forEach(i => i.min = hoje); };
    setInterval(tique, 1000); window.__pronto = () => { tique(); datas(); pintar(); }; window.__pronto();
  }

  // ---------- HTML ----------
  const soNum = s => String(s || '').replace(/\D/g, '');
  const zapNum = s => { const n = soNum(s); return n && !String(s).trim().startsWith('+') && (n.length === 10 || n.length === 11) ? '55' + n : n; };
  // op: {pagina, editar, previa, foto(id)->url}
  function pagina(s, pg, op = {}) {
    const E = p => op.editar ? ` data-e="${p}"` : '', I = p => op.editar ? ` data-i="${p}"` : '';
    const vis = pg.blocos.filter(b => !b.oculto), arq = g => g === 'index' ? 'index.html' : g + '.html';
    const ancora = (p, b) => { const n = p.blocos.filter(x => !x.oculto && x.t === b.t).indexOf(b); return n > 0 ? b.t + '-' + (n + 1) : b.t; };
    const href = l => {
      l = String(l || '').trim(); const c = s.contato; if (!l) l = c.whatsapp ? 'whatsapp' : '#contato';
      if (l === 'whatsapp') return c.whatsapp ? 'https://wa.me/' + zapNum(c.whatsapp) : href('#contato');
      if (l === 'telefone') return 'tel:' + (c.telefone || c.whatsapp).replace(/[^\d+]/g, ''); if (l === 'email') return 'mailto:' + c.email;
      if (l.startsWith('pagina:')) { const p = s.paginas.find(x => x.slug === l.slice(7)); return p ? arq(p.slug) : '#'; }
      if (l[0] === '#') { const a = l.slice(1), acha = p => p.blocos.some(b => !b.oculto && ancora(p, b) === a); if (acha(pg)) return '#' + a; const o = s.paginas.find(acha); return o ? arq(o.slug) + '#' + a : '#'; }
      if (/^(https?:\/\/|mailto:|tel:)/i.test(l)) return l; return /^[\w-]+(\.[\w-]+)+(\/|$)/.test(l) ? 'https://' + l : '#';
    };
    const A = l => { const h = href(l); return `href="${esc(h)}"${/^https?:/i.test(h) ? ' target="_blank" rel="noopener"' : ''}`; };
    const img = (v, alt, p) => { let u; if (String(v).startsWith('foto:') && (u = op.foto?.(v.slice(5)))) return `<img class="im" src="${esc(u)}" alt="${esc(alt)}" loading="lazy" decoding="async"${I(p)}>`; const a = ARTES[v] || ARTES.formas; return `<svg class="im" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(alt || a[0])}"${I(p)}>${a[1]}</svg>`; };
    const tag = (t, b, c, x = '') => b[c] || (op.editar && c === 'titulo') ? `<${t}${x}${E(`${b.id}.${c}`)}>${esc(b[c])}</${t}>` : '';
    const bt = (b, c = 'botao', l = 'link', x = '', base = b.id) => b[c] ? `<a class="bt ${x}" ${A(b[l])}><span${E(`${base}.${c}`)}>${esc(b[c])}</span></a>` : '';
    const cab = b => b.titulo || b.texto ? `<div class="cab">${tag('h2', b, 'titulo')}${b.texto ? tag('p', b, 'texto') : ''}</div>` : '';
    const its = (b, f) => b.itens.map((x, i) => { const k = `${b.id}.itens.${i}`; return f(x, i, (t, c, a = '') => x[c] ? `<${t}${a}${E(`${k}.${c}`)}>${esc(x[c])}</${t}>` : '', k); }).join('');
    const info = () => { const c = s.contato, l = []; const add = (i, t, h) => t && l.push(`<li>${ic(i)}${h ? `<a href="${esc(h)}"${/^https/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a>` : `<p>${esc(t)}</p>`}</li>`); add('message-circle', c.whatsapp, 'https://wa.me/' + zapNum(c.whatsapp)); add('phone', c.telefone, 'tel:' + c.telefone.replace(/[^\d+]/g, '')); add('mail', c.email, 'mailto:' + c.email); add('map-pin', c.endereco, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.endereco)); add('clock', c.horario); return l.length ? `<ul class="dados">${l.join('')}</ul>` : op.editar ? '<p class="sub">Preencha WhatsApp, e-mail e endereço na aba Dados para eles aparecerem aqui.</p>' : ''; };
    const horas = b => { const m = String(b.horarios || '09:00-18:00').match(/(\d{1,2}):?(\d\d)?\D+(\d{1,2}):?(\d\d)?/), o = []; if (!m) return o; const ini = m[1] * 60 + (m[2] | 0), fim = m[3] * 60 + (m[4] | 0), p = Math.max(10, parseInt(b.intervalo) || 60); for (let t = ini; t < fim && o.length < 100; t += p) o.push(String(t / 60 | 0).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0')); return o; };
    const R = {
      hero: b => { const tx = `<div class="tx">${tag('h1', b, 'titulo')}${b.texto ? tag('p', b, 'texto', ' class="sub"') : ''}<div class="bts">${bt(b)}${bt(b, 'botao2', 'link2', 'sec')}</div></div>`, im = img(b.img, b.titulo, b.id + '.img').replace('loading="lazy" ', ''); return b.v === 1 ? `${im}<div class="veu f-escuro"><div class="w">${tx}</div></div>` : `<div class="w">${tx}<div class="fig">${im}</div></div>`; },
      recursos: b => `<div class="w">${cab(b)}` + (b.v === 2 ? `<ul class="ln">${its(b, (x, i, t, k) => `<li><div class="fig">${img(x.img, x.titulo, k + '.img')}</div><div>${t('h3', 'titulo')}${t('p', 'texto')}</div></li>`)}</ul>` : b.v === 1 ? `<ul class="li">${its(b, (x, i, t) => `<li><span class="ico">${ic(x.icone)}</span><div class="gr">${t('h3', 'titulo')}${t('p', 'texto')}</div></li>`)}</ul>` : `<div class="g">${its(b, (x, i, t) => `<div class="ct"><span class="ico">${ic(x.icone)}</span>${t('h3', 'titulo')}${t('p', 'texto')}</div>`)}</div>`) + '</div>',
      sobre: b => `<div class="w"><div class="tx">${tag('h2', b, 'titulo')}${tag('p', b, 'texto')}${b.itens.length ? `<ul class="tk">${its(b, (x, i, t) => `<li>${ic('check')}${t('span', 'titulo')}</li>`)}</ul>` : ''}${bt(b)}</div>${b.v === 2 ? '' : `<div class="fig">${img(b.img, b.titulo, b.id + '.img')}</div>`}</div>`,
      lista: b => `<div class="w">${cab(b)}` + (b.v === 1 ? `<div class="g">${its(b, (x, i, t, k) => `<div class="pd"><div class="fig">${img(x.img, x.titulo, k + '.img')}</div>${t('h3', 'titulo')}${t('p', 'texto')}${t('span', 'preco', ' class="preco"')}</div>`)}</div>` : `<ul class="li">${its(b, (x, i, t) => `<li><div class="gr">${t('h3', 'titulo')}${t('p', 'texto')}</div>${t('span', 'preco', ' class="preco"')}</li>`)}</ul>`) + '</div>',
      produtos: b => `<div class="w">${cab(b)}<div class="g">${its(b, (x, i, t, k) => `<div class="pd"><div class="fig">${img(x.img, x.titulo, k + '.img')}</div>${t('h3', 'titulo')}${t('p', 'texto')}<div class="pe">${x.preco ? t('span', 'preco', ' class="preco"') : '<span class="preco">Consulte</span>'}${x.link ? `<a class="bt" ${A(x.link)}>Comprar</a>` : `<button class="bt" type="button" data-comprar="${esc(JSON.stringify({ nome: x.titulo, preco: x.preco }))}">Adicionar</button>`}</div></div>`)}</div></div>`,
      galeria: b => `<div class="w">${cab(b)}<div class="gl${b.v === 2 ? ' car' : ''}">${its(b, (x, i, t, k) => `<figure><button type="button" aria-label="Ampliar ${esc(x.titulo || 'imagem ' + (i + 1))}">${img(x.img, x.titulo, k + '.img')}</button>${t('figcaption', 'titulo')}</figure>`)}</div></div>`,
      passos: b => `<div class="w">${cab(b)}<ol class="ps" style="list-style:none;margin:0;padding:0">${its(b, (x, i, t) => `<li>${t('h3', 'titulo')}${t('p', 'texto')}</li>`)}</ol></div>`,
      numeros: b => `<div class="w">${cab(b)}<div class="g">${its(b, (x, i, t) => `<div class="nu">${t('b', 'titulo')}${t('p', 'texto')}</div>`)}</div></div>`,
      depoimentos: b => `<div class="w">${cab(b)}<div class="${b.v === 1 ? 'car' : 'g'}">${its(b, (x, i, t, k) => `<blockquote class="dp">${t('p', 'texto')}<footer>${x.img ? img(x.img, x.titulo, k + '.img') : ''}${t('span', 'titulo')}</footer></blockquote>`)}</div></div>`,
      equipe: b => `<div class="w">${cab(b)}<div class="g">${its(b, (x, i, t, k) => `<div class="eq"><div class="fig">${img(x.img, x.titulo, k + '.img')}</div>${t('h3', 'titulo')}${t('p', 'texto')}</div>`)}</div></div>`,
      precos: b => `<div class="w">${cab(b)}<div class="g">${its(b, (x, i, t, k) => `<div class="ct pl${x.destaque ? ' top1' : ''}">${t('h3', 'titulo')}${t('span', 'preco', ' class="preco"')}<ul class="tk">${x.texto.split('\n').filter(Boolean).map(l => `<li>${ic('check', 20)}<span>${esc(l)}</span></li>`).join('')}</ul>${bt(x, 'botao', 'link', '', k)}</div>`)}</div></div>`,
      faq: b => `<div class="w">${cab(b)}<div>${its(b, (x, i, t) => `<details${i ? '' : ' open'}><summary>${t('span', 'titulo')}${ic('chevron-down')}</summary>${t('p', 'texto')}</details>`)}</div></div>`,
      cta: b => `<div class="w"><div class="cx">${tag('h2', b, 'titulo')}${tag('p', b, 'texto')}${bt(b)}</div></div>`,
      contato: b => `<div class="w">${b.v === 1 ? cab(b) + info() : `<div class="duo"><div>${cab(b)}${info()}</div><form data-form="contato"><label>Nome<input name="Nome" autocomplete="name" required></label><label>Telefone ou e-mail<input name="Contato" required></label><label>Mensagem<textarea name="Mensagem" required></textarea></label><button class="bt" type="submit">${esc(b.botao || 'Enviar mensagem')}</button></form></div>`}</div>`,
      agendar: b => `<div class="w"><div class="duo"><div>${cab(b)}${b.itens.length ? `<ul class="tk">${its(b, (x, i, t) => `<li>${ic('check')}<span>${esc(x.titulo)}${x.preco ? ' · ' + esc(x.preco) : ''}</span></li>`)}</ul>` : ''}</div><form data-form="agendar">${b.itens.length ? `<label>Serviço<select name="Serviço" required>${b.itens.map(x => `<option>${esc(x.titulo)}</option>`).join('')}</select></label>` : ''}<div class="par"><label>Dia<input type="date" name="Dia" required></label><label>Horário<select name="Horário" required>${horas(b).map(h => `<option>${h}</option>`).join('')}</select></label></div><label>Seu nome<input name="Nome" autocomplete="name" required></label><button class="bt" type="submit">Pedir este horário</button></form></div></div>`,
      blog: b => `<div class="w">${cab(b)}<div class="g">${its(b, (x, i, t, k) => `<article class="bl"><div class="fig">${img(x.img, x.titulo, k + '.img')}</div>${t('time', 'data')}${t('h3', 'titulo')}${t('p', 'texto')}${x.corpo ? `<template>${esc(x.corpo)}</template><button type="button" data-ler>Ler artigo</button>` : ''}</article>`)}</div></div>`,
      eventos: b => `<div class="w">${cab(b)}<ul class="ev">${its(b, (x, i, t, k) => `<li>${t('time', 'data') || '<span></span>'}<div>${t('h3', 'titulo')}${t('p', 'texto')}</div>${bt(x, 'botao', 'link', '', k)}</li>`)}</ul></div>`,
      contador: b => `<div class="w">${cab(b)}<div class="cd" data-ate="${esc(b.data)}">${['dias', 'horas', 'minutos', 'segundos'].map(n => `<div><b>00</b><span>${n}</span></div>`).join('')}</div></div>`,
      video: b => { const y = b.link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/), v = b.link.match(/vimeo\.com\/(\d+)/), u = y ? 'https://www.youtube-nocookie.com/embed/' + y[1] : v ? 'https://player.vimeo.com/video/' + v[1] : ''; return `<div class="w">${cab(b)}${u && !op.previa ? `<iframe class="vd" src="${u}" title="${esc(b.titulo || 'Vídeo')}" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>` : op.previa ? `<div class="vd">${u ? 'O vídeo aparece aqui no site publicado.' : 'Cole o link do YouTube ou Vimeo nas opções desta seção.'}</div>` : ''}</div>`; },
      links: b => `<div class="w"><div class="lk">${b.img ? img(b.img, b.titulo, b.id + '.img') : ''}${tag('h1', b, 'titulo')}${tag('p', b, 'texto')}<ul>${its(b, (x, i, t) => `<li><a class="bt" ${A(x.link)}>${ic(x.icone, 20)}${t('span', 'titulo')}</a></li>`)}</ul></div></div>`,
      texto: b => `<div class="w prosa">${tag('h2', b, 'titulo')}${tag('p', b, 'texto')}</div>`,
      livre: b => { const r = '#l-' + b.id; return `<div class="w">${b.titulo ? `<div class="cab">${tag('h2', b, 'titulo')}</div>` : ''}<style>${b.css.replaceAll('RAIZ', r).replace(/<\/style/gi, '')}</style><div id="l-${b.id}">${b.html}</div>${b.js ? `<script>(function(raiz){try{${b.js.replace(/<\/(script)/gi, '<\\/$1')}\n}catch(e){console.error(e)}})(document.getElementById('l-${b.id}'))</script>` : ''}</div>`; }
    };
    const menu = s.paginas.length > 1 ? s.paginas.filter(p => p.noMenu).map(p => [p.titulo, arq(p.slug), p === pg]) : vis.filter(b => b.menu).map(b => [b.menu, '#' + ancora(pg, b)]);
    const soLinks = s.paginas.length === 1 && vis.length === 1 && vis[0].t === 'links', c = s.contato;
    const logo = s.logo && op.foto?.(s.logo.slice(5));
    const topo = soLinks ? '' : `<header class="top"><div class="w"><a class="marca" href="index.html">${logo ? `<img src="${esc(logo)}" alt="${esc(s.nome)}">` : `<span${E('nome')}>${esc(s.nome)}</span>`}</a>${menu.length || s.topo.botao ? `<button class="mn" type="button" aria-label="Menu" aria-expanded="false">${ic('menu', 26)}</button><nav class="nav" aria-label="Principal">${menu.map(([t, h, a]) => `<a href="${esc(h)}"${a ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('')}${s.topo.botao ? `<a class="bt" ${A(s.topo.link)}>${esc(s.topo.botao)}</a>` : ''}</nav>` : ''}</div></header>`;
    const perfil = (v, base) => /^https?:/i.test(v) ? v : base + v.replace(/^@/, ''), redes = [['instagram', 'Instagram', 'https://instagram.com/'], ['facebook', 'Facebook', 'https://facebook.com/'], ['youtube', 'YouTube', 'https://youtube.com/@'], ['tiktok', 'TikTok', 'https://tiktok.com/@']].filter(r => c[r[0]]);
    const rod = soLinks ? '' : `<footer class="pe"><div class="w"><div><div class="d"><h3>${esc(s.nome)}</h3>${s.descricao ? `<p${E('descricao')}>${esc(s.descricao)}</p>` : ''}</div>${menu.length ? `<ul>${menu.map(([t, h]) => `<li><a href="${esc(h)}">${esc(t)}</a></li>`).join('')}</ul>` : ''}${redes.length ? `<ul>${redes.map(r => `<li><a href="${esc(perfil(c[r[0]], r[2]))}" target="_blank" rel="noopener">${r[1]}</a></li>`).join('')}</ul>` : ''}</div><small>© ${new Date().getFullYear()} ${esc(s.nome)}</small></div></footer>`;
    const corpo = vis.map(b => `<section id="${ancora(pg, b)}" class="${b.t} v${b.v} f-${b.fundo}"${op.editar ? ` data-b="${b.id}"` : ''}>${R[b.t](b)}</section>`).join('\n');
    const zap = s.flutuante && c.whatsapp && !soLinks ? `<a class="zap" href="https://wa.me/${zapNum(c.whatsapp)}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${ic('message-circle', 28)}</a>` : '';
    return { html: `${topo}\n<main>${corpo || (op.editar ? '<section><div class="w cab"><h2>Página vazia</h2><p>Adicione a primeira seção na aba Seções ou peça para a IA montar.</p></div></section>' : '')}</main>\n${rod}${zap}`, attrs: { site: slug(s.nome), zap: zapNum(c.whatsapp), email: c.email, previa: op.previa ? '1' : '0', editar: op.editar ? '1' : '0' } };
  }

  const favicon = s => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${Math.min(32, s.tema.raio * 1.2)}" fill="${s.tema.pri}"/><text x="32" y="44" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="36" fill="${sobre(s.tema.pri)}">${esc([...s.nome][0].toUpperCase())}</text></svg>`;
  function cabeca(s, pg, extra) {
    const u = s.dominio ? `https://${s.dominio}/${pg.slug === 'index' ? '' : pg.slug + '.html'}` : '', d = pg.descricao || s.descricao, t = pg.slug === 'index' ? s.nome + (d ? ' | ' + d.split(/[.!?\n]/)[0].slice(0, 60) : '') : pg.titulo + ' | ' + s.nome, c = s.contato;
    const ld = { '@context': 'https://schema.org', '@type': c.endereco ? 'LocalBusiness' : 'Organization', name: s.nome, description: s.descricao || undefined, telephone: c.telefone || c.whatsapp || undefined, email: c.email || undefined, address: c.endereco || undefined, url: s.dominio ? 'https://' + s.dominio : undefined };
    return `<meta charset="utf-8">\n<title>${esc(t)}</title>\n<meta name="viewport" content="width=device-width,initial-scale=1">\n${d ? `<meta name="description" content="${esc(d)}">\n<meta property="og:description" content="${esc(d)}">\n` : ''}<meta property="og:title" content="${esc(t)}">\n<meta property="og:type" content="website">\n<meta name="theme-color" content="${s.tema.pri}">\n${u ? `<link rel="canonical" href="${u}">\n<meta property="og:url" content="${u}">\n` : ''}<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${esc(fontesUrl(s.tema.fonte))}">\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n${extra}`;
  }
  const attrs = a => Object.entries(a).filter(([k]) => k !== 'editar').map(([k, v]) => ` data-${k}="${esc(v)}"`).join('');
  const js = () => `(${runtime.toString()})();`;
  // Uma página num arquivo só. estatico: sem script (miniaturas).
  function unico(s, pg, op = {}) { const p = pagina(s, pg, op); return `<!DOCTYPE html>\n<html lang="${s.idioma}">\n<head>\n${cabeca(s, pg, `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(favicon(s))}">\n<style>${css(s)}</style>`)}\n</head>\n<body${attrs(p.attrs)}>\n${p.html}\n${op.estatico ? '' : `<script>${js()}</script>`}\n</body>\n</html>`; }

  function usadas(s) { return [...new Set(JSON.stringify(s).match(/foto:[a-z0-9]+/g) || [])].map(x => x.slice(5)); }
  // Pacote completo: [{nome, dados(string|Uint8Array)}]
  function arquivos(s, fotos) {
    const ext = {}, o = [];
    for (const id of usadas(s)) { const m = /^data:image\/([a-z+]+);base64,(.*)$/s.exec(fotos[id] || ''); if (!m) continue; const e = m[1] === 'jpeg' ? 'jpg' : m[1]; ext[id] = `img/${id}.${e}`; o.push({ nome: ext[id], dados: Uint8Array.from(atob(m[2]), c => c.charCodeAt(0)) }); }
    const doc = (pg) => { const p = pagina(s, pg, { foto: id => ext[id] }); return `<!DOCTYPE html>\n<html lang="${s.idioma}">\n<head>\n${cabeca(s, pg, '<link rel="icon" href="favicon.svg">\n<link rel="stylesheet" href="estilo.css">')}\n</head>\n<body${attrs(p.attrs)}>\n${p.html}\n<script src="site.js"></script>\n</body>\n</html>\n`; };
    for (const pg of s.paginas) o.push({ nome: pg.slug + '.html', dados: doc(pg) });
    o.push({ nome: '404.html', dados: doc({ slug: '404', titulo: 'Página não encontrada', descricao: '', blocos: [bloco({ t: 'cta', titulo: 'Página não encontrada', texto: 'O endereço mudou ou não existe mais.', botao: 'Voltar ao início', link: 'pagina:index' })] }) });
    o.push({ nome: 'estilo.css', dados: css(s) }, { nome: 'site.js', dados: js() }, { nome: 'favicon.svg', dados: favicon(s) });
    o.push({ nome: 'robots.txt', dados: 'User-agent: *\nAllow: /\n' + (s.dominio ? `Sitemap: https://${s.dominio}/sitemap.xml\n` : '') });
    if (s.dominio) o.push({ nome: 'CNAME', dados: s.dominio + '\n' }, { nome: 'sitemap.xml', dados: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${s.paginas.map(p => `<url><loc>https://${s.dominio}/${p.slug === 'index' ? '' : p.slug + '.html'}</loc></url>`).join('')}</urlset>\n` });
    return o;
  }
  // ZIP sem compressão (aceito por qualquer sistema e hospedagem)
  function zip(arqs) {
    const tab = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
    const crc = b => { let c = ~0; for (const x of b) c = tab[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
    const te = new TextEncoder(), partes = [], dir = []; let pos = 0; const d = new Date(), hora = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, dia = (d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate();
    for (const a of arqs) {
      const n = te.encode(a.nome), b = typeof a.dados === 'string' ? te.encode(a.dados) : a.dados, comum = new DataView(new ArrayBuffer(26));
      [[0, 20], [2, 0x800], [4, 0], [6, hora], [8, dia]].forEach(([i, v]) => comum.setUint16(i, v, true)); comum.setUint32(10, crc(b), true); comum.setUint32(14, b.length, true); comum.setUint32(18, b.length, true); comum.setUint16(22, n.length, true);
      const c = new Uint8Array(comum.buffer); partes.push(new Uint8Array([80, 75, 3, 4]), c, n, b);
      const fim = new DataView(new ArrayBuffer(14)); fim.setUint32(10, pos, true); dir.push(new Uint8Array([80, 75, 1, 2, 20, 0]), c, new Uint8Array(fim.buffer, 0, 14), n); pos += 30 + n.length + b.length;
    }
    const tam = dir.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, arqs.length, true); e.setUint16(10, arqs.length, true); e.setUint32(12, tam, true); e.setUint32(16, pos, true);
    return new Blob([...partes, ...dir, new Uint8Array(e.buffer)], { type: 'application/zip' });
  }

  // Lista do que ainda falta antes de publicar
  function conferir(s) {
    const f = [], c = s.contato, bl = s.paginas.flatMap(p => p.blocos.filter(b => !b.oculto).map(b => ({ p, b }))), tem = t => bl.some(x => x.b.t === t);
    if (!c.whatsapp && !c.email) f.push({ grave: true, t: 'Informe um WhatsApp ou e-mail: sem isso, formulários e botões não chegam a ninguém.', aba: 'dados' });
    if (c.whatsapp && !/^\d{10,15}$/.test(zapNum(c.whatsapp))) f.push({ grave: true, t: 'O WhatsApp parece incompleto. Use DDD e número.', aba: 'dados' });
    for (const { p, b } of bl) {
      if (b.exemplo) f.push({ grave: true, t: `${TIPOS[b.t].nome} (${p.titulo}): o conteúdo é de exemplo. Troque pelo seu.`, id: b.id });
      if (b.t === 'video' && !b.link) f.push({ grave: true, t: 'A seção de vídeo está sem link.', id: b.id });
      if (b.t === 'contador' && !(new Date(b.data) > new Date())) f.push({ grave: true, t: 'A contagem regressiva está sem data futura.', id: b.id });
    }
    const artes = bl.filter(({ b }) => ['hero', 'sobre', 'produtos', 'galeria', 'equipe'].includes(b.t) && [b.img, ...(b.itens || []).map(i => i.img)].some(v => v && !v.startsWith('foto:')));
    if (artes.length) f.push({ t: `${artes.length === 1 ? 'Uma seção usa' : artes.length + ' seções usam'} ilustração. Fotos reais do seu negócio passam mais confiança.`, id: artes[0].b.id });
    if (!s.descricao) f.push({ t: 'Escreva a descrição do site: é o texto que aparece no Google.', aba: 'dados' });
    if (!s.dominio) f.push({ t: 'Sem domínio próprio, o mapa do site para o Google não é gerado.', aba: 'dados' });
    if (!tem('contato') && !tem('links') && !tem('agendar')) f.push({ t: 'Não há seção de contato.', aba: 'secoes' });
    return f;
  }
  return { esc, ic, novoId, slug, TIPOS, FUNDOS, FONTES, fontesUrl, normalizar, bloco, css, js, pagina, unico, arquivos, zip, usadas, conferir, contraste, sobre, hex, mistura };
})();
