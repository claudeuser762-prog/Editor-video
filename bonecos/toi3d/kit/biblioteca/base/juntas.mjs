// JUNTAS: esqueleto dos personagens. Quem recebe `pose` passa por aqui; sem `pose`, vale o desenho aprovado, igual.
// uso: mecanica({x, y, k, pose:{...}}). Medidas nas unidades do desenho (raio da cabeca = 108).
// pose = { lado:-1|0|1 (anda para a esquerda, de frente, para a direita), desl, baixa (quadril), tronco, cab, cabX, cabY, resp,
//   ar (altura do pulo), giro, estica, bE/bD:{o,c,p,m} em graus ou {x,y,p,m,dobra} = ponto que a mao alcanca,
//   perfil:1 (corpo de lado de verdade: tronco estreito, ombros e quadris juntos; para deitar e apoiar no chao), cabG (gira a cabeca no proprio centro),
//   pE/pD:{ax,ay,t,dobra} = tornozelo num ponto do corpo, sem limite de giro,
//   bE:{...,l:1.5} estica o braco para alcancar longe;
//   semPerna:'E'|'D' (essa perna e desenhada por fora, por exemplo cruzada),
//   pE/pD:{x,y,t} = pe em relacao ao lugar de repouso, rosto:{...}, solta:1 (larga o que segura), atras:'E'|'D'|'ED' }
// Bracos: 0 = pendurado, 90 = na horizontal, 180 = para cima. Cotovelo positivo = continua subindo. E = esquerda da tela.
import {T,L,f,m,r,corta,cam,tubo,mao,sap,tronco,bracoForte,cabeca,veste,justa,CORTE} from './desenho.mjs';
const G=Math.PI/180;
export const LIMITES={tronco:[-45,70],pescoco:[-30,30],ombro:[-110,200],cotovelo:[-150,150],punho:[-80,80],tornozelo:[-60,60]};
const lim=(j,v=0)=>Math.max(LIMITES[j][0],Math.min(LIMITES[j][1],v));
const gira=([x,y],[a,b],g)=>{const c=Math.cos(g*G),s=Math.sin(g*G);return[a+(x-a)*c-(y-b)*s,b+(x-a)*s+(y-b)*c]};
const num=p=>p.split(' ').map(Number);
// dois ossos ate um ponto; s = lado da dobra. Longe demais: estica no limite, sem soltar da junta
export function dois(a,b,l1,l2,s){let dx=b[0]-a[0],dy=b[1]-a[1];const d=Math.hypot(dx,dy)||.001,q=Math.max(Math.abs(l1-l2)+2,Math.min(d,(l1+l2)*.9995));dx/=d;dy/=d;
  const c=(l1*l1-l2*l2+q*q)/(2*q),h=Math.sqrt(Math.max(0,l1*l1-c*c))*s;return{j:[a[0]+dx*c-dy*h,a[1]+dy*c+dx*h],fim:[a[0]+dx*q,a[1]+dy*q],falta:Math.max(0,d-l1-l2)}}
export const donos=o=>o.dono??{};
export const cheias=o=>Object.values(donos(o)).includes('maos')&&!o.pose?.solta;
export const chaoDe=o=>o.senta??409+(o.alto??0)*(o.pernaA??2);
export const pernaDe=o=>chaoDe(o)-44-(255+(o.alto??0));            // quadril ao tornozelo
export const lado0=o=>o.dir??((o.vira??0)<0?-1:1);
// posicao de cada junta
export function esqueleto(o){o=veste(o);const p=o.pose??{},A=o.alto??0,W=o.larg??1,om0=justa(o)?138:152,hip=255+A,chao=chaoDe(o),d=p.lado??0,H=[p.desl??0,hip+(p.baixa??0)],tg=lim('tronco',p.tronco),rs=1+(p.resp??0);
  const noT=([x,y])=>gira([x+H[0],H[1]+(y-hip)*rs],H,tg),e={chao,hip,H,tg,d,noT,pe:{},br:{}};
  for(const q of[-1,1]){const l=q<0?'E':'D',P=p['p'+l]??{},a0=p.perfil?-q*5:d?q*-13*W:q*31*W,f0=p.perfil?-q*5:d?q*-13*W:q*(o.pernas??41)*W,a=[H[0]+a0,H[1]],tp=P.ax!=null?P.t??0:lim('tornozelo',P.t),sobe=Math.sin(Math.abs(tp)*G)*(d?(tp<0?50:27):31),alvo=P.ax!=null?[P.ax,P.ay]:[f0+(P.x??0),chao-44-(P.y??0)-sobe],L0=Math.hypot(d?0:f0-a0,chao-44-hip)*1.004;
    const k=dois(a,alvo,L0/2,L0/2,P.dobra??(d?-d:-q));e.pe[l]={quadril:a,joelho:k.j,tornozelo:k.fim,t:tp,falta:k.falta}}
  for(const q of[-1,1]){const l=q<0?'E':'D',B=o['b'+l];if(!B)continue;const R=B.map(num),mm=o['m'+l]??[],P=cheias(o)||(donos(o).firme==l&&!p.solta)?null:p['b'+l],s=d||q,al=P?.l??1,l1=(82+A*.12)*al,l2=(66+A*.1)*al;
    const u=R.at(-1),v=R.at(-2),a0=Math.atan2(u[1]-v[1],u[0]-v[0]),rep={x:u[0]+26*Math.cos(a0),y:u[1]+26*Math.sin(a0),ang:(mm[1]??0)+a0/G};
    if(!P){const N=R.map(noT),a=N.at(-1),b=N.at(-2),g=Math.atan2(a[1]-b[1],a[0]-b[0]);e.br[l]={pts:N,solto:1,ombro:N[0],cotovelo:b,punho:a,mao:[a[0]+26*Math.cos(g),a[1]+26*Math.sin(g)],ang:(mm[1]??0)+g/G,rep,tipo:mm[0]??'solta',q:q*(mm[2]??1)}}
    else{const tq=p.tres??0,om=noT(p.perfil?[(q==-d?-4:8)*d,om0]:d?[(q==-d?-d*34:d*40)*W,om0]:tq?[(q==-tq?-tq*60:tq*62)*W,om0]:R[0]);let co,pu;
      if(P.cot){const c=P.cot,D_=Math.hypot(P.x-c[0],P.y-c[1])||1,g=Math.max(.2,1-26/D_);co=c;pu=[c[0]+(P.x-c[0])*g,c[1]+(P.y-c[1])*g]}else if(P.x!=null){const k=dois(om,[P.x,P.y],l1,l2+26,P.dobra??(d?d:-q));co=k.j;const c=(l2)/(l2+26);pu=[co[0]+(k.fim[0]-co[0])*c,co[1]+(k.fim[1]-co[1])*c];e.falta=Math.max(e.falta??0,k.falta)}
      else{const a=lim('ombro',P.o)*G,b=a+lim('cotovelo',P.c)*G;co=[om[0]+l1*s*Math.sin(a),om[1]+l1*Math.cos(a)];pu=[co[0]+l2*s*Math.sin(b),co[1]+l2*Math.cos(b)]}
      const g=Math.atan2(pu[1]-co[1],pu[0]-co[0]),w=P.livre?P.p??0:lim('punho',P.p);e.br[l]={pts:[om,co,pu],ombro:om,cotovelo:co,punho:pu,mao:[pu[0]+26*Math.cos(g),pu[1]+26*Math.sin(g)],ang:g/G-s*w,rep,tipo:P.m??(mm[0]&&mm[0]!='nada'?mm[0]:'solta'),q:P.q??q,p:w}}
    if(P&&P.x==null&&donos(o).pendura&&donos(o).depois==l&&!p.solta&&e.br[l].mao[1]>chao-132){const z=esqueleto({...o,pose:{...p,['b'+l]:{x:e.br[l].mao[0],y:chao-133}}}).br[l];e.br[l]=z;continue}
    const b=e.br[l],a1=Math.atan2(s*(b.cotovelo[0]-b.ombro[0]),b.cotovelo[1]-b.ombro[1])/G,a2=Math.atan2(s*(b.punho[0]-b.cotovelo[0]),b.punho[1]-b.cotovelo[1])/G;b.o=a1<-120?a1+360:a1;b.c=((a2-a1+540)%360)-180}
  e.pescoco=noT([0,100]);e.cabeca=noT([0,0]);return e}
// tubo com junta visivel: raio .6 da ponta; 1 = curva do desenho aprovado
const linha=([a,j,b],k=.6)=>{const q=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t],g=.5*k,x=q(j,a,g*1.25),y=q(j,b,g*1.25);return`M${a}L${x}Q${j} ${y}L${b}`};
// COTOVELO NATURAL: dado o ombro e a mao, onde o cotovelo cai num corpo de verdade. O braco pode encurtar (vem para a frente), em vez de o cotovelo saltar para o lado.
// media ponderada de todas as posicoes possiveis: muda sem pulo quando a mao anda. fora = lado de fora do corpo (-1|1). Guardar o resultado em bE/bD.cot
export function cotovelo(om,mao,fora,A=0,{peso=0,l=1}={}){const l1=(82+A*.12)*l,l2=(92+A*.1)*l;let sx=0,sy=0,sw=0;const alto=Math.max(0,Math.min(1,(om[1]-mao[1])/90)),mx=(mao[0]-om[0])*fora;
  for(let a=-30;a<=175;a+=5)for(let q=.62;q<=1.05;q+=.06){const r1=l1*q,ex=r1*Math.sin(a*G),ey=r1*Math.cos(a*G),r2=Math.hypot(mx-ex,mao[1]-om[1]-ey),z=r2/l2;if(z<.3)continue;
    const g=((Math.atan2(mx-ex,mao[1]-om[1]-ey)/G-a+540)%360)-180;                                         // dobra: positiva = antebraco abre para fora
    const k=5*(1-q)**2+(z>1?60*(z-1)**2:2.4*(1-z)**2)+(2.7-2.3*alto)*(1-Math.cos(a*G))+(a<8?.0012*(8-a)**2:0)+(g>0&&!alto?.00012*g*g*(1-alto):0)+(alto&&g<0?.0002*alto*g*g:0)+peso*.0006*(a-62)**2,w=Math.exp(-k*9);
    sx+=w*ex;sy+=w*ey;sw+=w}
  return[om[0]+fora*sx/sw,om[1]+sy/sw]}
export const sapLado=(x,y,c,d,t,e=1)=>{const s='M-27 -3C-36 -31 -24 -41 -4 -41C14 -41 18 -27 36 -24C52 -21 55 -12 53 -3Z';return`<g transform="translate(${x} ${y}) rotate(${-t*d}) scale(${d*e} 1) translate(0 44)">`+f(s,c[0])+corta(s,m('M-40 -46h20v48h-20z',T,'opacity=".18"'))+f('M-30 -11H54V-4Q54 0 48 0H-24Q-30 0 -30 -4Z',c[1],3.6)+r('M4 -32l12 -7M14 -26l12 -8',T,2.6)+'</g>'};
// tenis de tres quartos: curto, bico redondo virado para d, sola em curva. y = chao
export const sap34=(x,y,c,d)=>{const s='M-26 -5C-31 -24 -25 -39 -7 -40C5 -41 11 -35 18 -29C33 -26 43 -17 41 -3Q8 4 -26 -5Z';return`<g transform="translate(${x} ${y}) scale(${d*.94} .94)">`+f(s,c[0])+corta(s,m('M-40 -46H-17C-20 -28 -18 -14 -12 6H-40Z',T,'opacity=".16"'))+f('M-28 -12Q6 -1 42 -10V-3Q42 2 35 3Q4 7 -22 0Q-28 -2 -28 -6Z',c[1],3.6)+corta(s,r('M-2 -30Q7 -27 14 -33M2 -20Q12 -17 20 -24',c[1],4))+'</g>'};
export function articulado(o0){o0=veste(o0);const p=o0.pose,ch=cheias(o0),d=p.lado??0,D=donos(o0);let o={...o0};
  if(p.inteiro||(!o.calca&&(p.pE||p.pD||d))){o.calca??=['#5a78b8','#35408a','#86a4dc'];o.sapato??=['#fff3df','#e2452f'];}
  if(!o.bE){o.bE=['-66 152','-112 215','-90 262'];o.mE=['solta',0]}if(!o.bD){o.bD=['66 152','112 215','90 262'];o.mD=['solta',0,-1]}
  if(d&&!o.costas)o.vira=d*Math.max(.7,Math.abs(o.vira??0));o={...o,...p.rosto};
  if(p.tres){o.tres=p.tres;o.vira=p.tres*.85;o.larg=(o.larg??1)*.9}
  const e=esqueleto(o),M=o.manga??o.roupa,lb=o.lb??48;let s='';
  const parte=(n,l)=>(o[n]&&D[n]==l&&!p.solta)?o[n]:'';
  const preso=(x,l)=>{if(!x)return'';const b=e.br[l],R=b.rep;return`<g transform="translate(${b.mao}) rotate(${(D.pendura?0:b.ang-R.ang)+(p.balanca??0)}) translate(${-R.x} ${-R.y})">${x}</g>`};
  const perna=l=>{if(!o.calca||p.semPerna==l)return'';const k=e.pe[l],q=l=='E'?-1:1;
    if(o.senta){const W=o.larg??1,y0=297+(o.alto??0),a=q*31*W;const bx=p['p'+l]?.bal??0,by=-Math.abs(bx)*.25;return tubo(`M${a+e.H[0]} ${y0-30}Q${q*46*W} ${y0-14} ${q*46*W} ${y0+14}L${q*46*W+bx} ${o.senta-42+by}`,54,o.calca)+(bx?`<g transform="translate(${bx} ${by}) rotate(${-bx*.6} ${q*46*W} ${o.senta-42})">${sap(q*46*W+q*2,o.senta,o.sapato)}</g>`:sap(q*46*W+q*2,o.senta,o.sapato))}
    return tubo(linha([k.quadril,k.joelho,k.tornozelo],.8),56*(o.lp??1),o.calca)+(d||tq?(tq&&!d&&CORTE.justo?sap34(k.tornozelo[0],k.tornozelo[1]+44-((l=='D')==(tq>0)?5:0),o.sapato,tq):sapLado(...k.tornozelo,o.sapato,d||tq,k.t,tq&&!d?.8:1)):`<g transform="rotate(${k.t*q} ${k.tornozelo})">${sap(k.tornozelo[0]+q*3,k.tornozelo[1]+44,o.sapato)}</g>`)};
  const braco=l=>{const b=e.br[l];if(!b)return'';const nada=(o['m'+l]?.[0]=='nada')&&(b.solto||!p.solta&&Object.values(D).includes(l)),seg=Object.entries(D).some(([n,v])=>v==l&&o[n]&&n!='pendura')&&!p.solta;
    const c=linha(b.pts,b.solto?1.6:.62),u=b.punho,g=Math.atan2(u[1]-b.cotovelo[1],u[0]-b.cotovelo[0]);let q=preso(parte('costasBaixo',l),l);
    if(o.forte)q+=bracoForte(b.ombro,b.cotovelo,b.punho,o);else if(o.mangaCurta){const z=b.ombro,v=b.cotovelo;q+=r(c,T,34+2*L)+r(c,o.pele[0],34)+r(c,o.pele[1],9,'transform="translate(-10 3)"')+tubo(`M${z}L${z[0]+(v[0]-z[0])*.55} ${z[1]+(v[1]-z[1])*.55}`,lb,M)}
    else{q+=tubo(c,lb,M);if(o.punho){const w=`M${u}L${u[0]+8*Math.cos(g)} ${u[1]+8*Math.sin(g)}`;const h=Math.min(42,lb-2);q+=r(w,T,h+2*L)+r(w,o.punho,h)}}
    return q+(nada?'':mao(...b.mao,b.ang,seg?(o['m'+l]?.[0]??'punho'):b.tipo,o.luva??o.pele,b.q))+preso(parte('meio',l)+parte('depois',l),l)};
  const GT=x=>`<g transform="translate(${e.H[0]} ${e.H[1]-e.hip}) rotate(${e.tg} 0 ${e.hip}) translate(0 ${e.hip}) scale(1 ${1+(p.resp??0)}) translate(0 ${-e.hip})">${x}</g>`;
  const doT=n=>o[n]&&(!D[n]||D[n]=='tronco'||(D[n]=='maos'&&ch))?GT(o[n]):'';
  const tq=p.tres??0,longe=(d||tq)>0?'D':(d||tq)<0?'E':'',atras=p.atras??(d||tq?longe:(o.eAtras?'E':'')+(o.dAtras?'D':'')),tem=l=>atras.includes(l);
  // CALCA INTEIRA: quadril e pernas numa silhueta so, sem bola nem circulo. Sem camiseta ela passa por cima da cintura, com cos; com blusa, so aparece quando ele agacha ou senta (p.quadril)
  const inteira=CORTE.justo&&o.calca&&!o.senta&&!p.semPerna&&(o.forte||p.quadril||!d&&(p.baixa??0)>45),pn=d>0?perna('D')+perna('E'):perna('E')+perna('D');
  const calcaInteira=()=>{const J=o.calca,w=56*(o.lp??1),W=(o.larg??1),pf=!!(d||p.perfil),h=(p.perfil?40:d?53:54)*W,g=pt=>gira([e.H[0]+pt[0],e.H[1]+pt[1]],e.H,o.forte||pf?e.tg:0).map(v=>v.toFixed(1)).join(' ');
    const pel=pf?`M${g([-h,-30])}L${g([h,-30])}C${g([h+3,-4])} ${g([h-4,14])} ${g([h*.62,24])}Q${g([0,34])} ${g([-h*.62,28])}C${g([-h-4,20])} ${g([-h-5,-2])} ${g([-h,-30])}Z`:`M${g([-h,-30])}L${g([h,-30])}L${g([h+3,8])}L${g([h-10,26])}Q${g([0,33])} ${g([-h+10,24])}L${g([-h-3,8])}Z`;
    const cam_=l=>{const k=e.pe[l];return linha([k.quadril,k.joelho,k.tornozelo],.8)},luz=l=>{const k=e.pe[l],c=[.45,1].map(t=>[k.quadril[0]+(k.joelho[0]-k.quadril[0])*t,k.quadril[1]+(k.joelho[1]-k.quadril[1])*t]),dd=linha([c[0],k.joelho,k.tornozelo],.8);return corta(`M-900 -900H900V${e.chao}H-900Z`,r(dd,J[1],w*.24,`transform="translate(${-w*.30} 0)"`)+r(dd,J[2],4.6,`transform="translate(${w*.22} 0)" opacity=".85"`))};
    const pe=l=>{const k=e.pe[l],q=l=='E'?-1:1;return d||tq?(tq&&!d?sap34(k.tornozelo[0],k.tornozelo[1]+44-((l=='D')==(tq>0)?5:0),o.sapato,tq):sapLado(...k.tornozelo,o.sapato,d,k.t)):`<g transform="rotate(${k.t*q} ${k.tornozelo})">${sap(k.tornozelo[0]+q*3,k.tornozelo[1]+44,o.sapato)}</g>`};
    const grupo=ls=>ls.map(l=>r(cam_(l),T,w+2*L)).join('')+r(pel,T,2*L)+ls.map(l=>r(cam_(l),J[0],w)).join('')+m(pel,J[0])+ls.map(luz).join('')+ls.map(pe).join('');
    const cos=o.forte?corta(pel,r(`M${g([-h-9,-23])}L${g([h+9,-23])}`,J[1],14)+r(`M${g([-h-9,-15])}L${g([h+9,-15])}`,T,3)):'';
    return d?perna(d>0?'D':'E')+grupo([d>0?'E':'D'])+cos:grupo(['E','D'])+cos};
  s+=doT('costasBaixo')+(o.forte&&inteira?'':inteira?calcaInteira():pn);
  for(const l of'ED')if(tem(l))s+=braco(l);
  const inc=lim('pescoco',(p.cab??0)-e.tg*.55),ca=`translate(${p.cabX??0} ${p.cabY??0}) rotate(${(o.incl??0)+inc} 0 100)`;
  const tr_=tronco(d&&justa(o)&&!o.forte?{...o,larg:(o.larg??1)*(p.perfil?.74:.9),lat:p.perfil?d:0}:d&&p.perfil?{...o,larg:.74,lat:d}:o);
  s+=GT((p.quadril&&!o.forte?`<g transform="translate(0 100) scale(1 .87) translate(0 -100)">${tr_}</g>`:tr_)+`<g transform="${ca}"><g transform="rotate(${-(p.cab??0)*.35+(p.pano??0)} 0 0)">${o.atrasCab??''}</g>${p.cabG?`<g transform="rotate(${p.cabG})">${cabeca(o,p.rosto??{})}</g>`:cabeca(o,p.rosto??{})}</g>`);
  if(o.forte&&inteira)s+=calcaInteira();
  if(!tem('E'))s+=braco('E');s+=doT('meio');if(!tem('D'))s+=braco('D');s+=doT('depois');if(p.so)s=braco(p.so);                       // so:'E'|'D' = desenha apenas esse braco (para ficar por cima de outra pessoa)
  const es=p.estica??1,c=e.chao,py=p.pivo??c,vira=o.dir&&d&&d!=o.dir?-1:1;
  return`<g transform="translate(${o.x} ${o.y}) scale(${o.k})"><g transform="translate(${p.x??0} ${c-(p.ar??0)}) rotate(${p.giro??0} 0 ${py-c}) scale(${1/Math.sqrt(es)} ${es}) translate(0 ${-c})">${vira<0?`<g transform="scale(-1 1)">${articulado({...o0,x:0,y:0,k:1,pose:{...p,lado:-d,x:0,ar:0,giro:0,estica:1}})}</g>`:s}</g></g>`}
