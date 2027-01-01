// LIA ADULTA: 34 anos, a mesma maria-chiquinha mais baixa, casaco mostarda e cachecol. copia = 1: a Lia feita (vestido branco, sem casaco)
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
import {franja,rabinho} from './lia-menina.mjs';
const baixo=s=>`<g transform="translate(${-s*14} 34) rotate(${s*16} ${s*100} 20)">${rabinho(s,1.12)}</g>`;
export const lia={pele:pele1,alto:16,roupa:['#e0a03a','#9a4a4a','#ffd07a'],calca:['#5a3f78','#33225a','#8a6cae'],sapato:['#8a4636','#fff3df'],punho:'#c97f2f',vira:0,pup:[0,0],boca:'reta',cora:'#e0603f',cilios:1,sE:[-24,-30,-26],sD:[-26,-30,-24],atrasCab:baixo(-1)+baixo(1),cabelo:franja,
 frente:r('M0 150V310',T,3.4)+m(bola(14,200,5)+bola(14,240,5)+bola(14,280,5),T)+f('M-62 126Q-66 92 -40 90Q0 110 40 90Q66 92 62 126Q0 158 -62 126Z','#2f8f9a')+m('M-62 126Q-66 92 -40 90L-28 96Q-38 118 -30 142Z','#205a7a')+f('M20 138L48 132L56 206L30 210Z','#2f8f9a',4)+r('M30 188l22 -3',T,3),
 bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
export const liaCopia={...lia,roupa:['#fff6ea','#b7a3d6','#ffffff'],punho:null,calca:['#e9dff2','#a48fc8','#ffffff'],sapato:['#fff6ea','#b7a3d6'],boca:'sorriso',frente:f('M-50 118Q0 156 50 118L40 96H-40Z','#fff6ea')+r('M-60 262Q0 280 60 262','#d9c6ea',5)};
export default (o={})=>pessoa({x:0,y:0,k:1,...(o.copia?liaCopia:lia),...o});
