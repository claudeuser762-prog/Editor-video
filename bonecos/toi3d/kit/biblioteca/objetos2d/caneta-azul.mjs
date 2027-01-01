// caneta azul, ponta para baixo em (0,0). giro = graus
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
export default (o={})=>grupo(o,`<g transform="rotate(${o.giro??30})">`+f('M-9 -26L0 0L9 -26Z','#cfd4e2',3.6)+f('M-10 -140H10V-26H-10Z','#2f7be8')+m('M-8 -138h6v110h-6z','#1b3f9a')+f('M-12 -152H12V-104H-12Z','#1f55c8',4)+r('M12 -146h8v44',T,5)+'</g>');
