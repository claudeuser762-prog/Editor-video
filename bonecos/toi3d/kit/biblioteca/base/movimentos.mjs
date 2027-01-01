// MOVIMENTOS prontos: MOV.nome(t, o, op) devolve a `pose` no instante t (segundos). o = personagem (tamanhos), op = opcoes.
// uso: mecanica({x,y,k, pose:mover(mecanicaDados,'acenar',t)})  ou  atuar(dados,[[0,'parado'],[1.2,'acenar'],[3,'andar',{d:1}]],t)
import {CORTE} from './desenho.mjs';import {esqueleto,pernaDe,chaoDe,cheias} from './juntas.mjs';
import {E,pisca,fala} from './expressoes.mjs';
const {sin,cos,PI,min,max,abs,floor}=Math,W=2*PI,mix=(a,b,k)=>a+(b-a)*k,pr=x=>max(0,min(1,x));
export const suave=x=>{x=pr(x);return x*x*(3-2*x)},freia=x=>1-(1-pr(x))**3,acelera=x=>pr(x)**2.4;
export const passa=x=>{x=pr(x)**1.45;const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};                    // passa do ponto e volta
export const mola=x=>x<=0?0:1-Math.exp(-6*x)*cos(13*x);
const f=(t,a,b,e=suave)=>e((t-a)/(b-a));
// mistura duas poses numero a numero; o que nao e numero troca no meio
export function mistura(a,b,k){if(k<=0)return a;if(k>=1)return b;const r={};for(const c of new Set([...Object.keys(a??{}),...Object.keys(b??{})])){const x=a?.[c],y=b?.[c];
  if(c=='rosto')r[c]=k<.5?x:y;else if(typeof x=='object'||typeof y=='object')r[c]=Array.isArray(x??y)?(k<.5?x??y:y??x):mistura(x??{},y??{},k);else if(typeof(x??y)=='number'&&c!='lado'&&c!='dobra'&&c!='q')r[c]=mix(x??(c=='estica'?1:0),y??(c=='estica'?1:0),k);else r[c]=k<.5?x:y}
  return r}
// chaves: [[tempo, pose, curva], ...]
export const chaves=(t,K)=>{let i=K.findIndex(k=>t<k[0]);if(i==0)return K[0][1];if(i<0)return K.at(-1)[1];return mistura(K[i-1][1],K[i][1],(K[i][2]??suave)((t-K[i-1][0])/(K[i][0]-K[i-1][0])))};
const br=(e,d=e)=>({bE:e,bD:d}),solto={o:16,c:-14},R=(e,t,s=0)=>pisca(t,E[e],s),A=o=>o.alto??0,rel=(o,y)=>y+(y>150?A(o)*.6:0);
const resp=(t,k=1)=>({resp:.007*k*sin(t*W/3.2),cabY:-1.4*k*sin(t*W/3.2)});
// passada: metade do passo e velocidade em unidades por segundo (x personagem.k = px/s); com ela o pe nao escorrega
const AND={T:1.02,apoio:.58,s:.40,lev:.16},COR={T:.60,apoio:.36,s:.52,lev:.42};
export const velocidade=(o,tipo='andar')=>{const c=tipo=='correr'?COR:AND;return 2*c.s*pernaDe(o)/(c.apoio*c.T)};
const pe=(u,c,Lp)=>{u=((u%1)+1)%1;const S=c.s*Lp;if(u<c.apoio){const k=u/c.apoio;return{x:mix(S,-S,k),y:0,t:k<.18?mix(20,0,k/.18):0}}const k=(u-c.apoio)/(1-c.apoio);return{x:mix(-S,S,suave(k)),y:c.lev*Lp*sin(PI*k)**.8,t:mix(-38,20,suave(k))}};
function passada(t,o,d,c,{bal=30,cot=26,tronco=4,baixa=.05}={}){const u=t/c.T,Lp=pernaDe(o),a=pe(u,c,Lp),b=pe(u+.5,c,Lp),s=sin(W*u+PI/2);const q=x=>({x:d*x.x,y:x.y,t:x.t});
  // perto = perna E quando vai para a direita
  const perto=d>0?'E':'D',longe=d>0?'D':'E',S=c.s*Lp,h=c==COR?Lp*(.10+.05*cos(2*W*u)):Lp-Math.sqrt(Lp*Lp-S*S)*.99+Lp*.012*cos(2*W*u)-1;
  return{lado:d,baixa:h,tronco:d*tronco,cab:d*1.5*sin(2*W*u),pano:-d*4*sin(2*W*u),['p'+perto]:q(a),['p'+longe]:q(b),['b'+perto]:{o:-bal*s+4,c:cot+cot*.35*-s,m:c==COR?'punho':'solta'},['b'+longe]:{o:bal*s+4,c:cot+cot*.35*s,m:c==COR?'punho':'solta'}}}
const D=o=>o.dir??((o.vira??0)<0?-1:1);
export const MOV={
 parado:(t,o,{e='neutro'}={})=>({...resp(t),...br({o:14+1.2*sin(t*W/3.2),c:-10,m:'solta'}),rosto:R(e,t),cab:1.2*sin(t*W/5.3)}),
 falar:(t,o,{e='neutro',falas}={})=>{const g=k=>suave(.5+.5*sin(t*W/1.7+k));return{...resp(t),cab:4*sin(t*3.1)+2*sin(t*7.3),bE:{o:26+10*g(1),c:-62-26*g(0),m:.35+.5*g(0)},bD:{o:34+14*g(3),c:62+34*g(2.4),m:.45+.5*g(2.4)},rosto:fala(t,R(e,t),falas)}},
 andar:(t,o,{d=D(o),e='neutro'}={})=>o.costas&&!o.dir?MOV.andarFundo(t,o,{e}):({...passada(t,o,d,AND),rosto:R(e,t)}),
 correr:(t,o,{d=D(o),e='determinado'}={})=>o.costas&&!o.dir?MOV.andarFundo(t*1.7,o,{e}):({...passada(t,o,d,COR,{bal:52,cot:88,tronco:13}),rosto:R(e,t)}),
 andarFundo:(t,o,{e='neutro'}={})=>{const u=t/.95,s=sin(W*u),Lp=pernaDe(o);return{desl:5*s,baixa:5+3*cos(2*W*u),tronco:-2*s,cab:2*s,pE:{y:Lp*.26*max(0,-s)},pD:{y:Lp*.26*max(0,s)},bE:{o:13+9*s,c:-12-18*max(0,s),m:'solta'},bD:{o:13-9*s,c:-12-18*max(0,-s),m:'solta'},rosto:R(e,t)}},
 pular:(t,o,{alt=1}={})=>{t%=1.5;const Lp=pernaDe(o),H=150*alt,ag=Lp*.32,v=t>.42&&t<.98?(t-.42)/.56:-1,ar=v<0?0:H*4*v*(1-v);const q=v<0?0:sin(PI*v);
  return{ar,baixa:v>=0?0:t<=.42?ag*(t<.3?f(t,0,.3):1-f(t,.3,.42,acelera)):ag*.8*(1-f(t,1.06,1.42))*f(t,.98,1.06),estica:v>=0?1+.07*(1-q):t>.3&&t<.42?1.04:1-.05*(t<.3?f(t,0,.3):(1-f(t,1.05,1.3))),pE:{x:-6*q,y:Lp*.30*q,t:-24*q},pD:{x:6*q,y:Lp*.30*q,t:-24*q},
   ...br({o:v>=0?mix(150,110,v):t<=.42?mix(mix(14,-28,f(t,0,.3)),150,f(t,.3,.42)):mix(110,14,f(t,.98,1.4)),c:v>=0?20:-10,m:v>=0?'aberta':'solta'}),rosto:v>=0?E.feliz:R('determinado',t)}},
 acenar:(t,o,{e='feliz'}={})=>{const k=f(t,0,.35,passa);return{...resp(t),tronco:-3*k,cab:6*k,bE:{o:14,c:-12,m:'solta'},bD:{o:mix(14,128,k),c:mix(-12,44+22*sin(t*W*1.7),k),p:14*sin(t*W*1.7-.7)*k,m:1},rosto:R(e,t)}},
 apontar:(t,o,{d=D(o),e='determinado'}={})=>{const k=f(t,.18,.42,passa),a=f(t,0,.18)*(1-f(t,.18,.3)),l=d>0?'D':'E',z=d>0?'E':'D';return{...resp(t),tronco:d*(6*k-6*a),cab:d*4*k,['b'+l]:{o:mix(14,88,k)-20*a,c:mix(-10,4,k)+60*a,m:k>.3?'aponta':'punho',q:d>0?1:-1},['b'+z]:{o:mix(14,38,k),c:mix(-10,-104,k),m:'punho'},rosto:R(e,t)}},
 pegar:(t,o,{d=D(o)}={})=>{const k=f(t,.1,.6)*(1-f(t,.95,1.5)),Lp=pernaDe(o),l=d>0?'E':'D',z=d>0?'D':'E',c=chaoDe(o);return{lado:d,baixa:Lp*(CORTE.justo?.67+A(o)*.0029:.56+A(o)*.0024)*k,desl:-d*22*k,tronco:d*(34+A(o)*.36)*k,cab:d*10*k,pE:{x:-14*k},pD:{x:14*k},['b'+l]:k<.03?{o:14,c:12}:{...(CORTE.justo?{l:1.12}:{}),x:mix(d*70,d*(CORTE.justo?98:110),k),y:mix(280,c-(CORTE.justo?64:58),k),m:t>.75?'punho':.7},['b'+z]:{o:mix(14,-24,k),c:-(CORTE.justo?84:60)*k+12,m:'solta'},rosto:R('curioso',t)}},
 entregar:(t,o,{d=D(o),e='feliz'}={})=>{const k=f(t,0,.5,passa),l=d>0?'E':'D',z=d>0?'D':'E';return{lado:d,...resp(t),tronco:d*5*k,['b'+l]:{o:mix(14,66,k),c:mix(10,22,k),m:.8},['b'+z]:{o:mix(10,54,k),c:mix(10,32,k),m:.8},rosto:R(e,t)}},
 empurrar:(t,o,{d=D(o)}={})=>{const p=passada(t*.62,o,d,AND,{tronco:22});const q={o:78+3*sin(t*9),c:14,p:62,m:1};return{...p,baixa:p.baixa+8,desl:-d*18,...br(q),rosto:R('dor',t)}},
 carregar:(t,o,{d=D(o)}={})=>{const p=passada(t,o,d,AND,{tronco:-5}),q={o:34,c:56,m:'punho'};return{...p,...br(q),rosto:R('determinado',t)}},
 sentar:(t,o,{d=D(o),banco=.5,volta=0}={})=>{const k=volta?1-f(t,.1,.7):f(t,.1,.7),Lp=pernaDe(o),m=sin(PI*k);return{lado:d,desl:-d*Lp*.42*k,baixa:Lp*(1-banco)*k,tronco:d*(24*m+2*k),cab:-d*4*m,pE:{x:d*Lp*.08*k},pD:{x:d*Lp*.14*k},...br({o:mix(14,30,k),c:mix(8,46,k),m:'solta'}),rosto:R('neutro',t)}},
 levantar:(t,o,p={})=>MOV.sentar(t,o,{...p,volta:1}),
 olharEmVolta:(t,o,{e='curioso'}={})=>{const u=t%4,x=u<1?f(u,.1,.45):u<2.4?mix(1,-1,f(u,1.3,1.75)):mix(-1,0,f(u,3.1,3.5));return{...resp(t),tronco:3*x,cab:6*x,cabX:6*x,...br({o:14,c:-10,m:'solta'}),rosto:{...R(e,t),vira:x*.95,pup:[x,-.2]}}},
 susto:(t,o)=>{const k=f(t,.1,.36,passa),a=f(t,0,.1)*(1-f(t,.1,.2)),tr=k*sin(t*48)*max(0,1-t/1.6);return{baixa:10*a-6*k*(1-f(t,.3,.5)),ar:26*sin(PI*f(t,.12,.36,x=>pr(x))),tronco:-D(o)*7*k,cabX:1.6*tr,estica:1+.05*k*(1-f(t,.3,.5))-.05*a,...br({o:mix(14,74,k)+2*tr,c:mix(-10,76,k),m:mix(.3,1,k)}),rosto:t<.12?E.neutro:E.assustado}},
 surpreso:(t,o)=>{const k=f(t,0,.25,passa);return{...resp(t),cabY:-5*k,...br({o:mix(14,42,k),c:mix(-10,-128,k),m:.7}),rosto:R('surpreso',t)}},
 rir:(t,o)=>{const g=abs(sin(t*W*2.1));return{baixa:5*g,tronco:-5+3*g,cab:-6+3*g,bE:{x:-26,y:rel(o,226)+3*g,m:'solta'},bD:{x:30,y:rel(o,236)+3*g,m:'solta'},rosto:E.rindo}},
 chorar:(t,o)=>{const g=.5+.5*sin(t*W*2.6)*(sin(t*1.9)>-.3?1:.2);return{baixa:6+2*g,tronco:0,cab:8,cabY:4+3*g,resp:.01*g,...br({o:20,c:-20,m:'solta'}),bD:{x:70,y:52,m:'punho'},rosto:{...E.chorando,lagrima:.02+(t*.9)%1}}},
 pensar:(t,o)=>{const k=f(t,0,.4);return{...resp(t),cab:7*k+1.5*sin(t*1.4),bE:{x:mix(-90,34,k),y:rel(o,mix(262,244,k)),m:'punho'},bD:{x:mix(90,34,k),y:mix(rel(o,262),112,k),m:'pinca',q:-1},rosto:R('pensativo',t)}},
 cocar:(t,o,{e='desconfiado'}={})=>{const k=f(t,0,.35);return{...resp(t),cab:-8*k,bE:{o:14,c:-10,m:'solta'},bD:{x:mix(90,98,k)+5*sin(t*W*3)*k,y:mix(rel(o,262),-10,k)+4*cos(t*W*3)*k,m:.6},rosto:R(e,t)}},
 comemorar:(t,o)=>{const u=(t%.62)/.62,ar=62*4*u*(1-u),q=sin(PI*u);return{ar,estica:1+.05*(q-.5),baixa:10*(1-q)**3,pE:{y:18*q,t:-20*q},pD:{y:18*q,t:-20*q},...br({o:156+10*sin(t*W*3.2),c:14,m:'punho'}),rosto:E.feliz}},
 ombros:(t,o,{e='desconfiado'}={})=>{const k=f(t,0,.28,passa)*(1-f(t,1.1,1.45));return{cab:9*k,cabY:6*k,resp:.02*k,...br({o:mix(14,34,k),c:mix(-10,74,k),p:mix(0,-40,k),m:1}),rosto:R(e,t)}},
 sim:(t,o,{e='feliz'}={})=>({...resp(t),cabY:7*sin(t*W*1.6),estica:1,...br({o:14,c:-10,m:'solta'}),rosto:{...R(e,t),ey:15+6*sin(t*W*1.6)}}),
 nao:(t,o,{e='bravo'}={})=>({...resp(t),cabX:3*sin(t*W*1.5),bE:{o:14,c:-10,m:'solta'},bD:{o:44,c:112+16*sin(t*W*1.5),m:'aponta'},rosto:{...R(e,t),vira:.75*sin(t*W*1.5)}}),
 bravo:(t,o)=>{const u=(t%.7)/.7,k=u<.5?sin(PI*u/.5):0,Lp=pernaDe(o);return{baixa:4+(u>.5?6*(1-f(u,.5,.8)):0),tronco:2*sin(t*22),pD:{y:Lp*.32*k},...br({o:30,c:-34,m:'punho'}),rosto:E.bravo}},
 cair:(t,o,{d=D(o)}={})=>{const k=f(t,.22,.72,acelera),q=t>.72?mola(t-.72):0,b=t>.72?sin(PI*pr((t-.72)/.28))*16:0;return{giro:-d*90*k-(t>.72?-d*5*sin(PI*pr((t-.72)/.28)):0),ar:106*k+b,estica:t>.72?1-.05*sin(PI*pr((t-.72)/.2)):1,...br({o:mix(20,118,f(t,.1,.45)),c:t<.72?30*sin(t*26):10,m:1}),pE:{x:-10*k,y:26*k,t:-20*k},pD:{x:10*k,y:8*k,t:-20*k},rosto:t<.74?E.assustado:E.dor,q}},
 tropecar:(t,o,{d=D(o)}={})=>{const Lp=pernaDe(o),k=f(t,.1,.32,freia)*(1-f(t,.75,1.2)),l=d>0?'E':'D',z=d>0?'D':'E';return{lado:d,desl:d*22*k,baixa:Lp*.16*k,tronco:d*34*k,cab:-d*10*k,['p'+l]:{x:-d*Lp*.42*k,y:Lp*.30*k,t:-40*k},['p'+z]:{x:d*Lp*.34*k},['b'+l]:{o:14+80*k+20*sin(t*24)*k,c:20,m:1},['b'+z]:{o:14-90*k,c:-10,m:1},rosto:k>.1?E.assustado:R('neutro',t)}},
 dancar:(t,o)=>{const u=t/1.1,s=sin(W*u),c=abs(sin(W*u));return{desl:16*s,baixa:7+9*(1-c),tronco:-6*s,cab:9*s,pE:{y:14*max(0,s)},pD:{y:14*max(0,-s)},bE:{o:62+46*s,c:70,m:'punho'},bD:{o:62-46*s,c:70,m:'punho'},rosto:E.feliz}},
 palmas:(t,o)=>{const g=.5+.5*cos(t*W*2.6),x=mix(12,52,g);return{...resp(t),baixa:3*(1-g),bE:{x:-x,y:rel(o,206),m:.9},bD:{x,y:rel(o,206),m:.9},rosto:E.feliz}},
 telefonar:(t,o,{falas}={})=>({...resp(t),cab:7+2*sin(t*2.3),bE:{o:34+10*sin(t*2.1),c:60+16*sin(t*2.1),m:.8},bD:{x:98,y:34,m:'punho'},rosto:fala(t,R('neutro',t),falas)}),
 comer:(t,o)=>{const u=t%1.4,k=f(u,.1,.5)*(1-f(u,.75,1.2));return{...resp(t),cab:3*k,bE:{o:26,c:-70,m:'solta'},bD:{x:mix(74,44,k),y:mix(rel(o,214),92,k),m:'pinca',q:-1},rosto:{...R('feliz',t),boca:k>.6?'a':u>.75?(floor(u*8)%2?'sorri':'u'):'sorri'}}},
 agachar:(t,o)=>{const k=f(t,0,.35),Lp=pernaDe(o);return{baixa:Lp*.60*k,cabY:10*k,cabX:1.4*sin(t*40)*k,...br({o:mix(14,62,k),c:mix(-10,104,k),m:.6}),rosto:E.assustado}},
 tremer:(t,o)=>({baixa:6,cabX:2*sin(t*52),desl:1.6*sin(t*47),cabY:4,bE:{x:44,y:rel(o,200),m:'punho'},bD:{x:-44,y:rel(o,214),m:'punho'},rosto:E.nervoso}),
 espirrar:(t,o,{d=D(o)}={})=>{const a=f(t,.1,.75)*(1-f(t,.78,.86)),k=f(t,.80,.90)*(1-f(t,1.05,1.5));return{tronco:d*(24*k-8*a),cab:d*(12*k-12*a),baixa:14*k,bE:{o:14,c:-10,m:'solta'},bD:{o:20+30*k,c:-90*k-10,m:'punho'},rosto:t<.2||t>1.35?E.neutro:t<.8?{...E.dor,boca:'a'}:{...E.dor,boca:'grito'}}},
 dormir:(t,o)=>({resp:.018*sin(t*W/4),cab:11+2*sin(t*W/4),cabY:5+2*sin(t*W/4),baixa:3,...br({o:12,c:-14,m:'solta'}),rosto:{...E.dormindo,boca:sin(t*W/4)>0?'u':'reta'}}),
 chamar:(t,o)=>{const g=.5+.5*sin(t*W*1.8);return{...resp(t),tronco:3,bE:{o:14,c:-10,m:'solta'},bD:{o:mix(64,70,g),c:mix(16,86,g),p:mix(-30,30,g),m:.8},rosto:R('feliz',t)}},
 digitar:(t,o)=>({...resp(t),cab:2*sin(t*1.3),cabY:3,bE:{x:-34+6*sin(t*21),y:rel(o,246)+5*sin(t*31),m:.5},bD:{x:34+6*sin(t*19),y:rel(o,246)+5*sin(t*29+1),m:.5},rosto:{...R('determinado',t),pup:[.3*sin(t*2.2),.6]}}),
 subirEscada:(t,o,{d=D(o),h=.34}={})=>{const u=t/1.0,Lp=pernaDe(o),pg=v=>{v=((v%1)+1)%1;return v<.5?{x:mix(.28,-.28,v/.5)*Lp,y:mix(h,-h,v/.5)*Lp*.5}:{x:mix(-.28,.28,suave((v-.5)/.5))*Lp,y:mix(-h,h,f(v,.5,.85))*Lp*.5+Lp*.12*sin(PI*(v-.5)/.5)}},a=pg(u),b=pg(u+.5),perto=d>0?'E':'D',z=d>0?'D':'E',s=sin(W*u);return{lado:d,baixa:Lp*.24+4*cos(2*W*u),tronco:d*12,['p'+perto]:{x:d*a.x,y:a.y+Lp*h*.5},['p'+z]:{x:d*b.x,y:b.y+Lp*h*.5},['b'+perto]:{o:-24*s,c:40},['b'+z]:{o:24*s,c:40},rosto:R('determinado',t)}},
 // da Escola. Forca sem esforco: o rosto fica no tedio e o corpo trabalha. O peso e desenhado com pesoEm(o,pose)
 virar:(t,o,{d=D(o),e='serio',costas=''}={})=>{const k=f(t,0,.4),m=sin(PI*k),b={o:14+10*m,c:-10,m:'solta'};if(k<.34)return{...resp(t),tronco:-d*2*m,...br(b),rosto:{...E[e],costas:1,frente:costas}};if(k<.72)return{lado:d,baixa:4*m,tronco:d*3*m,bE:{o:10,c:16,m:'solta'},bD:{o:10,c:16,m:'solta'},rosto:E[e]};return{...resp(t),tronco:d*2*m,...br(b),rosto:{...R(e,t),vira:d*.7*(1-f(t,.3,.5))}}},
 maosCintura:(t,o,{e='convencido'}={})=>{const k=f(t,0,.3,passa),L=(o.larg??1),q=l=>({x:l*mix(92,101*L,k),y:rel(o,mix(262,244,k)),m:'punho',dobra:-l,l:1.12});return{...resp(t,1.4),cab:-3*k,cabY:-3*k,bE:q(-1),bD:q(1),rosto:R(e,t)}},
 encolher:(t,o,{e='vergonha'}={})=>{const k=f(t,0,.4);return{...resp(t),baixa:5*k,cab:4*k,cabY:9*k,...br({o:mix(14,5,k),c:mix(-10,-4,k),m:'solta'}),rosto:{...R(e,t),vira:-.35*k}}},
 agacharPeso:(t,o,{e='tedio'}={})=>{const u=t%2.4,k=f(u,.1,.75)*(1-f(u,1.2,1.95)),Lp=pernaDe(o),bx=Lp*.50*k,q=l=>({x:l*168,y:112+bx,m:'punho',dobra:l,l:1.02});return{baixa:bx,pE:{x:-44*k},pD:{x:44*k},bE:q(-1),bD:q(1),rosto:R(e,t)}},
 erguer:(t,o,{e='tedio',uma=0}={})=>{const u=t%2.6,k=f(u,.1,.62)*(1-f(u,1.7,2.3)),q=l=>({x:l*mix(150,uma?112:158,k),y:mix(124,uma?-128:-146,k),l:mix(1.04,2,k),m:uma?'apoia':'punho',dobra:l});return{...resp(t),baixa:7*(1-k),bD:q(1),bE:uma?{o:14,c:-10,m:'solta'}:q(-1),rosto:{...R(e,t),...(uma?{pup:[.2,.2]}:{})}}},
 // supino de lado, so o corpo em 2D. EM CENA use base/supino.mjs, com barra e banco em 3D.
 // deitado de costas no banco, pe plantado no chao, barra do meio do peito ate a altura do ombro. banco = altura do assento
 supino:(t,o,{d=D(o),e='tedio',banco=96}={})=>{const u=t%2.2,k=f(u,.15,.8)*(1-f(u,1.15,1.95)),G=-90*d,c=chaoDe(o),y0=banco+(o.forte?72:56),ar=y0,Y=c-255-A(o),P={giro:G,ar,x:d*(Y-90)};
  const no=(X,h)=>doMundo(o,P,[X,c-h]),q=(X,l)=>{const[a,b]=no(X,mix(y0+92,y0+186,k));return{x:a,y:b,l:1.1,dobra:-d,m:'punho',p:0}},pf=(X,z)=>{const[a,b]=no(X,44);return{ax:a,ay:b,t:-90,dobra:-d}},om=P.x-d*(c-138);
  return{...P,lado:d,perfil:1,cabX:d*(o.forte?38:52),cabG:d*16,pE:pf(P.x-d*(Y-104)),pD:pf(P.x-d*(Y-122)),bE:q(om+d*mix(104,18,k)-14),bD:q(om+d*mix(104,18,k)+14),rosto:{...R(e,t),vira:d*1.25,pup:[d*.5,0]}}},
 // flexao: corpo reto da cabeca ao calcanhar, ponta do pe e mao presas no chao, mao embaixo do ombro, cotovelo dobra para tras. dedo:1 = num dedo so, outra mao nas costas
 flexao:(t,o,{d=D(o),e='tedio',dedo=0}={})=>{const u=t%1.5,k=.5-.5*cos(W*u/1.5),c=chaoDe(o),r=c-138,H1=dedo?222:204,H0=112,g=Math.acos(mix(H1,H0,k)/r-.02)*180/PI,tp=84-g,a=tp*PI/180*d,z=d>0?'D':'E',l=d>0?'E':'D';
  const pt=[53*d*cos(a)-41*sin(a),c-44+53*d*sin(a)+41*cos(a)],w=doCorpo(o,{giro:g*d},pt),P={giro:g*d,x:-w[0]-d*r*.5,ar:w[1]-c},X=P.x+w[0]-0,sx=-d*r*.5+d*(Math.sqrt(r*r-H1*H1)+20);
  const m=(dx,h)=>{const[x,y]=doMundo(o,P,[sx+dx*d,c-h]);return{x,y,l:dedo?1.28:1.25,dobra:d,q:d,m:dedo?'aponta':'plana'}};
  const z0={...P,lado:d,perfil:1,cabG:-g*d*.92,cabX:-d*mix(16,30,k),pE:{ax:-5*d,ay:c-44,t:-tp},pD:{ax:5*d,ay:c-44,t:-tp},['b'+l]:m(0,dedo?58:18),['b'+z]:dedo?{o:-38,c:58,m:'punho'}:m(26,18),rosto:{...R(e,t),vira:d*1.2,pup:[d*.6,.2]}};for(const n of'ED'){const b=z0['b'+n];if(b?.x==null)continue;const h=esqueleto({...o,pose:z0}).br[n],w=dedo?90:d>0?0:180;b.livre=1;b.p=d*((((h.ang+d*(h.p??0)+g*d-w)+540)%360)-180)}return z0},
 // abdominal: costas no chao, joelho dobrado, pe plantado, bracos cruzados no peito; o tronco sobe a partir do quadril
 abdominal:(t,o,{d=D(o),e='tedio'}={})=>{const u=t%1.8,k=f(u,.1,.75)*(1-f(u,1,1.7)),c=chaoDe(o),Lp=pernaDe(o),Y=c-255-A(o),P={giro:-90*d,ar:(o.forte?62:54)-(o.forte?10:15)*k,x:d*(Y-60)},hx=P.x-d*Y;
  const pf=X=>{const[a,b]=doMundo(o,P,[X,c-44]);return{ax:a,ay:b,t:-90,dobra:-d}},tg=62*k*d,G=tg*PI/180,ce=(x,y)=>{const Q=255+A(o);return[(x*cos(G)-(y-Q)*sin(G)),Q+x*sin(G)+(y-Q)*cos(G)]},cx=d*mix(o.forte?38:52,24,k),mo=(x,y)=>{const[a,b]=ce(cx+x*d,y);return{x:a-cx*.6,y:b,l:.86,dobra:d,m:'solta'}};
  return{...P,lado:d,perfil:1,quadril:1,tronco:tg,cabX:cx,cabG:d*mix(24,8,k),pE:pf(hx+d*Lp*.60),pD:pf(hx+d*Lp*.70),bE:mo(16,172),bD:mo(30,186),rosto:{...R(e,t),vira:d*1.2,pup:[d*.5,.1]}}},
 barraFixa:(t,o,{e='tedio'}={})=>{const u=t%2.2,k=f(u,.1,.8)*(1-f(u,1.1,1.9)),Lp=pernaDe(o),q=l=>({x:l*150,y:mix(-150,84,k),l:mix(2.05,1.12,k),m:'punho',dobra:l});return{ar:44+234*k,pE:{x:12,y:Lp*.2,t:-20},pD:{x:-12,y:Lp*.24,t:-20},bE:q(-1),bD:q(1),rosto:R(e,t)}},
 segurar:(t,o,{d=D(o),e='serio'}={})=>{const k=f(t,.08,.3),tr=t>.3?sin((t-.3)*60)*max(0,1-(t-.3)/.3):0,l=d>0?'D':'E',z=d>0?'E':'D';return{...resp(t),desl:-d*3*tr,tronco:-d*2*tr,['b'+l]:{o:mix(14,96,k)+2*tr,c:mix(-10,38,k),m:k<.9?1:'punho'},['b'+z]:{o:14,c:-10,m:'solta'},rosto:{...R(e,t),vira:d*.7*f(t,0,.2)}}}
};
// ponto entre as duas maos, para prender barra, carro ou motor: {x,y,g (graus), e, d (maos)} nas medidas do personagem
// do corpo para o quadro e do quadro para o corpo, contando pulo, giro e deslocamento da pose (pes em chaoDe(o))
export const doCorpo=(o,p,[x,y])=>{const c=chaoDe(o),g=(p.giro??0)*PI/180,v=y-c;return[(p.x??0)+x*cos(g)-v*sin(g),c-(p.ar??0)+x*sin(g)+v*cos(g)]};
export const doMundo=(o,p,[X,Y])=>{const c=chaoDe(o),g=(p.giro??0)*PI/180,a=X-(p.x??0),b=Y-c+(p.ar??0);return[a*cos(g)+b*sin(g),c-a*sin(g)+b*cos(g)]};
// banco do supino: centro (no quadro, a partir do personagem) e comprimento, da cabeca ao quadril
export const bancoDe=(o,p)=>{const c=chaoDe(o),q=c-255-A(o)-16,z=c+88;return{x:(p.x??0)-p.lado*(q+z)/2,w:z-q}};
// onde fica o peso: ponto medio das maos, no quadro; g = inclinacao da barra
export const pesoEm=(o,pose)=>{const b=esqueleto({...o,pose}).br,e=doCorpo(o,pose,b.E.mao),d=doCorpo(o,pose,b.D.mao);return{x:(e[0]+d[0])/2,y:(e[1]+d[1])/2,g:Math.atan2(d[1]-e[1],d[0]-e[0])*180/PI,e,d}};
export const NOMES=Object.keys(MOV);
// duracao de uma volta (repete) ou do gesto (uma vez)
export const DUR={andar:AND.T,correr:COR.T,andarFundo:.95,pular:1.5,comemorar:.62,comer:1.4,olharEmVolta:4,dancar:1.1,subirEscada:1,sentar:.9,levantar:.9,cair:1.3,tropecar:1.3,pegar:1.6,susto:1.6,ombros:1.6,espirrar:1.6,virar:.8,maosCintura:1.6,encolher:1.6,agacharPeso:2.4,erguer:2.6,supino:2.2,flexao:1.5,abdominal:1.8,barraFixa:2.2,segurar:1};
export const mover=(o,nome,t,op)=>{if(!MOV[nome])throw Error('movimento desconhecido: '+nome+'. Ha: '+NOMES.join(', '));return MOV[nome](t,o,op)};
// passa os bracos para angulos: assim dois movimentos diferentes podem ser misturados sem pulo
const emAngulos=(o,p)=>{const e=esqueleto({...o,pose:p}),r={...p};if(cheias({...o,pose:p}))return r;for(const l of'ED')if(e.br[l])r['b'+l]={o:e.br[l].o,c:e.br[l].c,p:p['b'+l]?.p??0,l:p['b'+l]?.l??1,m:e.br[l].tipo,...(p['b'+l]?.q?{q:p['b'+l].q}:{})};return r};
// quando ele vira de lado, a mistura e pela posicao da mao, senao o braco daria um salto
const emPontos=(o,p)=>{const e=esqueleto({...o,pose:p}),r={...p};if(cheias({...o,pose:p}))return r;for(const l of'ED')if(e.br[l]){const b=e.br[l];r['b'+l]={x:b.mao[0],y:b.mao[1],l:p['b'+l]?.l??1,m:b.tipo,p:0}}return r};
// atuacao: [[inicio, movimento, opcoes], ...] com passagem de 0,2 s entre um e outro. solta:1 = maos livres
export function atuar(o,L,t,{passagem=.28,solta}={}){let i=L.findLastIndex(x=>t>=x[0]);if(i<0)i=0;const p=j=>({...mover(o,L[j][1],max(0,t-L[j][0]),L[j][2]),...(solta?{solta}:{})}),b=p(i),k=(t-L[i][0])/passagem;if(!i||k>=1)return b;// o jeito de misturar e decidido uma vez por passagem, para nao trocar no meio
  const q=(j,T)=>emAngulos(o,{...mover(o,L[j][1],max(0,T-L[j][0]),L[j][2]),...(solta?{solta}:{})}),T=L[i][0],x=q(i-1,T),y=q(i,T+passagem),longe=['bE','bD'].some(l=>x[l]&&y[l]&&(abs(x[l].c-y[l].c)>120||abs(x[l].o-y[l].o)>120)),v=(x.lado??0)!=(y.lado??0)||longe?emPontos:emAngulos;
  return mistura(v(o,p(i-1)),v(o,b),suave(k))}
