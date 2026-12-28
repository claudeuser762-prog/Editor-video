import React from 'react';
import {Easing, Img, OffthreadVideo, random, staticFile, useCurrentFrame} from 'remotion';
import {FONTES, Icone, Icone3D, Sobe, cabe, escurece, lim, mapa, mola, quebra, sai, useQuadro, vaivem} from './base.jsx';

const maius = (t) => String(t || '').toUpperCase();
const abs = {position: 'absolute'};
const centro = {display: 'flex', alignItems: 'center', justifyContent: 'center'};

const Rotulo = ({texto, larg, max, cor, fonte, f, ini = 4, style}) => {
  const px = cabe(maius(texto), fonte, larg, max);
  const {fps} = useQuadro();
  return texto ? (
    <div style={{fontFamily: FONTES[fonte], fontSize: px, lineHeight: 1.08, color: cor, whiteSpace: 'nowrap', textAlign: 'center', ...style}}>
      {maius(texto).split(' ').map((p, i) => <React.Fragment key={i}><Sobe p={mapa(f, [ini + i * 2, ini + i * 2 + fps * 0.4], [0, 1], sai)}>{p}</Sobe>{' '}</React.Fragment>)}
    </div>
  ) : null;
};

// Palavras gigantes, cada uma no instante em que é dita.
const Impacto = ({c, f}) => {
  const {palco: P, u, fps} = useQuadro();
  const {px, linhas} = quebra(maius(c.texto).split(/\s+/), c.fonte, P.w, P.h * 0.92, 420 * u);
  let n = -1;
  return (
    <div style={{...abs, inset: 0, ...centro, flexDirection: 'column'}}>
      {linhas.map((l, i) => (
        <div key={i} style={{fontFamily: FONTES[c.fonte], fontSize: px, lineHeight: 1.02, whiteSpace: 'nowrap',
          transform: `translateX(${(i % 2 ? -1 : 1) * mapa(f, [0, c.dur], [16, -16], Easing.linear) * u}px)`}}>
          {l.map((p) => {
            n++;
            const t = c.marcas[n] ?? n * 3;
            const m = mola(f, fps, t - 2, {stiffness: 260, damping: 16});
            const forte = n === c.forte;
            return (
              <span key={n} style={{display: 'inline-block', marginRight: '0.2em', opacity: f >= t - 2 ? 1 : 0,
                color: forte ? c.cores.ac : c.cores.fg, transformOrigin: '50% 80%',
                transform: `scale(${2.1 - 1.1 * m}) rotate(${(1 - m) * (n % 2 ? 9 : -9)}deg)`,
                filter: m < 0.85 ? `blur(${(1 - m) * 9 * u}px)` : 'none'}}>{p}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Heroi = ({c, f}) => {
  const {palco: P, u, fps} = useQuadro();
  const tam = Math.min(P.w, P.h) * 0.56;
  const m = mola(f, fps, 1, {damping: 11, stiffness: 110});
  const R = tam * 0.92;
  const giro = -75 + 75 * m + Math.sin(f / 26) * 13;
  const fundoPx = cabe(maius(c.texto), c.fonte, P.w * 1.02, P.h * 0.3);
  return (
    <div style={{...abs, inset: 0, transformStyle: 'preserve-3d'}}>
      <svg style={{...abs, left: P.w / 2 - R * 1.2, top: P.h * 0.38 - R * 1.2, transform: `translateZ(${-120 * u}px) rotate(${f * 0.5}deg)`}} width={R * 2.4} height={R * 2.4} viewBox="-120 -120 240 240">
        {Array.from({length: 60}, (_, i) => {
          const a = (i / 60) * Math.PI * 2, g = mapa(f, [i * 0.25, i * 0.25 + 10], [0, 1]);
          const r0 = 84, r1 = r0 + (i % 5 ? 7 : 16) * g;
          return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke={i % 5 ? c.cores.fg : c.cores.ac} strokeWidth={2.4} strokeLinecap="round" opacity={g} />;
        })}
      </svg>
      <div style={{...abs, left: P.w / 2 - tam / 2, top: P.h * 0.38 - tam / 2 + Math.sin(f / 19) * 9 * u, transformStyle: 'preserve-3d',
        transform: `translateZ(${60 * u}px) scale(${m}) rotateY(${giro}deg) rotateX(${6 + Math.cos(f / 31) * 5}deg)`}}>
        <Icone3D nos={c.icones[0]} tam={tam} cor={c.cores.fg} lado={escurece(c.cores.ac, 0.85)} prof={5 * u} />
      </div>
      <Rotulo texto={c.texto} larg={P.w} max={fundoPx} cor={c.cores.fg} fonte={c.fonte} f={f} ini={c.marcas[0] ?? 6}
        style={{...abs, left: 0, right: 0, bottom: P.h * 0.05, transform: `translateZ(${60 * u}px)`}} />
    </div>
  );
};

const Contador = ({c, f}) => {
  const {palco: P, u, fps} = useQuadro();
  const fim = Math.max(8, c.marcas.at(-1) ?? fps * 1.2);
  const casas = (String(c.numero).split('.')[1] || '').length;
  const alvo = Math.round(Math.abs(c.numero) * 10 ** casas);
  const de = Math.round(Math.abs(c.de || 0) * 10 ** casas);
  const v = mapa(f, [Math.max(0, fim - fps * 1.3), fim], [de, alvo], Easing.bezier(0.3, 0, 0.1, 1));
  const nd = String(Math.max(alvo, de)).padStart(casas + 1, '0').length;
  const txt = [];
  for (let k = nd - 1; k >= 0; k--) {
    txt.push(k);
    if (k === casas && casas) txt.push('.');
    else if (k > casas && (k - casas) % 3 === 0 && nd - casas > 4) txt.push(',');
  }
  const molde = txt.map((x) => (typeof x === 'number' ? '0' : x)).join('');
  const suf = c.unidade && c.unidade.length <= 2 ? c.unidade : '';
  const pre = c.prefixo || (c.numero < 0 ? '-' : '');
  const px = cabe(pre + molde + suf, c.fonte, P.w, P.h * 0.52);
  const cheio = f >= fim;
  const bate = 1 + 0.12 * Math.exp(-Math.max(0, f - fim) / 4) * (cheio ? 1 : 0);
  const n = 48, prog = v / Math.max(1, alvo, de);
  return (
    <div style={{...abs, inset: 0, ...centro, flexDirection: 'column', gap: 26 * u}}>
      {c.icones[0] && <Icone nos={c.icones[0]} tam={P.h * 0.19} cor={c.cores.ac} traco={2.2} desenha={mapa(f, [2, fps * 0.8], [0, 1])} />}
      <div style={{fontFamily: FONTES[c.fonte], fontSize: px, lineHeight: 1.1, color: c.cores.fg, display: 'flex', transform: `scale(${bate})`}}>
        {pre && <span>{pre}</span>}
        {txt.map((k, i) => {
          if (typeof k === 'string') return <span key={i} style={{opacity: k === ',' && v < 10 ** txt[i - 1] ? 0.15 : 1}}>{k}</span>;
          const base = 10 ** k;
          const pos = k === 0 ? v % 10 : (Math.floor(v / base) % 10) + Math.max(0, ((v / (base / 10)) % 10) - 9);
          return (
            <span key={i} style={{height: '1.1em', overflow: 'hidden', display: 'inline-block', opacity: k > casas && v < base ? 0.15 : 1}}>
              <span style={{display: 'block', transform: `translateY(${-pos * 1.1}em)`}}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, j) => <span key={j} style={{display: 'block', height: '1.1em'}}>{d}</span>)}
              </span>
            </span>
          );
        })}
        {suf && <span style={{color: c.cores.ac}}>{suf}</span>}
      </div>
      <div style={{display: 'flex', gap: 6 * u, height: 34 * u, alignItems: 'flex-end'}}>
        {Array.from({length: n}, (_, i) => {
          const on = i / n < prog;
          return <div key={i} style={{width: P.w / n - 6 * u, height: `${(on ? 100 : 35) - (i % 4 ? 25 : 0)}%`, background: on ? c.cores.ac : c.cores.fg, opacity: on ? 1 : 0.3}} />;
        })}
      </div>
      <Rotulo texto={suf ? c.texto : c.unidade || c.texto} larg={P.w} max={104 * u} cor={c.cores.fg} fonte={c.fonte} f={f} ini={8} />
    </div>
  );
};

const Comparacao = ({c, f}) => {
  const {w, h, palco: P, u, fps, emPe} = useQuadro();
  const t2 = Math.min(c.marcas[1] ?? c.dur * 0.45, c.dur - fps * 0.7);
  const e = mapa(f, [t2 - 4, t2 + fps * 0.45], [0, 1], vaivem);
  const [a, b] = c.itens;
  const Lado = ({i, x, y, cor, ini, txt}) => {
    const m = mola(f, fps, ini);
    const tam = Math.min(P.w, P.h) * (emPe ? 0.32 : 0.44);
    return (
      <div style={{...abs, left: x, top: y, transform: 'translate(-50%,-50%)', ...centro, flexDirection: 'column', gap: 22 * u}}>
        <div style={{transform: `scale(${m}) rotate(${(1 - m) * -40 + Math.sin(f / 22 + i) * 4}deg)`}}>
          <Icone nos={c.icones[i]} tam={tam} cor={cor} traco={2.1} desenha={mapa(f, [ini, ini + fps * 0.7], [0, 1])} />
        </div>
        <Rotulo texto={txt} larg={emPe ? w * 0.8 : w * 0.38} max={118 * u} cor={cor} fonte={c.fonte} f={f} ini={ini + 3} />
      </div>
    );
  };
  // O lado B invade o quadro por uma diagonal; o lado A cede espaço.
  const clip = emPe
    ? `polygon(0 ${100 - 61 * e}%, 100% ${100 - 69 * e}%, 100% 101%, 0 101%)`
    : `polygon(${100 - 46 * e}% 0, 101% 0, 101% 100%, ${100 - 54 * e}% 100%)`;
  const meio = P.y + P.h / 2;
  return (
    <div style={{...abs, left: -P.x, top: -P.y, width: w, height: h}}>
      <Lado i={0} txt={a} cor={c.cores.fg} ini={2} x={emPe ? w / 2 : w * (0.5 - 0.25 * e)} y={emPe ? meio - h * (0.19 * e) : meio} />
      <div style={{...abs, inset: '-14%', clipPath: clip, background: c.cores.ac}} />
      <div style={{...abs, inset: 0, opacity: e > 0.15 ? 1 : 0}}>
        <Lado i={1} txt={b} cor={c.cores.sobreAc} ini={t2 + 3} x={emPe ? w / 2 : w * 0.75} y={emPe ? h * (0.515 + 0.4 * (1 - e)) : meio} />
      </div>
    </div>
  );
};

// Cartões num corredor em 3D; a câmera anda até o item citado.
const Lista = ({c, f}) => {
  const {palco: P, u, fps, emPe} = useQuadro();
  const n = c.itens.length;
  const t = c.itens.map((_, i) => c.marcas[i] ?? (c.dur * (i + 0.15)) / n);
  let pos = 0;
  for (let i = 1; i < n; i++) pos += mapa(f, [t[i] - 6, t[i] + fps * 0.3], [0, 1], vaivem);
  const cw = P.w * (emPe ? 0.84 : 0.5), ch = P.h * (emPe ? 0.62 : 0.8);
  return (
    <div style={{...abs, inset: 0, perspective: 1500 * u, transformStyle: 'preserve-3d'}}>
      {c.itens.map((it, i) => {
        const d = i - pos;
        const m = mola(f, fps, i * 3);
        const ativo = 1 - lim(Math.abs(d));
        if (d < -1.6) return null;
        return (
          <div key={i} style={{...abs, left: P.w / 2 - cw / 2, top: P.h / 2 - ch / 2, width: cw, height: ch, borderRadius: 34 * u,
            background: i % 2 ? c.cores.fg : c.cores.ac, color: i % 2 ? c.cores.bg : c.cores.sobreAc, zIndex: 50 - i,
            boxShadow: `0 ${40 * u}px ${70 * u}px rgba(0,0,0,.28)`, ...centro, flexDirection: 'column', gap: 24 * u,
            opacity: d < -0.05 ? lim(1.5 + d * 1.6) : 1,
            transform: `translate3d(${(d < 0 ? d * 1150 : d * (emPe ? 70 : 330)) * u}px, ${(d > 0 ? -d * 95 : 0) * u + (1 - m) * 500 * u}px, ${-Math.max(0, d) * 330 * u}px) rotateY(${d < 0 ? d * -35 : -d * 9}deg) rotateZ(${d < 0 ? d * 14 : (i % 2 ? 1 : -1) * 2.2}deg)`}}>
            <div style={{...abs, top: 26 * u, left: 36 * u, fontFamily: FONTES[c.fonte], fontSize: 62 * u}}>{i + 1}</div>
            <Icone nos={c.icones[i]} tam={ch * 0.42} cor="currentColor" traco={2} desenha={0.15 + mapa(f, [t[i] - 3, t[i] + fps * 0.6], [0, 0.85]) * (ativo > 0.05 || d < 0 ? 1 : 0.3)} />
            <div style={{fontFamily: FONTES[c.fonte], fontSize: cabe(maius(it), c.fonte, cw * 0.86, 104 * u), whiteSpace: 'nowrap'}}>{maius(it)}</div>
          </div>
        );
      })}
    </div>
  );
};

const Grafico = ({c, f}) => {
  const {palco: P, u, fps} = useQuadro();
  const vs = c.valores, max = Math.max(...vs.map((v) => v.v), 1e-9), n = vs.length;
  const topo = P.h * 0.27, H = P.h * 0.57, lb = P.w / n;
  return (
    <div style={{...abs, inset: 0}}>
      <Rotulo texto={c.texto} larg={P.w} max={92 * u} cor={c.cores.fg} fonte={c.fonte} f={f} ini={2} style={{textAlign: 'left'}} />
      {vs.map((v, i) => {
        const ini = c.marcas[i] ?? 6 + i * fps * 0.32;
        const g = mola(f, fps, ini, {damping: 12, stiffness: 95});
        const alt = Math.max(0.015, v.v / max) * H * g;
        const des = i === c.forte;
        const lw = lb * 0.66, prof = 24 * u, cor = des ? c.cores.ac : c.cores.fg;
        return (
          <React.Fragment key={i}>
            <svg style={{...abs, left: lb * i + (lb - lw) / 2, top: topo, overflow: 'visible'}} width={lw} height={H}>
              <polygon points={`0,${H - alt} ${prof},${H - alt - prof} ${lw + prof},${H - alt - prof} ${lw},${H - alt}`} fill={cor} opacity={0.6} />
              <polygon points={`${lw},${H - alt} ${lw + prof},${H - alt - prof} ${lw + prof},${H - prof} ${lw},${H}`} fill={cor} opacity={0.36} />
              <rect x={0} y={H - alt} width={lw} height={alt} fill={cor} />
            </svg>
            <div style={{...abs, left: lb * i, width: lb, top: topo + H - alt - 128 * u, textAlign: 'center', opacity: lim(g * 2), color: c.cores.fg, fontFamily: FONTES[c.fonte],
              fontSize: cabe(v.t, c.fonte, lb * 0.86, 68 * u)}}>{v.t}</div>
            <div style={{...abs, left: lb * i, width: lb, top: topo + H + 16 * u, textAlign: 'center', color: c.cores.fg, fontFamily: FONTES[c.fonte], whiteSpace: 'nowrap',
              fontSize: cabe(maius(v.r), c.fonte, lb * 0.92, 52 * u)}}>{maius(v.r)}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// Causa e efeito: a câmera viaja por um caminho que se desenha.
const Fluxo = ({c, f}) => {
  const {palco: P, u, fps} = useQuadro();
  const n = c.itens.length, passo = P.w * 0.92, on = 150 * u;
  const t = c.itens.map((_, i) => c.marcas[i] ?? (c.dur * (i + 0.1)) / n);
  let pos = 0;
  for (let i = 1; i < n; i++) pos += mapa(f, [t[i] - fps * 0.35, t[i] + 3], [0, 1], vaivem);
  const pt = (x) => [x * passo, Math.sin(x * 2.1) * on];
  const cam = pt(pos + mapa(f, [0, c.dur], [-0.04, 0.04], Easing.linear));
  let d = '';
  for (let i = 0; i <= Math.ceil(pos * 40); i++) { const [x, y] = pt(Math.min(pos, i / 40)); d += `${i ? 'L' : 'M'}${x},${y}`; }
  const tam = P.w * 0.44;
  return (
    <div style={{...abs, left: P.w / 2 - cam[0], top: P.h * 0.45 - cam[1]}}>
      <svg style={{...abs, overflow: 'visible'}} width={1} height={1}>
        <path d={d} fill="none" stroke={c.cores.ac} strokeWidth={26 * u} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {c.itens.map((it, i) => {
        const m = mola(f, fps, t[i] - 2, {stiffness: 190});
        const [x, y] = pt(i);
        return (
          <div key={i} style={{...abs, left: x, top: y, opacity: m > 0.01 ? 1 : 0}}>
            <div style={{...abs, width: tam, height: tam, left: -tam / 2, top: -tam / 2, borderRadius: '50%', background: c.cores.fg, ...centro, transform: `scale(${m})`}}>
              <Icone nos={c.icones[i]} tam={tam * 0.52} cor={c.cores.bg} traco={2.1} desenha={mapa(f, [t[i], t[i] + fps * 0.6], [0, 1])} />
            </div>
            <Rotulo texto={it} larg={P.w * 0.86} max={112 * u} cor={c.cores.fg} fonte={c.fonte} f={f} ini={t[i] + 2} style={{...abs, width: P.w, left: -P.w / 2, top: tam / 2 + 34 * u}} />
          </div>
        );
      })}
    </div>
  );
};

// Um só vira uma multidão: a câmera recua e revela a escala.
const Enxame = ({c, f}) => {
  const {w, h, palco: P, u, fps} = useQuadro();
  const t = Math.min(c.marcas[0] ?? fps * 0.8, c.dur * 0.5);
  const z = mapa(f, [t - 3, t + fps * 1.1], [4.6, 1], Easing.bezier(0.7, 0, 0.1, 1));
  const g = 132 * u, col = Math.ceil(w / g) + 2, lin = Math.ceil(h / g) + 2;
  const cx = Math.floor(col / 2), cy = Math.floor(lin * 0.36);
  const orig = [cx * g + g / 2, cy * g + g / 2];
  return (
    <>
      <div style={{...abs, left: -P.x, top: -P.y, width: w, height: h}}>
        <div style={{...abs, left: w / 2 - orig[0], top: P.y + P.h * 0.42 - orig[1], width: col * g, height: lin * g, transformOrigin: `${orig[0]}px ${orig[1]}px`, transform: `scale(${z}) rotate(${(z - 1) * -4}deg)`}}>
          {Array.from({length: col * lin}, (_, i) => {
            const x = i % col, y = Math.floor(i / col), eu = x === cx && y === cy;
            if (!eu && Math.hypot(x - cx, y - cy) > (5.6 / z) * 3) return null;
            const b = Math.sin(f / 7 + random(i) * 6.3) * 5 * u;
            return <div key={i} style={{...abs, left: x * g + g * 0.16, top: y * g + g * 0.16 + b, opacity: eu ? 1 : 0.42}}>
              <Icone nos={c.icones[0]} tam={g * 0.68} cor={eu ? c.cores.ac : c.cores.fg} traco={2.3} /></div>;
          })}
        </div>
      </div>
      {f > t && <div style={{...abs, left: 0, right: 0, bottom: 0, ...centro}}>
        <div style={{background: c.cores.ac, padding: `${12 * u}px ${34 * u}px`, transform: `scale(${mola(f, fps, t + 5)}) rotate(-2deg)`}}>
          <Rotulo texto={c.texto} larg={P.w * 0.88} max={128 * u} cor={c.cores.sobreAc} fonte={c.fonte} f={f} ini={t + 6} />
        </div></div>}
    </>
  );
};

// Frase que se escreve com a voz, com marca-texto nos termos principais.
const Citacao = ({c, f}) => {
  const {palco: P, u, fps} = useQuadro();
  const ps = c.texto.split(/\s+/);
  const {px, linhas} = quebra(ps, c.fonte, P.w * 0.96, P.h * 0.86, 190 * u, 1.24);
  let n = -1;
  return (
    <div style={{...abs, inset: 0, ...centro, flexDirection: 'column', alignItems: 'flex-start'}}>
      {linhas.map((l, i) => (
        <div key={i} style={{fontFamily: FONTES[c.fonte], fontSize: px, lineHeight: 1.24, whiteSpace: 'nowrap', color: c.cores.fg}}>
          {l.map((p) => {
            n++;
            const t = c.marcas[n] ?? n * 3, forte = n === c.forte;
            const g = mapa(f, [t + 3, t + 3 + fps * 0.35], [0, 1], sai);
            return (
              <span key={n} style={{position: 'relative', display: 'inline-block', marginRight: '0.24em', color: forte && g > 0.5 ? c.cores.sobreAc : undefined}}>
                {forte && <span style={{...abs, inset: '8% -0.1em 6%', background: c.cores.ac, transform: `scaleX(${g}) skewX(-7deg)`, transformOrigin: '0 50%'}} />}
                <Sobe p={mapa(f, [t - 2, t + fps * 0.3], [0, 1], sai)} style={{position: 'relative'}}>{p}</Sobe>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Midia = ({c, f}) => {
  const {w, h, palco: P, u, fps} = useQuadro();
  const m = c.midia;
  const e = mapa(f, [0, fps * 0.6], [0, 1], vaivem);
  const box = {...abs, left: -P.x, top: -P.y, width: w, height: h};
  const zoom = mapa(f, [0, c.dur], [1.16, 1.02], Easing.linear);
  const st = {width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`};
  // No aplicativo Android os arquivos e o vídeo vêm do próprio aparelho.
  const app = globalThis.NEXUS, src = app ? app.arquivo(m.arquivo) : staticFile(m.arquivo);
  const Filme = app ? app.Filme : OffthreadVideo;
  let alvo = null;
  if (m.trilha?.length) {
    const p = m.trilha[Math.min(m.trilha.length - 1, Math.max(0, Math.round(f)))];
    // De coordenadas do clipe (0..1) para o quadro, com o mesmo corte "cover".
    const k = Math.max(w / m.w, h / m.h);
    const X = w / 2 + ((p[0] - 0.5) * m.w * k) * zoom, Y = h / 2 + ((p[1] - 0.5) * m.h * k) * zoom;
    alvo = [X, Y];
  }
  const ap = mola(f, fps, fps * 0.5);
  return (
    <div style={{...box, clipPath: `inset(${(1 - e) * 32}% ${(1 - e) * 40}% round ${(1 - e) * 60 * u}px)`, background: '#000'}}>
      {m.video ? <Filme src={src} muted style={st} /> : <Img src={src} style={st} />}
      {alvo && (
        <div style={{...abs, left: alvo[0], top: alvo[1]}}>
          <div style={{...abs, width: 150 * u, height: 150 * u, left: -75 * u, top: -75 * u, border: `${9 * u}px solid ${c.cores.ac}`, borderRadius: '50%', transform: `scale(${ap})`}} />
          <div style={{...abs, left: 92 * u, top: -46 * u, background: c.cores.ac, color: c.cores.sobreAc, fontFamily: FONTES[c.fonte], fontSize: 62 * u, padding: `${6 * u}px ${22 * u}px`, whiteSpace: 'nowrap', transform: `scale(${ap})`, transformOrigin: '0 50%'}}>{maius(c.texto)}</div>
        </div>
      )}
      {!alvo && c.texto && <div style={{...abs, left: P.x, top: P.y + P.h * 0.72, background: c.cores.ac, padding: `${8 * u}px ${28 * u}px`, transform: `translateX(${(1 - ap) * -120}%)`}}>
        <Rotulo texto={c.texto} larg={P.w * 0.8} max={104 * u} cor={c.cores.sobreAc} fonte={c.fonte} f={f} ini={fps * 0.5} /></div>}
    </div>
  );
};

export const CENAS = {impacto: Impacto, heroi: Heroi, contador: Contador, comparacao: Comparacao, lista: Lista, grafico: Grafico, fluxo: Fluxo, enxame: Enxame, citacao: Citacao, midia: Midia};
