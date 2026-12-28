// Página que o gravador do Android abre fora da tela: desenha um quadro exato por vez.
import React, {useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {Thumbnail} from '@remotion/player';
import {useCurrentFrame} from 'remotion';
import {Video} from '../../motor/src/Video.jsx';

const pasta = location.hash.slice(1), blobs = {}, pend = new Set();
const Filme = ({src, style}) => {
  const f = useCurrentFrame(), r = useRef();
  useEffect(() => {
    const v = r.current; if (!v) return;
    const vai = () => { const t = (f / 30) % Math.max(0.1, v.duration - 0.05); if (Math.abs(v.currentTime - t) < 0.005 && v.readyState > 1) return; const p = new Promise((ok) => { v.addEventListener('seeked', ok, {once: true}); setTimeout(ok, 1500); }); pend.add(p); p.then(() => pend.delete(p)); v.currentTime = t; };
    if (v.readyState > 0) vai(); else { const p = new Promise((ok) => { v.addEventListener('loadeddata', () => { vai(); ok(); }, {once: true}); setTimeout(ok, 4000); }); pend.add(p); p.then(() => pend.delete(p)); }
  }, [f]);
  return <video ref={r} src={blobs[src]} muted playsInline preload="auto" style={style} />;
};
globalThis.NEXUS = {Filme, arquivo: (n) => `/d/${pasta}/midia/${n}`};

const rq = () => new Promise((ok) => requestAnimationFrame(ok));
let raiz, L;
const Pagina = ({n}) => <Thumbnail component={Video} inputProps={{cenas: L.cenas, legendas: L.legendas, estilo: L.estilo}} compositionWidth={L.largura} compositionHeight={L.altura} fps={L.fps} durationInFrames={L.total} frameToDisplay={n} style={{width: innerWidth, height: (innerWidth * L.altura) / L.largura}} />;
const marca = document.getElementById('marca');
for (let i = 0; i < 16; i++) marca.appendChild(document.createElement('i'));
// A faixa tem 32 pixels reais em qualquer densidade de tela.
const mede = () => { const f = 32 / devicePixelRatio + 'px'; marca.style.height = f; document.getElementById('raiz').style.bottom = f; };
mede(); addEventListener('resize', mede);
let vez = 0;

// A faixa de baixo mostra o número do quadro em preto e branco: o gravador só aceita o quadro certo.
globalThis.quadro = async (n) => {
  flushSync(() => raiz.render(<Pagina n={n} />));
  if (pend.size) await Promise.all(pend);
  for (const im of document.images) if (!im.complete) await im.decode().catch(() => {});
  const v = n + 1; for (let i = 0; i < 16; i++) marca.children[i].style.background = (i === 15 ? !((v.toString(2).split('1').length - 1) % 2) : (v >> i) & 1) ? '#fff' : '#000';
  marca.style.borderTop = `${1 / devicePixelRatio}px solid ${vez++ % 2 ? '#000' : '#222'}`; // força um redesenho até quando o quadro é repetido
};
(async () => {
  try {
    L = await (await fetch(`/d/${pasta}/linha.json`)).json();
    for (const c of L.cenas) if (c.midia?.video) { const u = NEXUS.arquivo(c.midia.arquivo); blobs[u] ||= URL.createObjectURL(await (await fetch(u)).blob()); }
    const fs = await Promise.all(['400 40px Anton', '400 40px "Archivo Black"'].map((f) => document.fonts.load(f))); if (fs.some((x) => !x.length)) throw Error('fonte ausente');
    raiz = createRoot(document.getElementById('raiz')); raiz.render(<Pagina n={0} />);
    for (let i = 0; i < 300 && !document.querySelector('#raiz [style*="background"]'); i++) await rq();
    await rq(); globalThis.Gravador ? Gravador.pronto() : (document.title = 'pronto');
  } catch (e) { globalThis.Gravador ? Gravador.erro(String(e.message || e)) : console.error(e); }
})();
addEventListener('error', (e) => globalThis.Gravador?.erro(e.message));
