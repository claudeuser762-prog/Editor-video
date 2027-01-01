// Lista de todos os personagens com juntas: ELENCO.nome = {dados, desenha}. Entra sozinho o que for criado em personagens/.
import {readdirSync} from 'node:fs';
const D=new URL('../personagens/',import.meta.url);export const ELENCO={};
for(const a of readdirSync(D).filter(x=>x.endsWith('.mjs')&&x!='stickman-cais.mjs')){const m=await import(new URL(a,D)),n=a.slice(0,-4);
  if(n=='stickman')for(const r of [...Object.keys(m.ROUPAS),'cais'])ELENCO['stickman-'+r]={dados:m.dados(r),desenha:o=>m.default(r,o)};
  else if(m.gente){for(const i of [0,1,2])ELENCO[n+i]={dados:m.gente(i),desenha:o=>m.colega(i,o)};ELENCO.morador1={dados:m.gente(1,1),desenha:o=>m.morador(1,o)}}   // gente gerada por numero
  else{const d=Object.values(m).find(v=>typeof v=='object'&&v.pele);if(d)ELENCO[n]={dados:d,desenha:m.default}}}
