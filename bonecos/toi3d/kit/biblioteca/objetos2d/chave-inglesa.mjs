// chave inglesa; punho em (0,0), boca para cima
import {f,r,grupo} from '../base/desenho.mjs';
export default (o={})=>`<g transform="translate(${o.x??0} ${o.y??0}) rotate(${o.giro??0}) scale(${o.k??1})">`+f('M-10 34Q0 44 10 34L12 -76Q34 -88 30 -118L12 -104V-92H-12V-104L-30 -118Q-34 -88 -12 -76Z','#c9cbe0')+r('M4 20V-70','#fff',4)+'</g>';
