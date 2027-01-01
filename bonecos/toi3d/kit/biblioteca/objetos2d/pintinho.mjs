// pintinho sentado, de frente; base em (0,0), 170 px de altura. pose:{asa (graus), estica, giro, pulo, pisca, pia}
import {T,f,m,r,corta,bola,grupo} from '../base/desenho.mjs';
export default (o={})=>{const c='M-80 -70C-84 -140 -40 -168 0 -168C44 -168 84 -138 80 -68C78 -14 50 4 0 4C-52 4 -78 -16 -80 -70Z';
 const p=o.pose,asa=(x,c,q)=>p?`<g transform="rotate(${(p.asa??0)*q} ${c*.95} -70)">${x}</g>`:x;
 const d=r('M-6 -168q-10 -22 -24 -22M4 -168q2 -24 18 -28',T,7)+f(c,'#ffd23f',6)+corta(c,m('M-90 -180h50q-34 90 14 190h-70z','#e8932e')+r('M58 -120q12 36 4 80','#fff1a0',7))+r(c,T,6)+asa(f('M-78 -72q-36 14 -28 42q22 4 40 -14z','#f5ae30',5),-78,1)+asa(f('M78 -72q36 14 28 42q-22 4 -40 -14z','#ffd23f',5),78,-1)
 +(p?.pisca?r('M-50 -92q20 12 40 0M14 -92q20 12 40 0',T,6):m('M-48 -106h36c0 26 -8 32 -18 32s-18 -8 -18 -32zM16 -106h36c0 26 -8 32 -18 32s-18 -8 -18 -32z',T)+r('M-52 -106h44M12 -106h44',T,7)+m(bola(-34,-96,5)+bola(30,-96,5),'#b9a5e8'))+f('M-16 -78Q2 -90 20 -78L2 -58Z','#ff7a2e',5)+r('M-34 -4v12M-24 -4v12M28 -4v12M38 -4v12','#ff7a2e',7);
 if(!p)return grupo(o,d);const e=p.estica??1;return grupo(o,`<g transform="translate(0 ${-(p.pulo??0)}) rotate(${p.giro??0}) scale(${1/Math.sqrt(e)} ${e})">${d+(p.pia?f('M-14 -76Q2 -84 18 -76L2 -44Z','#8a2f5c',4)+f('M-16 -80Q2 -94 20 -80L2 -70Z','#ff7a2e',5):'')}</g>`)};
