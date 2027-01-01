// barra com anilhas, centro em (0,0), em escala com o corpo (cabeca = 108 de raio): barra olimpica de 2,2 m e anilhas de 45 cm um pouco exageradas, como na referencia
// n = anilhas de cada lado (10 = 500 kg, 0 = so a barra); w = meia distancia livre entre elas; verga = quanto as pontas descem com o peso; vies:1|-1 = vista de lado inclinada (supino), ponta de perto a esquerda (1) ou a direita (-1)
import {T,f,m,r,bola,grupo} from '../base/desenho.mjs';
const P='#3d3756',PS='#211b3a',PL='#645c86',AN='#ffb02e',LA='#f57c1f',ACO='#aeb6c8';
const raio=(i,n)=>i<n-3?118:i<n-2?102:i<n-1?86:70;
export const LARG=19;
export default ({n=10,w=236,verga=n*1.3,vies=0,...o}={})=>{const l=LARG,X=w+16+n*l+34;
  if(vies){let s='';const lado=(q,k,cx,cy)=>{let g='';for(let j=0;j<n;j++){const i=q>0?n-1-j:j,x=cx+q*i*l*.92*k,R=raio(i,n)*k,rx=R*.36;g+=f(bola(x,cy,rx,R),i%2?P:PS,4.7)+r(bola(x,cy,rx*.80,R*.80),PL,2.6)+(i>=n-3||i==0?r(bola(x,cy,rx*.9,R*.9),AN,5*k):'')}return g};
    // longe: menor, a frente das anilhas virada para nos; perto: maior
    const a=-vies*340,b=vies*270;s+=lado(vies,.70,b,44)+f(bola(b,44,13,19),LA,4)+r(`M${a} -56L${b} 44`,T,19)+r(`M${a} -56L${b} 44`,ACO,10)+r(`M${a} -59L${b} 41`,'#eef3ff',3);
    s+=lado(-vies,1,a,-56);const e=a-vies*n*l*.92;s+=f(bola(e-vies*4,-56,13,19),LA,4)+f(bola(e-vies*16,-56,8,12),ACO,4);return grupo(o,s)}
  const y=x=>verga*(Math.abs(x)/X)**2,B=`M${-X} ${y(X)}Q0 ${-y(X)} ${X} ${y(X)}`;let s=r(B,T,19)+r(B,ACO,10)+r(`M${-w} ${y(w)-3}Q0 ${-y(w)-3} ${w} ${y(w)-3}`,'#eef3ff',3);
  for(const q of[-1,1]){for(let i=n-1;i>=0;i--){const h=raio(i,n),x=q*(w+16+i*l),Y=y(x),c=i>=n-3?LA:i%2?P:PS;s+=f(`M${x-l/2} ${Y-h+6}Q${x-l/2} ${Y-h} ${x} ${Y-h}Q${x+l/2} ${Y-h} ${x+l/2} ${Y-h+6}V${Y+h-6}Q${x+l/2} ${Y+h} ${x} ${Y+h}Q${x-l/2} ${Y+h} ${x-l/2} ${Y+h-6}Z`,c,4)+r(`M${x+l*.18} ${Y-h+16}V${Y-h*.35}`,i>=n-3?'#ffb36b':PL,3)}
    if(n)s+=f(`M${q*w-7} ${y(w)-20}h14v40h-14z`,AN,4)+f(`M${q*(w+22+n*l)-7} ${y(X)-17}h14v32h-14z`,AN,4)}
  return grupo(o,s)};
