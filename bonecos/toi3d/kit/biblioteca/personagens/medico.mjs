// MÉDICO: jaleco branco, estetoscópio, óculos redondos e topete grisalho. pés em y=549
// uso: peca({x, y, k}) -> cabeca centrada em (x,y); k = raio da cabeca em px / 108. Qualquer campo pode ser trocado.
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const cab=['#8f8ab0','#5a5488'],jal=['#fdfaff','#bcb4e0','#ffffff'];
export const medico={alto:70,pele:pele1,roupa:jal,manga:jal,calca:['#3f6f9a','#2a3f7c','#74a4cc'],sapato:['#5a3a4e','#2f2345'],vira:-.3,pup:[-.3,0],boca:'reta',cora:'#e2604a',sE:[-22,-30,-24],sD:[-24,-30,-22],
 frente:f('M-36 106L0 190L36 106L24 98H-24Z','#4fa79f',4)+r('M0 190V360',T,3.2)+f('M22 218H66V262H22Z','#fdfaff',3)+m('M40 226h8v10h10v8h-10v10h-8v-10h-10v-8h10z','#e2452f')+r('M30 214v-14',T,7)+r('M30 214v-12','#e2452f',4)+[250,296].map(y=>f(bola(-12,y,5.5),'#bcb4e0',2.6)).join('')+r('M-40 112C-52 170 -46 196 -34 214M40 112C46 140 30 168 8 178',T,9)+r('M-40 112C-52 170 -46 196 -34 214M40 112C46 140 30 168 8 178','#4a3f78',4.5)+f(bola(-32,226,13),'#b9b6cc',3.6),
 cabelo:f('M-106 -14C-118 -96 -62 -124 -10 -118C0 -140 50 -140 74 -112C104 -96 114 -52 106 -14C98 -38 88 -52 74 -62C30 -50 -40 -56 -74 -66C-90 -52 -98 -36 -106 -14Z',cab[0])+r('M-60 -92q40 -14 80 -8M30 -112q30 0 46 22',cab[1],5,'opacity=".8"')+f('M-104 -18C-122 -10 -122 26 -104 32Z',pele1[0],4)+f('M104 -18C122 -10 122 26 104 32Z',pele1[0],4),oculos:{r:36,cor:'#ff9a3a'},
 bE:['-66 150','-124 214','-96 292'],mE:['solta',0],bD:['68 150','124 214','96 292'],mD:['solta',0,-1]};
export default (o={})=>pessoa({x:0,y:0,k:1,...medico,...o});
