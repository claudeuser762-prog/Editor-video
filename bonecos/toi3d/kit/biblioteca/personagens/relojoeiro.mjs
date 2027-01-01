// RELOJOEIRO: cabelo branco arrepiado, lupa num olho, colete de lã e gravata-borboleta. pés em y=549
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
import {perfil} from '../base/closes.mjs';
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
const cb='#e6e0f0',cs='#b3a3cf';
export const relojoeiro={alto:70,dir:1,pele:pele1,costas:1,roupa:['#8a3f6a','#4f2264','#b8648c'],manga:['#fff1da','#c9a9d4','#ffffff'],punho:'#fff1da',calca:['#6a5a4a','#3f3450','#9a8a70'],sapato:['#3a2a4e','#fff3df'],
 frente:f('M-44 110L0 214L44 110Z','#fff1da')+r('M0 214V330',T,3.4)+m(bola(12,240,5)+bola(12,272,5)+bola(12,304,5),'#ffc233')+f('M2 128L-32 112V148ZM2 128L36 112V148Z','#2f8f86',4)+f(bola(2,129,8),'#2f8f86',4)+f('M34 268h42v44h-42z','#8a3f6a',3.4)+r('M12 304Q40 330 52 268','#ffc233',4),
 atrasCab:f('M-60 -96L-104 -118L-100 -84L-142 -78L-116 -48L-152 -20L-118 -2L-140 34L-104 40L-108 74L-66 78Z',cb),
 cabelo:(x={})=>perfil({pele:pele1,vira:1.25,pup:[.6,.3],boca:'sorri',ey:12,sE:[-24,-36,-26],sD:[-28,-36,-24],corS:cb,lS:15,...x},f('M-90 -60C-60 -128 40 -132 76 -80C40 -92 10 -84 -20 -60C-40 -20 -50 20 -64 62C-90 40 -106 0 -90 -60Z',cb)+m('M-88 -56C-96 0 -86 36 -66 58L-60 40C-78 10 -76 -30 -66 -70Z',cs)+f(bola(-46,24,17,21),pele1[0],4)+r('M-50 18q12 2 6 14',T,3)
  +r('M-30 6L42 -2',T,6)+f(bola(75,20,37),'#ffc233',5)+m(bola(75,20,27),'#cfeaf4')+m('M53 18h44c0 20 -10 27 -22 27s-22 -8 -22 -27z',T)+r('M52 18h46',T,7)+r('M58 4l12 -8','#fff',5)),
 bE:['-60 150','-84 226','6 268'],mE:['solta',0],bD:['62 150','108 226','152 262'],mD:['solta',-20,1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...relojoeiro,...o});
