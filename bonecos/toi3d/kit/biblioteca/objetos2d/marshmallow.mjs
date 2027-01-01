// palito com marshmallow, de (x0,y0) na mao ate (x1,y1) na ponta
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3} from '../base/desenho.mjs';
const palito=(x0,y0,x1,y1,c='#fff6ea')=>r(`M${x0} ${y0}L${x1} ${y1}`,T,13)+r(`M${x0} ${y0}L${x1} ${y1}`,'#9a6240',6)+`<g transform="translate(${x1} ${y1}) rotate(${Math.atan2(y1-y0,x1-x0)*180/Math.PI})">`+f('M-22 -17Q-22 -21 -16 -21H16Q22 -21 22 -17V17Q22 21 16 21H-16Q-22 21 -22 17Z',c)+m('M10 -18Q19 -18 19 -14V14Q19 18 10 18Z','#b5703a')+'</g>';
export default palito;
