// MÃE: coque castanho, cardigã mostarda, saia-calça vinho e brincos. pés em y=519
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const cab=['#6b2f3a','#46204a'],card=['#ffc233','#d98a2b','#ffe08a'];
export const mae={alto:55,pele:pele3,roupa:card,manga:card,punho:'#fff1da',calca:['#8b2a5a','#5a1a55','#c0588a'],sapato:['#2f8f86','#fff3df'],vira:.2,pup:[0,0],boca:'sorri',cora:'#ff7a6a',cilios:1,sE:[-24,-32,-26],sD:[-26,-32,-24],
 frente:f('M-34 108C-40 200 -36 290 -34 350H34C36 290 40 200 34 108Z','#fff1da',4)+m('M-34 112C-38 200 -36 290 -34 348H-14C-20 260 -20 180 -14 112Z','#c9a9c4','opacity=".8"')+[160,215,270].map(y=>m(bola(4,y,6),'#e8553f')).join('')+f('M-44 106Q0 146 44 106L34 96H-34Z','#e8553f',4),
 atrasCab:f(bola(0,-128,42),cab[0])+r('M-20 -140q18 -16 40 -4',cab[1],6)+f('M-114 -10C-126 -122 126 -122 114 -10C126 44 122 92 90 116H-90C-122 92 -126 44 -114 -10Z',cab[0])+m('M-108 -4C-116 44 -112 86 -86 110H-64C-90 80 -92 30 -92 -10Z',cab[1]),
 cabelo:f('M-108 -8C-118 -96 -60 -114 0 -114C60 -114 118 -96 108 -8C96 -40 66 -62 26 -70C-4 -44 -62 -36 -108 -8Z',cab[0])+r('M-80 -58q40 -30 84 -34M40 -92q36 12 50 44',cab[1],5,'opacity=".8"')+[-104,104].map(x=>f(bola(x,48,8),'#ff6a5a',3)).join(''),
 bE:['-66 150','-118 214','-92 284'],mE:['solta',0],bD:['66 150','118 214','92 284'],mD:['solta',0,-1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...mae,...o});
