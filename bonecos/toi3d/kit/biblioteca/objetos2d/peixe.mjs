// PEIXE em pe, de cabeca para cima, com cara de quem nao entendeu; ponta do rabo em (0,0), ~190 de altura
import {T,L,f,m,r,corta,bola} from '../base/desenho-cais.mjs';
export const desenho=()=>{const c='M0 -190C34 -184 44 -146 40 -112C36 -78 20 -54 8 -40H-8C-20 -54 -36 -78 -40 -112C-44 -146 -34 -184 0 -190Z';
  return f('M-7 -46C-16 -30 -34 -16 -38 2C-22 4 -10 -2 0 -12C10 -2 22 4 38 2C34 -16 16 -30 7 -46Z','#3f7fb0')+f('M37 -120C58 -112 62 -94 56 -80C46 -84 38 -88 32 -92Z','#3f7fb0')
   +f(c,'#6fb7d6')+corta(c,m('M-50 -200H-12C-26 -150 -22 -90 0 -30H-50Z','#3f7fb0')+m('M14 -128C34 -124 40 -90 12 -52C16 -80 18 -100 14 -128Z','#d8f1f5'))+r(c,T,L)
   +r('M-22 -122Q2 -108 26 -122M-16 -96Q0 -88 14 -96M-10 -74Q0 -68 9 -74','#2f5f94',3.4)
   +f(bola(-15,-152,13),'#fffdf6',{l:3.6})+f(bola(17,-152,13),'#fffdf6',{l:3.6})+m(bola(-13,-154,5)+bola(17,-154,5),T)+f('M-8 -180Q0 -188 8 -180Q0 -172 -8 -180Z','#e2604a',{l:3})};
export default (o={})=>`<g transform="translate(${o.x??0} ${o.y??0}) rotate(${o.g??0}) scale(${o.k??1})">${desenho()}</g>`;
