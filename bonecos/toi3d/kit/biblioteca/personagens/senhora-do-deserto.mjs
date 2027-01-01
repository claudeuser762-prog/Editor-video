// SENHORA DO DESERTO: tranca grisalha, chapeu de palha, lenco vermelho. pes em y=505
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3} from '../base/desenho.mjs';
// uso: senhora({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
export const senhora={pele:pele3,alto:48,roupa:['#3f8fa8','#2a5688','#7cc4d4'],calca:['#7a4a35','#51294a','#a56c4c'],sapato:['#4a2b30','#2b1b30'],vira:.6,pup:[.6,0],cilios:1,corS:'#c9c2d6',lS:8,boca:'reta',sE:[-22,-27,-22],
  frente:f('M-50 108Q0 190 50 108L64 150Q0 236 -64 150Z','#e2452f')+[[-30,150],[0,176],[30,150]].map(([x,y])=>m(bola(x,y,5),'#fff1da')).join('')+r('M0 205V340',T,3),
  atrasCab:f('M70 40C112 70 106 130 96 210C92 226 74 224 74 208C76 150 70 110 52 84Z','#d9d3e4')+r('M74 110L104 96M76 138L104 126M76 166L102 156M76 192L98 184',T,3.4),
  cabelo:f('M-104 -26C-96 10 -112 40 -100 62C-86 40 -88 6 -80 -22Z','#d9d3e4')+f('M80 -22C92 10 86 46 100 62C116 40 100 6 106 -26Z','#d9d3e4')+f('M-158 -30C-120 -58 -60 -52 0 -52C60 -52 120 -58 158 -30C120 0 60 -14 0 -14C-60 -14 -120 0 -158 -30Z','#d9a35c')+f('M-82 -44C-86 -110 -62 -146 -30 -134C-10 -126 10 -126 30 -134C62 -146 86 -110 82 -44C40 -30 -40 -30 -82 -44Z','#d9a35c')+corta('M-82 -44C-86 -110 -62 -146 -30 -134C-10 -126 10 -126 30 -134C62 -146 86 -110 82 -44C40 -30 -40 -30 -82 -44Z',m('M-100 -70Q0 -48 100 -70V-20H-100Z','#8b1f55')+m('M-100 -160h44v140h-44z','#7a3d5c','opacity=".35"')),
  bE:['-66 150','-104 210','-44 240'],mE:['solta',0],bD:['68 150','106 214','40 252'],mD:['solta',0]};
export default (o={})=>pessoa({x:0,y:0,k:1,...senhora,...o});
