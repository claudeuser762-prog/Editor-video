// pilha de caixas de pizza; base em (0,0). n = quantas; torto = inclinação de cada uma
import {T,L,f,m,r,corta,bola,grupo} from '../base/desenho.mjs';
export default (o={})=>{let s='';const n=o.n??20,h=17;for(let i=0;i<n;i++){const x=6*Math.sin(i*2.3)+(o.torto??0)*i*i*.05,y=-i*h;s+=f(`M${x-74} ${y-h}H${x+74}V${y}H${x-74}Z`,i%3?'#fff1da':'#f0d6ae',3.6)+m(`M${x-44} ${y-h+6}H${x+44}V${y-5}H${x-44}Z`,'#e2452f')+m(`M${x-73} ${y-h+2}h20v${h-4}h-20z`,T,'opacity=".14"')}return grupo(o,s)};
