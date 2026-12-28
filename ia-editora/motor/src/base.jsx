import React from 'react';
import {Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mapa = (f, de, para, easing = Easing.out(Easing.cubic)) =>
  interpolate(f, de, para, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const sai = Easing.bezier(0.16, 1, 0.3, 1);
export const vaivem = Easing.bezier(0.76, 0, 0.24, 1);

export const FONTES = {anton: 'Anton', archivo: '"Archivo Black"', inter: 'Inter'};

// Medidas do quadro. A área útil deixa livres a legenda e os botões do Shorts.
export const useQuadro = () => {
  const {width: w, height: h, fps} = useVideoConfig();
  const emPe = h > w;
  const u = Math.min(w, h) / 1080;
  const palco = emPe
    ? {x: w * 0.1, y: h * 0.11, w: w * 0.8, h: h * 0.54}
    : {x: w * 0.1, y: h * 0.09, w: w * 0.8, h: h * 0.67};
  return {w, h, u, fps, emPe, palco};
};

export const mola = (f, fps, atraso = 0, cfg = {}) =>
  spring({frame: f - atraso, fps, config: {damping: 13, stiffness: 150, mass: 0.8, ...cfg}});

let ctx;
export const larguraTexto = (t, fonte, px = 100, peso = 400) => {
  ctx ||= document.createElement('canvas').getContext('2d');
  ctx.font = `${peso} ${px}px ${FONTES[fonte]}`;
  return ctx.measureText(t).width;
};
// Maior corpo em que o texto cabe na largura: nada estoura o quadro.
export const cabe = (t, fonte, larg, max, peso = 400) =>
  Math.min(max, (larg / Math.max(1, larguraTexto(t, fonte, 100, peso))) * 100 * 0.97);

export const quebra = (palavras, fonte, larg, alt, max, entre = 1.02) => {
  let melhor = {px: 0, linhas: []};
  for (let n = 1; n <= Math.min(6, palavras.length); n++) {
    const alvo = larguraTexto(palavras.join(' '), fonte) / n;
    const linhas = [[]];
    for (const p of palavras) {
      const atual = linhas[linhas.length - 1];
      const l = larguraTexto([...atual, p].join(' '), fonte);
      if (atual.length && l > alvo * 1.12 && linhas.length < n) linhas.push([p]);
      else atual.push(p);
    }
    const px = Math.min(max, alt / (linhas.length * entre),
      ...linhas.map((l) => cabe(l.join(' '), fonte, larg, 9999)));
    if (px > melhor.px) melhor = {px, linhas};
  }
  return melhor;
};

export const escurece = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${[16, 8, 0].map((s) => Math.round(((n >> s) & 255) * k)).join(',')})`;
};

export const Icone = ({nos, tam, cor, traco = 1.9, desenha = 1, style}) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth={traco}
    strokeLinecap="round" strokeLinejoin="round" style={{overflow: 'visible', display: 'block', ...style}}>
    {(nos || []).map(([Tag, {key, ...a}], i) => (
      <Tag key={i} {...a} pathLength={1} strokeDasharray={desenha >= 1 ? undefined : `${lim(desenha * 1.25 - i * 0.05)} 2`}
        opacity={desenha <= 0.01 ? 0 : 1} />
    ))}
  </svg>
);

// Ícone com volume: camadas empilhadas no eixo Z, girando com a câmera.
export const Icone3D = ({nos, tam, cor, lado, camadas = 14, prof = 5, style}) => (
  <div style={{position: 'relative', width: tam, height: tam, transformStyle: 'preserve-3d', ...style}}>
    {Array.from({length: camadas}, (_, i) => {
      const z = camadas - 1 - i;
      return (
        <div key={i} style={{position: 'absolute', inset: 0, transform: `translateZ(${-z * prof}px)`}}>
          <Icone nos={nos} tam={tam} cor={z === 0 ? cor : lado} traco={2.3} />
        </div>
      );
    })}
  </div>
);

// Texto que sobe de trás de uma máscara.
export const Sobe = ({children, p, style}) => (
  <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', padding: '0.06em 0.03em', margin: '-0.06em -0.03em', ...style}}>
    <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 115}%) rotate(${(1 - p) * 5}deg)`, transformOrigin: '0 100%'}}>{children}</span>
  </span>
);

export const CAMERAS = {
  fixa: (p) => ({s: 1 + 0.02 * p}),
  aproxima: (p) => ({s: 0.97 + 0.16 * p}),
  afasta: (p) => ({s: 1.16 - 0.17 * p}),
  lateral: (p, d) => ({x: d * (70 - 140 * p), s: 1.04, ry: d * (-5 + 10 * p)}),
  orbita: (p, d) => ({ry: d * (-17 + 34 * p), rx: 5 - 7 * p, s: 1.02}),
  mergulho: (p, d) => ({s: 0.88 + 0.24 * p, rz: d * (-4 + 6 * p), y: 40 - 60 * p}),
  grua: (p) => ({y: 90 - 150 * p, rx: 12 - 16 * p, s: 1.03}),
  mao: (p, d, f) => ({x: Math.sin(f / 11) * 9 + Math.sin(f / 5.3) * 3, y: Math.cos(f / 13) * 8, rz: Math.sin(f / 17) * 0.7, s: 1.06 + 0.04 * p}),
};

// Cada cena tem um ou mais planos: a câmera "corta" sem trocar de assunto.
export const useCamera = (cena, f) => {
  const {fps} = useVideoConfig();
  const planos = cena.planos;
  let i = 0;
  while (i + 1 < planos.length && f >= planos[i + 1].ini) i++;
  const pl = planos[i];
  const fim = planos[i + 1]?.ini ?? cena.dur;
  const p = lim((f - pl.ini) / Math.max(1, fim - pl.ini), 0, 1.15);
  const c = {x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0, ...(CAMERAS[pl.camera] || CAMERAS.fixa)(p, pl.lado || 1, f)};
  const soco = i ? 1 + 0.05 * Math.exp(-(f - pl.ini) / (fps * 0.1)) : 1;
  let tx = 0, ty = 0;
  for (const g of cena.golpes || []) {
    const d = f - g;
    if (d >= 0 && d < fps * 0.5) {
      const a = 20 * Math.exp(-d / (fps * 0.09));
      tx += a * (random(`x${g}${d}`) - 0.5) * 2; ty += a * (random(`y${g}${d}`) - 0.5) * 2;
    }
  }
  return {...c, x: c.x + tx, y: c.y + ty, s: c.s * (pl.zoom || 1) * soco};
};

export const Fundo = ({cena, cam}) => {
  const f = useCurrentFrame();
  const {w, h, u} = useQuadro();
  const {bg, fg, ac} = cena.cores;
  const k = 0.35;
  const t = `translate(${cam.x * k * u}px, ${cam.y * k * u}px) scale(${1 + (cam.s - 1) * k + 0.08}) rotate(${cam.rz * k}deg)`;
  const lado = cena.semente % 2 ? 1 : -1;
  const D = Math.max(w, h);
  return (
    <div style={{position: 'absolute', inset: 0, background: bg, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: '-10%', transform: t}}>
        {cena.semente % 4 === 0 && (
          <div style={{position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: `radial-gradient(${fg} 27%, transparent 30%)`,
            backgroundSize: `${30 * u}px ${30 * u}px`, backgroundPosition: `${f * 0.4 * u}px 0`,
            WebkitMaskImage: `linear-gradient(${lado > 0 ? 25 : 155}deg, #000 0%, transparent 48%)`}} />
        )}
        {cena.semente % 4 === 1 && (
          <svg width="100%" height="100%" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice" style={{opacity: 0.17}}>
            {Array.from({length: 11}, (_, i) => (
              <circle key={i} cx={lado * 14} cy={-6} r={(i * 7 + f * 0.05) % 77} fill="none" stroke={fg} strokeWidth={0.35} />
            ))}
          </svg>
        )}
        {cena.semente % 4 === 2 && (
          <div style={{position: 'absolute', width: D * 0.62, height: D * 0.62, borderRadius: '50%', background: ac, opacity: 0.16,
            left: lado > 0 ? '52%' : '-14%', top: '-9%', transform: `translate(${Math.sin(f / 40) * 14 * u}px, ${f * 0.35 * u}px)`}} />
        )}
        {cena.semente % 4 === 3 && (
          <div style={{position: 'absolute', left: '-60%', right: '-60%', bottom: '-20%', height: '75%', opacity: 0.22,
            transform: `perspective(${700 * u}px) rotateX(64deg)`, transformOrigin: '50% 0',
            backgroundImage: `linear-gradient(${fg} ${3 * u}px, transparent 0), linear-gradient(90deg, ${fg} ${3 * u}px, transparent 0)`,
            backgroundSize: `${110 * u}px ${110 * u}px`, backgroundPosition: `0 ${f * 1.6 * u}px`,
            WebkitMaskImage: 'linear-gradient(transparent, #000 45%)'}} />
        )}
      </div>
    </div>
  );
};
