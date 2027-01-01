// MOVIMENTOS dos bichos: BICHO.lhama.andar(t) devolve a pose. uso: lhama({x,y,k,pose:BICHO.lhama.andar(t)})
const {sin,cos,PI,max,abs}=Math,W=2*PI,pc=(t,n=2.7)=>t%n<.14;
export const BICHO={
 gaivota:{parado:t=>({cab:2*sin(t*1.7),pisca:pc(t)}),olhar:t=>({cab:t%2<1?-9:9,pisca:pc(t,1)}),andar:t=>{const s=sin(t*W*1.6);return{pe1:26*s,pe2:-26*s,cabX:7*cos(t*W*3.2),corpo:2*s}},bicar:t=>{const k=max(0,sin(t*W*.9))**2;return{corpo:24*k,cab:34*k,cabX:6*k}},voar:t=>({asa:1,bate:42*sin(t*W*2.4)+8,pe1:58,pe2:58,corpo:-6,cabY:3*sin(t*W*2.4)})},
 lhama:{parado:t=>({cab:2*sin(t*1.3),orelha:t%3<.25?10*sin(t*40):0,rabo:8*sin(t*3),pisca:pc(t)}),mascar:t=>({cab:3*sin(t*W*1.4),masca:2*sin(t*W*2.8),pisca:pc(t)}),andar:t=>{const u=t*W*.95,q=f=>({p:22*sin(u+f),j:18+16*max(0,cos(u+f))}),r={};[0,PI,PI*1.5,PI*.5].forEach((f,i)=>{const z=q(f);r['p'+(i+1)]=z.p-6;r['j'+(i+1)]=z.j});return{...r,corpoY:4+2*cos(2*u),cab:4*sin(2*u),rabo:12*sin(u)}}},
 urso:{parado:t=>({resp:.012*sin(t*2),cab:1.5*sin(t*1.1),pisca:pc(t)}),assar:t=>({resp:.012*sin(t*2),bE:5*sin(t*1.6),cab:-3+2*sin(t*1.6),pisca:pc(t)}),rir:t=>({resp:.03*abs(sin(t*W*2)),cab:-7+3*sin(t*W*2),corpo:-2+1.5*sin(t*W*2),pisca:1}),acenar:t=>({bD:-118+16*sin(t*W*1.6),cab:4,pisca:pc(t)})},
 pintinho:{parado:t=>({estica:1+.015*sin(t*3),pisca:pc(t)}),bater:t=>({asa:34+34*sin(t*W*5),estica:1+.03*sin(t*W*5)}),pular:t=>{const u=(t%.55)/.55;return{pulo:46*4*u*(1-u),estica:1+.09*(sin(PI*u)-.5),asa:60*sin(PI*u)}},piar:t=>({pia:t%.6<.28?1:0,giro:3*sin(t*6),pisca:pc(t)})}
};
