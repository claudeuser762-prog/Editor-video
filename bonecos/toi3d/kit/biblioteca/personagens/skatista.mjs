// SKATISTA: menina de capacete roxo, joelheiras e braços para cima, espantada. pés em y=409
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
export const skatista={pele:pele2,roupa:['#ffc233','#d9742b','#ffe58a'],calca:['#e8577a','#8b2a6a','#ff9ab0'],sapato:['#2f8f86','#fff3df'],vira:-.7,pup:[-.8,.2],boca:'o',cora:'#d0503a',cilios:1,abre:1.25,ey:8,sE:[-36,-46,-38],sD:[-38,-46,-34],mangaCurta:1,estampa:m('M10 160l-34 52h24l-14 46l46 -62h-26l16 -36z','#7a3fb0'),
 atrasCab:f('M-100 20C-130 70 -118 130 -96 140C-74 120 -76 70 -72 40ZM100 20C130 70 118 130 96 140C74 120 76 70 72 40Z','#2a1a2e'),
 cabelo:f('M-112 -16C-116 -90 -70 -132 0 -132C70 -132 116 -90 112 -16Q0 -46 -112 -16Z','#8a4fd0')+corta('M-112 -16C-116 -90 -70 -132 0 -132C70 -132 116 -90 112 -16Q0 -46 -112 -16Z',m('M-130 0C-110 -90 -80 -120 -40 -140H-140Z','#4a2a9a')+m('M-60 -104q12 -14 34 -14v18q-16 0 -24 10zM-8 -120h28v18h-28zM44 -112q18 6 26 18l-14 10q-8 -10 -18 -12z','#2c046a')),
 bE:['-66 150','-136 150','-150 70'],mE:['aberta',0,-1],bD:['66 150','136 150','150 70'],mD:['aberta',0]};
export default (o={})=>pessoa({x:0,y:0,k:1,...skatista,...o});
