// ANIMACAO DA GAIVOTA: desenha os personagens 2D sobre os fundos do Eevee.
// node gaivota/anima.mjs <pasta dos fundos> <saida> <parte> <partes> [escala 1] [so quadros q1,q2]
import {readFileSync,readdirSync,existsSync,mkdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createCanvas,loadImage} from '../biblioteca/base/node_modules/@napi-rs/canvas/index.js';
const B='../biblioteca/',im=x=>import(B+x);
const {tubo}=await im('base/desenho.mjs');
const {svg:SVG,m,r,f,bola,mao}=await im('base/desenho.mjs'),{mover,suave,passa,freia,mistura}=await im('base/movimentos.mjs'),{E:X,pisca}=await im('base/expressoes-antigas.mjs'),{esqueleto,chaoDe}=await im('base/juntas.mjs');
const stick=await im('personagens/stickman.mjs'),{default:Dona,sorveteira}=await im('personagens/sorveteira.mjs'),{default:gaiv}=await im('bichos/gaivota.mjs'),{BICHO}=await im('base/bichos.mjs'),{default:sorvete,desenho:desSorv}=await im('objetos2d/sorvete.mjs'),{default:peixe}=await im('objetos2d/peixe.mjs');
const [PASTA='fundo',SAI='pronto',pt=0,np=1,ESC='1',SO]=process.argv.slice(2),W=1920,H=1080,esc=+ESC,DQ=fileURLToPath(new URL('./quadros/',import.meta.url)),QD=DQ+PASTA+'/',QS=DQ+SAI+'/';mkdirSync(QS,{recursive:true});
const {sin,cos,PI,max,min,abs,hypot,atan2,floor}=Math,G=PI/180,cl=x=>max(0,min(1,x)),mix=(a,b,k)=>a+(b-a)*k,f_=(t,a,b,e=suave)=>e(cl((t-a)/(b-a))),rnd=n=>{const v=sin(n*127.1+3.7)*43758.5453;return v-floor(v)};
const EU={...stick.dados('cais'),dono:{}},SENTADO={...EU,senta:404};delete EU.depois;delete SENTADO.depois;
const auto=(d,p)=>{const e=esqueleto({...d,pose:p}),q={...p},R=148+(d.alto??0)*.22+26;for(const l of'ED'){const b=q['b'+l];if(b?.x==null)continue;const o=e.br[l].ombro,n=hypot(b.x-o[0],b.y-o[1]);q['b'+l]={...b,l:max(1,n*1.02/R)}}return q};
const eu=o=>stick.default('cais',{...o,dono:{},depois:'',pose:{solta:1,...auto(EU,o.pose)}}),coxas=o=>`<g transform="translate(${o.x} ${o.y}) scale(${o.k})">${tubo('M-27 292L-45 312',58,EU.calca)+tubo('M27 292L45 312',58,EU.calca)}</g>`,euS=o=>stick.default('cais',{...o,dono:{},depois:'',senta:404,pose:{solta:1,...auto(SENTADO,o.pose)}})+(o.pose.so?'':coxas(o)),dona=o=>Dona({...o,pose:auto(sorveteira,o.pose)});
const poe=(e,g,d,ch=chaoDe(d))=>{const [x,y,k,z]=e.g[g];return{x,y:y-ch*k,k,z}},grupo=(L,s)=>`<g transform="translate(${L.x} ${L.y}) scale(${L.k})">${s}</g>`;
const chao=(e,g,a=.3,w=92,alt=0)=>{const [x,y,k]=e.g[g],id=`s${g}`,q=1-cl(alt);return`<radialGradient id="${id}"><stop offset="0" stop-color="#2c1a5a" stop-opacity="${a*q}"/><stop offset=".55" stop-color="#2c1a5a" stop-opacity="${a*.6*q}"/><stop offset="1" stop-color="#2c1a5a" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${w*k*1.25}" ry="${w*k*.24}" fill="url(#${id})"/>`};
// pessoa + sorvete na mao: sorvete por cima do braco e por baixo dos dedos. longe=1: o braco de tras fica atras do corpo
const segura=(fn,d,L,pose,l,o={},longe)=>{const e=esqueleto({...d,pose:auto(d,pose)}).br[l],[x,y]=e.mao,ob=grupo(L,`<g transform="translate(${x} ${y}) rotate(${o.g??0})">${o.obj??sorvete({x:0,y:52,k:.95,...o})}</g>${mao(x,y,o.ma??(l=='D'?180+(o.g??0):(o.g??0)),'punho',d.pele,l=='D'?-1:1)}`);
  return fn({...L,pose})+(longe?'':fn({...L,pose:{...pose,so:l}}))+ob};
const bE=(x,y,m,q={})=>({bE:{x,y,m,...q}}),bD=(x,y,m,q={})=>({bD:{x,y,m,...q}}),solto=l=>({['b'+l]:{o:14,c:-10,m:'solta'}});
// GAIVOTA: vira=-1 olha para a esquerda; no bico vai um desenho qualquer
const KG=1.15,rot=([x,y],[a,b],g)=>{const c=cos(g*G),s=sin(g*G);return[a+(x-a)*c-(y-b)*s,b+(x-a)*s+(y-b)*c]};
const bico=p=>{let q=rot([99,-127],[24,-108],p.cab??0);q=[q[0]+(p.cabX??0),q[1]+(p.cabY??0)];return rot(q,[0,-60],p.corpo??0)};
const ave=(e,g,pose,{vira=1,brava,noBico,kg=KG,dx=0,dy=0}={})=>{const [x,y,k]=e.g[g],b=bico(pose);return`<g transform="translate(${x+dx*k} ${y+dy*k}) scale(${vira*k*kg} ${k*kg})">${noBico?`<g transform="translate(${b})">${noBico}</g>`:''}${gaiv({brava,pose})}</g>`};
const noMundo=(e,g,p,vira=1,dx=0)=>{const [x,y,k]=e.g[g],b=bico(p);return[x+dx*k+vira*b[0]*k*KG,y+b[1]*k*KG]};
const perna=t=>({pE:{bal:13*sin(t*2.6)},pD:{bal:13*sin(t*2.6+2.4)}});   // pes balancando sobre a agua
const loc=(L,p)=>[(p[0]-L.x)/L.k,(p[1]-L.y)/L.k];
const voa=(t,forte=1)=>{const v=BICHO.gaivota.voar(t);return{...v,bate:8+46*forte*sin(t*2*PI*3.1),cabY:3*sin(t*2*PI*3.1)}};
// pousar: asas abertas freando, pes a frente, dobra o corpo no toque e fecha
const pousando=(t,t0,dur,depois)=>{const T=t0+dur,q=t-T;if(q<0)return{asa:1,bate:10+44*sin(t*2*PI*4.2),pe1:mix(52,-20,f_(t,t0,T)),pe2:mix(52,-14,f_(t,t0,T)),corpo:mix(-6,-20,f_(t,t0+dur*.4,T))};if(q<.17)return{asa:1,bate:mix(50,72,q/.17),corpo:mix(-16,8,q/.17),cabY:5};const k=f_(q,.17,.42);return{...depois,corpo:mix(8,depois.corpo??0,k)}};
const penas=(x,y,k,t,n=4,sem=1)=>{let s='';if(t<0)return s;for(let i=0;i<n;i++){const a=rnd(i+sem)*2-1,u=t*(.8+.5*rnd(i+3)),X_=x+k*(a*150*freia(cl(u*1.4))+26*sin(u*5+i*2)),Y=y+k*(-60*freia(cl(u*2))*rnd(i+8)+120*u*u*.6+60*u);s+=`<g transform="translate(${X_} ${Y}) rotate(${40*sin(u*5+i)+a*60}) scale(${k*.8})" opacity="${cl(3.4-u*1.6)}">${f('M-26 4C-14 -12 10 -14 28 -2C12 8 -10 12 -26 4Z','#ffffff',3)+r('M-30 6L18 -2','#8f95c0',2.4)}</g>`}return s};
const poeira=(x,y,k,t,n=6,d=-1)=>{let s='';for(let i=0;i<n;i++){const u=t*1.9-rnd(i)*.25;if(u<=0||u>=1)continue;s+=`<ellipse cx="${x+d*k*(20+150*freia(u)*rnd(i+4))}" cy="${y-k*(6+46*u*rnd(i+7))}" rx="${k*(16+34*u)}" ry="${k*(12+24*u)}" fill="${i%2?'#fff6e4':'#e6d2b4'}" opacity="${.9*(1-u*u)}"/>`}return s};
const bocadas=(t,a,b)=>t>a&&t<b?(floor(t*8)%2?'sorri':'u'):null;
const corre=(t,l=1)=>{const c=mover(EU,'correr',t,{d:1});return{...c,bE:{...c.bE,o:c.bE.o*.62*l-8,c:c.bE.c*.55}}};       // braco de perto mais baixo: a mao nao tapa o rosto
const C={
// 1: passeia feliz com o sorvete; a sorveteira acena; a gaivota acompanha com a cabeca
1(e,t){const L=poe(e,'eu',EU),M=poe(e,'dona',sorveteira),w=mover(EU,'andar',t,{d:-1});
  const p={...w,...bD(-138,206+4*sin(t*12.3),'punho'),bE:{o:(w.bE.o??0)*.5,c:14,m:'solta'},rosto:{...X.feliz,vira:-.75,pup:[-.6,.35],boca:'sorri',...(t>1.5&&t<1.63?{fecha:1}:{})}};
  const pm={...mover(sorveteira,'acenar',t),solta:1,rosto:pisca(t,{...X.feliz,vira:-.5,pup:[-.7,0]})};
  const g={cab:mix(3,-3,f_(t,.3,2.6))+2*sin(t*2),cabX:mix(0,5,f_(t,1.6,2)),corpo:mix(0,6,f_(t,1.6,2.1)),pisca:t>1.1&&t<1.22};
  return[{s:dona({...M,pose:pm}),z:M.z},{frente:1},{s:ave(e,'g0',g),z:e.g.g0[3]},{s:chao(e,'eu')+segura(eu,EU,L,p,'D',{g:-15+3*sin(t*12.3)}),z:L.z}]},
// 2: vai morder, sente que alguem olha, para no meio
2(e,t){const L=poe(e,'eu',EU),v=f_(t,.15,.72),pa=t>=.95?1:0,vo=f_(t,1.0,1.35,freia),ol=t>1.32;
  const p={...mover(EU,'parado',t*(pa?.25:1)),tronco:0,...solto('E'),cab:mix(0,5,v)-3*vo,cabY:mix(0,6,v)-3*vo,...bD(mix(mix(140,122,v),136,vo),mix(mix(180,262,v),236,vo),'punho',{dobra:1}),
    rosto:t<.95?{...X.feliz,pup:[.25,.7],boca:v>.35?'a':'ri'}:ol?{...X.desconfiado,sE:X.curioso.sE,vira:-.35,pup:[-.95,-.05],boca:t>1.9?'torta':'reta'}:{...X.surpreso,pup:[.1,.2],boca:'a'}};
  const g={cab:2,cabX:4,corpo:5,pisca:t>2.1&&t<2.2};
  return[{s:ave(e,'g0',g),z:e.g.g0[3]},{s:segura(eu,EU,L,p,'D',{g:mix(4,-27,v)+12*vo,k:.86}),z:L.z}]},
// 3: ela encara, inclina a cabeca, pisca devagar
3(e,t){const i=f_(t,.55,.8,passa),g={cab:mix(0,17,i),cabX:3*i,pisca:(t>.28&&t<.4)||(t>1.2&&t<1.32),corpo:1.5*sin(t*2)};return[{s:ave(e,'g0',g),z:e.g.g0[3]}]},
// 4: esconde o sorvete; a cabeca dela segue; ele foge
4(e,t){const L=poe(e,'eu',EU),tira=f_(t,2.36,2.62),up=f_(t,.75,1.0,passa)*(1-f_(t,1.5,1.78)),tras=f_(t,1.5,1.78)*(1-tira),foge=t>=2.62,q=t-2.62;
  const hx=mix(mix(140,152,up),62,tras),hy=mix(mix(188,20,up),214,tras);let p;
  if(!foge)p={...mover(EU,'parado',t),tronco:4*up-6*tras+5*f_(t,2.05,2.3)*(1-tira)-5*tira,desl:10*tras,...solto('E'),...(tras>.02&&tras<.98||tras<=.02?{}:{}),...bD(hx,hy,'punho',{dobra:up<.5||tras>.4?1:undefined}),rosto:t<.75?{...X.desconfiado,vira:-.5,pup:[-.9,.6]}:t<1.64?{...X.nervoso,vira:-.5,pup:[-.8,.5],boca:'dentes'}:t<2.05?{...X.nervoso,vira:-.45,pup:[-.8,.6],boca:'sorri'}:{...X.assustado,vira:-.45,pup:[-.75,.7],boca:'o'}};
  else{const c=corre(q*1.25+.1);const s=f_(q,0,.2);p={...c,tronco:mix(-5,c.tronco??0,s),...bD(mix(140,150,s),mix(188,150,s),'punho'),rosto:{...X.assustado,vira:mix(-.2,.8,s),pup:[.8,0],boca:'a'}}}
  const alvo=foge?0:up,pulo=f_(t,2.0,2.3),gp0={cab:mix(mix(-4,-19,alvo),4,tras)+2*sin(t*3),cabX:mix(0,10,tras),corpo:mix(-4,9,tras),pisca:t>1.3&&t<1.4};
  const g=t<.85?pousando(t,0,.42,{cab:-6,corpo:-4}):pulo>0&&pulo<1?{asa:1,bate:40*sin(pulo*PI*2),corpo:4,pe1:20,pe2:20}:foge?{cab:-6,corpo:mix(0,8,f_(q,0,.2)),cabX:8*f_(q,0,.2)}:gp0;
  const sorv={g:mix(8*up,10,tras)},P_=foge?segura(eu,EU,L,p,'D',{g:14},1):tras>.45?(()=>{const z=esqueleto({...EU,pose:auto(EU,p)}).br.D.mao;return grupo(L,`<g transform="translate(${z}) rotate(12)">${sorvete({x:34,y:58,k:.95})}</g>`)+eu({...L,pose:{...p,atras:'D'}})})():segura(eu,EU,L,p,'D',sorv);
  return[{s:chao(e,'eu')+(foge?poeira(e.g.eu[0]-(e.g.eu[0]-L.x),e.g.eu[1],L.k,q+.1,6):'')+P_,z:L.z},{s:chao(e,'g0',.3,44,t<.4?1-t/.42:0)+ave(e,'g0',g,{brava:t>2.3}),z:e.g.g0[3]}]},
// 5: corre com tudo; ela passa voando, na maior calma
5(e,t){const L=poe(e,'eu',EU),c=corre(t*1.5),ve=t>1.35;
  const p={...c,tronco:15,...bD(148,150+10*sin(t*31),'punho'),rosto:!ve?{...X.assustado,vira:.8,pup:[.8,0],boca:floor(t*6)%2?'a':'grito'}:t<2.05?{...X.surpreso,vira:.55,pup:[.7,-.8],boca:'o'}:{...X.assustado,vira:.7,pup:[.9,-.6],boca:'grito'}};
  let l='';for(let i=0;i<7;i++){const u=(t*2.5+rnd(i))%1,y=L.y+(-90+rnd(i+5)*430)*L.k,x=L.x-(130+470*u)*L.k;l+=`<path d="M${x} ${y}h${-140*L.k}" stroke="#fffdf6" stroke-width="${7*L.k}" stroke-linecap="round" opacity="${.65*sin(PI*u)}"/>`}
  let d='';for(let i=0;i<6;i++){const u=(t*2.9+i/6)%1;d+=`<ellipse cx="${L.x-(70+300*u)*L.k}" cy="${e.g.eu[1]-(6+30*u)*L.k}" rx="${(14+30*u)*L.k}" ry="${(10+20*u)*L.k}" fill="${i%2?'#fff6e4':'#e6d2b4'}" opacity="${.8*(1-u)*cl(u*6)}"/>`}
  const v=voa(t*.72,.8),g={...v,cab:mix(4,14,f_(t,1.2,1.5))*(t<2.2?1:.3),pisca:t>1.6&&t<1.74};
  return[{s:ave(e,'g0',g),z:e.g.g0[3]},{s:chao(e,'eu',.26)+l+d+segura(eu,EU,L,p,'D',{g:12+5*sin(t*31)},1),z:L.z}]},
// 6: freia, recupera o folego, olha em volta, alivio; ela pousa na cabeca
6(e,t){const L=poe(e,'eu',EU),q=t-.85,ar=.5+.5*sin(t*13),g0=t>=2.0,pe=t-2.5;let p,longe=0,o={g:0};
  if(t<.62){const c=corre(t*1.5+.2);p={...c,...bD(148,150,'punho'),rosto:{...X.assustado,vira:.8,pup:[.8,0]}};longe=1;o.g=12}
  else if(q<.12){const k=f_(t,.62,.75);p={lado:1,tronco:-13*k,baixa:26*k,pE:{x:58*k,t:14*k},pD:{x:-6},...bD(148,146,'punho'),bE:{o:-60*k,c:30,m:'aberta'},rosto:{...X.determinado,vira:.8,boca:'dentes'}};longe=1;o.g=4}
  else{const v=f_(q,.12,.3),rv=1-f_(q,.12,.36),x=t<1.12?0:t<1.42?-1:1,al=t>1.72,to=pe>0?Math.exp(-7*pe)*sin(pe*24):0;
    p={resp:.022*ar*(al?.5:1),tronco:-13*rv,baixa:26*rv+4+5*ar*(al?.3:1)+(pe>0?16*Math.exp(-6*pe):0),cabY:4*ar+(pe>0?10*Math.exp(-7*pe):0),cab:x*4*(al?0:1)+3*to,bE:{o:mix(14,48,rv),c:mix(-10,-24,rv),m:rv>.5?'aberta':'solta'},...bD(mix(148,140,v),mix(146,188,v)+4*ar,'punho',{dobra:1}),
      rosto:pe>0?{...X.nervoso,vira:0,pup:[.05,pe>.12?-1:0],boca:'reta',sE:X.curioso.sE,sD:X.curioso.sD}:al?{...X.feliz,pup:[.3,.5],boca:'sorri',...(t<2.05?{fecha:1}:{})}:{...X.nervoso,vira:x*.8,pup:[x*.9,-.1],boca:floor(t*5)%2?'o':'a'}}}
  const g=pousando(t,2.0,.5,{corpo:0,cab:0});
  return[{s:chao(e,'eu')+(t>.6?poeira(e.g.eu[0]+40*L.k,e.g.eu[1],L.k,t-.62,8,1):'')+segura(eu,EU,L,p,'D',o,longe),z:L.z},g0?{s:ave(e,'g0',g,{dy:pe>0?26*Math.exp(-6*pe):0}),z:e.g.g0[3]-.01}:null]},
// 7: ela se debruca, encara, e leva as quatro bolas de uma vez
7(e,t){const L=poe(e,'eu',EU),in_=f_(t,.25,.62),bo=f_(t,.98,1.07,x=>x*x),so=f_(t,1.17,1.36),com=t>=1.08,vo=t>1.42,sob=e.g.g0;
  const hand=[146,184],mordida=[146,184+52-.95*235];      // onde as bolas estao, no corpo dele
  const rec=com?10*Math.exp(-9*(t-1.08))*sin((t-1.08)*40):0;
  const p={...mover(EU,'parado',t),tronco:0,baixa:com?6*Math.exp(-5*(t-1.08)):0,...solto('E'),...bD(hand[0],hand[1]+rec,'punho',{dobra:1}),rosto:t<1.08?{...X.nervoso,vira:.1,pup:[.35,mix(-1,-.6,in_)],boca:t>.7?'onda':'reta',sE:X.curioso.sE,sD:X.curioso.sD}:t<1.5?{...X.surpreso,vira:.25,pup:[.6,.5],boca:'o'}:{...X.surpreso,vira:mix(.3,.6,f_(t,1.5,2.1)),pup:[.8,-.9],boca:'a'}};
  const base={corpo:mix(0,30,in_),cab:mix(0,20,in_),cabX:8*in_,pisca:t>.72&&t<.84};let g;
  if(vo)g={...voa(t+.1),corpo:-14,cab:-6};
  else{const A=loc({x:sob[0],y:sob[1],k:sob[2]*KG},[L.x+mordida[0]*L.k,L.y+mordida[1]*L.k]),alvo={corpo:50,cab:20,cabX:0,cabY:0},b=bico(alvo),R=rot([A[0]-b[0],A[1]-b[1]],[0,0],-50),golpe={...alvo,cabX:R[0],cabY:R[1]};const mx=(a,b,k)=>Object.fromEntries(['corpo','cab','cabX','cabY'].map(c=>[c,mix(a[c]??0,b[c]??0,k)]));g=com?mx(golpe,{corpo:-6,cab:-10},so):{...mx(base,golpe,bo),pisca:base.pisca}}
  const bolas=com?`<g transform="rotate(${mix(0,16,so)}) scale(${.95/KG})"><g transform="translate(-958 -520)">${desSorv({soBolas:1})}</g></g>`:null,ab=sob;
  return[{s:segura(eu,EU,L,p,'D',{g:0,bolas:com?0:4}),z:L.z},{s:ave(e,'g0',g,{brava:t>.86&&t<1.5,noBico:bolas})+(com?penas(ab[0],L.y-150*L.k,L.k,t-1.42,5):''),z:sob[3]-.01}]},
// 8: olha a casquinha, vira, cai uma gota
8(e,t){const L=poe(e,'eu',EU),b=f_(t,.35,.7),v=f_(t,1.0,1.5),got=t-1.62,sus=f_(t,2.05,2.35);
  const p={...mover(EU,'parado',t),tronco:0,cab:4*b+3*sus,cabY:3*b+7*sus,resp:.02*sin(PI*cl((t-1.85)/.6)),...solto('E'),...bD(mix(146,142,b),mix(190,162,b)+8*v,'punho',{dobra:1}),rosto:t<.35?{...X.surpreso,vira:.6,pup:[.8,-.9],boca:'o'}:{...X.triste,vira:.35,pup:[.75,mix(.4,.95,v)],boca:t<1?'o':'triste',...(t>1.42&&t<1.54?{fecha:1}:{})}};
  const z=esqueleto({...EU,pose:auto(EU,p)}).br.D.mao,gy=got>0?900*got*got:0;
  const g=got>-.25&&gy<260?grupo(L,`<g transform="translate(${z[0]+0} ${z[1]+74+gy}) scale(${got<0?cl((got+.25)/.25):1})">${f('M0 -16C10 -2 12 6 0 12C-12 6 -10 -2 0 -16Z','#ff8fb0',3.4)}</g>`):'';
  return[{s:segura(eu,EU,L,p,'D',{g:mix(-10,172,v),bolas:0})+g+penas(L.x+250*L.k,L.y-190*L.k,L.k,t*.7+.35,2,9),z:L.z}]},
// 9: sentado no fim da tarde; ela volta com um peixe e poe na casquinha
9(e,t){const L=poe(e,'eu',SENTADO,300),olha=f_(t,1.25,1.5),ins=f_(t,2.35,2.62),sai=f_(t,2.78,3.05),tem=t>=2.66,x=hx=>hx;
  const p={resp:.007*sin(t*2),tronco:-1,cab:mix(7,3,olha),cabY:mix(7,2,olha),...perna(t),bE:{x:-104,y:282,m:'solta'},...bD(140,188,'punho',{dobra:1}),rosto:t<1.25?pisca(t+.2,{...X.triste,pup:[.35,.9]}):t<2.45?{...X.desconfiado,vira:.55,pup:[.9,.35],boca:'triste'}:{...X.surpreso,vira:.45,pup:[.7,t>2.7?.45:.3],boca:t<3.2?'o':'reta',...(t>3.45&&t<3.57?{fecha:1}:{})}};
  const z=[140,188],alto=[L.x+(z[0]+2)*L.k,L.y+(z[1]-63)*L.k];let g=pousando(t,.75,.75,{corpo:0,cab:-4,pisca:t>2.02&&t<2.12});
  if(t>2.1){const A=loc({x:e.g.g0[0],y:e.g.g0[1],k:e.g.g0[2]*KG},alto);A[0]*=-1;const al={corpo:16,cab:6},b=bico(al),R=rot([A[0]-b[0],A[1]-b[1]],[0,0],-16),k=ins*(1-sai);const vo=f_(t,2.85,3.15);g={corpo:16*k-7*vo,cab:mix(mix(-4,6,k),-9,vo),cabX:R[0]*k-9*vo,cabY:R[1]*k-34*sin(PI*cl(ins))*(1-ins),pisca:t>3.3&&t<3.42}}
  const pe=(gg,yy=0)=>peixe({x:0,y:yy,k:.62,g:gg});
  const cone=`<g>${tem?peixe({x:0,y:-38,k:.71,g:3+4*Math.exp(-5*(t-2.66))*sin((t-2.66)*30)}):''}${sorvete({x:0,y:52,k:.95,bolas:0})}</g>`;
  const cam=[{s:t>.72?ave(e,'g0',g,{vira:-1,noBico:tem?null:`<g transform="rotate(${mix(82,0,f_(t,2.12,2.42))}) translate(0 22)">${pe(0)}</g>`}):'',z:e.g.g0[3]},{s:segura(euS,SENTADO,L,p,'D',{obj:cone}),z:L.z}];return t<2.24?cam.reverse():cam},
// 10: ele entende, sorri; as outras vem chegando de olho no peixe; ele abraca a casquinha
10(e,t){const L=poe(e,'eu',SENTADO,300),so=t>.62,ab=f_(t,3.38,3.62,passa),lad=t>1.75&&t<2.35?-1:t>=2.35&&t<3.0?1:0;
  const p={resp:.007*sin(t*2),tronco:mix(2,-1,ab),cab:so&&t<1.7?5:2*lad,cabY:2+4*ab,...perna(t+4.1),bE:{x:mix(-104,74,ab),y:mix(282,236,ab),m:'solta'},...bD(mix(140,112,ab),mix(188,196,ab),'punho',{dobra:1}),rosto:t<.62?{...X.surpreso,vira:.5,pup:[.8,.4],boca:'reta'}:t<1.7?{...X.feliz,vira:.45,pup:[.85,.4],boca:'sorri',...(t>1.2&&t<1.32?{fecha:1}:{})}:t<3.0?{...X.desconfiado,sD:X.curioso.sD,vira:lad*.5,pup:[lad*.95,.3],boca:'reta'}:t<4.0?{...X.nervoso,vira:0,pup:[t<3.2?-.85:t<3.42?.85:0,.2],boca:t<3.38?'onda':'dentes'}:{...X.feliz,vira:.2,pup:[.5,.75],boca:'sorri',...(t>4.55?{fecha:1}:{})}};
  const cone=`<g>${peixe({x:0,y:-38,k:.71,g:3})}${sorvete({x:0,y:52,k:.95,bolas:0})}</g>`,ols=(i)=>({cab:mix(-6,4,ab)+2*sin(t*2+i),cabX:5*ab,corpo:4*ab,pisca:(t+i*.37)%1.9<.11});
  const av=(g,t0,vira,i)=>t>t0-.02?{s:ave(e,g,pousando(t,t0,.45,ols(i)),{vira}),z:e.g[g][3]-.01*i}:null;
  const g0={...ols(0),corpo:-7,cab:-9+6*ab,cabX:-9};
  return[av('g3',2.25,1,3),av('g4',2.6,-1,4),av('g2',1.85,-1,2),av('g1',1.25,1,1),{s:ave(e,'g0',g0,{vira:-1}),z:e.g.g0[3]},{s:segura(euS,SENTADO,L,p,'D',{obj:cone,g:-4*ab})+(ab>0?euS({...L,pose:{...p,so:'E'}}):''),z:L.z}]}
};
const TOM=n=>n>8?['#ffd9b8',.75,'#d9673a']:['#fff4e4',.35,'#8a5aa8'];
const SS=esc>=1?2:1,Q={};for(const a of readdirSync(QD).filter(x=>/^p\d+\.json$/.test(x))){const j=JSON.parse(readFileSync(QD+a));for(const[q,e]of Object.entries(j.q))Q[q]={...e,n:j.n}}
const w=Math.round(W*esc),h=Math.round(H*esc),blur=(e,z)=>{const s=e.foco*1000,F=e.lente,d=z*1000;return abs(F*F/(e.f*(s-F))*abs(d-s)/d)/36*w*.30};
const L=(SO?SO.split(',').map(Number):Object.keys(Q).map(Number).sort((a,b)=>a-b)).filter((_,i)=>i%np==pt);
for(const q of L){const e=Q[q],id=String(q).padStart(4,'0'),c=createCanvas(w,h),g=c.getContext('2d'),[tc,ta,tq]=TOM(e.n);g.drawImage(await loadImage(`${QD}b${id}.jpg`),0,0,w,h);
  for(const cam of C[e.n](e,e.t)){if(!cam)continue;if(cam.frente){const k=createCanvas(w,h),y=k.getContext('2d');y.drawImage(await loadImage(`${QD}m${id}.png`),0,0,w,h);y.globalCompositeOperation='source-in';y.drawImage(await loadImage(`${QD}b${id}.jpg`),0,0,w,h);g.drawImage(k,0,0);continue}
    if(/NaN|undefined/.test(cam.s))console.log('ERRO',e.n,q,cam.s.match(/.{50}(NaN|undefined).{20}/)?.[0]);
    // SEM SERRILHADO: desenha no dobro do tamanho, tinge sem engrossar a borda (destination-in devolve o contorno suave) e reduz com filtro bom
    const W2=w*SS,H2=h*SS,img=await loadImage(Buffer.from(SVG(cam.s,W2,H2,`0 0 ${W} ${H}`))),k2=createCanvas(W2,H2),y=k2.getContext('2d');y.drawImage(img,0,0,W2,H2);y.globalAlpha=.10*ta;y.globalCompositeOperation='source-atop';y.fillStyle=tq;y.fillRect(0,0,W2,H2);
    y.globalAlpha=ta;y.globalCompositeOperation='multiply';y.fillStyle=tc;y.fillRect(0,0,W2,H2);y.globalAlpha=1;y.globalCompositeOperation='destination-in';y.drawImage(img,0,0,W2,H2);
    const k=createCanvas(w,h),kc=k.getContext('2d');kc.imageSmoothingEnabled=true;kc.imageSmoothingQuality='high';if(SS>1)kc.filter=`blur(${(.42*esc).toFixed(2)}px)`;kc.drawImage(k2,0,0,w,h);kc.filter='none';
    const bl=blur(e,cam.z);if(bl>.8)g.filter=`blur(${min(bl,14).toFixed(2)}px)`;g.drawImage(k,0,0);g.filter='none'}
  writeFileSync(`${QS}q${id}.jpg`,c.toBuffer('image/jpeg',97))}
console.log('ok',pt,L.length);
