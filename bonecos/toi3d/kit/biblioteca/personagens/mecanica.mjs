// MECÂNICA: macacão azul-petróleo, bandana vermelha, cachos e chave inglesa. pés em y=549
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
import chave from '../objetos2d/chave-inglesa.mjs';
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
const mac=['#2f7f8f','#2a4a7c','#6fc0c4'];
export const mecanica={alto:70,dono:{depois:'D'},pele:pele3,roupa:['#fff1da','#c9a9c4','#ffffff'],estampa:listras('#e8553f',120,215,34,13),manga:['#fff1da','#c9a9c4','#ffffff'],calca:mac,sapato:['#8a5238','#3a2a4e'],vira:-.6,pup:[-.6,.2],boca:'torta',cora:'#ff7a6a',cilios:1,sE:[-20,-28,-26],sD:[-34,-42,-30],
 frente:f('M-52 205H52L60 262H96Q97 330 94 367H-94Q-97 330 -96 262H-60Z',mac[0])+m('M-94 264h34v103h-34z',mac[1],'opacity=".8"')+f('M-52 208L-66 118L-44 110L-30 205ZM52 208L66 118L44 110L30 205Z',mac[0],4)+f('M-30 226H30V262Q0 276 -30 262Z','#4a9aa4',3.6)+m(bola(-40,214,7)+bola(40,214,7),'#ffc233')+f('M-94 296H94V314H-94Z','#8a5238',3.4),
 atrasCab:[[-96,-20],[-110,20],[-98,60],[98,60],[110,20],[96,-20],[-74,92],[74,92]].map(([x,y])=>f(bola(x,y,30),'#5a2a2e')).join(''),
 cabelo:[[-84,-52],[84,-52],[-50,-74],[50,-74]].map(([x,y])=>f(bola(x,y,24),'#5a2a2e')).join('')+f('M-104 -40C-108 -100 -58 -126 0 -126C58 -126 108 -100 104 -40C60 -74 -60 -74 -104 -40Z','#e2452f')+corta('M-104 -40C-108 -100 -58 -126 0 -126C58 -126 108 -100 104 -40C60 -74 -60 -74 -104 -40Z',m('M-120 -30C-110 -90 -80 -120 -40 -130H-130Z','#8b1f55')+[[-40,-92],[0,-108],[44,-92],[78,-66],[20,-82]].map(([x,y])=>m(bola(x,y,6),'#fff1da')).join(''))+f('M-10 -118q-40 -44 -46 -8q14 16 46 8zM-6 -118q36 -46 46 -10q-12 18 -46 10z','#e2452f'),
 bE:['-66 150','-124 214','-100 292'],mE:['punho',0],bD:['68 150','134 176','132 96'],mD:['nada'],depois:chave({x:132,y:62,k:1.05})+mao(132,68,-90,'punho',pele3)};
export default (o={})=>pessoa({x:0,y:0,k:1,...mecanica,...o});
