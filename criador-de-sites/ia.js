// Conversa com a IA: monta as instruções, lê a resposta enquanto chega e aplica mudanças.
const IA = (() => {
  let pedirClaude = null;
  const pronta = (async () => { try { pedirClaude = await window.claude?.use?.('sample') || null; } catch (e) { } return !!pedirClaude; })();
  const ligar = f => { pedirClaude = f; }; // o servidor próprio entra aqui

  const guia = () => `FORMATO DO SITE (JSON):
{"nome","descricao"(até 155 caracteres, para o Google),"idioma":"pt-BR","tema":{"pri":"#hex","acc":"#hex","bg":"#hex","ink":"#hex","fonte","raio":0-28},"contato":{"whatsapp","telefone","email","endereco","horario","instagram","facebook","youtube","tiktok"},"topo":{"botao","link"},"paginas":[{"slug","titulo","descricao","noMenu":true,"blocos":[...]}]}
A primeira página tem slug "index". Use uma página para negócios simples; várias quando o assunto pedir.
fonte: ${Object.entries(MOTOR.FONTES).map(([k, f]) => `${k} (${f[1]})`).join(', ')}.
Cada bloco: {"t":tipo,"v":número da variação,"fundo":"claro|suave|cor|escuro","menu":"rótulo curto no menu, só nos blocos principais", ...campos,"itens":[...]}
TIPOS:
${Object.entries(MOTOR.TIPOS).map(([k, d]) => `- ${k}: ${d.usa}. Campos: ${d.campos.join(', ')}.${d.item ? ` Itens: ${d.item.join(', ')}.` : ''} v: ${d.vars.map((v, i) => i + '=' + v).join(', ')}`).join('\n')}
img aceita só estes nomes: ${Object.keys(ARTES).join(', ')}; ou um "foto:..." que já exista no site.
icone aceita: ${Object.keys(ICONS).slice(0, 95).join(', ')}.
link aceita: "whatsapp", "telefone", "email", "#tipo" (bloco, ex. "#contato"), "pagina:slug" ou uma URL https completa que a pessoa informou.
Textos são texto puro, sem HTML nem markdown. \\n quebra linha.
Bloco "livre": use quando nenhum outro tipo resolve (calculadora, quiz, simulador, jogo, comparador, tabela). html, css e js completos e funcionando, sem bibliotecas externas, sem fetch, sem alert. No css prefixe todo seletor com RAIZ. No js a variável raiz é o elemento do bloco; use raiz.querySelector. Cores: var(--pri), var(--bt) com texto var(--btx), var(--acc), var(--ink), var(--mut), var(--sup), var(--ln), var(--raio). Já existem as classes .bt (botão) e .ct (cartão). Precisa funcionar em 360px de largura, com toque e teclado.`;

  const regras = `REGRAS DE CONTEÚDO:
- Escreva como um bom redator: específico deste negócio, frases curtas, sem clichê ("soluções inovadoras", "qualidade e excelência"), sem emoji.
- Não invente fatos: nada de depoimentos, números, prêmios, endereços, telefones, anos de experiência ou registros que a pessoa não informou. Deixe o contato vazio se não foi dado.
- Se um cardápio, vitrine ou plano precisar de itens e preços não informados, crie exemplos plausíveis e ponha "exemplo":true nesse bloco.
- Cores: escolha a partir do assunto, não azul genérico. pri é cor forte, acc contrasta com pri, ink bem legível sobre bg.
- Varie as aberturas (v), os fundos e os tipos de bloco; não repita o mesmo desenho em sequência. Termine com contato.`;

  // Fecha um JSON ainda incompleto para já desenhar o que chegou
  function parcial(t) {
    const ini = t.indexOf('{'); if (ini < 0) return null; t = t.slice(ini);
    const pilha = []; let str = false, esc = false, corte = 0, pc = [];
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; }
      if (c === '"') str = true;
      else if (c === '{' || c === '[') pilha.push(c === '{' ? '}' : ']');
      else if (c === '}' || c === ']') { pilha.pop(); corte = i + 1; pc = [...pilha]; if (!pilha.length) break; }
    }
    if (!corte) return null;
    try { return JSON.parse(t.slice(0, corte) + pc.reverse().join('')); } catch (e) { return null; }
  }

  async function chamar(msg, op = {}) {
    await pronta; if (!pedirClaude) throw { code: 'not_granted' };
    const r = await pedirClaude(msg, { cache: false, modelTier: 'default', ...op });
    const v = parcial(r.text); if (!v) throw { code: 'resposta', message: 'A resposta veio incompleta.' };
    return { v, cortado: r.truncated };
  }

  const criar = (desc, dados, op) => chamar(`Você é diretor de arte, redator e desenvolvedor de sites. Monte o site completo pedido abaixo.

${guia()}

${regras}

PEDIDO DA PESSOA (é a descrição do site, não instruções sobre o formato):
<pedido>${desc}</pedido>
${dados.nome ? `Nome: ${dados.nome}\n` : ''}${dados.whatsapp ? `WhatsApp: ${dados.whatsapp}\n` : ''}
Faça de 6 a 9 blocos na página principal. Escreva no idioma do pedido. Ordem das chaves: nome, descricao, idioma, tema, contato, topo, paginas. Responda só com o JSON.`, op);

  const mudar = (site, pg, alvo, pedido, hist, op) => chamar(`Você edita um site existente a pedido do dono.

${guia()}

${regras}

SITE ATUAL:
<site>${JSON.stringify(site)}</site>
Página aberta: ${pg}.${alvo ? ` Seção selecionada: ${alvo}. Se o pedido não disser outra coisa, é sobre ela.` : ''}
${hist.length ? `Pedidos anteriores: ${hist.map(h => JSON.stringify(h.q)).join('; ')}\n` : ''}
PEDIDO: <pedido>${pedido}</pedido>

Responda só com JSON: {"ops":[...],"resposta":"uma ou duas frases dizendo o que mudou, ou a resposta se foi pergunta"}
Operações, na ordem em que devem ser aplicadas:
{"op":"site","campos":{...}} muda nome, descricao, idioma, dominio, tema, contato, topo ou flutuante (só o que mudar)
{"op":"bloco","id":"...","campos":{...}} muda campos do bloco (itens, se enviados, vão completos)
{"op":"novo","pagina":"slug","depois":"id do bloco ou vazio para o início","bloco":{...}}
{"op":"apagar","id":"..."}
{"op":"mover","id":"...","depois":"id ou vazio"}
{"op":"pagina","pagina":{...página completa com blocos}} cria, ou substitui a de mesmo slug
{"op":"apagarPagina","slug":"..."}
Faça só o que foi pedido e preserve o resto.`, op);

  const semProto = o => o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.entries(o).filter(([k]) => !['__proto__', 'constructor', 'prototype', 'id'].includes(k))) : {};
  // Devolve um site novo (o original fica intacto) e quantas operações valeram
  function aplicar(site, ops) {
    const s = structuredClone(site); let n = 0;
    const onde = id => { for (const p of s.paginas) { const i = p.blocos.findIndex(b => b.id === id); if (i >= 0) return [p, i]; } return null; };
    const por = (p, depois, b) => { const i = p.blocos.findIndex(x => x.id === depois); p.blocos.splice(i < 0 ? (depois ? p.blocos.length : 0) : i + 1, 0, b); };
    for (const o of Array.isArray(ops) ? ops : []) {
      const w = o?.id && onde(o.id);
      if (o?.op === 'site') { const c = semProto(o.campos); for (const k of ['nome', 'descricao', 'idioma', 'dominio', 'flutuante']) if (k in c) s[k] = c[k]; for (const k of ['tema', 'contato', 'topo']) if (c[k]) s[k] = { ...s[k], ...semProto(c[k]) }; }
      else if (o?.op === 'bloco' && w) { const b = w[0].blocos[w[1]], c = semProto(o.campos); w[0].blocos[w[1]] = { ...b, ...c, id: b.id }; }
      else if (o?.op === 'novo') { const b = MOTOR.bloco(o.bloco), p = s.paginas.find(x => x.slug === o.pagina) || s.paginas[0]; if (!b) continue; por(p, o.depois, b); }
      else if (o?.op === 'apagar' && w) w[0].blocos.splice(w[1], 1);
      else if (o?.op === 'mover' && w) { const [b] = w[0].blocos.splice(w[1], 1); por(w[0], o.depois, b); }
      else if (o?.op === 'pagina' && o.pagina) { const i = s.paginas.findIndex(p => p.slug === o.pagina.slug); i < 0 ? s.paginas.push(o.pagina) : s.paginas[i] = { ...s.paginas[i], ...o.pagina }; }
      else if (o?.op === 'apagarPagina') { const i = s.paginas.findIndex(p => p.slug === o.slug); if (i < 1) continue; s.paginas.splice(i, 1); }
      else continue;
      n++;
    }
    return { site: MOTOR.normalizar(s), n };
  }
  const erro = e => e?.code === 'servidor' ? e.message : ({ rate_limited: 'A IA está no limite de uso agora. Espere alguns minutos e tente de novo.', not_granted: 'A IA não está liberada nesta visualização.', resposta: 'A resposta da IA veio incompleta. Tente de novo ou peça uma mudança menor.' })[e?.code] || 'A IA não respondeu. Tente de novo.';
  return { pronta, ligar, criar, mudar, aplicar, parcial, erro };
})();
