/* ---------- personagens ---------- */
const Q={voce:{pl:'#eab58c',sl:'#e2a67d',cor:'#f0b02e',cor2:'#d99420',calca:'#3a4a86',sap:'#fbf6ee',cab:'espeto',tipo:'moletom',manga:2,lid:.5,k:-2,sob:NV},
bia:{pl:'#d69a6e',sl:'#c4855a',cor:'#e2574c',cor2:'#c44339',calca:'#4a79b8',sap:'#f6c93c',cab:'marias',tipo:'macacao',manga:1,lid:.06,k:5,sob:'#4a2a30',esc:.64,cb:1.24},
mae:{pl:'#dca27c',sl:'#cb8d66',cor:'#2f9e8f',cor2:'#23867a',calca:'#5b3f78',sap:'#c2483f',cab:'coque',tipo:'avental',manga:2,lid:.22,k:3,sob:'#4a2a30',esc:.97,cil:1},
treino:{pl:'#8f5f42',sl:'#7c4f35',cor:'#d9483b',cor2:'#b8372c',calca:'#2f3350',sap:'#fbf6ee',cab:'faixa',tipo:'regata',manga:0,lid:.12,k:2,sob:'#231a33',omb:1.3,bl:32}};
function gente(t,o){const f=o.f,q=o.q,PL=q.pl,B=q.cor,om=q.omb||1,BL=q.bl||24,br=Math.sin(t*2.3)*1.6;c.save();if(q.esc)c.scale(q.esc,q.esc);
 for(const s of[-1,1]){let fx=s*17,fy=0,hx=s*13;if(o.anda!=null){const a=o.anda+(s>0?Math.PI:0);fx=Math.sin(a)*27;fy=-Math.max(0,Math.cos(a))*15;hx=s*6}membro([hx,-72],[(hx+fx)/2+(o.anda!=null?5:s*2),-40+fy/2],[fx,-10+fy],21*(om>1?1.15:1),q.calca);c.save();c.translate(fx,fy);c.scale(o.anda!=null?1:s,1);forma(new Path2D('M-12 0 L-12 -13 Q3 -21 15 -10 Q23 -4 19 0 Z'),q.sap,4);c.restore()}
 c.save();c.translate(o.lean||0,br*.4+(o.anda!=null?-Math.abs(Math.sin(o.anda))*5:0)+(o.dyc||0));
 const braco=(s,h)=>{const a=[s*31*om,-132],w=BL;membro(a,h.m,h.p,w,q.manga==2?(h.fr===0?q.cor2:B):PL);if(q.manga==1){const k=.26,x=(1-k)*(1-k)*a[0]+2*k*(1-k)*h.m[0]+k*k*h.p[0],y=(1-k)*(1-k)*a[1]+2*k*(1-k)*h.m[1]+k*k*h.p[1];membro(a,[(a[0]+x)/2,(a[1]+y)/2],[x,y],w+5,B)}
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
 c.restore();if(o.meio)o.meio();
 const HX=f.dx||0,HY=-198+br*1.3+(f.dy||0),tr=f.turn||0;c.save();c.translate(HX,HY+(q.cb?46:0));c.rotate(f.tilt||0);if(q.cb){c.scale(q.cb,q.cb);c.translate(0,-46)}
 if(q.cab=='marias')for(const s of[-1,1]){const w=wob(t*1.4,s)*4+(o.vb||0)*.4;for(const[x,y,r]of[[70,22,17],[78,2,20],[66,-14,21]])forma(el(s*(x-4)+w*.7-tr*4,y+w*.4,r),'#5a3328',4);forma(el(s*53-tr*4,-17,8,10),'#f6c93c',2,{ol:3})}
 if(q.cab=='coque'){forma(el(6-tr*4,-66+wob(t,1),25,22),'#4a2a30',5);forma(el(0,-6,56,50),'#4a2a30',4)}
 for(const s of[-1,1]){forma(el(s*49-tr*7,6,9,12),PL,3);if(q.cil)forma(el(s*50-tr*7,21,4.5),'#f6c93c',1,{ol:2.4})}
 const C=new Path2D('M0 -52 C36 -52 53 -26 51 4 C49 36 26 51 0 51 C-26 51 -49 36 -51 4 C-53 -26 -36 -52 0 -52 Z');forma(C,PL,9);
 if(q.cab=='faixa'){c.save();c.clip(C);forma(new Path2D(`M-60 8 L-42 6 Q-40 30 ${-20+tr*10} 22 Q${tr*12} 14 ${20+tr*10} 22 Q40 30 42 6 L60 8 L60 60 L-60 60 Z`),'#231a33',3,{ol:2});c.restore();linha(C,OL)}
 if(q.cab=='espeto'){const pt=[[-53,2],[-62,-20],[-49,-22],[-64,-47],[-41,-45],[-43,-74],[-20,-58],[-8,-86],[6,-60],[28,-80],[30,-54],[53,-59],[47,-34],[62,-26],[52,2]],P2=new Path2D(),v=o.vb||0;pt.forEach((g,i)=>{const s=i%2?wob(t*1.3,i)*2.6-v*i%3:0,x=g[0]+s+(i%2?(o.vento||0)*(8+i%3*3):0),y=g[1]+s*.4+(i%2?v:0);i?P2.lineTo(x,y):P2.moveTo(x,y)});for(const[x,y]of[[45,-16],[36+tr*4,-36],[26+tr*5,-29],[12+tr*6,-42],[-3+tr*6,-31],[-18+tr*6,-42],[-30+tr*4,-29],[-43,-22]])P2.lineTo(x,y);P2.closePath();forma(P2,'#2b2350',6)}
 if(q.cab=='marias')forma(new Path2D(`M-53 4 C-60 -44 -30 -62 0 -60 C30 -62 60 -44 53 4 C50 -14 40 -28 ${14+tr*6} -36 Q${2+tr*6} -34 ${tr*6} -40 Q${-4+tr*6} -34 ${-14+tr*6} -36 C-40 -28 -50 -14 -53 4 Z`),'#5a3328',6);
 if(q.cab=='coque')forma(new Path2D(`M-54 10 C-62 -42 -30 -60 0 -58 C32 -60 62 -42 54 10 C52 -8 44 -20 ${22+tr*6} -34 Q${-10+tr*6} -18 -42 -14 Q-52 -6 -54 10 Z`),'#4a2a30',6);
 if(q.cab=='faixa'){forma(new Path2D('M-50 -20 L-46 -52 Q-40 -70 0 -70 Q40 -70 46 -52 L50 -20 Q0 -36 -50 -20 Z'),'#231a33',5);forma(new Path2D('M-52 -14 Q0 -32 52 -14 L50 -30 Q0 -47 -50 -30 Z'),'#fbf0dc',4,{ol:3.4})}
 const X=tr*12,Y=12+(f.up||0),rx=14.5,ry=15.5;olho(-20+X,Y,rx,ry,f,f.lidL??f.lid,q.sl,-1);olho(20+X,Y,rx,ry,f,f.lidR??f.lid,q.sl,1);
 if(q.cil&&f.lid<.9)for(const s of[-1,1])linha(new Path2D(`M${s*33+X} ${Y-6} l${s*8} -5 M${s*34+X} ${Y+1} l${s*8} -1`),3.4);
 sobr(-21+X,Y-20-f.bh[0]*.8,14,f.ba[0],5,q.cil||q.cb?5:7,q.sob);sobr(21+X,Y-20-f.bh[1]*.8,14,f.ba[1],5+f.bh[1]*.4,q.cil||q.cb?5:7,q.sob);
 linha(new Path2D(`M${X*1.25-2} ${Y+9} Q${X*1.25+6} ${Y+15} ${X*1.25-2} ${Y+17}`),3.2);
 c.fillStyle=`rgba(230,80,80,${f.cora||.22})`;for(const s of[-1,1]){c.beginPath();c.ellipse(s*34+X*.7,Y+20,8,5,0,0,7);c.fill()}
 if(q.cab=='faixa'){c.fillStyle=q.sl;c.beginPath();c.ellipse(X*1.1,Y+27+f.o*8,f.w+8,10+f.o*17,0,0,7);c.fill()}boca(X*1.1,Y+26,f);if(f.lagr){c.fillStyle='#9fe0f7';for(const s of[-1,1]){c.beginPath();c.ellipse(s*22+X,Y+13,8,3.5*f.lagr,0,0,7);c.fill()}}
 if(o.rosto)o.rosto(X,Y);c.restore();
 if(E.fr)braco(-1,E);if(o.entre)o.entre();if(Dd.fr)braco(1,Dd);if(o.fim)o.fim();c.restore();c.restore()}
const m_=(s,x,y,mx,my,o)=>({p:[s*x,y],m:[s*mx,my],...o});
const bx=s=>m_(s,47,-66,62,-100,{r:s*.2,fr:0}),cint=s=>m_(s,40,-84,82,-112,{punho:1,fr:1}),alto=(s,a=0)=>m_(s,84+a*5,-196,92,-118,{ab:1,fr:1,r:s*.2+a*.3}),segura=(by,hx)=>({p:[hx*100,-by*100+12],m:[hx*100+26,-170],palma:1,fr:1});
const blink=(t,s=0)=>{const x=(t+s*1.37)%(2.6+(s%3)*.45);return x<.2?(x<.07?x/.07:x<.11?1:1-(x-.11)/.09):0};
