// Ligação com o servidor próprio (Netlify). Dentro do Claude ou em hospedagem comum, fica desligada.
const SERVIDOR = (() => {
  const CHAVE = 'criador-senha'; let senha = ''; try { senha = localStorage.getItem(CHAVE) || ''; } catch (e) { }
  const st = { existe: false, configurado: false, dentro: false, ia: false, publicar: false };
  const MSG = { senha: 'Senha incorreta.', configurar: 'Falta definir a variável SENHA na Netlify, com 12 caracteres ou mais.', token: 'O token da Netlify falta, venceu ou não tem permissão. Confira a variável PUBLICAR_TOKEN.', chave: 'A IA ainda não está ativa. Publique a ferramenta uma vez na Netlify e confira os créditos da conta.', limite: 'Muitos pedidos seguidos, ou créditos no limite. Espere um minuto e tente de novo.', nome: 'Não consegui um endereço livre para este site. Mude o nome e tente de novo.', sumiu: 'O site não existe mais na sua conta da Netlify.', ia: 'A IA não respondeu. Tente de novo.', netlify: 'A Netlify recusou o envio. Tente de novo em alguns minutos.' };
  const falha = c => ({ codigo: c, mensagem: MSG[c] || 'O servidor falhou. Tente de novo.' });
  async function api(caminho, op = {}) {
    let r; try { r = await fetch('/api/' + caminho, { ...op, headers: { 'x-senha': encodeURIComponent(senha), ...op.headers } }); } catch (e) { if (e?.name === 'AbortError') throw e; throw { codigo: 'rede', mensagem: 'Sem conexão com o servidor.' }; }
    if (r.ok) return r; let c = r.status === 429 ? 'limite' : 'servidor'; try { c = (await r.json()).erro || c; } catch (e) { } if (c === 'senha') st.dentro = st.ia = st.publicar = false; throw falha(c);
  }
  async function entrar(s) { senha = s; const e = await (await api('estado')).json(); Object.assign(st, { dentro: true, ia: !!e.ia, publicar: !!e.publicar }); try { localStorage.setItem(CHAVE, s); } catch (x) { } if (st.ia) IA.ligar(pedirIA); return st; }
  const sair = () => { senha = ''; Object.assign(st, { dentro: false, ia: false, publicar: false }); try { localStorage.removeItem(CHAVE); } catch (e) { } IA.ligar(null); };
  const pronto = (async () => {
    if (window.claude || !/^https?:/.test(location.protocol)) return st;
    try { const r = await fetch('/api/estado'); const e = r.ok && /json/.test(r.headers.get('content-type')) && await r.json(); if (e?.criador !== 1) return st; st.existe = true; st.configurado = e.senhaDefinida; if (senha && st.configurado) await entrar(senha); } catch (e) { }
    return st;
  })();
  // Mesmo contrato do pedido feito dentro do Claude: texto acumulado em onText, {text, truncated} no fim
  async function pedirIA(pedido, { onText, signal } = {}) {
    let r; try { r = await api('ia', { method: 'POST', signal, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pedido }) }); } catch (e) { throw e.codigo ? { code: e.codigo === 'limite' ? 'rate_limited' : 'servidor', message: e.mensagem } : e; }
    const le = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', fim = '';
    for (; ;) {
      const { done, value } = await le.read(); buf += done ? dec.decode() + '\n' : dec.decode(value, { stream: true });
      const linhas = buf.split('\n'); buf = linhas.pop();
      for (const l of linhas) {
        if (!l.startsWith('data:')) continue; const e = JSON.parse(l.slice(5));
        if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') { text += e.delta.text; onText?.({ text, delta: e.delta.text }); }
        else if (e.type === 'message_delta') fim = e.delta.stop_reason || fim;
        else if (e.type === 'error') throw { code: ['overloaded_error', 'rate_limit_error'].includes(e.error?.type) ? 'rate_limited' : 'ia' };
      }
      if (done) break;
    }
    if (fim === 'refusal') throw { code: 'servidor', message: 'A IA não pôde atender a este pedido. Escreva de outro jeito.' };
    return { text, truncated: fim !== 'end_turn' && fim !== 'stop_sequence' };
  }
  // Cria o endereço na primeira vez, envia o ZIP e espera ficar no ar
  async function publicar(rede, nome, montarZip, passo) {
    const novo = async () => { passo('Reservando o endereço'); return (await api('site', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nome }) })).json(); };
    const enviar = async s => { passo('Enviando os arquivos'); return (await api('publicar?site=' + s.id, { method: 'POST', headers: { 'content-type': 'application/zip' }, body: montarZip(s.url) })).json(); };
    let s = rede || await novo(), d; passo('', s);
    try { d = await enviar(s); } catch (e) { if (e.codigo !== 'sumiu' || !rede) throw e; s = await novo(); passo('', s); d = await enviar(s); }
    for (let i = 0; i < 40; i++) {
      passo('Colocando no ar'); await new Promise(ok => setTimeout(ok, 2000)); const e = await (await api('publicar?envio=' + d.envio)).json();
      if (e.estado === 'ready') return { id: s.id, url: e.url || s.url, em: Date.now() }; if (e.estado === 'error') throw falha('netlify');
    }
    throw { codigo: 'demora', mensagem: 'O envio foi feito, mas a Netlify está demorando. Abra o endereço em alguns minutos.' };
  }
  return { st, pronto, entrar, sair, publicar };
})();
