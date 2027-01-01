// MENINA DA CAPA: capa de chuva amarela com capuz, de costas, braço para cima apontando. pés em y=409
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
const cap='M-112 26C-122 -76 -70 -126 0 -132C70 -126 122 -76 112 26C108 92 70 128 0 130C-70 128 -108 92 -112 26Z';
export const menina={pele:pele3,costas:1,larg:.96,roupa:['#ffc233','#d9742b','#ffe58a'],calca:['#5a78b8','#35408a','#86a4dc'],sapato:['#e2452f','#8b1f55'],
 frente:r('M0 120V290',T,3)+m('M-93 262h186v10h-186z','#fff1da'),
 cabelo:f(cap,'#ffc233')+corta(cap,m('M-130 60C-126 -60 -90 -110 -30 -140H-140V140H-20C-80 130 -110 100 -108 40Z','#d9742b')+r('M84 -60Q104 -10 90 44','#ffe58a',9))+r(cap,T,4.7)+r('M0 -130Q14 -10 0 128',T,3.4),
 bE:['-62 150','-108 214','-88 262'],mE:['solta',0],bD:['62 150','112 118','148 40'],mD:['aberta',0]};
export default (o={})=>pessoa({x:0,y:0,k:1,...menina,...o});
