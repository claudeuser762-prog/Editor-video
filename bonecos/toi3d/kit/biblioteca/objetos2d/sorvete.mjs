// sorvete de 4 bolas com cereja; ponta da casquinha em (0,0)
import {T,L,n,f,m,r,tubo,corta,bola} from '../base/desenho-cais.mjs';
// bolas: quantas sobram, contando de baixo (4 = inteiro, com cereja; 0 = so a casquinha); soBolas:1 = as bolas sem a casquinha
export const desenho=({bolas=4,soBolas}={})=>{let s='';
  const cx=958;
  if(!soBolas)s+=f(`M${cx-33} 646L${cx-3} 752Q${cx} 758 ${cx+3} 752L${cx+33} 646Z`,'#e9a14b');
  if(!soBolas)s+=corta(`M${cx-33} 646L${cx-3} 752Q${cx} 758 ${cx+3} 752L${cx+33} 646Z`,m(`M${cx-40} 640h22l26 120h-30z`,'#b96f35')+r(`M${cx-30} 662l46 52M${cx-8} 646l34 38M${cx+30} 662l-46 52M${cx+8} 646l-34 38`,'#a45a2a',2.6));
  if(!bolas&&!soBolas)s+=f(`M${cx-34} 646A34 9 0 0 0 ${cx+34} 646A34 9 0 0 0 ${cx-34} 646Z`,'#8a4a2c',{l:4});
  const b=[[640,'#ff8fb0','#d75f9a','#ffc6d8'],[594,'#fff0d0','#d9bdd0','#ffffff'],[550,'#8fdfae','#54aa9e','#cbf5d8'],[507,'#8b4a2f','#5d2b3d','#b9724f']].slice(0,bolas);
  b.forEach(([y,c,sb,l],i)=>{const w=39-i*2,x=cx+[0,3,-3,2][i];
    const d=`M${x-w} ${y+8}C${x-w-2} ${y-20} ${x-w*.6} ${y-32} ${x} ${y-32}C${x+w*.6} ${y-32} ${x+w+2} ${y-20} ${x+w} ${y+8}Q${x+w} ${y+19} ${x+w*.66} ${y+13}Q${x+w*.4} ${y+25} ${x+w*.1} ${y+14}Q${x-w*.2} ${y+26} ${x-w*.5} ${y+14}Q${x-w} ${y+20} ${x-w} ${y+8}Z`;
    s+=f(d,c)+corta(d,m(`${bola(x,y,60)} ${bola(x+15,y-2,w+2)}`,sb,'fill-rule="evenodd" opacity=".8"')+r(`M${x+8} ${y-22}q14 3 18 14`,l,5))+r(d,T,L)});
  if(bolas>3)s+=f(bola(cx+3,466,11),'#e5242f',{l:4})+r(`M${cx+4} 456q3 -13 14 -17`,T,3.6)+m(bola(cx+7,462,3),'#ffb5ae');
  return s};
export default (o={})=>`<g transform="translate(${o.x??0} ${o.y??0}) scale(${o.k??1}) translate(-958 -755)">${desenho(o)}</g>`;
