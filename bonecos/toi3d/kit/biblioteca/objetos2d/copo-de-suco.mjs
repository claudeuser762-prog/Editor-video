// copo de suco de uva; centro em (0,0). cheio = 0 a 1; giro = graus
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
export default (o={})=>{const c=o.cheio??1,d='M-34 -52H34L26 52Q0 60 -26 52Z',y=52-92*c;return grupo(o,`<g transform="rotate(${o.giro??0})">`+f(d,'#eaf2ff')+corta(d,m(`M-40 ${y}H40V60H-40Z`,'#7a2f9a')+m(`M-40 ${y}h18V60h-18z`,'#4a1a72')+m('M14 -50h8l-4 100h-6z','#ffffff','opacity=".5"'))+r(d,T,L)+'</g>')};
