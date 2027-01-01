// SORVETEIRA: lenco amarelo de bolinhas, avental, colher na mao. Cabeca em (0,0); escala 1 = raio 92
// O braco apoiado fica separado (apoio) para passar por cima do balcao; apoio(yb) recebe a altura do balcao no quadro original.
import {pessoa} from '../base/desenho.mjs';
import colherSolta from '../objetos2d/colher-de-sorvete.mjs';
import {T,L,n,f,m,r,tubo,corta,bola} from '../base/desenho-cais.mjs';
import {desenho as colher} from '../objetos2d/colher-de-sorvete.mjs';
const K='#b06a43',KS='#8b4560',KL='#cf8a5c';
export function dona(){
  let s='';const x=1318,y=392,R=92;
  // cabelo atras
  s+=f(`M${x-96} ${y+2}C${x-112} ${y+40} ${x-100} ${y+84} ${x-66} ${y+88}C${x-30} ${y+100} ${x+30} ${y+100} ${x+66} ${y+88}C${x+102} ${y+84} ${x+112} ${y+36} ${x+96} ${y}Z`,'#33203d');
  // braco levantado com a colher
  s+=tubo(`M${x+66} 512Q${x+122} 540 ${x+140} 566Q${x+160} 530 ${x+158} 492`,46,'#e2452f','#a3285a','#ff8a66');
  const tr=`M${x-60} 474C${x-92} 488 ${x-96} 540 ${x-98} 640H${x+98}C${x+96} 540 ${x+92} 488 ${x+60} 474Z`;
  s+=f(tr,'#e2452f')+corta(tr,m(`M${x-110} 460H${x-66}C${x-76} 520 ${x-74} 600 ${x-74} 650H${x-110}Z`,'#a3285a'));
  const av=`M${x-46} 500H${x+46}L${x+58} 650H${x-58}Z`;
  s+=f(av,'#fff1da',{l:4})+corta(av,m(`M${x-70} 490h30l-8 170h-30z`,'#dcc4da'))+r(`M${x-46} 500L${x-40} 470M${x+46} 500L${x+40} 470`,T,17)+r(`M${x-46} 500L${x-40} 470M${x+46} 500L${x+40} 470`,'#fff1da',9);
  s+=f(`M${x-13} 530L${x} 560L${x+13} 530Z`,'#e9a14b',{l:3})+f(`M${x-17} 531A17 17 0 0 1 ${x+17} 531Z`,'#ff8fb0',{l:3});
  // cabeca
  const cb=bola(x,y,R);
  s+=f(cb,K)+corta(cb,m(`${bola(x,y,R+6)} ${bola(x+15,y+5,R+1)}`,KS,'fill-rule="evenodd"')+`<ellipse cx="${x+42}" cy="${y+44}" rx="19" ry="10" fill="#e2604a" opacity=".35"/><ellipse cx="${x-56}" cy="${y+44}" rx="17" ry="10" fill="#e2604a" opacity=".35"/>`);
  // cabelo da frente + lenco
  s+=f(`M${x-94} ${y+6}C${x-90} ${y-30} ${x-60} ${y-44} ${x-14} ${y-42}C${x+40} ${y-46} ${x+88} ${y-34} ${x+94} ${y+6}C${x+78} ${y-14} ${x+50} ${y-22} ${x+18} ${y-20}C${x-20} ${y-26} ${x-66} ${y-24} ${x-94} ${y+6}Z`,'#33203d',{x:'transform="translate(0 -13)"'});
  const lc=`M${x-96} ${y-22}C${x-92} ${y-78} ${x-50} ${y-106} ${x} ${y-106}C${x+50} ${y-106} ${x+92} ${y-78} ${x+96} ${y-22}C${x+50} ${y-48} ${x-50} ${y-48} ${x-96} ${y-22}Z`;
  s+=f(`M${x+78} ${y-66}C${x+100} ${y-104} ${x+134} ${y-98} ${x+126} ${y-70}C${x+140} ${y-52} ${x+118} ${y-34} ${x+88} ${y-48}Z`,'#ffc233');
  s+=f(lc,'#ffc233')+corta(lc,m(`M${x-110} ${y-10}C${x-104} ${y-80} ${x-70} ${y-104} ${x-34} ${y-112}H${x-120}Z`,'#d98a2b')+[[-52,-62],[-20,-80],[16,-64],[48,-82],[68,-50],[-74,-38],[-14,-100]].map(([a,b])=>m(bola(x+a,y+b,6),'#fff7e0')).join(''))+r(lc,T,L);
  // rosto olhando para ele
  const ex=x-20,ey=y+8;
  for(const a of [-34,35]){const X=ex+a,w=25,h=31;
    s+=m(`M${X-w+5} ${ey}H${X+w-5}C${X+w-4} ${ey+h*.8} ${X+w*.5} ${ey+h} ${X} ${ey+h}C${X-w*.5} ${ey+h} ${X-w+4} ${ey+h*.8} ${X-w+5} ${ey}Z`,T)+r(`M${X-w} ${ey}H${X+w}`,T,8)+m(bola(X-6,ey+12,4.6),'#b9a5e8');}
  s+=r(`M${ex-61} ${ey-4}l-8 -7M${ex+62} ${ey-3}l8 -8`,T,5);
  s+=r(`M${ex-58} ${ey-19}Q${ex-34} ${ey-28} ${ex-12} ${ey-20}M${ex+14} ${ey-24}Q${ex+38} ${ey-36} ${ex+60} ${ey-22}`,T,7);
  s+=r(`M${ex-16} ${ey+50}Q${ex+6} ${ey+60} ${ex+22} ${ey+43}`,T,6)+r(`M${ex+20} ${ey+40}q6 1 7 6`,T,4);
  s+=f(bola(x+92,y+44,9),'#ffd66b',{l:3.4});
  // mao e colher
  s+=colher(x);
  const hx=x+160;s+=f(`M${hx-24} 484C${hx-28} 460 ${hx-14} 448 ${hx+2} 449C${hx+22} 450 ${hx+28} 466 ${hx+22} 486C${hx+14} 500 ${hx-18} 500 ${hx-24} 484Z`,K,{l:4});
  for(const Y of [455,469,483]) s+=r(`M${hx-20} ${Y}H${hx+4}`,T,20)+r(`M${hx-20} ${Y}H${hx+4}`,KL,13);
  return s;
}
// braco apoiado no balcao, por cima do carrinho
export function apoio(yb){const x=1318;let s=tubo(`M${x-72} 514Q${x-124} 530 ${x-134} ${yb-20}`,46,'#e2452f','#a3285a','#ff8a66');
  const hx=x-140,hy=yb-6;for(const [a,b] of [[-26,6],[-14,11],[0,12]]) s+=r(`M${hx} ${hy-6}L${hx+a} ${hy+b}`,T,21)+r(`M${hx} ${hy-6}L${hx+a} ${hy+b}`,K,14);
  return s+f(bola(hx+4,hy-8,17),K,{l:4})+r(`M${hx+6} ${hy-6}L${hx+22} ${hy+6}`,T,21)+r(`M${hx+4} ${hy-7}L${hx+22} ${hy+6}`,K,14)}

// versao com juntas (corpo inteiro): so entra em movimento; parada, vale o desenho original acima
const lenco=()=>{let s='';const x=0,y=0;
  const lc=`M${x-96} ${y-22}C${x-92} ${y-78} ${x-50} ${y-106} ${x} ${y-106}C${x+50} ${y-106} ${x+92} ${y-78} ${x+96} ${y-22}C${x+50} ${y-48} ${x-50} ${y-48} ${x-96} ${y-22}Z`;
s+=f(`M${x-94} ${y+6}C${x-90} ${y-30} ${x-60} ${y-44} ${x-14} ${y-42}C${x+40} ${y-46} ${x+88} ${y-34} ${x+94} ${y+6}C${x+78} ${y-14} ${x+50} ${y-22} ${x+18} ${y-20}C${x-20} ${y-26} ${x-66} ${y-24} ${x-94} ${y+6}Z`,'#33203d',{x:'transform="translate(0 -13)"'});
  s+=f(`M${x+78} ${y-66}C${x+100} ${y-104} ${x+134} ${y-98} ${x+126} ${y-70}C${x+140} ${y-52} ${x+118} ${y-34} ${x+88} ${y-48}Z`,'#ffc233');
  s+=f(lc,'#ffc233')+corta(lc,m(`M${x-110} ${y-10}C${x-104} ${y-80} ${x-70} ${y-104} ${x-34} ${y-112}H${x-120}Z`,'#d98a2b')+[[-52,-62],[-20,-80],[16,-64],[48,-82],[68,-50],[-74,-38],[-14,-100]].map(([a,b])=>m(bola(x+a,y+b,6),'#fff7e0')).join(''))+r(lc,T,L);
  return `<g transform="scale(1.174)">${s}</g>`+f(bola(108,52,10),'#ffd66b',{l:3.4})};
export const sorveteira={alto:70,dono:{depois:'D'},pele:[K,KS,KL],roupa:['#e2452f','#a3285a','#ff8a66'],calca:['#3a3a7c','#23235a','#6a6ab0'],sapato:['#fff3df','#e2452f'],vira:-.6,pup:[-.6,0],boca:'torta',cora:'#e2604a',cilios:1,sE:[-19,-28,-20],sD:[-24,-36,-22],
 frente:f('M-54 127H54L72 372H-72Z','#fff1da',{l:4})+m('M-52 129h26l-12 241h-32z','#dcc4da')+r('M-54 127L-46 104M54 127L46 104',T,19)+r('M-54 127L-46 104M54 127L46 104','#fff1da',10)+f('M-16 190L0 226L16 190Z','#e9a14b',{l:3})+f('M-20 191A20 20 0 0 1 20 191Z','#ff8fb0',{l:3}),
 atrasCab:f('M-112 2C-130 47 -117 98 -77 103C-35 117 35 117 77 103C119 98 131 42 112 0Z','#33203d'),cabelo:lenco(),
 bE:['-66 150','-124 214','-100 292'],mE:['solta',0],bD:['68 150','140 206','150 140'],mD:['punho',0],depois:colherSolta({x:146,y:112,k:1.1})};
export default (o={})=>o.pose?pessoa({x:0,y:0,k:1,...sorveteira,...o}):`<g transform="translate(${o.x??0} ${o.y??0}) scale(${o.k??1}) translate(-1318 -392)">${dona()+(o.semApoio?'':apoio(o.balcao??606))}</g>`;
