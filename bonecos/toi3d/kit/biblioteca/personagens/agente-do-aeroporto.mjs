// AGENTE DO AEROPORTO: uniforme azul, quepe com estrela. pes em y=549
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3} from '../base/desenho.mjs';
// uso: agente({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
export const agente={pele:pele2,alto:70,roupa:['#2f3f86','#23235a','#5b74c4'],calca:['#23235a','#1a1848','#444a8c'],sapato:['#1b1830','#3a3560'],vira:-.8,pup:[-.8,0],cilios:1,boca:'triste',sE:[-22,-20,-14],sD:[-30,-42,-26],
  frente:f('M-26 110L0 168L26 110Z','#ffffff',4)+f('M-10 140L0 128L10 140L6 156L14 212L0 226L-14 212L-6 156Z','#e2452f',3.4)+f('M30 180h38v24h-38z','#ffc233',3.4)+r('M36 192h26',T,3)+r('M-88 262H88','#fff1da',7),
  atrasCab:f('M-104 6C-120 66 -92 104 -52 104H60C98 100 118 60 104 4Z','#2a1a2e'),
  cabelo:f('M-104 -6C-104 -40 -80 -56 -50 -56H60C90 -56 104 -36 104 0C96 -18 84 -30 66 -32C20 -30 -40 -36 -104 -6Z','#2a1a2e')+f('M-108 -44C-116 -96 -70 -140 0 -140C70 -140 116 -96 108 -44Q0 -66 -108 -44Z','#2f3f86')+corta('M-108 -44C-116 -96 -70 -140 0 -140C70 -140 116 -96 108 -44Q0 -66 -108 -44Z',m('M-120 -30C-116 -90 -90 -130 -50 -145H-130Z','#23235a')+r('M-112 -58Q0 -82 112 -58','#ffc233',11))+f('M-104 -46Q-50 -64 14 -58C10 -36 -40 -26 -120 -24Q-122 -40 -104 -46Z','#1b1830')+f('M0 -118l7 14l15 2l-11 10l3 15l-14 -7l-14 7l3 -15l-11 -10l15 -2z','#ffc233',3.4),
  bE:['-68 150','-128 190','-196 176'],mE:['aberta',-6,-1],bD:['68 150','122 200','84 262'],mD:['punho',0]};
export default (o={})=>pessoa({x:0,y:0,k:1,...agente,...o});
