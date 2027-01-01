// PAI: barba curta, cabelo cacheado escuro, camisa xadrez azul e oculos quadrados
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const h=['#3a2632','#1f1424','#6f4a52'],X=['#4a86c8','#2c4a92','#8fc0ec'];
export const pai={alto:74,pernaA:2.6,pele:pele3,larg:1.08,roupa:X,calca:['#8a6a4a','#5c3f4c','#b8946c'],sapato:['#6b3f35','#3b2440'],vira:0,pup:[0,0],boca:'reta',cora:'#d0603f',estampa:xadrez?r('M-90 180H90M-90 240H90M-90 300H90M-36 130V370M36 130V370','#2c4a92',9,'opacity=".55"'):'',
 frente:f('M-34 108L0 140L34 108L44 126L6 160H-6L-44 126Z',X[2],4)+r('M0 160V366',T,3)+[196,246,296].map(y=>m(bola(9,y,5),'#fff1da')).join(''),
 cabelo:[[-88,-46,36],[-56,-92,38],[-4,-112,42],[48,-96,38],[86,-50,36],[-26,-78,30],[28,-80,30]].map(([x,y,q])=>f(bola(x,y,q),h[0])).join('')+m(bola(-20,-76,34)+bola(26,-76,34)+bola(-58,-70,26)+bola(62,-68,26),h[0])+r('M-20 -128Q6 -140 30 -126M56 -112Q74 -102 78 -88',h[2],6),
 bigode:{svg:m('M-92 40C-78 98 -40 112 0 112C40 112 78 98 92 40C96 92 60 116 0 116C-60 116 -96 92 -92 40Z',h[0]),vira:0},oculos:{r:36,cor:'#e8c56a'},bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...pai,...o});
