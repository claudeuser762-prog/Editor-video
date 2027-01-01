// LIA MENINA: 9 anos, maria-chiquinha ruiva com lacos amarelos, macacao azul-petroleo. pes em y=409
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const RU='#c9532f',RS='#8b2a4a',RC='#f08a55';
export const rabinho=(s,k=1)=>`<g transform="translate(${s*104} 6) scale(${s*k} ${k})">`+f('M0 -12C34 -34 70 -8 66 34C64 70 40 92 18 84C30 62 14 30 -4 16Z',RU)+m('M-2 14C16 30 30 60 18 84C34 88 46 78 54 62C36 60 20 34 10 10Z',RS,'opacity=".8"')+r('M26 -14Q52 0 52 30',RC,5,'opacity=".8"')+f('M-12 -14Q6 -30 14 -8Q22 12 0 18Q-16 8 -12 -14Z','#ffc233',4)+'</g>';
export const franja=f('M-111 14C-122 -84 -72 -133 0 -133C72 -133 122 -84 111 14C98 -26 62 -50 14 -64C-22 -44 -82 -34 -111 14Z',RU)+corta('M-111 14C-122 -84 -72 -133 0 -133C72 -133 122 -84 111 14C98 -26 62 -50 14 -64C-22 -44 -82 -34 -111 14Z',m('M-130 20C-120 -90 -80 -124 -34 -140H-140Z',RS)+r('M30 -112Q72 -96 88 -54',RC,7,'opacity=".8"'))+r('M14 -64Q4 -100 10 -130',T,3.4);
export const liaMenina={pele:pele1,roupa:['#fff1da','#c9a3b8','#ffffff'],mangaCurta:1,calca:['#2f8f9a','#205a7a','#6cc6cc'],sapato:['#ffc233','#fff3df'],vira:0,pup:[-.1,0],boca:'sorri',cora:'#e0603f',cilios:1,sE:[-26,-34,-28],sD:[-28,-34,-26],atrasCab:rabinho(-1)+rabinho(1),cabelo:franja,
 frente:f('M-60 176H60L70 297H-70Z','#2f8f9a')+m('M-60 176h18l-6 121h-22z','#205a7a')+f('M-58 180L-50 112H-32L-38 180ZM58 180L50 112H32L38 180Z','#2f8f9a',4)+m(bola(-48,178,6)+bola(48,178,6),'#ffc233')+flor(0,232,'#ff9ab0',1.7),
 bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...liaMenina,...o});
