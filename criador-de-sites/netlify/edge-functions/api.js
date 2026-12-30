// Servidor do Criador de sites. Guarda os segredos: o navegador nunca recebe o token nem a chave da IA.
// Variáveis: SENHA (12+ caracteres), PUBLICAR_TOKEN (token pessoal da Netlify), MODELO_IA (opcional).
// IA: com a sua ANTHROPIC_API_KEY, cobra na sua conta da Anthropic. Sem ela, a Netlify oferece a IA pelo AI Gateway,
// mas gasta os mesmos créditos que mantêm os sites no ar; por isso só liga com USAR_IA=sim.
import Anthropic from '@anthropic-ai/sdk';

const env = n => Netlify.env.get(n) || '';
const temIA = () => !!env('ANTHROPIC_API_KEY') && (!env('ANTHROPIC_BASE_URL') || env('USAR_IA').toLowerCase() === 'sim');
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const erro = (codigo, status) => json({ erro: codigo }, status);
const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
async function senhaCerta(req) {
  const [a, b] = await Promise.all([sha(decodeURIComponent(req.headers.get('x-senha') || '')), sha(env('SENHA'))]);
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0;
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/, HEX = /^[0-9a-f]{24}$/;
const netlify = (caminho, op = {}) => fetch('https://api.netlify.com/api/v1' + caminho, { ...op, headers: { authorization: 'Bearer ' + env('PUBLICAR_TOKEN'), ...op.headers } });
const falhaNetlify = r => erro(r.status === 401 || r.status === 403 ? 'token' : r.status === 404 ? 'sumiu' : r.status === 429 ? 'limite' : 'netlify', r.status === 404 ? 404 : r.status === 429 ? 429 : 502);

async function criarSite(req) {
  const { nome } = await req.json(), base = String(nome || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40).replace(/^-+|-+$/g, '') || 'site';
  for (let i = 0; i < 4; i++) { // nome ocupado: tenta com um final aleatório
    const r = await netlify('/sites', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: i ? `${base}-${crypto.randomUUID().slice(0, 5)}` : base }) });
    if (r.ok) { const s = await r.json(); return json({ id: s.id, url: s.ssl_url || s.url }); }
    await r.body?.cancel(); if (r.status !== 422) return falhaNetlify(r);
  }
  return erro('nome', 409);
}
async function enviar(req, id, proprio) {
  if (!UUID.test(id) || id === proprio) return erro('pedido', 400); // nunca sobrescreve a própria ferramenta
  const r = await netlify(`/sites/${id}/deploys`, { method: 'POST', headers: { 'content-type': 'application/zip' }, body: await req.arrayBuffer() });
  if (!r.ok) return falhaNetlify(r);
  const d = await r.json(); return json({ envio: d.id, url: d.ssl_url || d.url });
}
async function situacao(id) {
  if (!HEX.test(id)) return erro('pedido', 400);
  const r = await netlify('/deploys/' + id); if (!r.ok) return falhaNetlify(r);
  const d = await r.json(); return json({ estado: d.state, url: d.ssl_url || d.url });
}
async function ia(req) {
  const { pedido } = await req.json(); if (typeof pedido !== 'string' || !pedido || pedido.length > 400000) return erro('pedido', 400);
  const cliente = new Anthropic({ apiKey: env('ANTHROPIC_API_KEY'), baseURL: env('ANTHROPIC_BASE_URL') || undefined, maxRetries: 1 });
  const op = { model: env('MODELO_IA') || 'claude-opus-5-6', max_tokens: 64000, output_config: { effort: 'medium' }, messages: [{ role: 'user', content: pedido }], stream: true };
  // O AI Gateway não repassa cabeçalhos beta: o modelo reserva só vale com a sua própria chave.
  const direto = !env('ANTHROPIC_BASE_URL');
  const chamada = direto ? cliente.beta.messages.create({ ...op, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }) : cliente.messages.create(op);
  try { // repassa o fluxo sem interpretar: o limite de processamento da função é de 50 ms
    const r = await chamada.asResponse(); return new Response(r.body, { headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-store' } });
  } catch (e) {
    console.error('IA', e?.status, e?.message);
    if (e instanceof Anthropic.RateLimitError) return erro('limite', 429);
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return erro('chave', 502);
    return erro('ia', 502);
  }
}

export default async (req, context) => {
  const u = new URL(req.url), rota = req.method + ' ' + u.pathname.replace(/\/$/, '');
  if (rota === 'GET /api/estado' && !req.headers.has('x-senha')) return json({ criador: 1, senhaDefinida: env('SENHA').length >= 12 });
  if (env('SENHA').length < 12) return erro('configurar', 503);
  try {
    if (!await senhaCerta(req)) return erro('senha', 401);
    if (rota === 'GET /api/estado') return json({ criador: 1, ok: true, ia: temIA(), publicar: !!env('PUBLICAR_TOKEN') });
    if (rota === 'POST /api/ia') return temIA() ? await ia(req) : erro('chave', 503);
    if (!env('PUBLICAR_TOKEN')) return erro('token', 503);
    if (rota === 'POST /api/site') return await criarSite(req);
    if (rota === 'POST /api/publicar') return await enviar(req, u.searchParams.get('site') || '', context?.site?.id);
    if (rota === 'GET /api/publicar') return await situacao(u.searchParams.get('envio') || '');
    return erro('pedido', 404);
  } catch (e) { console.error(e?.message); return erro(e instanceof SyntaxError || e instanceof URIError ? 'pedido' : 'servidor', e instanceof SyntaxError || e instanceof URIError ? 400 : 500); }
};
export const config = { path: '/api/*', rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
