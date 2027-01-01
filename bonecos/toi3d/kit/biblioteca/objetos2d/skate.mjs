// skate visto de lado, centro da prancha em (0,0), 760 px de ponta a ponta
import {T,f,m,r,bola} from '../base/desenho.mjs';
export default (o={})=>{const roda=x=>f(bola(x,62,38),'#ffc233',10)+m(bola(x,62,15),'#fff3df')+r(bola(x,62,15),T,6),p='M-380 -58Q-350 -30 -290 -20H290Q350 -30 380 -58Q392 -34 372 -14Q340 16 284 16H-284Q-340 16 -372 -14Q-392 -34 -380 -58Z';
 return `<g transform="translate(${o.x??0} ${o.y??0}) rotate(${o.giro??0}) scale(${o.k??1})">`+f('M-250 10h90l-18 40h-54zM160 10h90l-18 40h-54z','#b9b6cc',10)+roda(-205)+roda(205)+f(p,'#e8553f',10)+m('M-372 -18Q-340 12 -284 12H284Q340 12 372 -18L366 -4Q336 24 284 14H-284Q-336 24 -366 -4Z','#8b1f55')+r('M-290 -18H290','#ff9a80',5)+r(p,T,10)+'</g>'};
