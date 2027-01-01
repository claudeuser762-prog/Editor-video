// BRAD: um ano mais velho, topete loiro bagunçado de proposito, jaqueta vinho de couro
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const h=['#f0c14a','#b9763a','#ffe79a'],J=['#8f2f52','#4f1c4c','#cc6a86'],D='M-110 -4C-122 -70 -96 -104 -64 -116C-56 -160 10 -176 56 -156C40 -150 34 -146 34 -140C78 -150 118 -120 116 -84C108 -92 100 -92 96 -90C112 -62 112 -30 108 -4C96 -40 84 -56 66 -64C30 -44 -44 -40 -74 -66C-92 -52 -104 -34 -110 -4Z';
export const brad={alto:56,pernaA:2.9,pernas:36,larg:1.04,pele:pele1,roupa:J,barra:J[1],punho:J[1],calca:['#3f4668','#262a52','#7480b0'],sapato:['#fff3df','#8f2f52'],vira:0,pup:[0,0],boca:'sorri',cora:'#e0603f',
 frente:f('M-30 110C-34 200 -32 290 -30 352H30C32 290 34 200 30 110Z','#f4ecff',4)+f('M-30 108L-58 122L-34 176L-22 128ZM30 108L58 122L34 176L22 128Z',J[0],4)+r('M-31 180V350M31 180V350','#c9c4dc',4),
 cabelo:f(D,h[0])+corta(D,m('M-130 0C-120 -80 -96 -110 -60 -124H-140Z',h[1],'opacity=".85"')+r('M-40 -112Q0 -152 40 -150M10 -96Q60 -124 96 -104',h[2],8)+r('M-60 -112Q-30 -80 10 -74M30 -138Q40 -100 66 -78',h[1],5)),bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...brad,...o});
