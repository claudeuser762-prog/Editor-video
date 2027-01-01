// APRESENTADORA: casaco marrom com botoes de quatro furos (um pendurado por linha azul), cabelo loiro armado. botao=0 tira o botao solto
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const h=['#ffd35a','#c9803a','#fff0a8'],M=['#a5683f','#6a3a44','#d09a6c'],D='M-114 26C-150 -20 -140 -110 -78 -136C-40 -166 50 -166 88 -134C146 -106 148 -20 114 26C116 -20 92 -56 50 -78C20 -46 -60 -40 -92 -30C-104 -12 -110 6 -114 26Z';
export const botao=(x,y,k=1,c='#7a4630',l='#3f8fe0')=>`<g transform="translate(${x} ${y}) scale(${k})">`+f(bola(0,0,13),c,3.4)+m(bola(-4,-4,2.4)+bola(4,-4,2.4)+bola(-4,4,2.4)+bola(4,4,2.4),'#2c1430')+r('M-4 -4L4 4M4 -4L-4 4',l,2.2)+'</g>';
export const apresentadora=((solto=1)=>({alto:66,pernaA:2.6,pele:pele2,roupa:M,calca:['#7a3f68','#4a2450','#a86a92'],sapato:['#e2452f','#8b1f55'],vira:0,pup:[0,0],boca:'ri',cora:'#ff6a6a',cilios:1,
 atrasCab:f('M-108 0C-150 40 -140 100 -96 112L-66 60ZM108 0C150 40 140 100 96 112L66 60Z',h[0]),cabelo:f(D,h[0])+corta(D,m('M-150 30C-150 -60 -110 -130 -50 -160H-170Z',h[1],'opacity=".8"')+r('M10 -138Q80 -126 108 -62',h[2],10)+r('M50 -78Q40 -110 0 -128',h[1],5)),
 frente:f('M-40 106L0 178L40 106L26 98H-26Z','#fff1da',4)+f('M-40 104L-66 128L-30 186L0 178ZM40 104L66 128L30 186L0 178Z',M[2],4)+r('M0 180V364',T,3.2)+botao(14,214,1,'#7a4630','#7a3f2a')+(solto?r('M14 262Q20 274 16 286','#3f8fe0',3.4)+botao(16,292):'')+botao(14,330,1,'#7a4630','#7a3f2a'),bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]}));
export const host=apresentadora(1),hostSem=apresentadora(0);
export default (o={})=>pessoa({x:0,y:0,k:1,...host,...o});
