// MICROFONE de reportagem com cubo colorido. o={t:'TV',c}. cabeca em cima (0,-90), mao em (0,60)
import {T,L,f,m,r,corta,bola,tubo,grupo,flor,mao,PRETO,pele1} from '../base/desenho.mjs';
export default (o={})=>grupo(o,f('M-19 -30H19L13 150H-13Z','#33306f')+r('M-6 40V136','#7a78c0',5)+f(bola(0,-92,40,46),'#4a4668')+r('M-32 -104Q0 -84 32 -104M-34 -84Q0 -62 34 -84M-18 -128Q-26 -92 -14 -54M18 -128Q26 -92 14 -54','#8a86b0',4)+f('M-44 -46H44V20H-44Z',o.c??'#e2452f')+`<text x="0" y="4" font-family="Arial" font-weight="900" font-size="44" text-anchor="middle" fill="#fff6ea">${o.t??'TV'}</text>`);
