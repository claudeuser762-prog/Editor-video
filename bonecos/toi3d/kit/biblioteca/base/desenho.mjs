// BASE DO DESENHO 2D. Unidades locais: cabeca no (0,0) com R=108; contorno 4.7 (2,1% da cabeca). k = escala no quadro.
import {articulado} from './juntas.mjs';
const T='#2c046a',L=4.7,R=108;let ids=0;
const f=(d,c,l=L,x='')=>`<path d="${d}" fill="${c}" stroke="${T}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const m=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`;
const r=(d,c=T,l=3,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const corta=(d,s)=>{const i='k'+ids++;return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${s}</g>`};
const bola=(x,y,q,w=q)=>`M${x-q} ${y}A${q} ${w} 0 1 1 ${x+q} ${y}A${q} ${w} 0 1 1 ${x-q} ${y}Z`;
const cam=p=>p.length==3?`M${p[0]}Q${p[1]} ${p[2]}`:'M'+p.join('L');
const tubo=(d,w,[c,s,b])=>r(d,T,w+2*L)+r(d,c,w)+r(d,s,w*.3,`transform="translate(${-w*.33} ${w*.05})"`)+(b?r(d,b,w*.08,`transform="translate(${w*.24} ${-w*.05})" opacity=".8"`):'');
export const PRETO=['#1d1826','#54418f','#3b3352','#8a76c9'];
// mao: 3 dedos e polegar. ang = direcao dos dedos (graus, 0 = direita)
function mao(x,y,ang,tipo,P,lado=1,k=1){if(tipo=='nada')return'';
  const [c,s,l,li]=P,D=li??T;let o='';
  const dedo=(d,w=18)=>r(d,T,w+7.5)+r(d,c,w)+(li?r(d,li,2.3,`transform="translate(0 ${-w*.26})" opacity=".8"`):r(d,l,w*.22,`transform="translate(0 ${-w*.22})"`));
  if(typeof tipo=='number'){const q=Math.max(0,Math.min(1,tipo)),v=(a,b)=>a+(b-a)*q;o+=f(bola(v(0,2),0,v(22,23)),c,4);[-1,0,1].forEach(i=>{const t=i*24*q*Math.PI/180;o+=dedo(`M${v(6,18*Math.cos(t))} ${v(i*13,18*Math.sin(t))}L${v(21,(i?48:53)*Math.cos(t))} ${v(i*13,(i?48:53)*Math.sin(t))}`,v(13,18))});o+=dedo(`M${v(-6,4)} ${lado*v(16,14)}L${v(11,20)} ${lado*v(21,42)}`,v(13,18))}
  else if(tipo=='apoia'){o+=dedo(`M10 ${-lado*12}L6 ${-lado*56}`)+dedo(`M16 ${-lado*12}L15 ${-lado*62}`)+dedo(`M8 ${lado*10}L16 ${lado*44}`)+f('M-20 -17Q0 -26 18 -27Q29 -26 28 0Q29 26 18 27Q0 26 -20 17Q-26 0 -20 -17Z',c,4)+dedo(`M21 ${-lado*8}L22 ${-lado*58}`)}   // palma para cima, sustentando algo
  else if(tipo=='aponta'||tipo=='joia'||tipo=='pinca'||tipo=='dois'){o+=tipo=='dois'?dedo('M8 -13L55 -27',17):'';o+=tipo=='aponta'?dedo('M8 -12L54 -14',17):'';o+=f('M-20 -20Q8 -28 20 -18Q28 0 20 19Q2 28 -20 20Q-26 0 -20 -20Z',c,4);for(const q of tipo=='aponta'||tipo=='dois'?[1,14]:[-13,0,13])o+=dedo(`M6 ${q}L20 ${q}`,12);o+=tipo=='dois'?dedo('M8 0L60 5',17):tipo=='joia'?dedo(`M2 ${lado*14}L6 ${lado*44}`,17):tipo=='pinca'?dedo(`M4 ${lado*16}L34 ${lado*8}`,14)+dedo(`M14 ${-lado*10}L36 ${lado*2}`,14):dedo(`M-8 ${lado*16}L12 ${lado*15}`,12)}
  else if(tipo=='aberta'){for(const [a,q] of [[-24,48],[0,53],[24,48]]){const t=a*Math.PI/180;o+=dedo(`M${18*Math.cos(t)} ${18*Math.sin(t)}L${q*Math.cos(t)} ${q*Math.sin(t)}`)}o+=dedo(`M4 ${lado*14}L20 ${lado*42}`)+f(bola(2,0,23),c,4)+r(`M-4 ${lado*4}q10 ${lado*10} 18 4`,D,2.4,'opacity=".7"')}
  else if(tipo=='plana'){const y=v=>v*lado;o+=f(`M-24 ${y(-16)}Q-6 ${y(-26)} 12 ${y(-18)}L44 ${y(-3)}Q58 ${y(3)} 55 ${y(12)}Q54 ${y(17)} 46 ${y(17)}H-18Q-30 ${y(10)} -24 ${y(-16)}Z`,c,4)+r(`M22 ${y(5)}Q36 ${y(3)} 46 ${y(8)}M14 ${y(-4)}Q30 ${y(-6)} 42 ${y(-1)}`,D,2.6)}      // palma no chao, vista de lado; lado = sinal do chao
  else if(tipo=='punho'){o+=f('M-20 -20Q8 -28 20 -18Q28 0 20 19Q2 28 -20 20Q-26 0 -20 -20Z',c,4);for(const q of [-13,0,13])o+=dedo(`M6 ${q}L20 ${q}`,12);o+=dedo(`M-8 ${lado*16}L10 ${lado*20}`,12)}
  else {o+=f('M-20 -19Q4 -25 14 -19Q22 0 14 20Q-4 25 -20 19Z',c,4);for(const q of [-13,0,13])o+=dedo(`M8 ${q}Q32 ${q} 30 ${q+4}`,13);o+=dedo(`M-6 ${lado*17}Q8 ${lado*28} 18 ${lado*22}`,13)}
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${k})">${o}</g>`;
}
// ROSTO em pecas separadas: olho (i=0 esquerdo, 1 direito), sobrancelha e boca. rosto() junta as tres.
// tres = vista de tres quartos: o olho de longe fica mais estreito e mais perto do centro
const olhoX=(o,i)=>(o.vira??0)*30+(o.tres?(i==(o.tres>0?1:0)?.92:1):1)*(i?38:-38),olhoW=(o,i)=>o.tres?(i==(o.tres>0?1:0)?24:31):i?(o.vira<0?30:28):(o.vira>0?30:28);
function olho(o,i){if(o.novo)return olhoN(o,i);const P=o.pele,pr=P===PRETO,ey=o.ey??15;let s='';const ab=o.abre??1,w=olhoW(o,i);
  const X=olhoX(o,i),H=(o.olhoH??36)*ab;if(o.fecha||ab<.16){const c=o.fecha=='ri'?-1:1,y=ey+(c<0?22:16);s+=r(o.fecha=='forte'?`M${X-w+6} ${ey+4}L${X+(i?-w+10:w-10)} ${ey+17}L${X-w+6} ${ey+30}`.replace(/M[\d.-]+ ([\d.-]+)L([\d.-]+) ([\d.-]+)L[\d.-]+ ([\d.-]+)/,(_,a,b,c,d)=>`M${i?X+w-6:X-w+6} ${a}L${b} ${c}L${i?X+w-6:X-w+6} ${d}`):`M${X-w} ${y}Q${X} ${y+c*20} ${X+w} ${y}`,pr?'#fff':T,8.5)}else if(o.redondo){const q=30*ab,Y=ey+14;s+=(pr?m(bola(X,Y,w,q),'#fff'):f(bola(X,Y,w,q),'#fff',5))+m(bola(X+(o.pup?.[0]??0)*w*.4,Y+(o.pup?.[1]??0)*10,o.pupR??9),pr?P[0]:T)}else{
    if(pr){const d=`M${X-w} ${ey}H${X+w}C${X+w} ${ey+H*.75} ${X+w*.55} ${ey+H} ${X} ${ey+H}C${X-w*.55} ${ey+H} ${X-w} ${ey+H*.75} ${X-w} ${ey}Z`;s+=m(d,'#fff');if(o.pup)s+=corta(d,m(bola(X+o.pup[0]*w*.42,ey+9+o.pup[1]*10,9.5),P[0]))}
    else{const u=w-6;s+=m(`M${X-u} ${ey}H${X+u}C${X+u} ${ey+H*.75} ${X+u*.5} ${ey+H} ${X} ${ey+H}C${X-u*.5} ${ey+H} ${X-u} ${ey+H*.75} ${X-u} ${ey}Z`,T)+r(`M${X-w} ${ey}H${X+w}`,T,8.5)+m(bola(X+(o.pup?.[0]??-.3)*12,ey+12,5),'#b9a5e8');if(o.cilios)s+=r(i?`M${X+w} ${ey-2}l9 -9`:`M${X-w} ${ey-2}l-9 -9`,T,5.5)}}if(o.lagrima)s+=[0,.5].map(z=>{const k=(o.lagrima+z)%1;return m(`M${X+(i?16:-16)} ${ey+34+k*52}q-9 14 0 20q9 -6 0 -20z`,'#7fd0ff',`opacity="${1-k*.6}"`)}).join('');
  return s}
function sobrancelha(o,i){if(o.novo)return sobrancelhaN(o,i);const P=o.pele,pr=P===PRETO,ey=o.ey??15;let s='';const ti=pr?'#cbbaf3':T,X=olhoX(o,i),w=olhoW(o,i);const [a0,a1,a2]=(i?o.sD:o.sE)??[-22,-27,-22];s+=r(`M${X-w} ${ey+a0}Q${X} ${ey+a1*1.35} ${X+w} ${ey+a2}`,o.corS??ti,o.lS??9);return s}
function boca(o){if(o.novo)return bocaN(o);const P=o.pele,pr=P===PRETO,ey=o.ey??15;let s='';const h=(o.vira??0)*30;
  const by=ey+58+(o.bocaY??0),b=pr?'#f1e9ff':T,x=h*1.1;
  const ab2=(w,H,y=0)=>`M${x-w} ${by+y}Q${x} ${by+y-H*.35} ${x+w} ${by+y}Q${x+w*.8} ${by+y+H} ${x} ${by+y+H}Q${x-w*.8} ${by+y+H} ${x-w} ${by+y}Z`,abre=(d,lin,dt)=>(pr?f(d,'#7a2a55',5).replace(T,'#f1e9ff'):m(d,T))+corta(d,(lin?m(bola(x,by+lin,14,8),'#ff7f9a'):'')+(dt?m(`M${x-40} ${by-14}h80v${dt}h-80z`,'#fff'):''));
  if(o.boca=='a')s+=abre(ab2(17,26,-6),16);else if(o.boca=='e')s+=abre(ab2(24,15,-3),0,14);else if(o.boca=='u')s+=abre(bola(x,by,8,9),0);else if(o.boca=='grito')s+=abre(ab2(25,36,-8),26,10);else if(o.boca=='choro')s+=abre(`M${x-26} ${by+16}Q${x} ${by-20} ${x+26} ${by+16}Q${x} ${by+26} ${x-26} ${by+16}Z`,16);
  else if(o.boca=='dentes'){const d=`M${x-24} ${by-8}H${x+24}Q${x+30} ${by+1} ${x+24} ${by+10}H${x-24}Q${x-30} ${by+1} ${x-24} ${by-8}Z`;s+=f(d,'#fff',5)+r(`M${x-24} ${by+1}H${x+24}M${x-9} ${by-8}V${by+10}M${x+9} ${by-8}V${by+10}`,T,3)}
  else if(o.boca=='sorriso'){const d=`M${x-31} ${by-13}Q${x} ${by-5} ${x+31} ${by-13}Q${x+27} ${by+17} ${x} ${by+17}Q${x-27} ${by+17} ${x-31} ${by-13}Z`;s+=f(d,'#fff',5)+corta(d,r(`M${x-34} ${by+2}Q${x} ${by+7} ${x+34} ${by+2}M${x-15} ${by-14}V${by+18}M${x} ${by-14}V${by+18}M${x+15} ${by-14}V${by+18}`,T,2.6))}
  else if(o.boca=='onda')s+=r(`M${x-22} ${by}q7 -10 15 0t15 0t14 -2`,b,6);
  else if(o.boca=='o')s+=pr?m(bola(x,by,11,13),'#f1e9ff')+m(bola(x,by+2,7,8.5),'#8a2f5c'):m(bola(x,by,10,12),T);
  else if(o.boca=='ri')s+=(pr?f(`M${x-24} ${by-10}Q${x} ${by-4} ${x+24} ${by-12}Q${x+20} ${by+22} ${x} ${by+22}Q${x-20} ${by+20} ${x-24} ${by-10}Z`,'#7a2a55',5).replace(T,'#f1e9ff'):m(`M${x-24} ${by-10}Q${x} ${by-4} ${x+24} ${by-12}Q${x+20} ${by+22} ${x} ${by+22}Q${x-20} ${by+20} ${x-24} ${by-10}Z`,T))+m(bola(x,by+13,9,5),'#ff7f9a');
  else s+=r({sem:'M0 0',triste:`M${x-18} ${by+3}Q${x} ${by-8} ${x+18} ${by+2}`,reta:`M${x-15} ${by}H${x+15}`,sorri:`M${x-20} ${by-5}Q${x} ${by+10} ${x+21} ${by-10}`,torta:`M${x-18} ${by+3}Q${x+2} ${by+4} ${x+17} ${by-6}`}[o.boca??'reta'],b,o.boca=='sem'?0:6.5);
  return s}
// ROSTO NOVO (Escola). So entra com `novo:1`, que toda expressao de expressoes.mjs traz; sem ele vale o desenho aprovado.
// olho: oval alto; palp:[fora,dentro] = quanto a palpebra desce em cada ponta (0 a 1), palpD = so no olho direito; pup:[x,y] = olhar; brilho 0 a 1; pupK = tamanho da pupila
// fecha: 1 dormindo, 'ri' ^ ^, 'forte' > <, 'pisca' = so o direito. extras: rubor 0 a 1 (bochecha rosa), suor 1|2|3, lagrima, roxo (hematoma), olheira, sopro
const meioY=o=>(o.ey??15)+11,sobe=(o,i)=>i&&o.palpD?o.palpD:o.palp??[0,0];
function olhoN(o,i){const pr=o.pele===PRETO,X=olhoX(o,i),esc=olhoW(o,i)/28,w=(pr?24:21)*esc,h=28*(o.abre??1)*(o.olhoK??1),Y=meioY(o),q=i?1:-1,c=pr?'#fff':T,fe=o.fecha=='pisca'?(i?1:0):o.fecha;let s='';
  if(fe||h<5){const y=Y+6,W=w+3;s=fe=='forte'?r(`M${X+q*W} ${y-14}L${X-q*W*.7} ${y-1}L${X+q*W} ${y+12}`,c,8):fe=='ri'?r(`M${X-W} ${y+7}Q${X} ${y-25} ${X+W} ${y+7}`,c,8.5):r(`M${X-W} ${y-3}Q${X} ${y+15} ${X+W} ${y-3}`,c,8)+(pr?'':r(`M${X+q*W} ${y-3}l${q*7} -3`,T,5.5))}
  else{const [a0,b0]=sobe(o,i),mi=pr&&!o.solto?(CORTE.justo?.27:.15):0,a=Math.max(a0,mi),b=Math.max(b0,mi),yf=Y-h+2*h*a,yd=Y-h+2*h*b,xf=X+q*(w+14),xd=X-q*(w+14),cob=`M${xf} ${yf}L${xd} ${yd}V${Y+h+20}H${xf}Z`,ov=bola(X,Y,w,h),px=(o.pup?.[0]??0)*w*.36,py=(o.pup?.[1]??0)*h*.2,br=o.brilho??1,k=o.pupK??1;
    const lx=t=>[X+q*w*t,yf+(yd-yf)*((w+14-w*t)/(2*w+28))];
    let d=m(ov,c);const vis=2*h*(1-(a+b)/2),pcy=Y+h-vis*.5+py*.8,pry=Math.min(vis*.4,w*.84)*k;if(pr)d+=m(bola(X+px,pcy,Math.min(w*.72,pry*1.05)*k,pry),PRETO[0]);
    const B=pr?[X+px-w*.22,pcy-pry*.36,Math.min(w*.23,pry*.36)*k,X+px+w*.26,pcy+pry*.4,Math.min(w*.12,pry*.18)*k]:[X+px*1.1-w*.3,Y+py-h*.36+2*h*Math.max(a,b)*.55,w*.24,X+px*.9+w*.24,Y+py+h*.42,w*.13];
    if(br)d+=m(bola(B[0],B[1],B[2]*br),'#fff')+m(bola(B[3],B[4],B[5]*br),'#fff');
    s+=corta(cob,d);
    if(a>.04||b>.04){const t=Math.min(1,Math.sqrt(Math.max(.2,1-(2*Math.min(a,b,.5)-1)**2))+.12);if(!pr)s+=r(`M${lx(t+.08)}L${lx(-t-.08)}`,T,8)}
    else if(!pr)s+=r(`M${X+q*w*.72} ${Y-h*.62}Q${X+q*w*1.02} ${Y-h*.62} ${X+q*(w+6)} ${Y-h*.36}`,T,6)}
  return s}
// sobrancelha solta, grossa: altura de cada ponta [fora, meio, dentro] acima do olho, em unidades
function sobrancelhaN(o,i){const X=olhoX(o,i),w=olhoW(o,i)+1,q=i?1:-1,y=meioY(o)-28,[a,b,c]=(i&&o.sbD)||o.sb||[8,12,9];return r(`M${X+q*w} ${y-a}Q${X} ${y-2*b+(a+c)/2} ${X-q*w} ${y-c}`,o.corS??(o.pele===PRETO?'#e4d8ff':T),o.lS??11.5)}
// atras dos olhos: bochecha, olheira e hematoma; na frente: suor, lagrima e sopro
function bochechas(o){if(!o.novo)return'';const pr=o.pele===PRETO,Y=meioY(o)+31;let s='';if(o.rubor>0){const i='k'+ids++;s+=`<radialGradient id="${i}"><stop offset="0" stop-color="${pr?'#ff6f9f':'#f58fb4'}" stop-opacity="${.95*o.rubor}"/><stop offset=".55" stop-color="${pr?'#f0588f':'#f29abb'}" stop-opacity="${.8*o.rubor}"/><stop offset="1" stop-color="${pr?'#d8488a':'#f2a6c4'}" stop-opacity="0"/></radialGradient>`+corta(bola(0,0,R),[0,1].map(z=>{const x=olhoX(o,z)+(z?20:-20);return m(bola(x,Y,20,14.5),`url(#${i})`)+(o.rubor>.8?r(`M${x-9} ${Y+4}l5 -9M${x+1} ${Y+4}l5 -9`,pr?'#ffb0cb':'#d9527f',3):'')}).join(''))}
  if(o.olheira)s+=[0,1].map(z=>r(`M${olhoX(o,z)-15} ${meioY(o)+33}q15 8 30 0`,pr?'#7a68b0':'#b79bd0',4.5)).join('');
  if(o.roxo){const x=olhoX(o,1)+19;s+=m(bola(x,Y+1,14,9),pr?'#7d4fa8':'#b98fd6',`transform="rotate(-18 ${x} ${Y})" opacity=".85"`)}return s}
const gota=(x,y,k=1,g=0)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})">`+f('M0 -15C3 -7 9 -1 9 5A9 9 0 0 1 -9 5C-9 -1 -3 -7 0 -15Z','#bfe4f7',3.4)+m(bola(-3,5,2.6),'#fff')+'</g>';
function gotas(o){if(!o.novo)return'';let s='';const u=o.suorT??0,Y=(o.ey??15)-15;if(o.suor)s+=[[-74,-34,1,10],[70,-52,.85,-8],[84,6,.7,-6]].slice(0,o.suor).map(([x,y,k,g])=>gota(x+(o.vira??0)*8,y+Y+u*22,k,g)).join('');
  if(o.lagrima)s+=[0,1].map(z=>{const k=o.lagrima%1,x=olhoX(o,z)+(z?17:-17);return o.fecha?r(`M${x} ${meioY(o)+12}q${z?5:-5} 22 ${z?2:-2} ${38}`,'#8fd4fb',9)+gota(x+(z?3:-3),meioY(o)+30+k*34,.85):gota(x,meioY(o)+20+k*46,.9)}).join('');
  if(o.sopro){const x=(o.vira??0)*33+26,y=(o.ey??15)+58+(o.bocaY??0);s+=r(`M${x} ${y-7}q10 -7 20 -5M${x+3} ${y+1}h23M${x} ${y+9}q10 6 19 5`,o.pele===PRETO?'#cbbaf3':T,3.6)}return s}
// boca pequena (11% da cabeca) que so cresce quando grita ou ri
function bocaN(o){const pr=o.pele===PRETO,x=(o.vira??0)*33+(o.bocaX??0),y=(o.ey??15)+57+(o.bocaY??0),c=pr?'#f1e9ff':T,den=pr?'#5a1f4a':'#3a0a5a';let g=1;
  const L_=(d,w=8)=>r(d,c,w),A=(d,dt,lg)=>m(d,den)+corta(d,(dt?m(`M${x-60} ${y-60}H${x+60}V${y+dt}H${x-60}Z`,'#fff'):'')+(lg?m(bola(x+lg[0],y+lg[1],lg[2]??15,lg[3]??11),'#ff7f9a'):''))+r(d,c,5.5);
  const B={sem:()=>'',reta:()=>L_(`M${x-12} ${y}H${x+12}`),triste:()=>L_(`M${x-14} ${y+5}Q${x} ${y-9} ${x+14} ${y+5}`),sorri:()=>L_(`M${x-18} ${y-3}Q${x} ${y+12} ${x+18} ${y-4}`),
   torta:()=>L_(`M${x-15} ${y+3}Q${x+2} ${y+4} ${x+15} ${y-5}`),convencida:()=>L_(`M${x-17} ${y+4}Q${x+8} ${y+7} ${x+24} ${y-11}`),
   deboche:()=>A(`M${x-20} ${y-2}Q${x+6} ${y+1} ${x+31} ${y-15}Q${x+28} ${y+17} ${x+4} ${y+18}Q${x-15} ${y+15} ${x-20} ${y-2}Z`,6),
   ri:()=>A(`M${x-25} ${y-9}Q${x} ${y-3} ${x+25} ${y-10}Q${x+23} ${y+25} ${x} ${y+25}Q${x-23} ${y+24} ${x-25} ${y-9}Z`,1,[2,22]),
   gargalha:()=>A(`M${x-30} ${y-12}Q${x+2} ${y-5} ${x+33} ${y-15}Q${x+33} ${y+34} ${x+2} ${y+35}Q${x-28} ${y+33} ${x-30} ${y-12}Z`,1,[4,29,18,13]),
   o:()=>A(bola(x,y+2,9,12)),u:()=>A(bola(x,y+1,7,7)),oval:()=>A(bola(x,y+1,11,6.5)),a:()=>A(`M${x-15} ${y-7}Q${x} ${y-11} ${x+15} ${y-7}Q${x+15} ${y+18} ${x} ${y+18}Q${x-15} ${y+18} ${x-15} ${y-7}Z`,0,[0,16,10,8]),e:()=>A(`M${x-19} ${y-6}Q${x} ${y-2} ${x+19} ${y-7}Q${x+16} ${y+12} ${x} ${y+12}Q${x-16} ${y+12} ${x-19} ${y-6}Z`,1),
   grito:()=>A(`M${x-19} ${y-12}Q${x+2} ${y-20} ${x+24} ${y-13}Q${x+31} ${y+27} ${x+4} ${y+29}Q${x-25} ${y+30} ${x-19} ${y-12}Z`,-8,[3,24,16,11]),berro:()=>A(`M${x-30} ${y-10}Q${x} ${y-20} ${x+30} ${y-10}Q${x+38} ${y+27} ${x} ${y+30}Q${x-38} ${y+27} ${x-30} ${y-10}Z`,-6,[0,27,18,10]),
   choro:()=>A(`M${x-23} ${y+19}Q${x-20} ${y-9} ${x} ${y-9}Q${x+20} ${y-9} ${x+23} ${y+19}Q${x} ${y+9} ${x-23} ${y+19}Z`,-2),onda:()=>L_(`M${x-20} ${y+1}q5 -9 10 0t10 0t10 0t10 -1`,6.5),lerda:()=>A(`M${x-13} ${y-3}Q${x} ${y+1} ${x+14} ${y-1}Q${x+12} ${y+12} ${x} ${y+11}Q${x-12} ${y+11} ${x-13} ${y-3}Z`,0)+m(`M${x+11} ${y+5}q8 9 2 15q-7 2 -8 -6z`,'#bfe4f7'),
   sopra:()=>A(bola(x+4,y+1,6,6.5)),
   dentes:()=>{const d=`M${x-24} ${y-9}Q${x} ${y-14} ${x+24} ${y-9}Q${x+30} ${y+2} ${x+25} ${y+13}Q${x} ${y+8} ${x-25} ${y+13}Q${x-30} ${y+2} ${x-24} ${y-9}Z`;return m(d,'#fff')+corta(d,r(`M${x-30} ${y+1}H${x+30}M${x-13} ${y-15}V${y+15}M${x} ${y-15}V${y+15}M${x+13} ${y-15}V${y+15}`,T,3))+r(d,pr?'#8a76c9':T,5)}};
  B.sorriso=B.dentes;return(B[o.boca]??B.reta)()}
// OCULOS: peca separada, presa aos olhos. Acompanha o rosto quando ele vira, sobe ou desce. No personagem: oculos:{r,cor,lente,fixo}
// fixo = haste e ponte do desenho parado aprovado; em movimento, elas sao calculadas
function oculos(o){const q=o.oculos,r0=q.r??35,y=(o.ey??15)+11,X=[olhoX(o,0),olhoX(o,1)],v=o.vira??0,w=i=>r0*(1-.16*Math.max(0,(i?v:-v)-(q.cheio??.45))/.55);let s='';
  if(q.lente)s+=X.map((x,i)=>m(bola(x,y,w(i),r0),'#ffffff','opacity=".16"')).join('');
  s+=X.map((x,i)=>r(bola(x,y,w(i),r0),q.cor,10)+r(bola(x,y,w(i),r0),T,3)).join('');
  if(q.fixo&&!o.pose)return s+r(q.fixo,T,4);
  const a=X[0]+w(0),b=X[1]-w(1),h=(e,z)=>Math.abs(z-e)>7?`M${e} ${y-6}L${z} ${y-14}`:'';
  if(b-a>1)s+=r(`M${a-1} ${y-4}Q${(a+b)/2} ${y-12} ${b+1} ${y-4}`,T,4.5);
  return s+r(h(X[0]-w(0),-103)+h(X[1]+w(1),103)||'M0 0',T,4)}
const rosto=o=>bochechas(o)+olho(o,0)+sobrancelha(o,0)+olho(o,1)+sobrancelha(o,1)+boca(o)+gotas(o);
// CORPO FORTE (Escola, 500 kg): `forte:1`. SEM CAMISETA: tronco da cor da pele, sem borda de roupa; a calca passa por cima da cintura (calcaInteira em juntas.mjs).
const TF0='M-34 98C-48 114 -76 116 -92 132C-106 150 -100 180 -86 202C-70 222 -54 236 -52 262H52C54 236 70 222 86 202C100 180 106 150 92 132C76 116 48 114 34 98Z';
// alonga um desenho feito para o corpo de 297 de altura: so os y abaixo de 98 descem, e o traco nao engorda
const alonga=(d,A,W=1)=>{if(!A&&W==1)return d;let c='',k=0;return d.replace(/([A-Za-z])|(-?[\d.]+)/g,(x,l,n)=>{if(l){c=l;k=0;return x}const y=c=='V'||(c!='H'&&k%2);k++;return y?(c==c.toLowerCase()?+n*(1+A/199):98+(+n-98)*(1+A/199)).toFixed(1):W==1?n:(n*W).toFixed(1)})};
function troncoForte(o){const P=o.pele,li=P[3]??P[1],A=o.alto??0,W=o.larg??1,TF=alonga(TF0,A,W),ln=(d,w=3.2)=>r(alonga(d,A,W),li,w);
  return f(TF,P[0])+corta(TF,m(TF,P[1])+`<g transform="translate(13 -5)">${m(TF,P[0])}</g>`+(o.costas?ln('M0 128V270M-58 150Q-34 176 -22 158M58 150Q34 176 22 158M-60 206Q-34 214 -20 240M60 206Q34 214 20 240')
    :o.lat?`<g transform="translate(${o.lat*44} 0)">`+ln('M-50 186Q-26 204 -3 188M-28 212Q-14 218 -4 214M-28 234Q-14 240 -4 236M50 186Q26 204 3 188M28 212Q14 218 4 214M28 234Q14 240 4 236')+'</g>'
    :ln('M-46 128Q-26 134 -12 129M46 128Q26 134 12 129M-68 180Q-36 204 -5 184M68 180Q36 204 5 184M0 146V228M-29 203Q-15 209 -5 205M29 203Q15 209 5 205M-28 220Q-15 226 -5 222M28 220Q15 226 5 222M-62 206Q-54 214 -52 224M62 206Q54 214 52 224')))+(o.frente??'')}
// ombro, biceps e antebraco: elipses ao longo do osso, contorno unico por fora
function bracoForte(a,j,b,o){const P=o.pele,li=P[3]??P[1],g=(u,v)=>Math.atan2(v[1]-u[1],v[0]-u[0])*180/Math.PI,no=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t],n1=Math.hypot(j[0]-a[0],j[1]-a[1]),n2=Math.hypot(b[0]-j[0],b[1]-j[1]),A1=g(a,j),A2=g(j,b),q=a[0]<0?-1:1;
  const el=([x,y],w,h,G,c,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${G} ${x} ${y})" fill="${c}" ${x2}/>`,E=[[[no(a,j,.09)[0]+q*3,no(a,j,.09)[1]],35,34,A1],[no(a,j,.60),n1*.5,29,A1],[j,20,20,0],[no(j,b,.38),Math.max(20,n2*.54),25,A2],[no(j,b,.94),17,16,A2]];
  const ma=no(a,j,.60),mb=no(j,b,.38);return E.map(e=>el(...e,T,`stroke="${T}" stroke-width="${2*L}"`)).join('')+E.map(e=>el(...e,P[0])).join('')+(o.pose?.lado||o.pose?.perfil||o.costas?'':el([a[0]-q*18,a[1]+12],25,25,0,P[0]))      // apaga a divisa entre ombro e peito: um corpo so
  
  +`<g transform="translate(${ma}) rotate(${A1})">${r(`M${-n1*.30} ${-q*21}Q${n1*.05} ${-q*29} ${n1*.34} ${-q*16}`,P[1],7,'opacity=".9"')}${r(`M${-n1*.16} ${q*20}Q${n1*.10} ${q*8} ${n1*.36} ${q*17}`,li,3)}</g>`
  +E.slice(3).map(e=>el(...e,P[0])).join('')      // antebraco dobrado cobre as linhas do biceps
  +`<g transform="translate(${mb}) rotate(${A2})">${r(`M${-n2*.30} ${-q*17}Q0 ${-q*24} ${n2*.32} ${-q*12}`,P[1],6,'opacity=".9"')}${r(`M${-n2*.26} 6q${n2*.14} -9 ${n2*.26} -2t${n2*.30} -3M${n2*.02} 3l${n2*.10} 8`,li,2.6,'opacity=".75"')}</g>`
  +`<g transform="translate(${no(a,j,.06)}) rotate(${A1})">${r(`M30 ${q*4}Q36 ${q*14} 24 ${q*24}`,li,3)}</g>`}
// CORTE JUSTO: a roupa segue o corpo. Ombro redondo, peito mais largo, cintura fina e barra no quadril, como nos adolescentes da referencia.
// Vale para todos. CORTE.justo=0 volta ao corte antigo, reto e largo (so os videos ja feitos usam, por expressoes-antigas.mjs). `larga:1` = peca que e larga de proposito (vestido, avental, jaleco)
const CORTE={justo:1},BR0={'66 152,112 215,90 262':1,'-66 152,-112 215,-90 262':-1};
const justa=o=>CORTE.justo&&!o.larga;
// braco solto padrao: encosta no corpo e acompanha a altura
const veste=o=>{if(!justa(o)||o.vestido)return o;const A=o.alto??0,W=o.larg??1,n={...o,vestido:1};for(const l of['bE','bD']){const q=BR0[String(o[l])];if(q)n[l]=[`${q*70*W} 135`,`${q*95*W} ${208+A*.36}`,`${q*90*W} ${262+A*.62}`]}n.lb=o.lb??44;n.lp=(o.lp??1)*.93;return n};
function troncoJusto(o){const A=o.alto??0,J=o.roupa,w=o.larg??1,hem=297+A,ci=hem-46,x=v=>v*w;
  const lado=q=>`C${x(q*60)} 100 ${x(q*80)} 112 ${x(q*84)} 146C${x(q*86)} ${190+A*.3} ${x(q*70)} ${ci-34} ${x(q*67)} ${ci}C${x(q*66)} ${ci+16} ${x(q*71)} ${hem-20} ${x(q*72)} ${hem-9}`;
  const volta=`C${x(71)} ${hem-20} ${x(66)} ${ci+16} ${x(67)} ${ci}C${x(70)} ${ci-34} ${x(86)} ${190+A*.3} ${x(84)} 146C${x(80)} 112 ${x(60)} 100 ${x(46)} 100Z`;
  const tr=`M${x(-46)} 100${lado(-1)}Q${x(-72)} ${hem} ${x(-63)} ${hem}Q0 ${hem+7} ${x(63)} ${hem}Q${x(72)} ${hem} ${x(72)} ${hem-9}${volta}`,lados=[-1,1].map(q=>`M${x(q*83.5)} 134L`+lado(q).slice(1).split(' ').slice(4).join(' ')).join('');
  let s=f(tr,J[0])+corta(tr,(o.estampa??'')+m(`M${-130*w} 95H${-46*w}C${-64*w} 150 ${-54*w} ${ci-30} ${-48*w} ${hem+5}H${-130*w}Z`,J[1],`opacity="${o.estampa?.length?.55:.85}"`)+r(`M${72*w} 150C${74*w} ${185+A*.3} ${65*w} ${ci-30} ${62*w} ${ci}`,J[2],5,'opacity=".7"')
    +(o.barra?m(`M-150 ${hem-22}H150V${hem+4}H-150Z`,o.barra)+r(`M-150 ${hem-22}H150`,T,3.2)+m(`M-150 ${hem-22}H${-48*w}V${hem+4}H-150Z`,T,'opacity=".18"'):''))+r(tr,T,L);
  const fr=o.lat&&o.frente?`<g transform="translate(${o.lat*34} 0)">${o.frente}</g>`:o.frente;if(fr)s+=corta(`${tr}M-200 -200V126H200V-200ZM-200 ${hem+5}V900H200V${hem+5}Z`,fr)+r(lados,T,L);
  if(o.gola)s+=f('M-46 112Q0 148 46 112L38 94H-38Z',o.gola);
  return s}
function tronco(o){if(o.forte)return troncoForte(o);if(justa(o))return troncoJusto(o);const A=o.alto??0,J=o.roupa,W=o.larg??1,oy=107,hem=297+A;let s='';
  const w=W,tr=`M${-48*w} ${oy}C${-74*w} 123 ${-84*w} 161 ${-87*w} 203C${-90*w} ${240+A*.6} ${-93*w} ${hem-40} ${-96*w} ${hem-12}Q${-97*w} ${hem} ${-84*w} ${hem}H${84*w}Q${97*w} ${hem} ${96*w} ${hem-12}C${93*w} ${hem-40} ${90*w} ${240+A*.6} ${87*w} 203C${84*w} 161 ${74*w} 123 ${48*w} ${oy}Z`;
  s+=f(tr,J[0])+corta(tr,(o.estampa??'')+m(`M${-120*w} 95H${-52*w}C${-72*w} 160 ${-64*w} 240 ${-62*w} ${hem+5}H${-120*w}Z`,J[1],`opacity="${o.estampa?.length?.55:.85}"`)+r(`M${76*w} 160C${82*w} 200 ${84*w} 230 ${86*w} ${hem-30}`,J[2],5,'opacity=".7"')+(o.barra?m(`M-150 ${hem-24}H150V${hem+4}H-150Z`,o.barra)+r(`M-150 ${hem-24}H150`,T,3.2)+m(`M-150 ${hem-24}H${-64*w}V${hem+4}H-150Z`,T,'opacity=".18"'):''))+r(tr,T,L);
  s+=o.frente??'';
  if(o.gola)s+=f('M-50 118Q0 156 50 118L40 96H-40Z',o.gola);
  return s}
function cabeca(o,expr={}){const P=o.pele;
  const cb=bola(0,0,R);let c=f(cb,P[0]);
  c+=corta(cb,m(`${bola(0,0,R+6)} ${bola(17,6,R+1)}`,P[1],'fill-rule="evenodd"')+(P===PRETO?m(`M40 -96A106 106 0 0 1 98 36A124 124 0 0 0 40 -96Z`,P[2])+`<ellipse cx="42" cy="-72" rx="21" ry="8" transform="rotate(33 42 -72)" fill="#8d81ad" opacity=".75"/>`:(o.cora?m(bola(-62+(o.vira??0)*26,48,18,10),o.cora,'opacity=".45"')+m(bola(62+(o.vira??0)*26,48,18,10),o.cora,'opacity=".45"'):'')));
  c+=r(cb,T,L)+(o.costas?'':rosto(o))+(typeof o.cabelo=='function'?o.cabelo(expr):o.cabelo??'')+(o.bigode?`<g transform="translate(${((o.vira??0)-o.bigode.vira)*33} ${(o.bocaY??0)+(o.ey??15)-15})">${o.bigode.svg}</g>`.replace(/^<g transform="translate\(0 0\)">(.*)<\/g>$/s,'$1'):'')+(o.oculos?oculos(o):'');return c}
export function pessoa(o){o=veste(o);if(o.forte&&!o.pose&&!o.senta)o={...o,pose:{}};if(o.pose)return articulado(o);const P=o.pele,A=o.alto??0,W=o.larg??1;let s='';
  const hem=297+A,hip=hem-42;s+=o.costasBaixo??'';
  if(o.calca){for(const q of [-1,1]){const a=q*31*W,fx=q*(o.pernas??41)*W;
      if(o.senta){const ky=hem-6,py=o.senta;s+=tubo(`M${a} ${hem-30}Q${q*46*W} ${ky-8} ${q*46*W} ${ky+20}L${q*46*W} ${py-42}`,54,o.calca)+sap(q*46*W+q*2,py,o.sapato,P)}
      else{const py=409+A*(o.pernaA??2);s+=tubo(`M${a} ${hip}L${fx} ${py-48}`,56*(o.lp??1),o.calca);if(o.curta)s+='';s+=sap(fx+q*3,py,o.sapato,P)}}}
  if(o.bE&&o.eAtras)s+=braco(o,'E');if(o.bD&&o.dAtras)s+=braco(o,'D');
  s+=tronco(o)+(o.atrasCab??'')+`<g transform="rotate(${o.incl??0} 0 100)">${cabeca(o)}</g>`;
  if(o.bE&&!o.eAtras)s+=braco(o,'E');s+=o.meio??'';if(o.bD&&!o.dAtras)s+=braco(o,'D');s+=o.depois??'';
  return `<g transform="translate(${o.x} ${o.y}) scale(${o.k})">${s}</g>`}
function braco(o,l){const p=o['b'+l],mm=o['m'+l],M=o.manga??o.roupa,q=l=='E'?-1:1;let s='';const u=p[p.length-1].split(' ').map(Number),v=p[p.length-2].split(' ').map(Number);const a=Math.atan2(u[1]-v[1],u[0]-v[0]),w=o.lb??48;
  const hx=u[0]+26*Math.cos(a),hy=u[1]+26*Math.sin(a);
  if(o.forte)s+=bracoForte(p[0].split(' ').map(Number),v,u,o);else if(o.mangaCurta){const c=v.map((z,i)=>z);s+=r(cam(p),T,34+2*L)+r(cam(p),o.pele[0],34)+r(cam(p),o.pele[1],9,'transform="translate(-10 3)"');const z=p[0].split(' ').map(Number),n=[z[0]+(v[0]-z[0])*.55,z[1]+(v[1]-z[1])*.55];s+=tubo(`M${z}L${n}`,w,M)}
  else{s+=tubo(cam(p),w,M);if(o.punho){const e=`M${u}L${u[0]+8*Math.cos(a)} ${u[1]+8*Math.sin(a)}`;const h=Math.min(42,(o.lb??48)-2);s+=r(e,T,h+2*L)+r(e,o.punho,h)}}
  return s+mao(hx,hy,(mm?.[1]??0)+a*180/Math.PI,mm?.[0]??'solta',o.luva??o.pele,q*(mm?.[2]??1))}
function sap(x,y,c,P){const d=`M${x-31} ${y-3}C${x-40} ${y-31} ${x-22} ${y-40} ${x} ${y-39}C${x+22} ${y-40} ${x+40} ${y-31} ${x+31} ${y-3}Z`;return f(d,c[0])+corta(d,m(`M${x-42} ${y-44}h22v48h-22z`,T,'opacity=".18"'))+f(`M${x-34} ${y-11}H${x+34}V${y-4}Q${x+34} ${y} ${x+28} ${y}H${x-28}Q${x-34} ${y} ${x-34} ${y-4}Z`,c[1],3.6)+r(`M${x-9} ${y-29}h18`,T,2.6)}
const listras=(c,y0,y1,p,h)=>{let s='';for(let y=y0;y<y1;y+=p)s+=m(`M-150 ${y}H150V${y+h}H-150Z`,c);return s};
const xadrez=(c,d)=>{let s='';for(let i=-120;i<130;i+=38)s+=m(`M${i} 90h16v330h-16z`,c,'opacity=".5"');for(let y=110;y<420;y+=38)s+=m(`M-130 ${y}h260v16h-260z`,c,'opacity=".5"');return s+r('M-77 90V400M-39 90V400M37 90V400M75 90V400',d,2.5,'opacity=".5"')};
const flor=(x,y,c,q=1)=>`<g transform="translate(${x} ${y}) scale(${q})">`+[0,72,144,216,288].map(a=>m(bola(0,-9,6,8),c,`transform="rotate(${a})"`)).join('')+m(bola(0,0,4.5),'#ffc233')+'</g>';
const pele1=['#f0b48c','#c97f86','#ffd2b0'],pele2=['#8a5238','#663049','#ab6c48'],pele3=['#e2a06e','#b56a6a','#f6c090'],pele4=['#5f3a34','#43244a','#80524a'];

export {CORTE,justa,veste,alonga,T,L,R,f,m,r,corta,bola,cam,tubo,mao,olho,sobrancelha,boca,bochechas,gotas,gota,oculos,rosto,braco,bracoForte,tronco,cabeca,sap,listras,xadrez,flor,pele1,pele2,pele3,pele4};
export const grupo=(o,s)=>`<g transform="translate(${o.x??0} ${o.y??0}) scale(${o.k??1})">${s}</g>`;
export const svg=(s,w=1920,h=1080,vb=`0 0 ${w} ${h}`)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${s}</svg>`;
