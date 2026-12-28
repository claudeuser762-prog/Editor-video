import React from 'react';
import {Composition, continueRender, delayRender, registerRoot} from 'remotion';
import '@fontsource/anton/latin-400.css';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/inter/latin-800.css';
import {Video} from './Video.jsx';

const espera = delayRender('fontes');
Promise.all(['400 40px Anton', '400 40px "Archivo Black"', '800 40px Inter'].map((f) => document.fonts.load(f)))
  .then((r) => { if (r.some((x) => !x.length)) throw new Error('fonte ausente'); continueRender(espera); });

registerRoot(() => (
  <Composition id="video" component={Video} width={1080} height={1920} fps={30} durationInFrames={30} defaultProps={{cenas: [], legendas: [], estilo: {}}}
    calculateMetadata={({props}) => ({width: props.largura, height: props.altura, fps: props.fps, durationInFrames: props.total})} />
));
