// KYLE: melhor amigo, 12 anos, magro, cabelo espetado cor de cobre, jaqueta verde e camiseta listrada
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const h=['#e0802f','#96413c','#ffba6a'],V=['#6aa84f','#33695a','#aad98a'],D='M-108 0L-128 -56L-88 -56L-98 -112L-50 -92L-34 -150L6 -106L48 -148L56 -96L104 -106L90 -60L126 -52L108 0C84 -44 40 -58 0 -56C-40 -58 -84 -44 -108 0Z';
export const kyle={alto:46,pernaA:2.8,pernas:34,larg:.94,pele:pele2,roupa:V,barra:V[1],punho:V[1],calca:['#a8734a','#6a3f4c','#d8a878'],sapato:['#e2452f','#fff3df'],vira:0,pup:[0,0],boca:'sorri',cora:'#d0603f',
 frente:f('M-32 112C-36 200 -34 280 -32 340H32C34 280 36 200 32 112Z','#fff1da',4)+[150,196,242,288].map(y=>m('M-33 '+y+'H33V'+(y+20)+'H-33Z','#e2452f')).join('')+r('M-32 116C-36 200 -34 280 -32 338M32 116C36 200 34 280 32 338',T,4),
 cabelo:f(D,h[0])+corta(D,m('M-130 0L-130 -60L-96 -50L-70 -30L-100 6Z',h[1],'opacity=".8"')+r('M44 -130L40 -90M92 -96L70 -64',h[2],7))+m(bola(-46,40,4)+bola(-60,48,4)+bola(48,40,4)+bola(62,48,4),'#a8583f'),bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...kyle,...o});
