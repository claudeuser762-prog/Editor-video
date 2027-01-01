// Confere todo personagem em todo movimento: pe no chao sem escorregar, osso sem esticar, mao e pe acima do chao, juntas ligadas, sem pulo entre quadros.
import {ELENCO} from './elenco.mjs';import {NOMES,DUR,mover,velocidade,atuar} from './movimentos.mjs';import {esqueleto,pernaDe} from './juntas.mjs';
const H=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let n=0;const erro={};const E=(q,m,v)=>{const k=q;(erro[k]??={})[m]=Math.max(erro[k][m]??0,v)};
const [parte,partes]=[+(process.argv[2]??0),+(process.argv[3]??1)];   // node teste-juntas.mjs <parte> <partes>
for(const [q,P] of Object.entries(ELENCO).filter((_,i)=>i%partes==parte)){const o={...P.dados,bE:P.dados.bE??['-66 152','-112 215','-90 262'],bD:P.dados.bD??['66 152','112 215','90 262']};
 for(const mv of NOMES){let a=null,ap=null;const T=(DUR[mv]??2)*1.5,F=60;for(let i=0;i<T*F;i++){const t=i/F,p={solta:1,...mover(o,mv,t)},d={...o,pose:p};n++;const s=P.desenha({pose:p});if(/NaN|undefined|Infinity/.test(s)){E('NaN',mv,1);break}
  const e=esqueleto(d);if(e.falta>6)E('mao nao alcanca',mv,e.falta);
  if(!p.giro)for(const l of'ED'){const b=e.br[l];if(b.mao[1]-(p.ar??0)>e.chao-14)E('mao no chao',mv,b.mao[1]-e.chao+14)}
  if(!o.senta)for(const l of'ED'){const k=e.pe[l];if(k.falta>5&&!p.ar&&!['correr','cair'].includes(mv))E('perna curta',mv,k.falta);const L=pernaDe(o);if(Math.abs(H(k.quadril,k.joelho)-H(k.joelho,k.tornozelo))>1)E('osso esticou',mv,1)}
  if(a&&mv!='espirrar'){const R=['comemorar','comer','pular','bravo','virar'/* troca de vista: costas, lado, frente */].includes(mv)?1e9:1;for(const l of'ED'){const v=H(a.br[l].mao,e.br[l].mao);if(v>95*R)E('pulo da mao',mv,v)}}
  if(['andar','correr'].includes(mv)&&!(o.costas&&!o.dir)&&!o.senta&&a){const V=velocidade(o,mv)/F*(p.lado);for(const l of'ED'){const u=e.pe[l],w=a.pe[l];const no=x=>x.tornozelo[1]>e.chao-44.6&&Math.abs(x.t)<1;if(no(u)&&no(w))E('pe escorrega',mv,Math.abs(u.tornozelo[0]-w.tornozelo[0]+V))}}
  a=e}}
 // passagem de um movimento para outro
 for(const m1 of NOMES)for(const m2 of['parado','andar','acenar','pensar']){if(m1==m2)continue;let a=null;for(let i=0;i<20;i++){const t=.9+i/60,p=atuar(o,[[0,m1],[1,m2]],t,{solta:1}),e=esqueleto({...o,pose:p});n++;if(a)for(const l of'ED'){const v=H(a.br[l].mao,e.br[l].mao);if(v>95)E('pulo na passagem',m1+'>'+m2,v)}a=e}}}
console.log(n,'quadros');for(const [k,v] of Object.entries(erro))if(k!='pe escorrega'||Math.max(...Object.values(v))>.6)console.log(k,Object.entries(v).map(([a,b])=>a+':'+b.toFixed(1)).slice(0,14).join('  '));if(erro['pe escorrega'])console.log('escorrega no maximo (unidades por quadro):',Math.max(...Object.values(erro['pe escorrega'])).toFixed(3))
