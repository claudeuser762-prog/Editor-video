// blusa listrada encolhida, centro em 0,0
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3} from '../base/desenho.mjs';
export default (o={})=>grupo(o,f('M-40 -34L-86 -30L-92 -2L-52 2L-46 60H46L52 2L92 -2L86 -30L40 -34Q0 -14 -40 -34Z','#e2452f')+corta('M-46 -34H46V60H-46Z',m('M-60 0H60V14H-60ZM-60 28H60V42H-60Z','#fff1da')+m('M-60 -40H-30V70H-60Z','#8b1f55','opacity=".35"'))+r('M-40 -34L-86 -30L-92 -2L-52 2L-46 60H46L52 2L92 -2L86 -30L40 -34Q0 -14 -40 -34Z',T,L)+r('M-18 -24Q0 -16 18 -24',T,3)+r('M-52 2L-50 -14M52 2L50 -14',T,3));
