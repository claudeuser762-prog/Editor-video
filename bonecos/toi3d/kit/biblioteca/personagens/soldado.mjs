// SOLDADO: capacete verde com estrela, farda e botas. pés em y=489
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const v=['#7f9a4a','#4a6040','#a9c070'];
export const soldado={alto:40,pele:pele2,roupa:v,manga:v,estampa:[[-60,150],[10,190],[50,140],[-20,250],[60,260],[-70,300]].map(([x,y])=>m(bola(x,y,26,15),'#5c7a40')).join(''),calca:['#6f8a48','#46583c','#93ab62'],sapato:['#3a2f45','#8a7f9a'],vira:0,pup:[0,0],boca:'grito',cora:'#c0485a',sE:[-26,-42,-50],sD:[-50,-42,-26],
 frente:f('M-92 292H92V312H-92Z','#8a5238',3.4)+f('M-16 288H16V316H-16Z','#ffc233',3)+f('M-62 180H-18V222H-62Z',v[0],3)+f('M18 180H62V222H18Z',v[0],3),
 cabelo:r('M-92 -20Q-104 60 -52 92M92 -20Q104 60 52 92',T,8)+f('M-122 -22C-128 -104 -66 -134 0 -134C66 -134 128 -104 122 -22C60 -48 -60 -48 -122 -22Z',v[0])+corta('M-122 -22C-128 -104 -66 -134 0 -134C66 -134 128 -104 122 -22C60 -48 -60 -48 -122 -22Z',m('M-130 0V-140H-40C-90 -110 -96 -60 -92 -20Z',v[1]))+m('M0 -114l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z','#fff1da'),
 bE:['-66 150','-118 210','-92 270'],mE:['solta',0],bD:['66 150','118 210','92 270'],mD:['solta',0,-1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...soldado,...o});
