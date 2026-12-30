// Testa o servidor sem rede: a Netlify e a Anthropic são simuladas.
import test from 'node:test'; import assert from 'node:assert/strict';
const ID = '11111111-2222-3333-4444-555555555555', DEP = 'a'.repeat(24); let env, pedidos;
globalThis.Netlify = { env: { get: k => env[k] } };
const real = { sites: 0 };
globalThis.fetch = async (u, o = {}) => {
  u = String(u); const corpo = o.body; pedidos.push({ u, o, corpo });
  if (u.endsWith('/v1/sites')) { real.sites++; return JSON.parse(corpo).name === 'ocupado' ? new Response('{}', { status: 422 }) : Response.json({ id: ID, ssl_url: 'https://x.netlify.app' }, { status: 201 }); }
  if (u.includes('/deploys/')) return Response.json({ state: 'ready', ssl_url: 'https://x.netlify.app' });
  if (u.includes('/deploys')) return u.includes(ID) ? Response.json({ id: DEP, ssl_url: 'https://x.netlify.app' }) : new Response('', { status: 404 });
  if (u.includes('/v1/messages')) return new Response('event: a\ndata: {"type":"message_stop"}\n\n', { headers: { 'content-type': 'text/event-stream' } });
  throw new Error('inesperado ' + u);
};
const { default: api } = await import('../netlify/edge-functions/api.js');
const senha = 'uma senha comprida é'; const pede = (m, c, o = {}, s = senha) => api(new Request('https://f.app/api/' + c, { method: m, ...o, headers: s == null ? {} : { 'x-senha': encodeURIComponent(s) } }), { site: { id: '99999999-2222-3333-4444-555555555555' } });
test.beforeEach(() => { env = { SENHA: senha, PUBLICAR_TOKEN: 'segredo-token', ANTHROPIC_API_KEY: 'k' }; pedidos = []; });
test('sem senha ou com senha errada nada passa', async () => { for (const s of ['errada', '', null]) for (const [m, c] of [['POST', 'ia'], ['POST', 'site'], ['GET', 'publicar?envio=' + DEP]]) assert.equal((await pede(m, c, m === 'POST' ? { body: '{}' } : {}, s)).status, 401); assert.equal(pedidos.length, 0); });
test('senha curta deixa o servidor fechado', async () => { env.SENHA = 'curta'; assert.equal((await pede('POST', 'site', { body: '{}' }, 'curta')).status, 503); });
test('cria, envia e acompanha, sem vazar o token', async () => {
  let r = await pede('POST', 'site', { body: '{"nome":"minha-loja"}' }), t = await r.text(); assert.match(t, /x\.netlify\.app/); assert.ok(!t.includes('segredo'));
  r = await pede('POST', 'publicar?site=' + ID, { body: new Uint8Array([80, 75]) }); assert.equal((await r.json()).envio, DEP); const p = pedidos.at(-1); assert.equal(p.o.headers['content-type'], 'application/zip'); assert.equal(p.corpo.byteLength, 2); assert.equal(p.o.headers.authorization, 'Bearer segredo-token');
  r = await pede('GET', 'publicar?envio=' + DEP); assert.equal((await r.json()).estado, 'ready');
});
test('nome ocupado tenta outro', async () => { const r = await pede('POST', 'site', { body: '{"nome":"ocupado"}' }); assert.equal(r.status, 200); assert.match(JSON.parse(pedidos[1].corpo).name, /^ocupado-\w{5}$/); });
test('não sobrescreve a ferramenta nem aceita caminho estranho', async () => { for (const s of ['99999999-2222-3333-4444-555555555555', '../user', '']) assert.equal((await pede('POST', 'publicar?site=' + encodeURIComponent(s), { body: 'x' })).status, 400); assert.equal((await pede('GET', 'publicar?envio=../sites')).status, 400); assert.equal(pedidos.length, 0); });
test('site apagado avisa', async () => { assert.equal((await pede('POST', 'publicar?site=00000000-2222-3333-4444-555555555555', { body: 'x' })).status, 404); });
test('IA com chave própria usa modelo reserva e repassa o fluxo', async () => { const r = await pede('POST', 'ia', { body: '{"pedido":"oi"}' }); assert.match(await r.text(), /message_stop/); const b = JSON.parse(pedidos[0].corpo); assert.equal(b.stream, true); assert.equal(b.fallbacks, 'default'); });
test('IA da Netlify só com autorização, e sem beta', async () => { env.ANTHROPIC_BASE_URL = 'https://gw.example'; assert.equal((await pede('POST', 'ia', { body: '{"pedido":"oi"}' })).status, 503); env.USAR_IA = 'sim'; assert.equal((await pede('POST', 'ia', { body: '{"pedido":"oi"}' })).status, 200); assert.ok(pedidos[0].u.startsWith('https://gw.example')); assert.equal(JSON.parse(pedidos[0].corpo).fallbacks, undefined); });
