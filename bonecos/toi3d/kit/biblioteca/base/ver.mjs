// SVG para PNG em milissegundos, sem abrir o navegador. import {png} from './ver.mjs'; png(svg, 'arquivo.png')
import {createCanvas,loadImage} from '@napi-rs/canvas';import {writeFileSync} from 'node:fs';
export async function quadro(svg,w,h,fundo){const c=createCanvas(w,h),g=c.getContext('2d');if(fundo){g.fillStyle=fundo;g.fillRect(0,0,w,h)}const i=await loadImage(Buffer.from(svg));g.drawImage(i,0,0,w,h);return c}
export const png=async(svg,arq,w=1920,h=1080,fundo='#e9dfd0')=>writeFileSync(arq,(await quadro(svg,w,h,fundo)).toBuffer('image/png'));
