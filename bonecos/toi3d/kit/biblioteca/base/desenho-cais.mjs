// Ajudantes do quadro do cais (tubo com sombra e brilho separados). So as pecas do cais usam.
export const T='#2c046a';                      // tinta
export const L=4.7;                            // contorno: 2,1% da cabeca de 220 px
export const n=x=>+x.toFixed(1);
export const f=(d,c,o={})=>`<path d="${d}" fill="${c}" stroke="${o.t??T}" stroke-width="${o.l??L}" stroke-linejoin="round" stroke-linecap="round" ${o.x??''}/>`;
export const m=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`;
export const r=(d,c=T,l=3,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
// tubo com contorno: tinta por baixo, cor por cima, sombra a esquerda, brilho a direita
export const tubo=(d,w,c,s,b)=>r(d,T,w+2*L)+r(d,c,w)+(s?r(d,s,w*.3,`transform="translate(${-w*.33} ${w*.06})"`):'')+(b?r(d,b,w*.09,`transform="translate(${w*.22} ${-w*.05})" opacity=".8"`):'');
export let ids=0;export const corta=(d,dentro)=>{const i='q'+ids++;return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${dentro}</g>`};
export const bola=(x,y,R)=>`M${x-R} ${y}A${R} ${R} 0 1 1 ${x+R} ${y}A${R} ${R} 0 1 1 ${x-R} ${y}Z`;

