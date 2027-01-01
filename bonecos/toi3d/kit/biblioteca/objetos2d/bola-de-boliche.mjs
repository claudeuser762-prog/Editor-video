// bola de boliche; centro em (0,0), raio 58. c = [cor, sombra, luz]
import {T,f,m,r,corta,bola,grupo} from '../base/desenho.mjs';
export default ({c=['#2fa3c0','#1f4f94','#8fe4f0'],...o}={})=>{const d=bola(0,0,58);return grupo(o,f(d,c[0])+corta(d,m(bola(0,0,62)+bola(12,-8,56),c[1],'fill-rule="evenodd"')+r('M-34 20Q-6 -2 30 24M-30 -26Q0 -10 20 -44',c[2],5,'opacity=".55"'))+r(d,T,4.7)+m(bola(8,-24,7,8)+bola(28,-18,6.5,7.5)+bola(16,-3,7.5,8.5),T)+`<ellipse cx="-20" cy="-30" rx="13" ry="7" transform="rotate(-38 -20 -30)" fill="#fff" opacity=".85"/>`)};
