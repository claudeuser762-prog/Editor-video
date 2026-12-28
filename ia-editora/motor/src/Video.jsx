import React from 'react';
import {AbsoluteFill, Easing, Sequence, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONTES, Fundo, cabe, larguraTexto, lim, mapa, useCamera, useQuadro, vaivem} from './base.jsx';
import {CENAS} from './cenas.jsx';

const Cena = ({c}) => {
  const f = useCurrentFrame() - c.antes;
  const {palco: P, u, w, h} = useQuadro();
  const cam = useCamera(c, f);
  const Tipo = CENAS[c.tipo] || CENAS.impacto;
  return (
    <AbsoluteFill>
      <Fundo cena={c} cam={cam} />
      <AbsoluteFill style={{perspective: 1500 * u, perspectiveOrigin: `50% ${((P.y + P.h / 2) / h) * 100}%`}}>
        <div style={{position: 'absolute', left: P.x, top: P.y, width: P.w, height: P.h, transformStyle: 'preserve-3d',
          transform: `translate(${cam.x * u}px, ${cam.y * u}px) scale(${cam.s}) rotateX(${cam.rx}deg) rotateY(${cam.ry}deg) rotateZ(${cam.rz}deg)`}}>
          <Tipo c={c} f={f} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Entrada (dir=1) e saída (dir=0) de cada transição, com p de 0 a 1.
const estiloTransicao = (tipo, p, entra, lado) => {
  const e = vaivem(p);
  switch (tipo) {
    case 'chicote': return {transform: `translateX(${lado * (entra ? 100 * (1 - e) : -100 * e)}%)`, borra: Math.sin(Math.PI * p) * 70, eixo: 'x'};
    case 'queda': return {transform: `translateY(${lado * (entra ? 100 * (1 - e) : -100 * e)}%)`, borra: Math.sin(Math.PI * p) * 70, eixo: 'y'};
    case 'atravessar': return entra
      ? {transform: `scale(${0.35 + 0.65 * Easing.out(Easing.cubic)(p)})`, opacity: lim((p - 0.35) * 3.5)}
      : {transform: `scale(${1 + 3.2 * Easing.in(Easing.cubic)(p)})`, borra: 16 * p, eixo: 'xy'};
    case 'iris': return entra ? {clipPath: `circle(${e * 78}% at 50% 40%)`} : {transform: `scale(${1 + 0.12 * e})`};
    case 'persiana': return entra
      ? {WebkitMaskImage: `linear-gradient(${lado > 0 ? 90 : 270}deg, #000 ${e * 100}%, transparent ${e * 100}%)`, WebkitMaskSize: `${100 / 7}% 100%`}
      : {};
    case 'varrer': return entra ? {clipPath: lado > 0 ? `polygon(0 0, ${e * 130}% 0, ${e * 130 - 30}% 100%, 0 100%)` : `polygon(${100 - e * 130}% 0, 100% 0, 100% 100%, ${130 - e * 130}% 100%)`} : {transform: `translateX(${lado * 9 * e}%)`};
    case 'glitch': return entra ? {opacity: p > 0.5 ? 1 : 0} : {};
    default: return {};
  }
};

const Transicao = ({c, prox, children}) => {
  const f = useCurrentFrame();
  const durTotal = c.antes + c.dur + c.depois;
  let s = {}, id = `b${c.ini}`;
  if (c.antes && f < c.antes * 2) s = estiloTransicao(c.transicao, lim((f + 1) / (c.antes * 2)), true, c.lado);
  else if (c.depois && f >= durTotal - c.depois * 2) s = estiloTransicao(prox.transicao, lim((f - (durTotal - c.depois * 2) + 1) / (c.depois * 2)), false, prox.lado);
  const {borra, eixo, ...style} = s;
  const b = borra > 0.5 ? (eixo === 'x' ? `${borra} 0` : eixo === 'y' ? `0 ${borra}` : borra) : null;
  return (
    <AbsoluteFill style={{...style, filter: b !== null ? `url(#${id})` : undefined}}>
      {b !== null && <svg width="0" height="0" style={{position: 'absolute'}}><filter id={id} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={b} /></filter></svg>}
      {children}
    </AbsoluteFill>
  );
};

// Barra de cor, clarão e falha de sinal ficam por cima das duas cenas.
const Efeito = ({c}) => {
  const f = useCurrentFrame();
  const n = c.antes * 2 || 8, p = lim((f + 1) / n);
  const {width: w, height: h} = useVideoConfig();
  if (c.transicao === 'varrer') {
    const e = vaivem(p) * 130, L = c.lado > 0;
    return <AbsoluteFill>{[[0, c.cores.ac], [7, c.cores.fg]].map(([d, cor], i) => {
      const x = L ? e - d : 100 - e + d, k = 8;
      return <div key={i} style={{position: 'absolute', inset: 0, background: cor, clipPath: `polygon(${x}% 0, ${x + k}% 0, ${x + k - 30 * (L ? 1 : -1)}% 100%, ${x - 30 * (L ? 1 : -1)}% 100%)`}} />;
    })}</AbsoluteFill>;
  }
  if (c.transicao === 'clarao') return <AbsoluteFill style={{background: c.cores.clara, opacity: 0.85 * (1 - p) ** 2}} />;
  if (c.transicao === 'glitch') return (
    <AbsoluteFill>{Array.from({length: 9}, (_, i) => {
      const s = `${c.ini}${Math.floor(f / 2)}${i}`;
      return <div key={i} style={{position: 'absolute', left: (random(s + 'x') - 0.3) * w * 0.8, top: random(s + 'y') * h, width: w * (0.2 + random(s + 'w') * 0.8), height: h * (0.008 + random(s + 'h') * 0.05),
        background: [c.cores.ac, c.cores.fg, c.cores.bg][i % 3], mixBlendMode: i % 2 ? 'difference' : 'normal'}} />;
    })}</AbsoluteFill>);
  return null;
};

const Legenda = ({grupos, estilo}) => {
  const f = useCurrentFrame();
  const {w, h, u, emPe} = useQuadro();
  const g = grupos.find((x) => f >= x.ini && f < x.fim);
  if (!g || g.oculta) return null;
  const txt = g.p.map((x) => x.t.toUpperCase());
  const px = cabe(txt.join('  '), estilo.fonte, w * (emPe ? 0.78 : 0.6), (emPe ? 92 : 62) * u);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: h * (emPe ? 0.705 : 0.85), textAlign: 'center', fontFamily: FONTES[estilo.fonte], fontSize: px, lineHeight: 1.25, whiteSpace: 'nowrap'}}>
      {g.p.map((x, i) => {
        const on = f >= x.ini && f < (g.p[i + 1]?.ini ?? 1e9);
        const k = mapa(f, [x.ini, x.ini + 4], [0, 1]);
        return (
          <span key={i} style={{display: 'inline-block', position: 'relative', margin: '0 0.13em', padding: '0 0.1em', transform: on ? `scale(${1.12 - 0.05 * k})` : 'none'}}>
            {on && <span style={{position: 'absolute', inset: '0.05em -0.05em', background: estilo.destaque, borderRadius: '0.12em', transform: `rotate(-1.5deg) scaleX(${0.6 + 0.4 * k})`}} />}
            <span style={{position: 'relative', color: on ? estilo.sobreDestaque : '#fff', WebkitTextStroke: on ? '0' : `${0.17 * px}px #0c0c0c`, paintOrder: 'stroke fill'}}>{txt[i]}</span>
          </span>
        );
      })}
    </div>
  );
};

// O grão entra no ffmpeg, na finalização.
const Vinheta = () => {
  return (
    <>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, transparent 55%, rgba(0,0,0,.3))'}} />
    </>
  );
};
export const Video = ({cenas, legendas, estilo}) => (
  <AbsoluteFill style={{background: '#000'}}>
    {cenas.map((c, i) => (
      <Sequence key={i} from={c.ini - c.antes} durationInFrames={c.antes + c.dur + c.depois}>
        <Transicao c={c} prox={cenas[i + 1]}><Cena c={c} /></Transicao>
      </Sequence>
    ))}
    {cenas.slice(1).map((c, i) => (
      <Sequence key={i} from={c.ini - c.antes} durationInFrames={c.antes * 2 || 8}><Efeito c={c} /></Sequence>
    ))}
    <Vinheta />
    {estilo.legendas !== false && <Legenda grupos={legendas} estilo={estilo} />}
  </AbsoluteFill>
);
