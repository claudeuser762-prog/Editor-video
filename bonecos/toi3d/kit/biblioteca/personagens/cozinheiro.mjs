// COZINHEIRO do macarrão: faixa na cabeça, bigodão, avental e concha na mão. pés em y=549
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
const bar='M-20 58C-38 46 -74 50 -88 82C-62 80 -40 88 -20 73C0 88 26 80 50 82C36 50 -2 46 -20 58Z';
export const cozinheiro={alto:70,dono:{costasBaixo:'E'},larg:1.12,pele:pele1,roupa:['#fff6e6','#b9a0d8','#ffffff'],manga:['#fff6e6','#b9a0d8','#ffffff'],calca:['#3a3a7c','#23235a','#6a6ab0'],sapato:['#2f2a4e','#fff3df'],vira:-.7,pup:[-.8,.1],boca:'sem',cora:'#ff7a5a',sE:[-22,-28,-24],sD:[-32,-40,-28],corS:'#2a1a3e',lS:12,
 frente:f('M-60 200H60L72 366H-72Z','#e2452f')+m('M-60 202h26l-10 162h-28z','#8b1f55')+f('M-54 204Q0 250 54 204L44 116L30 112Q0 170 -30 112L-44 116Z','#e2452f',4)+f(bola(0,282,26),'#fff1da',4)+r('M-16 286q16 14 32 0M-8 272v-8M6 272v-8',T,4),
 atrasCab:f('M-102 10C-118 60 -90 96 -60 98H60C90 96 118 60 102 10Z','#2a1a3e'),
 cabelo:f('M-104 -30C-100 -92 -56 -122 0 -122C56 -122 100 -92 104 -30Q0 -62 -104 -30Z','#2a1a3e')+f('M-109 -30Q0 -70 109 -30L108 -4Q0 -44 -108 -4Z','#fff1da')+f(bola(-14,-34,13),'#e2452f',3.4)+f('M106 -22L142 -40L136 -14L148 4L108 -6Z','#fff1da',4)+f(bar,'#2a1a3e',4),
 bE:['-70 150','-140 210','-190 160'],mE:['punho',-10],bD:['74 150','134 214','96 268'],mD:['punho',0],
 costasBaixo:r('M-216 158L-262 40',T,17)+r('M-216 158L-262 40','#c9c6dc',9)+f('M-300 22Q-296 66 -262 62Q-228 58 -226 14Z','#e6e4f2')+f('M-300 22Q-262 -2 -226 14Q-262 32 -300 22Z','#f2a63a',3.6),meio:''};
export default (o={})=>pessoa({x:0,y:0,k:1,...cozinheiro,...o});
