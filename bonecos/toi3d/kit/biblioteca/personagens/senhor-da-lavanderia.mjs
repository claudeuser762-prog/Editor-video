// SENHOR DA LAVANDERIA: careca, bigode e oculos, casaco verde. pes em y=549
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3} from '../base/desenho.mjs';
import cesto from '../objetos2d/cesto-de-roupa.mjs';
// uso: senhor({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
export const senhor={pele:pele1,alto:70,dono:{meio:'maos'},roupa:['#6f9a55','#466f5c','#9cc47a'],calca:['#a58a6a','#7a5f68','#c9ae8a'],sapato:['#6b3f35','#3b2440'],vira:-.7,sE:[-20,-30,-26],sD:[-26,-32,-20],corS:'#e9e4f0',lS:13,boca:'sem',cora:'#e2604a',
  frente:f('M-26 112L0 170L26 112Z','#fff1da',4)+r('M0 170V360',T,3)+[205,250,295].map(y=>f(bola(10,y,6),'#e8c56a',2.6)).join(''),
  cabelo:f('M96 -46C132 -40 136 24 104 44C92 20 92 -16 96 -46Z','#e9e4f0')+f('M-104 -28C-124 -14 -122 26 -103 34C-98 14 -98 -10 -104 -28Z','#e9e4f0'),bigode:{svg:f('M-62 58C-50 40 -32 44 -22 52C-12 44 8 42 20 60C4 74 -14 68 -22 62C-30 70 -50 72 -62 58Z','#e9e4f0',4),vira:-.7},oculos:{r:35,cheio:.7,cor:'#e8c56a',fixo:'M-24 22q8 -6 6 0M52 20L100 10'},
  bE:['-66 150','-112 215','-70 262'],mE:['solta',10],bD:['68 150','116 215','60 268'],mD:['solta',10],
  meio:cesto()};
export default (o={})=>pessoa({x:0,y:0,k:1,...senhor,...o});
