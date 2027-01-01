// COLEGAS E MORADORES: gente variada para turma, plateia e cidade. colega(n) = crianca; morador(n) = adulto; n muda pele, cabelo e roupa
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const cap=(c,s,l)=>{const d='M-111 0C-120 -88 -70 -133 0 -133C70 -133 120 -88 111 0C80 -44 20 -58 -10 -56C-50 -52 -92 -36 -111 0Z';return f(d,c)+corta(d,m('M-130 10C-118 -90 -80 -124 -36 -140H-140Z',s)+r('M40 -114Q78 -94 92 -52',l,7,'opacity=".7"'))};
const CO=[['#3a2230','#1f1230','#7a4a5a'],['#d9a441','#a8603a','#ffd98a'],['#6a3a2a','#3f1f3a','#a86a48'],['#23203a','#141028','#5a5488'],['#b5653a','#743048','#e89a62'],['#8f88a8','#5a5488','#cfc8e6']];
const CAB=[([c,s,l])=>['',cap(c,s,l)],                                                                        // curto
 ([c,s,l])=>[f('M-104 -20C-138 40 -126 110 -98 124L-70 60ZM104 -20C138 40 126 110 98 124L70 60Z',c),cap(c,s,l)],     // chanel
 ([c,s,l])=>['',[[-88,-52,38],[-50,-98,40],[0,-114,42],[50,-98,40],[88,-52,38],[-20,-78,34],[30,-76,34]].map(([x,y,q])=>f(bola(x,y,q),c)).join('')+m(bola(-20,-72,40)+bola(30,-70,40)+bola(-60,-72,30)+bola(68,-66,28),c)+r('M-14 -128Q10 -138 34 -126',l,6)],   // cacheado
 ([c,s,l])=>[f(bola(0,-140,40),c),cap(c,s,l)],                                                                      // coque
 ([c,s,l])=>['',f('M-108 -8L-124 -66L-86 -62L-92 -118L-46 -96L-30 -146L4 -104L44 -144L52 -96L98 -110L88 -62L124 -58L108 -8Q0 -76 -108 -8Z',c)+m('M-104 -12L-116 -60L-82 -56L-70 -40Z',s)], // espetado
 ([c,s,l])=>[f('M-100 -30C-136 60 -132 190 -92 220C-60 200 -64 60 -60 0ZM100 -30C136 60 132 190 92 220C60 200 64 60 60 0Z',c),cap(c,s,l)]];                                   // comprido
const RO=[['#e8553f','#a3285a','#ff8f70'],['#3f8fc0','#2a4a8f','#8ac8ea'],['#ffc233','#c9782f','#ffe08a'],['#5aa35a','#2f6a5f','#9ad68a'],['#e87a9a','#a3407a','#ffb0c4'],['#8a6cc0','#4a3a8a','#bfa6ea'],['#f2743a','#a33a4a','#ffb080'],['#2f9a90','#1f5f7a','#7adccb']];
const CA=[['#4a5a8a','#2a2c62','#7a8cc0'],['#7a4a5a','#43244a','#a87a88'],['#3f6a5a','#234a4c','#76a08a'],['#8a6a4a','#533a4a','#b8966e']],PE=[pele1,pele2,pele3,pele4];
export const gente=(n,adulto=0)=>{const h=CO[(n*5+(n>>2))%(adulto?6:5)],[atrasCab,cabelo]=CAB[(n*7+1)%6](h),q=RO[(n*3+1)%8];return{pele:PE[(n*3+(n>>1))%4],roupa:q,calca:CA[(n*2+1)%4],sapato:[RO[(n*5+2)%8][0],'#fff3df'],mangaCurta:adulto?0:1,alto:adulto?14:0,atrasCab,cabelo,vira:0,pup:[0,0],boca:'sorri',cilios:n%2,cora:'#d0603f',estampa:n%3==0?listras('#fff1da',156,300,52,16):n%3==1?m(bola(0,206,26),RO[(n*3+4)%8][0]):'',
 bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]}};
export const colega=(n,o={})=>pessoa({x:0,y:0,k:1,...gente(n),...o}),morador=(n,o={})=>pessoa({x:0,y:0,k:1,...gente(n,1),...o});
export default (o={})=>grupo(o,[0,1,2,3,4,5].map(i=>pessoa({k:.55,x:-330+i*132,y:-170,...gente(i)})+pessoa({k:.6,x:-330+i*132,y:190,...gente(i+6,1)})).join(''));
