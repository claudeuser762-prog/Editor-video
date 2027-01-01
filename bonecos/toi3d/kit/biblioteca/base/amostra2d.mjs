// Gera .svg e .png de cada desenho 2D; depois amostra2d.py recorta os .png. uso: node biblioteca/base/amostra2d.mjs
import {readdirSync,writeFileSync} from 'node:fs';
import {svg} from './desenho.mjs';import {png} from './ver.mjs';
const B=new URL('../',import.meta.url);
for(const d of ['personagens','bichos','objetos2d'])for(const a of readdirSync(new URL(d+'/',B)).filter(x=>x.endsWith('.mjs'))){
  const n=a.slice(0,-4),m=await import(new URL(d+'/'+a,B)),L=n=='stickman'?[...Object.keys(m.ROUPAS)].map(r=>[n+'-'+r,m.default(r)]):[[n,n=='marshmallow'?m.default(-90,30,90,-30):m.default()]];
  for(const [k,s] of L){if(/undefined|NaN/.test(s))console.log('ERRO',k);const x=svg(s,1600,1600,'-800 -800 1600 1600');writeFileSync(new URL(d+'/'+k+'.svg',B),x);await png(x,new URL(d+'/'+k+'.png',B),1600,1600,null)}
}
