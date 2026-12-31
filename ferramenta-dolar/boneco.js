// GERADO por monta_boneco.py a partir de bonecos/fabrica/motor. Nao editar aqui.
let c=null;const OL=4.6,NV='#1c1440';
const lerp=(a,b,x)=>a+(b-a)*x,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},back=(a,b,x)=>{x=cl((x-a)/(b-a))-1;return 1+2.7*x*x*x+1.7*x*x};
const wob=(t,s)=>Math.sin(t*1.7+s)*.5+Math.sin(t*2.9+s*2.3)*.3+Math.sin(t*4.7+s*.7)*.2;
const forma=(p,f,k=8,o={})=>{c.lineJoin=c.lineCap='round';c.strokeStyle=NV;c.lineWidth=(o.ol||OL)*2;c.stroke(p);c.fillStyle=f;c.fill(p);if(k){c.save();c.clip(p);const cr=(dx,dy,col)=>{const q=new Path2D();q.rect(-2600,-2600,5200,5200);q.addPath(p,new DOMMatrix([1,0,0,1,dx,dy]));c.fillStyle=col;c.fill(q,'evenodd')};cr(-k,-k*.8,'rgba(60,20,90,.2)');cr(k*.38,k*.38,'rgba(255,236,190,.38)');c.restore()}};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
const linha=(p,w,col=NV)=>{c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.stroke(p)};
const membro=(a,m,b,w,f)=>{const p=new Path2D();p.moveTo(...a);p.quadraticCurveTo(...m,...b);linha(p,w+OL*2);linha(p,w,f);c.save();c.translate(w*.24,w*.12);linha(p,w*.42,'rgba(60,20,90,.16)');c.restore()};
const mao=(x,y,r,rot,f,aberta)=>{c.save();c.translate(x,y);c.rotate(rot);const D=aberta?[[-.95,-.75,.36],[-.35,-1.25,.36],[.35,-1.25,.36],[1,-.65,.36]]:[[.9,-.1,.4]];for(const o of[1,0])for(const[dx,dy,w]of D){const p=new Path2D();p.moveTo(dx*r*.3,dy*r*.3);p.lineTo(dx*r*1.15,dy*r*1.15);o?linha(p,w*r*1.8+OL*2):linha(p,w*r*1.8,f)}forma(el(0,0,r,r*.92),f,r*.28);if(aberta)for(const[dx,dy,w]of D){const p=new Path2D();p.moveTo(dx*r*.4,dy*r*.4);p.lineTo(dx*r*1.1,dy*r*1.1);linha(p,w*r*1.6,f)}c.restore()};
const olho=(x,y,rx,ry,f,lid,pele,lado)=>{const p=el(x,y,rx,ry);if(lid>.8){const q=new Path2D();q.moveTo(x-rx,y+2);q.quadraticCurveTo(x,y+ry*.55,x+rx,y+2);linha(q,4.6);return}c.fillStyle='#fff';c.fill(p);c.save();c.clip(p);const px=x+f.gx*rx*.42,py=y+f.gy*ry*.42,g=c.createLinearGradient(0,py-ry*.7,0,py+ry*.7);g.addColorStop(0,'#160d38');g.addColorStop(1,'#5b3a93');c.fillStyle=g;const u=f.pup||1;c.beginPath();c.ellipse(px,py,rx*.62*u,ry*.68*u,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(px-rx*.2*u,py-ry*.24*u,rx*.2*u,0,7);c.arc(px+rx*.24*u,py+ry*.26*u,rx*.09*u,0,7);c.fill();const ly=y-ry+lid*ry*2;const sl=lado*(f.ba?Math.max(-5,Math.min(4,f.ba[0]*22)):1.5);c.fillStyle=pele;c.beginPath();c.moveTo(x-rx-2,y-ry-3);c.lineTo(x+rx+2,y-ry-3);c.lineTo(x+rx+2,ly-sl);c.quadraticCurveTo(x,ly+3,x-rx-2,ly+sl);c.fill();if(lid>.02){const q=new Path2D();q.moveTo(x-rx-2,ly+sl);q.quadraticCurveTo(x,ly+3,x+rx+2,ly-sl);linha(q,5)}c.restore();linha(p,3.4)};
const sobr=(x,y,w,ang,arc,esp,col)=>{c.save();c.translate(x,y);c.rotate(ang);const p=new Path2D();p.moveTo(-w,2);p.quadraticCurveTo(0,-arc,w,2);linha(p,esp,col);c.restore()};
const boca=(x,y,f)=>{const w=f.w,o=f.o;if(o<.09){const p=new Path2D();p.moveTo(x-w,y-f.k*.4);p.quadraticCurveTo(x,y+f.k,x+w,y-f.k*.4);linha(p,4.4);return}const h=o*26,p=new Path2D();p.moveTo(x-w,y);p.bezierCurveTo(x-w*.7,y-h*.55,x+w*.7,y-h*.55,x+w,y);p.bezierCurveTo(x+w*.95,y+h*1.15,x-w*.95,y+h*1.15,x-w,y);linha(p,7);c.fillStyle='#5a1433';c.fill(p);c.save();c.clip(p);c.fillStyle='#ef6f7e';c.beginPath();c.ellipse(x,y+h*.85,w*.7,h*.45,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(x-w,y-h*.6,w*2,h*.38);c.restore()};
const rr_=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const quad=(d,f,k=4,o)=>forma(new Path2D(d),f,k,o);
const vinc=(x,y,w,h,col,r=5,k=5,ol=3.8)=>forma(rr_(x,y,w,h,r),col,k,{ol});
const txt=(s,x,y,k,col='#fff',al='center',ct=0)=>{c.font=`900 ${k}px Poppins,Montserrat,Inter,Arial`;c.textAlign=al;c.textBaseline='middle';if(ct){c.lineJoin='round';c.strokeStyle=NV;c.lineWidth=ct;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
/* ---------- personagens ---------- */
const Q={voce:{pl:'#eab58c',sl:'#e2a67d',cor:'#f0b02e',cor2:'#d99420',calca:'#3a4a86',sap:'#fbf6ee',cab:'espeto',tipo:'moletom',manga:2,lid:.5,k:-2,sob:NV},
bia:{pl:'#d69a6e',sl:'#c4855a',cor:'#e2574c',cor2:'#c44339',calca:'#4a79b8',sap:'#f6c93c',cab:'marias',tipo:'macacao',manga:1,lid:.06,k:5,sob:'#4a2a30',esc:.64,cb:1.24},
mae:{pl:'#dca27c',sl:'#cb8d66',cor:'#2f9e8f',cor2:'#23867a',calca:'#5b3f78',sap:'#c2483f',cab:'coque',tipo:'avental',manga:2,lid:.22,k:3,sob:'#4a2a30',esc:.97,cil:1},
treino:{pl:'#8f5f42',sl:'#7c4f35',cor:'#d9483b',cor2:'#b8372c',calca:'#2f3350',sap:'#fbf6ee',cab:'faixa',tipo:'regata',manga:0,lid:.12,k:2,sob:'#231a33',omb:1.3,bl:32}};
function gente(t,o){const f=o.f,q=o.q,PL=q.pl,B=q.cor,om=q.omb||1,BL=q.bl||24,br=Math.sin(t*2.3)*1.6;c.save();if(q.esc)c.scale(q.esc,q.esc);
 for(const s of[-1,1]){let fx=s*17,fy=0,hx=s*13;if(o.anda!=null){const a=o.anda+(s>0?Math.PI:0);fx=Math.sin(a)*27;fy=-Math.max(0,Math.cos(a))*15;hx=s*6}membro([hx,-72],[(hx+fx)/2+(o.anda!=null?5:s*2),-40+fy/2],[fx,-10+fy],21*(om>1?1.15:1),q.calca);c.save();c.translate(fx,fy);c.scale(o.anda!=null?1:s,1);forma(new Path2D('M-12 0 L-12 -13 Q3 -21 15 -10 Q23 -4 19 0 Z'),q.sap,4);c.restore()}
 c.save();c.translate(o.lean||0,br*.4+(o.anda!=null?-Math.abs(Math.sin(o.anda))*5:0)+(o.dyc||0));
 const braco=(s,h)=>{const a=[s*31*om,-132],w=BL;membro(a,h.m,h.p,w,q.manga==2?(q.mg||(h.fr===0?q.cor2:B)):PL);if(q.manga==1){const k=.26,x=(1-k)*(1-k)*a[0]+2*k*(1-k)*h.m[0]+k*k*h.p[0],y=(1-k)*(1-k)*a[1]+2*k*(1-k)*h.m[1]+k*k*h.p[1];membro(a,[(a[0]+x)/2,(a[1]+y)/2],[x,y],w+5,B)}
  if(h.palma){c.save();c.translate(h.p[0],h.p[1]-6);const p=new Path2D('M-9 10 C-14 2 -32 -2 -34 -9 Q-30 -14 -18 -12 L24 -12 Q36 -12 33 -6 C26 0 14 2 9 10 Z');forma(p,PL,3);for(const x of[-6,6,17])linha(new Path2D(`M${x} -10 L${x-1} -3`),2.6);c.restore()}
  else if(h.dedo){c.save();c.translate(...h.p);c.rotate(h.r||0);const p=new Path2D('M0 -4 L0 -24');linha(p,9+OL*2);linha(p,9,PL);forma(el(0,0,12.5,11.5),PL,3);c.restore()}
  else if(h.punho){forma(el(h.p[0],h.p[1],13.5,12.5),PL,3);for(const x of[-5,1,7])linha(new Path2D(`M${h.p[0]+x} ${h.p[1]-7} l0 8`),2.4)}
  else mao(h.p[0],h.p[1],BL>28?14:12,h.r||0,PL,h.ab)};
 const E=o.E||bx(-1),Dd=o.D||bx(1);if(!E.fr)braco(-1,E);if(!Dd.fr)braco(1,Dd);
 if(q.tipo=='moletom')forma(el(0,-146+br,37,18),q.cor2,5);
 const T=new Path2D();T.moveTo(-26*om,-150+br);T.bezierCurveTo(-46*om,-144,-43*om,-104,-41,-70);T.quadraticCurveTo(0,-60,41,-70);T.bezierCurveTo(43*om,-104,46*om,-144,26*om,-150+br);T.closePath();forma(T,B,9);
 c.save();
 if(q.tipo=='moletom'){linha(new Path2D('M-24 -73 L-17 -97 L17 -97 L24 -73'),3.4);linha(new Path2D('M-40 -80 Q0 -70 40 -80'),3);for(const s of[-1,1]){const sw=wob(t,s)*3,p=new Path2D(`M${s*9} -141 Q${s*10+sw*.4} -128 ${s*9+sw} -116`);linha(p,6.5);linha(p,3,'#fff7e6')}}
 if(q.tipo=='macacao'){c.clip(T);forma(new Path2D('M-60 -92 L-25 -96 L-23 -122 L23 -122 L25 -96 L60 -92 L60 -50 L-60 -50 Z'),q.calca,4,{ol:3});for(const s of[-1,1]){const p=new Path2D(`M${s*19} -118 L${s*24} -152`);linha(p,14);linha(p,8,q.calca);forma(el(s*18,-115,4.5),'#f6c93c',0,{ol:2})}linha(new Path2D('M-13 -108 L-13 -92 Q0 -86 13 -92 L13 -108 Z'),3)}
 if(q.tipo=='avental'){c.clip(T);forma(new Path2D('M-32 -55 L-30 -98 L-19 -102 L-17 -128 L17 -128 L19 -102 L30 -98 L32 -55 Z'),'#fbf0dc',4,{ol:3});linha(new Path2D('M-17 -128 L-22 -150 M17 -128 L22 -150'),6);linha(new Path2D('M-15 -94 L-15 -78 Q0 -72 15 -78 L15 -94 Z'),3);c.fillStyle='#e2574c';for(const[x,y]of[[-7,-116],[7,-116],[0,-106]]){c.beginPath();c.arc(x,y,3,0,7);c.fill()}}
 if(q.tipo=='regata'){c.clip(T);c.fillStyle=PL;for(const s of[-1,1]){c.beginPath();c.ellipse(s*50,-134,19,30,0,0,7);c.fill();linha(new Path2D(`M${s*36} -156 Q${s*28} -124 ${s*48} -104`),3.4)}c.beginPath();c.ellipse(0,-152,17,17,0,0,7);c.fill();linha(new Path2D('M-17 -152 Q0 -124 17 -152'),3.4);linha(new Path2D('M-14 -146 Q0 -106 14 -146'),2.6,'#f6c93c');forma(el(0,-114,6),'#f6c93c',1,{ol:2.4})}
 if(q.tipo=='colete'||q.tipo=='terno'||q.tipo=='padre'||q.tipo=='farda'||q.tipo=='camisa'){c.clip(T);const g=q.gola||'#fbf6ee';
  if(q.tipo=='camisa'){for(const s of[-1,1])forma(new Path2D(`M0 -138 L${s*20} -156 L${s*28} -138 L${s*12} -124 Z`),g,2,{ol:3});linha(new Path2D('M0 -136 V-70'),2.6);for(const y of[-118,-100,-82]){c.fillStyle=NV;c.beginPath();c.arc(5,y,2.2,0,7);c.fill()}}
  else if(q.tipo=='padre'){forma(new Path2D('M-14 -160 L14 -160 L12 -138 L-12 -138 Z'),'#fff',2,{ol:3});linha(new Path2D('M0 -136 V-66'),3,'rgba(255,255,255,.25)')}
  else{forma(new Path2D('M-24 -160 L24 -160 L0 -104 Z'),g,2,{ol:3.4});if(q.grav)forma(new Path2D('M-6 -146 L6 -146 L4 -136 L10 -98 L0 -86 L-10 -98 L-4 -136 Z'),q.grav,3,{ol:3});if(q.tipo=='terno'){for(const s of[-1,1])linha(new Path2D(`M${s*24} -156 L${s*30} -134 L${s*20} -130 L0 -100`),3.2);linha(new Path2D('M0 -100 V-66'),3)}
   if(q.tipo=='colete'){linha(new Path2D('M0 -104 V-66'),3);for(const y of[-94,-80]){c.fillStyle='#f6c93c';c.beginPath();c.arc(6,y,3,0,7);c.fill()}forma(new Path2D('M14 -108 h16 v14 h-16 z'),q.cor2,0,{ol:2})}
   if(q.tipo=='farda')forma(new Path2D('M18 -124 h16 v12 l-8 7 l-8 -7 z'),'#f3c14a',3,{ol:2.6})}}
 c.restore();if(o.meio)o.meio();
 const HX=f.dx||0,HY=-198+br*1.3+(f.dy||0),tr=f.turn||0;c.save();c.translate(HX,HY+(q.cb?46:0));c.rotate(f.tilt||0);if(q.cb){c.scale(q.cb,q.cb);c.translate(0,-46)}
 if(q.cab=='marias')for(const s of[-1,1]){const w=wob(t*1.4,s)*4+(o.vb||0)*.4;for(const[x,y,r]of[[70,22,17],[78,2,20],[66,-14,21]])forma(el(s*(x-4)+w*.7-tr*4,y+w*.4,r),'#5a3328',4);forma(el(s*53-tr*4,-17,8,10),'#f6c93c',2,{ol:3})}
 if(q.cab=='coque'){forma(el(6-tr*4,-66+wob(t,1),25,22),q.cc||'#4a2a30',5);forma(el(0,-6,56,50),q.cc||'#4a2a30',4)}
 if(q.cab=='longo')forma(new Path2D('M-58 -20 C-66 40 -62 66 -44 70 L44 70 C62 66 66 40 58 -20 C50 -70 -50 -70 -58 -20 Z'),q.cc,5);if(q.veu)forma(new Path2D('M-50 -40 C-86 20 -84 90 -70 128 L70 128 C84 90 86 20 50 -40 Z'),'rgba(255,255,255,.75)',4);
 for(const s of[-1,1]){forma(el(s*49-tr*7,6,9,12),PL,3);if(q.cil)forma(el(s*50-tr*7,21,4.5),'#f6c93c',1,{ol:2.4})}
 const C=new Path2D('M0 -52 C36 -52 53 -26 51 4 C49 36 26 51 0 51 C-26 51 -49 36 -51 4 C-53 -26 -36 -52 0 -52 Z');forma(C,PL,9);
 if(q.cab=='faixa'){c.save();c.clip(C);forma(new Path2D(`M-60 8 L-42 6 Q-40 30 ${-20+tr*10} 22 Q${tr*12} 14 ${20+tr*10} 22 Q40 30 42 6 L60 8 L60 60 L-60 60 Z`),'#231a33',3,{ol:2});c.restore();linha(C,OL)}
 if(q.cab=='espeto'){const pt=[[-53,2],[-62,-20],[-49,-22],[-64,-47],[-41,-45],[-43,-74],[-20,-58],[-8,-86],[6,-60],[28,-80],[30,-54],[53,-59],[47,-34],[62,-26],[52,2]],P2=new Path2D(),v=o.vb||0;pt.forEach((g,i)=>{const s=i%2?wob(t*1.3,i)*2.6-v*i%3:0,x=g[0]+s+(i%2?(o.vento||0)*(8+i%3*3):0),y=g[1]+s*.4+(i%2?v:0);i?P2.lineTo(x,y):P2.moveTo(x,y)});for(const[x,y]of[[45,-16],[36+tr*4,-36],[26+tr*5,-29],[12+tr*6,-42],[-3+tr*6,-31],[-18+tr*6,-42],[-30+tr*4,-29],[-43,-22]])P2.lineTo(x,y);P2.closePath();forma(P2,'#2b2350',6)}
 if(q.cab=='marias')forma(new Path2D(`M-53 4 C-60 -44 -30 -62 0 -60 C30 -62 60 -44 53 4 C50 -14 40 -28 ${14+tr*6} -36 Q${2+tr*6} -34 ${tr*6} -40 Q${-4+tr*6} -34 ${-14+tr*6} -36 C-40 -28 -50 -14 -53 4 Z`),'#5a3328',6);
 if(q.cab=='coque')forma(new Path2D(`M-54 10 C-62 -42 -30 -60 0 -58 C32 -60 62 -42 54 10 C52 -8 44 -20 ${22+tr*6} -34 Q${-10+tr*6} -18 -42 -14 Q-52 -6 -54 10 Z`),q.cc||'#4a2a30',6);
 if(q.cab=='faixa'){forma(new Path2D('M-50 -20 L-46 -52 Q-40 -70 0 -70 Q40 -70 46 -52 L50 -20 Q0 -36 -50 -20 Z'),'#231a33',5);forma(new Path2D('M-52 -14 Q0 -32 52 -14 L50 -30 Q0 -47 -50 -30 Z'),'#fbf0dc',4,{ol:3.4})}
 if(q.cab=='pai'){const v=wob(t,2)*1.5;forma(new Path2D(`M-54 8 C-66 -26 -58 -48 -46 -56 L-44 -68 L-30 -64 L-22 -80 L-6 -70 L${10+v} -88 L22 -72 L${40+v} -78 L44 -60 C62 -46 64 -18 53 8 C51 -6 48 -16 43 -26 C30 -24 ${14+tr*6} -28 ${4+tr*6} -40 C${-8+tr*6} -28 -26 -22 -42 -22 C-49 -14 -51 -4 -54 8 Z`),'#2b2350',6);if(q.gris)for(const s of[-1,1])forma(new Path2D(`M${s*54} 8 C${s*60} -8 ${s*59} -22 ${s*55} -30 L${s*46} -20 C${s*50} -10 ${s*51} -4 ${s*54} 8 Z`),'#b9b3c9',2,{ol:2})}
 if(q.cab=='curto')forma(new Path2D(`M-54 6 C-62 -48 -34 -68 2 -66 C44 -68 62 -40 53 6 C49 -8 46 -18 40 -26 C${20+tr*6} -36 ${-16+tr*6} -36 -40 -26 C-46 -18 -50 -8 -54 6 Z`),q.cc,6);
 if(q.cab=='longo')forma(new Path2D(`M-56 20 C-64 -44 -32 -64 0 -62 C32 -64 64 -44 56 20 C54 -4 46 -20 ${30+tr*6} -34 Q${6+tr*6} -20 -34 -18 Q-50 -8 -56 20 Z`),q.cc,6);
 if(q.cab=='quepe'){forma(new Path2D('M-54 4 C-58 -30 -40 -40 0 -40 C40 -40 58 -30 54 4 C50 -8 46 -16 40 -20 L-40 -20 C-46 -16 -50 -8 -54 4 Z'),q.cc,4);forma(new Path2D('M-62 -44 C-66 -84 66 -84 62 -44 Q0 -60 -62 -44 Z'),q.cor2,6);forma(new Path2D('M-52 -28 Q0 -44 52 -28 L54 -46 Q0 -62 -54 -46 Z'),'#231a33',3);forma(new Path2D('M-8 -60 h16 v11 l-8 7 l-8 -7 z'),'#f3c14a',2,{ol:2.6})}
 if(q.barba){c.save();c.clip(C);c.fillStyle='rgba(50,36,90,.17)';c.beginPath();c.moveTo(-60,20);c.quadraticCurveTo(-30,34,-14+tr*10,24);c.quadraticCurveTo(tr*12,16,14+tr*10,24);c.quadraticCurveTo(30,34,60,20);c.lineTo(60,60);c.lineTo(-60,60);c.fill();c.restore()}
 if(q.fio)for(const x of[-5,1,7])linha(new Path2D(`M${x+tr*10} 45 l${(x-1)*.3} 8`),2.6);
 const X=tr*12,Y=12+(f.up||0),rx=14.5,ry=15.5;olho(-20+X,Y,rx,ry,f,f.lidL??f.lid,q.sl,-1);olho(20+X,Y,rx,ry,f,f.lidR??f.lid,q.sl,1);
 if(q.cil&&f.lid<.9)for(const s of[-1,1])linha(new Path2D(`M${s*33+X} ${Y-6} l${s*8} -5 M${s*34+X} ${Y+1} l${s*8} -1`),3.4);
 sobr(-21+X,Y-20-f.bh[0]*.8,14,f.ba[0],5,q.cil||q.cb?5:7,q.sob);sobr(21+X,Y-20-f.bh[1]*.8,14,f.ba[1],5+f.bh[1]*.4,q.cil||q.cb?5:7,q.sob);
 linha(new Path2D(`M${X*1.25-2} ${Y+9} Q${X*1.25+6} ${Y+15} ${X*1.25-2} ${Y+17}`),3.2);
 c.fillStyle=`rgba(230,80,80,${f.cora||.22})`;for(const s of[-1,1]){c.beginPath();c.ellipse(s*34+X*.7,Y+20,8,5,0,0,7);c.fill()}
 if(q.cab=='faixa'){c.fillStyle=q.sl;c.beginPath();c.ellipse(X*1.1,Y+27+f.o*8,f.w+8,10+f.o*17,0,0,7);c.fill()}boca(X*1.1,Y+26,f);if(f.lagr){c.fillStyle='#9fe0f7';for(const s of[-1,1]){c.beginPath();c.ellipse(s*22+X,Y+13,8,3.5*f.lagr,0,0,7);c.fill()}}
 if(q.ocu){for(const s of[-1,1]){const p=el(s*20+X,Y+1,19.5,19);c.fillStyle='rgba(190,225,255,.16)';c.fill(p);linha(p,5,'#7a3f2a')}linha(new Path2D(`M${-2+X} ${Y-3} Q${X} ${Y-6} ${2+X} ${Y-3}`),4.5,'#7a3f2a')}
 if(o.rosto)o.rosto(X,Y);c.restore();
 if(E.fr)braco(-1,E);if(o.entre)o.entre();if(Dd.fr)braco(1,Dd);if(o.fim)o.fim();c.restore();c.restore()}
const m_=(s,x,y,mx,my,o)=>({p:[s*x,y],m:[s*mx,my],...o});
const bx=s=>m_(s,47,-66,62,-100,{r:s*.2,fr:0}),cint=s=>m_(s,40,-84,82,-112,{punho:1,fr:1}),alto=(s,a=0)=>m_(s,84+a*5,-196,92,-118,{ab:1,fr:1,r:s*.2+a*.3}),segura=(by,hx)=>({p:[hx*100,-by*100+12],m:[hx*100+26,-170],palma:1,fr:1});
const blink=(t,s=0)=>{const x=(t+s*1.37)%(2.6+(s%3)*.45);return x<.2?(x<.07?x/.07:x<.11?1:1-(x-.11)/.09):0};

Object.assign(Q,{
pai:{pl:'#d9a077',sl:'#c88c62',cor:'#4f9a5b',cor2:'#3b7d48',mg:'#fbf6ee',calca:'#6b4a3a',sap:'#3a2a3a',cab:'pai',tipo:'colete',grav:'#e8742c',manga:2,lid:.3,k:3,sob:NV,esc:1.06,ocu:1,barba:1},
dona:{pl:'#f0c4a4',sl:'#e0ac88',cor:'#d77fb4',cor2:'#bb6699',calca:'#7a5bb0',sap:'#5b3f78',cab:'coque',cc:'#c46a34',tipo:'camisa',manga:2,lid:.2,k:5,sob:'#8a4526',esc:.95,cil:1},
homem:{pl:'#8f5f42',sl:'#7c4f35',cor:'#e88a3c',cor2:'#cc7330',calca:'#3f4a6a',sap:'#fbf6ee',cab:'curto',cc:'#2a1c26',tipo:'camisa',manga:2,lid:.25,k:5,sob:'#231a33'},
aero:{pl:'#eab58c',sl:'#dca27c',cor:'#34508f',cor2:'#28407a',calca:'#28407a',sap:'#1c1440',cab:'coque',cc:'#e0a848',tipo:'colete',grav:'#d9483b',manga:2,lid:.12,k:3,sob:'#a87428',esc:.97,cil:1},
rep:{pl:'#c98a63',sl:'#b87a55',cor:'#c2374f',cor2:'#a42c42',calca:'#a42c42',sap:'#1c1440',cab:'longo',cc:'#3a2030',tipo:'terno',manga:2,lid:.15,k:7,sob:'#3a2030',cil:1},
padre:{pl:'#f0c4a4',sl:'#e0ac88',cor:'#3a3350',cor2:'#2c2640',calca:'#2c2640',sap:'#1c1440',cab:'curto',cc:'#d6d2de',tipo:'padre',manga:2,lid:.3,k:4,sob:'#a39db3'},
guarda:{pl:'#a86b48',sl:'#935a3b',cor:'#4f6fb0',cor2:'#34508f',calca:'#2c3a66',sap:'#1c1440',cab:'quepe',cc:'#2a1c26',tipo:'farda',gola:'#dfe8f6',grav:'#2c3a66',manga:2,lid:.35,k:-2,sob:'#231a33',omb:1.1,barba:1},
noiva:{pl:'#d69a6e',sl:'#c4855a',cor:'#ffffff',cor2:'#e6e0ee',calca:'#f4f0fa',sap:'#ffffff',cab:'longo',cc:'#6b3a28',tipo:'camisa',gola:'#fff',manga:2,lid:.05,k:6,sob:'#6b3a28',cil:1,veu:1},
noivo:{pl:'#f0c4a4',sl:'#e0ac88',cor:'#3f4a8a',cor2:'#333c74',calca:'#333c74',sap:'#1c1440',cab:'curto',cc:'#b5652e',tipo:'terno',grav:'#d77fb4',manga:2,lid:.1,k:5,sob:'#8a4526'},
v1:{pl:'#eab58c',sl:'#dca27c',cor:'#58a8b8',cor2:'#458fa0',calca:'#5a4a3a',sap:'#fbf6ee',cab:'curto',cc:'#d9a040',tipo:'camisa',manga:2,lid:.1,k:5,sob:'#a87428'},
v2:{pl:'#7a4c36',sl:'#693f2c',cor:'#f0cf4a',cor2:'#d4b236',calca:'#4a6a4a',sap:'#d9483b',cab:'longo',cc:'#2a1c26',tipo:'camisa',manga:2,lid:.1,k:6,sob:'#231a33',cil:1,esc:.95},
v3:{pl:'#f0c4a4',sl:'#e0ac88',cor:'#8a6fc8',cor2:'#745ab0',calca:'#3f4a6a',sap:'#6b4030',cab:'curto',cc:'#d6d2de',tipo:'colete',grav:'#f0b02e',mg:'#e8e4f4',manga:2,lid:.3,k:4,sob:'#a39db3',ocu:1}});

