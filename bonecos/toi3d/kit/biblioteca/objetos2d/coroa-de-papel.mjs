// coroa de papel dobrado; base centrada em (0,0). Na cabeca: y=-84, k=1.1
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
export default (o={})=>{const d='M-74 8L-84 -66L-42 -30L-22 -84L4 -32L34 -84L48 -28L86 -62L74 8Q0 26 -74 8Z';return grupo(o,f(d,'#ffd75a')+corta(d,m('M-90 20L-86 -70L-54 -40L-50 20Z','#d98a2b')+r('M-22 -84L-14 14M34 -84L26 14','#d98a2b',3))+r(d,T,L)+m(bola(-34,-8,7),'#e2452f')+m(bola(4,-6,7),'#3f8fc0')+m(bola(42,-10,7),'#e2452f'))};
