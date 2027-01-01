// bolsa de mão vermelha pendurada; alça em (0,0)
import {T,L,f,m,r,corta,bola,grupo} from '../base/desenho.mjs';
export default (o={})=>grupo(o,r('M-34 62C-34 -14 34 -14 34 62',T,17)+r('M-34 62C-34 -14 34 -14 34 62','#a82a3a',8)+f('M-56 56H56L66 138Q66 150 54 150H-54Q-66 150 -66 138Z','#e2452f')+m('M-54 60H-32L-36 146H-56Q-62 146 -62 138Z','#8b1f55','opacity=".7"')+f('M-56 56H56L58 86Q0 108 -58 86Z','#ff6a5a',4)+f(bola(0,96,9),'#ffc233',3.4));
