// engrenagem de relogio, centro em (0,0), raio 34
import {T,f,r,bola,grupo} from '../base/desenho.mjs';
export default (o={})=>{let p='';for(let i=0;i<20;i++){const a=i*Math.PI/10+.08,b=a+.16,q=i%2?27:35;p+=`${i?'L':'M'}${(q*Math.cos(a)).toFixed(1)} ${(q*Math.sin(a)).toFixed(1)}L${(q*Math.cos(b)).toFixed(1)} ${(q*Math.sin(b)).toFixed(1)}`}
 return grupo(o,f(p+'Z',o.c??'#ffc233',4)+r('M-14 -14q8 -8 20 -5','#fff1a0',4)+f(bola(0,0,9),'#8a4a2e',3.6))};
