// etiqueta com codigo de barras, entre as maos
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3} from '../base/desenho.mjs';
export default (o={})=>grupo(o,f('M-8 236l52 -14l12 44l-52 14z','#fff6ea',4)+[0,8,15,24,31].map((a,i)=>r(`M${6+a} ${243-a*.27}l5 18`,T,i%2?2.4:4)).join(''));
