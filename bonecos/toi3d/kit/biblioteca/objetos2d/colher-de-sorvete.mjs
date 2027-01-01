// colher de sorvete com um resto de morango; o cabo comeca em (0,0) e sobe
import {T,r,f} from '../base/desenho-cais.mjs';
export const desenho=x=>r(`M${x+159} 470L${x+170} 388`,T,17)+r(`M${x+159} 470L${x+170} 388`,'#c9c6dc',9)+f(`M${x+150} 384A25 25 0 0 1 ${x+199} 390Q${x+174} 398 ${x+150} 384Z`,'#e6e4f2',{l:4})+f(`M${x+152} 382A23 23 0 0 1 ${x+197} 388Q${x+176} 370 ${x+152} 382Z`,'#ff8fb0',{l:3.4});
export default (o={})=>`<g transform="translate(${o.x??0} ${o.y??0}) scale(${o.k??1}) translate(-159 -470)">${desenho(0)}</g>`;
