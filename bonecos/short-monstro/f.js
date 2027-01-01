/* ===== Something Was Under My Bed: quarto na tempestade, tudo em 720x1280 ===== */
Object.assign(Q,{B7:cri});Object.assign(SEED,{B7:7});
const RX='#a866ea',RXs='#8a4acb',MX='#6a52d8',MXs='#5540b8',UN='#fff1cf',LU='rgba(190,215,255,';
const no720=f=>{c.save();f();c.restore()};
const zoom=(z,x,y,f,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);c.translate(-x,-y);f();c.restore()};
// clarao de raio: pisca e apaga
const raio=(u,...q)=>Math.max(0,...q.map(a=>u<a?0:Math.exp(-(u-a)*4.5)*(.72+.28*Math.sign(sn((u-a)*46)))));
const capt=(s,x,y,k,sz=58,l=-1)=>balao(s,x,y,k,l,'#fff',sz);
/* --- pelo --- */
const pelE=(x,y,rx,ry,n,amp,col,o={})=>{const p=new Path2D();for(let i=0;i<=n*2;i++){const a=i*PI/n+(o.r||0),q=i%2?1:1+amp/Math.max(rx,ry)*(1+.35*sn(TT*5+i*1.9)),X=x+Math.cos(a)*rx*q,Y=y+Math.sin(a)*ry*q;i?p.lineTo(X,Y):p.moveTo(X,Y)}p.closePath();forma(p,col,o.k??9,{ol:o.ol||OL})};
const pelC=(a,m,b,wa,wb,col,o={})=>{const n=o.n||13,L=[],D=[];for(let i=0;i<=n*2;i++){const q=i/(n*2),r=1-q,x=r*r*a[0]+2*r*q*m[0]+q*q*b[0],y=r*r*a[1]+2*r*q*m[1]+q*q*b[1],dx=2*r*(m[0]-a[0])+2*q*(b[0]-m[0]),dy=2*r*(m[1]-a[1])+2*q*(b[1]-m[1]),h=Math.hypot(dx,dy)||1,w=lerp(wa,wb,q)/2+(i%2?(o.amp||8)*(1+.3*sn(TT*5+i)):0);L.push([x-dy/h*w,y+dx/h*w]);D.push([x+dy/h*w,y-dx/h*w])}const p=new Path2D();[...L,...D.reverse()].forEach((v,i)=>i?p.lineTo(...v):p.moveTo(...v));p.closePath();forma(p,col,o.k??9,{ol:o.ol||OL})};
const unha=(x,y,r,k=1)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);forma(new Path2D('M-10 -4 Q-11 18 3 34 Q12 16 10 -4 Z'),UN,3);c.restore()};
/* mao peluda: origem nos nos dos dedos; braco sobe de baixo e dobra por cima */
const garra=(x,y,k,o={})=>{c.save();c.translate(x,y);c.scale((o.s||1)*k,k);c.rotate(o.r||0);const col=o.cor||RX,t=TT,A=o.de||[150,520],M_=o.por||[210,-150];
 pelC(A,M_,[16,-14],130,104,col,{n:15,amp:12,k:12});
 for(const[i,a]of[-66,-23,21,62].entries()){const h=(o.tap?Math.max(0,sn(t*13-i*1.1))*16*o.tap:0),ab=o.ab||0,X=a*(1.22+ab*.4),Y=84-h-Math.abs(a)*.12;membro([a,8],[X*1.06,40-h*1.4],[X,Y],38,col);unha(X,Y+13,-a*.003)}
 pelE(0,-4,90,54,13,11,col,{k:12});for(const a of[-46,-4,38])linha(new Path2D(`M${a-9} 16 q9 -9 18 0`),3.4,'rgba(50,20,110,.5)');c.restore()};
/* monstrinho: origem no meio do corpo */
const bicho=(x,y,k,o={})=>{c.save();c.translate(x+(o.treme?sn(TT*61)*2.2*o.treme:0),y);c.rotate(o.r||0);c.scale(k,k);const f={gx:0,gy:0,lid:0,bh:[6,6],ba:[-.34,.34],o:0,w:14,k:-5,pup:1,...(o.f||{})},col=o.cor||RX,pel=o.pel||RXs;if(!f.fixo)f.lid=Math.max(f.lid,blink(TT,3));const X=(f.turn||0)*11,br=sn(TT*2.6)*1.2;
 if(o.pes!==0)for(const s of[-1,1]){const a=o.anda!=null?sn(o.anda+(s>0?PI:0))*9:0;pelE(s*25,58-Math.max(0,a),19,12,7,4,col,{k:4})}
 if(!o.frente)for(const s of[-1,1]){const h=(s<0?o.E:o.D)||[s*62,30];pelC([s*44,8],[s*64,14],h,24,22,col,{n:5,amp:4,k:4});pelE(h[0],h[1],13,12,7,4,col,{k:3})}
 for(const s of[-1,1]){c.save();c.translate(s*33+X*.4,-54);c.rotate(s*.42);forma(new Path2D('M-10 8 Q-12 -14 3 -30 Q13 -10 10 8 Z'),UN,4);linha(new Path2D('M-8 -3 Q1 1 10 -3'),2.6,'rgba(120,80,40,.6)');c.restore();
  c.save();c.translate(s*62-X*.3,-16);c.rotate(s*((o.ore||0)*.7+.25+sn(TT*3+s)*.05));pelE(s*9,0,21,12,7,5,col,{k:4});c.restore()}
 pelE(0,br,61,60,19,8,col,{k:11});c.save();c.globalAlpha=.55;c.fillStyle='#e9c8ff';c.beginPath();c.ellipse(X*.5,34+br,30,21,0,0,7);c.fill();c.restore();
 const Y=-8;for(const s of[-1,1]){olho(s*22+X,Y,18,19.5,f,f.lid,pel,s);if(f.lid<.8){c.save();c.globalCompositeOperation='multiply';c.fillStyle='#ffe98c';c.fill(el(s*22+X,Y,18,19.5));c.restore();c.fillStyle='#fff';c.beginPath();c.arc(s*22+X+f.gx*7-4,Y+f.gy*7-6,4.2,0,7);c.fill()}if(o.cil&&f.lid<.9)linha(new Path2D(`M${s*37+X} ${Y-9} l${s*9} -6 M${s*39+X} ${Y-1} l${s*10} -1`),3.6)}
 for(const s of[-1,1])sobr(s*23+X,Y-26-f.bh[s<0?0:1]*.7,13,f.ba[s<0?0:1],5,6.5,'#3d1f78');
 if(f.cora){c.fillStyle=`rgba(255,110,150,${f.cora})`;for(const s of[-1,1]){c.beginPath();c.ellipse(s*38+X,Y+22,9,6,0,0,7);c.fill()}}
 boca(X,Y+32,f);if(f.o<.5){const d=f.o>.09?-f.o*9:f.k*.25;forma(new Path2D(`M${X+4} ${Y+32+d} l9 0 l-4.5 10 Z`),UN,0,{ol:2})}
 if(f.lagr)for(const s of[-1,1]){const l=(TT*.9+(s>0?.5:0))%1;gota(s*30+X,Y+18+l*34,5.5*f.lagr*Math.sin(l*PI)+.1,0)}
 if(o.frente)for(const s of[-1,1]){const h=(s<0?o.E:o.D)||[s*26,42];pelC([s*50,14],[s*58,40],h,24,22,col,{n:5,amp:4,k:4});pelE(h[0],h[1],14,12,7,4,col,{k:3})}
 c.restore()};
/* menino com o centro da cabeca em x,y; k = tamanho */
const guri=(x,y,k,o={})=>{const g=G('B7',0,o).o;c.save();c.translate(x,y);c.rotate(o.gira||0);c.translate(0,207*k);c.scale(k/.66,k/.66);gente(TT,g);c.restore()};
const medoG=o=>({lid:0,pup:.55,bh:[11,11],ba:[-.44,.44],o:.5,w:19,k:-6,fixo:1,...o});
/* --- quarto --- */
const quartoN=(R=0,o={})=>{const g=c.createLinearGradient(0,0,0,1280);g.addColorStop(0,'#27357c');g.addColorStop(1,'#4656ab');c.fillStyle=g;c.fillRect(-200,-200,1120,1700);c.fillStyle='rgba(150,170,255,.13)';for(let i=0;i<8;i++)c.fillRect(-180+i*150,-200,64,1700);
 // janela com chuva
 const X=o.jx??520,Y=o.jy??330,w=270,h=380;c.save();vinc(X-w/2-20,Y-h/2-20,w+40,h+40,'#e9dcc8',12,8,7);const J_=rr_(X-w/2,Y-h/2,w,h,4);c.clip(J_);const q=c.createLinearGradient(0,Y-h/2,0,Y+h/2);q.addColorStop(0,R>.3?'#cfe0ff':'#141a4c');q.addColorStop(1,R>.3?'#8fa8f0':'#36428e');c.fillStyle=q;c.fillRect(X-w,Y-h,w*2,h*2);
 if(R>.25){const b=new Path2D(`M${X-10} ${Y-h/2} L${X-46} ${Y-60} L${X+6} ${Y-50} L${X-50} ${Y+70} L${X+4} ${Y+76} L${X-30} ${Y+h/2}`);linha(b,22,'rgba(255,240,150,.6)');linha(b,10,'#fffbe0')}
 for(let i=0;i<24;i++){const l=(TT*2.3+i*.137)%1,x=X-w/2+((i*61)%(w+40)),y=Y-h/2-30+l*(h+60);linha(new Path2D(`M${x} ${y} l-9 34`),3.6,'rgba(200,220,255,.65)')}c.restore();
 vinc(X-5,Y-h/2,10,h,'#e9dcc8',2,2,4);vinc(X-w/2,Y-5,w,10,'#e9dcc8',2,2,4);for(const s of[-1,1]){const v=sn(TT*2.2+s)*12;quad(`M${X+s*(w/2+56)} ${Y-h/2-46} L${X+s*(w/2-34)} ${Y-h/2-46} Q${X+s*(w/2+14)+v} ${Y+40} ${X+s*(w/2-6)+v} ${Y+h/2+70} L${X+s*(w/2+70)+v*.5} ${Y+h/2+70} Z`,'#e0588a',10,{ol:6})}vinc(X-w/2-76,Y-h/2-62,w+152,20,'#a5683f',10,4,6);
 if(R>0){c.fillStyle=LU+R*.34+')';c.fillRect(-200,-200,1120,1700)}};
const cabec=(x,y,w,h=300)=>{quad(`M${x-w/2} ${y+h} L${x-w/2} ${y+50} Q${x} ${y-62} ${x+w/2} ${y+50} L${x+w/2} ${y+h} Z`,'#b0713f',14,{ol:7});for(let i=1;i<5;i++)linha(new Path2D(`M${x-w/2+i*w/5} ${y+34-Math.sin(i*PI/5)*50} V${y+h}`),5,'rgba(70,30,20,.5)');for(const s of[-1,1]){vinc(x+s*w/2-22,y+2,44,h,'#8f5630',10,8,7);forma(el(x+s*w/2,y-10,31),'#f0b02e',8,{ol:7})}};
const trav=(x,y,w,h)=>{quad(`M${x-w/2} ${y} Q${x-w/2-26} ${y-h*.6} ${x-w*.38} ${y-h/2} Q${x} ${y-h*.72} ${x+w*.38} ${y-h/2} Q${x+w/2+26} ${y-h*.6} ${x+w/2} ${y} Q${x+w/2+24} ${y+h*.6} ${x+w*.38} ${y+h/2} Q${x} ${y+h*.62} ${x-w*.38} ${y+h/2} Q${x-w/2-24} ${y+h*.6} ${x-w/2} ${y} Z`,'#f6f1ff',14,{ol:7})};
const CB='#1fa9a5';
/* coberta: topo ondulado em y; pux = puxada para um lado/baixo; montes = [x,altura] de quem esta embaixo */
const cober=(y,o={})=>{const top=x=>y+sn(x*.016+TT*2.4)*7+(o.pux?o.pux*Math.exp(-(((x-(o.px??470))/120)**2)):0)-(o.m||[]).reduce((a,[mx,mh])=>a+mh*Math.exp(-(((x-mx)/110)**2)),0);const p=new Path2D(`M-90 1500 L-90 ${top(-90)}`);for(let x=-70;x<=810;x+=20)p.lineTo(x,top(x));p.lineTo(810,1500);p.closePath();forma(p,CB,16,{ol:7});c.save();c.clip(p);for(let i=0;i<22;i++){const x=(i*157)%760-10,Y=y+150+((i*233)%760);c.save();c.translate(x,Y+(o.pux||0)*.5);c.rotate(i+sn(TT+i)*.1);c.scale(1.5,1.5);c.fillStyle=['#ffe27a','#8fe6dc','#ffe27a'][i%3];c.beginPath();for(let j=0;j<10;j++){const a=j*PI/5-PI/2,r=j%2?7:16;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();c.restore()}
 for(const x of[90,300,560])linha(new Path2D(`M${x} ${top(x)+120} Q${x+34} ${y+340} ${x-16} ${y+620}`),9,'rgba(10,70,100,.22)');c.restore();const b=new Path2D(`M-90 ${top(-90)+40}`);for(let x=-70;x<=810;x+=20)b.lineTo(x,top(x)+40);linha(b,94);linha(b,80,'#eafaff');const b2=new Path2D(`M-90 ${top(-90)+66}`);for(let x=-70;x<=810;x+=20)b2.lineTo(x,top(x)+66);linha(b2,9,'rgba(60,110,170,.25)');return top};
const maozi=(x,y,k=2.3,pl)=>{c.save();c.translate(x,y);c.scale(k,k);forma(el(0,0,16,14),pl||Q.B7.pl,4);for(const a of[-7,0,7])linha(new Path2D(`M${a} 1 l0 9`),2.6);c.restore()};
const clar=R=>{if(R>.02){c.fillStyle=LU+R*.42+')';c.fillRect(-60,-60,840,1400)}};
const noite=(a=.16)=>{const g=c.createRadialGradient(360,620,260,360,620,860);g.addColorStop(0,'rgba(10,8,50,0)');g.addColorStop(1,`rgba(10,8,50,${a*3})`);c.fillStyle=g;c.fillRect(-60,-60,840,1400)};
const poeira=(n=14,cor='255,240,190')=>{for(let i=0;i<n;i++){const x=(i*173)%720+sn(TT*1.3+i)*50,y=(i*241)%1000+120-((TT*40+i*30)%120),a=.3+.3*sn(TT*4+i*1.7);c.fillStyle=`rgba(${cor},${a})`;c.beginPath();c.arc(x,y,3+i%3*1.6,0,7);c.fill()}};
/* --- embaixo da cama --- */
const embaixo=(R=0)=>{c.fillStyle=R>.3?'#3a3f8e':'#15133f';c.fillRect(-200,-200,1120,1700);const g=c.createRadialGradient(360,760,60,360,760,640);g.addColorStop(0,`rgba(110,110,220,${.3+R*.5})`);g.addColorStop(1,'rgba(30,26,90,0)');c.fillStyle=g;c.fillRect(-200,-200,1120,1700);
 c.fillStyle=R>.3?'#7a6aa8':'#3c3270';c.fillRect(-200,1010,1120,600);for(let i=0;i<5;i++)linha(new Path2D(`M-200 ${1010+i*i*16+i*14} H920`),5,'rgba(15,10,50,.5)');
 // ripas e beira da cama
 
 // bola, meia e poeira
 c.save();c.translate(610+sn(TT*1.5)*16,1090);c.rotate(sn(TT*1.5)*.4);forma(el(0,0,44),'#ff8a4a',9,{ol:6});linha(new Path2D('M-42 0 Q0 22 42 0 M0 -42 Q20 0 0 42'),6);c.restore();quad('M60 1120 L74 1060 L116 1066 L110 1110 L160 1128 Q176 1152 140 1158 L76 1150 Z','#f0cf4a',6,{ol:6})};
const beira=()=>{for(let i=0;i<7;i++)vinc(-130+i*146,226,92,46,'#7d4a2c',6,8,6);vinc(-220,130,1160,112,'#b0713f',8,14,7);vinc(-220,-220,1160,366,'#eafaff',30,14,7);for(let i=0;i<6;i++)linha(new Path2D(`M${-60+i*170} -60 q26 70 0 150`),8,'rgba(70,110,180,.22)')};
const pend=(x,y,k,o)=>guri(x,y,k,{gira:PI,E:m_(-1,58,-190,76,-150,{ab:1,fr:0}),D:m_(1,58,-190,76,-150,{ab:1,fr:0}),...o});
const enrol=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);quad(`M-84 74 C-98 10 -92 -66 -40 -92 Q0 -112 40 -92 C92 -66 98 10 84 74 Q40 92 0 86 Q-40 92 -84 74 Z`,CB,10);for(const[a,b]of[[-70,-10],[72,-20],[-54,54],[62,50],[0,-94]]){c.fillStyle='#ffe27a';c.beginPath();for(let j=0;j<10;j++){const q=j*PI/5-PI/2,r=j%2?3.5:8;c.lineTo(a+Math.cos(q)*r,b+Math.sin(q)*r)}c.fill()}c.restore()};
const enrolF=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);for(const s of[-1,1])quad(`M${s*84} 74 C${s*92} 40 ${s*80} 26 ${s*8} 40 L${s*2} 82 Q${s*40} 92 ${s*84} 74 Z`,CB,8);linha(new Path2D('M-60 38 Q-20 40 0 44 Q20 40 60 38'),7,'#eafaff');c.restore()};
const mamae=(y,o={})=>{c.save();c.translate(360+(o.treme?sn(TT*57)*5*o.treme:0),y);c.scale(5.2,5.2);c.translate(-360,0);bicho(360,0,1,{cor:MX,pel:MXs,cil:1,pes:0,E:[-50,90],D:[50,90],...o});c.restore()};
const P2=(f)=>({set:'nada',amb:'espaco',cam:Z(34,0,1.9,10),blur:0,faz:(u,d,t)=>{const o={};return{g:[],...(f.o?f.o(u,d,t):{}),pos:()=>f(u,d,t)}}});
const pl=(f,o)=>{f.o=o;return P2(f)};
const tituloB=(k=1)=>{pop(k,360,214,()=>{c.rotate(-.02);txt('SOMETHING WAS',0,-42,70,'#fff','center',24);txt('UNDER MY BED',0,38,82,'#ffd23c','center',26)})};
/* ===== planos ===== */
const D={
a1:pl((u,d,t)=>{const R=raio(u,0,1.3),pu=ss(1.3,1.5,u)*(70+14*sn(t*26));zoom(1+.09*ss(0,d,u),330,640,()=>{quartoN(R,{jx:590,jy:420});cabec(330,560,640);trav(330,700,560,300);
 guri(318+sn(t*54)*2.4,640,2.75,{vb:6,f:medoG({gx:u<1.2?lerp(-.1,.75,ss(.25,.45,u)):.6,gy:lerp(.1,.85,ss(.25,.45,u)),o:u>1.3?.85:.22,w:u>1.3?22:17,tilt:-.05+sn(t*9)*.015,turn:.2})});
 cober(850,{pux:pu,px:500});maozi(150,862+sn(t*50)*2.5);maozi(372,868+pu*.35+sn(t*50+1)*2.5);
 garra(505,lerp(880,905,ss(1.3,1.45,u))+pu*.6,1.42,{tap:u<1.3?1:0,r:.04*sn(t*5)})});clar(R*.45);noite();tituloB(1+.02*sn(t*5))},u=>({treme:u>1.3?6*Math.exp(-(u-1.3)*4):0})),
a2:pl((u,d,t)=>{const pu=Math.abs(sn(u*7.5))*70+u*90,fora=ss(1.12,1.5,u);zoom(1.08+.06*u,360,700,()=>{quartoN(raio(u,.9),{jx:150,jy:380});cabec(360,520,700);trav(360,700,600,300);quad('M-90 1500 L-90 850 Q360 800 810 850 L810 1500 Z','#dfe4fb',16,{ol:7});for(const x of[90,330,600])linha(new Path2D(`M${x} 900 q40 150 -10 330`),9,'rgba(70,90,170,.2)');
 guri(300+sn(t*16)*10,600,2.45,{vb:8,rot:0,E:fora>.3?alto(-1,sn(t*18)):m_(-1,30,-104,60,-100,{punho:1,fr:1}),D:fora>.3?alto(1,sn(t*18)):m_(1,30,-104,60,-100,{punho:1,fr:1}),f:medoG({gx:.45,gy:.75,o:fora>.3?.95:.5,w:fora>.3?23:18,ba:fora>.3?[-.44,.44]:[.32,-.32],tilt:.1*sn(t*8),turn:.25})});
 c.save();c.translate(fora*260,fora*760);c.rotate(fora*.5);cober(905,{pux:pu,px:520});if(fora<.3){maozi(216+sn(t*16)*12,905+pu*.1);maozi(390+sn(t*16)*12,930+pu*.35)}garra(520,960+pu*.7,1.4,{});c.restore()});noite();if(fora<.6)capt('HEY! MINE!',330,262,back(.1,.3,u)*(1+.04*sn(t*30)),68)},u=>({treme:3+4*Math.abs(sn(u*7.5))})),
a3:pl((u,d,t)=>{const ab=u<.55?0:u<.8?ss(.55,.68,u):u<1.02?1:u<1.08?.1:1;zoom(1+.12*ss(0,d,u),400,760,()=>{embaixo(.12);pend(214,lerp(330,490,back(0,.3,u)),1.9,{vb:10,f:medoG({gx:-.7,gy:-.5,o:u>.6?.6:.25,w:17,tilt:sn(t*5)*.05,turn:-.4})});beira();
 if(ab>0){for(const s of[-1,1]){const x=476+s*78,y=800;const g=c.createRadialGradient(x,y,10,x,y,170);g.addColorStop(0,`rgba(255,226,90,${.5*ab})`);g.addColorStop(1,'rgba(255,226,90,0)');c.fillStyle=g;c.fillRect(x-180,y-180,360,360);c.save();c.translate(x,y);c.scale(1,Math.max(.06,ab));forma(el(0,0,56,62),'#ffe352',0,{ol:6});c.fillStyle='#1b0f45';c.beginPath();c.ellipse(-16,sn(t*40)*1.5,15,40,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-24,-20,8,0,7);c.fill();c.restore()}}});poeira(18,'170,180,255');noite(.2);capt('HELLO?',164,742,back(.18,.36,u)*(u<.95?1:0),52)},u=>({treme:u>.6&&u<1?4:0})),
b1:pl((u,d,t)=>{const R=Math.max(raio(u,0),.42);zoom(1+.1*ss(0,d,u),420,770,()=>{embaixo(R);pend(176,lerp(470,460,u),1.65,{f:{gx:-.7,gy:-.6,lid:.05,bh:[10,3],ba:[-.1,.25],o:.2,w:12,turn:-.4,tilt:sn(t*3)*.05,fixo:1}});beira();
 enrol(476+sn(t*59)*3,800,2.55);bicho(476,800,2.3,{treme:1.4,ore:1,pes:0,frente:1,E:[-16,48],D:[16,48],f:{gx:-.25,gy:u<.9?-.5:-.15,bh:[11,11],ba:[-.5,.5],o:.14+.1*Math.abs(sn(t*16)),w:13,k:-9,lagr:1,pup:1.15,cora:.35}});enrolF(476+sn(t*59)*3,800,2.55)});poeira(12,'170,180,255');clar(raio(u,0)*.7);noite();capt('IS IT GONE?',478,500,back(.3,.5,u)*(1+.02*sn(t*12)),64)}),
b2:pl((u,d,t)=>{zoom(1+.1*ss(0,d,u),360,620,()=>{embaixo(.34);pend(360,600,2.75,{vb:3,f:{gx:lerp(-.5,0,ss(.1,.3,u)),gy:-.2,lid:.16,bh:[u>.55?15:5,-3],ba:[-.12,.22],o:u<.6?.35*Math.abs(sn(t*13)):0,w:13,k:-4,tilt:.05+.08*ss(.5,.75,u),turn:-.15,fixo:1}});beira()});poeira(16,'170,180,255');noite();capt('IS WHAT GONE?',360,958,back(.1,.3,u)*(1+.02*sn(t*10)),66,1)}),
c1:pl((u,d,t)=>{const R=raio(u,0,.42);zoom(1.14-.06*u,360,640,()=>{quartoN(R,{jx:560,jy:330});cabec(360,600,690);trav(360,760,590,300);const s=sn(t*64)*6;
 guri(350+s,700,2.45,{vb:12,E:alto(-1,sn(t*30)),D:alto(1,sn(t*30)),f:medoG({o:1,w:25,pup:.42,tilt:sn(t*22)*.04})});bicho(356-s,435-20*Math.exp(-u*6),1.75,{r:sn(t*20)*.05,ore:-1.4,frente:1,pes:0,E:[-52,76],D:[52,76],f:{lid:0,fixo:1,pup:.45,o:.95,w:23,bh:[14,14],ba:[-.5,.5]}});cober(1010,{})});clar(R*.6);noite();c.save();c.translate(360,212+sn(t*50)*5);const k=back(0,.14,u);c.scale(k,k);c.rotate(-.05);txt('KRA-KOOM!',0,0,98,'#ffe23c','center',36);c.restore()},u=>({treme:18*Math.exp(-u*2.2)})),
c2:pl((u,d,t)=>{const en=ss(1.15,1.85,u),li=ss(.15,.4,u)*(1-ss(1.8,2.15,u));zoom(1+.08*ss(0,d,u),330,720,()=>{quartoN(raio(u,2.2)*.4,{jx:560,jy:300});cabec(330,600,660);trav(250,740,420,280);
 guri(236,680,2.1,{f:{gx:lerp(.9,.55,en),gy:.35,lid:.16,bh:[8,8],ba:[-.3,.3],k:12,w:16,o:u>.3&&u<.9?.28*Math.abs(sn(t*12)):0,turn:.5,tilt:.07,cora:.45}});
 if(en>.5)bicho(lerp(700,505,en),lerp(900,790,en)-Math.sin(en*PI)*130,1.75,{anda:t*16,ore:.2,f:{gx:-.6,gy:-.1,bh:[9,9],ba:[-.35,.35],k:8,w:13,turn:-.4,lagr:0,cora:.4}});
 cober(935,{pux:-190*li,px:520,m:en>.9?[[505,16]]:[]});maozi(118,948);maozi(430,lerp(945,780,li));
 if(en<=.5)bicho(lerp(590,640,ss(0,.2,en)),lerp(935,900,en)-Math.sin(en*PI)*130,1.85,{treme:u<1.1?.7:0,ore:lerp(.9,-.2,ss(.5,.9,u)),anda:u>1.1?t*16:null,frente:1,E:[-18,40],D:[18,40],f:{gx:-.7,gy:-.55,bh:[10,10],ba:[-.45,.45],k:lerp(-8,6,ss(.6,1,u)),w:12,turn:-.5,lagr:u<1?1:0,pup:1.15}})});poeira(16);noite();capt('GET IN.',270,352,back(.28,.48,u)*(1+.02*sn(t*9)),74,-1)}),
c3:pl((u,d,t)=>{const R=raio(u,.08)*.8,ap=u<.9?1:0;zoom(1+.12*ss(0,d,u),360,690,()=>{quartoN(R,{jx:360,jy:330});cabec(360,610,690);trav(210,760,360,260);trav(520,760,360,260);
 guri(218,720,2.15,{f:{gx:lerp(.3,.7,ss(.9,1.2,u)),gy:.05,lid:ap?0:.2,bh:[8,8],ba:[-.28,.28],k:ap?-3:13,w:16,o:u>1.45&&u<2.2?.26*Math.abs(sn(t*12)):0,turn:.35,tilt:.1*ss(.9,1.3,u),cora:.45}});
 bicho(512,742,1.95,{r:-.12*ss(1.5,2,u),treme:ap,ore:ap?.9:.1,pes:0,f:{gx:lerp(0,-.6,ss(1.2,1.5,u)),gy:ap?-.5:0,lid:lerp(0,.25,ss(1.7,2.2,u)),bh:[9,9],ba:[-.4,.4],k:lerp(-8,11,ss(1.5,1.9,u)),w:14,o:u>.35&&u<1?.2*Math.abs(sn(t*13)):0,turn:-.3,cora:.4}});
 cober(905,{});maozi(130,918);c.save();c.translate(368,912-5*sn(t*5));maozi(-16,0,2.3);c.scale(2.1,2.1);pelE(14,-2,15,12,8,4,RX,{k:3});c.restore()});poeira(16);clar(R*.4);noite();
 if(u<1.35)capt('STILL LOUD.',430,440,back(.35,.55,u),64,1);else capt('LESS WITH TWO.',330,440,back(1.45,1.68,u)*(1+.015*sn(t*8)),68,-1)}),
d1:pl((u,d,t)=>{const s=ss(.5,1.15,u),tr=sn(t*44)*5*(1-ss(1.2,1.6,u)*.6);zoom(1.02+.06*ss(0,d,u),360,620,()=>{quartoN(.05,{jx:110,jy:330});const by=sn(u*13)*12-14*s;
 mamae(lerp(980,390,s),{f:{gx:0,gy:.75,lid:.28,bh:[0,0],ba:[.22,-.22],k:-4,w:20,fixo:1}});
 c.save();c.translate(tr,by+20);cabec(360,690,690);trav(210,830,360,240);trav(520,830,360,240);guri(214,815,1.95,{vb:7,f:medoG({gx:u<.9?.7:0,gy:u<.9?0:-.95,o:u<.9?.24*Math.abs(sn(t*14)):.35,w:17,turn:u<.9?.35:0})});bicho(512,835,1.75,{treme:1,ore:u<1.3?.9:-.6,pes:0,f:{fixo:1,gx:u<1.2?-.6:0,gy:u<1?0:-.9,pup:.7,bh:[12,12],ba:[-.42,.42],o:u>1.3?.3:.08,w:13,k:-5}});cober(985,{});maozi(130,996);maozi(318,996);c.restore()});noite(.2);
 if(u<1.2)capt('ONLY ONE OF YOU, RIGHT?',360,232,back(.32,.52,u),46,-1);else capt('\u2026MOM?',470,640,back(1.3,1.5,u),72,1)},u=>({treme:u<1.3?6:2})),
d2:pl((u,d,t)=>{const ch=back(0,.3,u),co=ss(.55,1.15,u);zoom(1.02+.06*ss(0,d,u),360,760,()=>{quartoN(.04,{jx:110,jy:330});mamae(lerp(400,440,co),{f:{gx:0,gy:.8,lid:lerp(.28,.5,co),bh:[lerp(0,8,co),lerp(0,8,co)],ba:[lerp(.22,-.25,co),lerp(-.22,.25,co)],k:lerp(-4,15,co),w:20,cora:.45*co,fixo:1}});
 cabec(360,710,690);trav(210,850,360,240);trav(520,850,360,240);guri(214,830,1.95,{f:co<.5?medoG({gx:.8,gy:.7,o:.3,w:16,turn:.3}):{gx:.3,gy:-.9,lid:.1,bh:[9,9],ba:[-.3,.3],k:12,w:16,cora:.5,o:.14}});bicho(512,850,1.75,{ore:-.3,pes:0,f:{gx:.1,gy:-.8,lid:.1,bh:[8,8],ba:[-.3,.3],k:12,w:15,cora:.5,o:co>.5?.3:0}});
 cober(lerp(1110,962,co),{});garra(lerp(820,440,ch),lerp(1190,1085,co)+sn(t*4)*4,1.5,{cor:MX,tap:co<.1?.6:0,ab:.4,de:[190,420],por:[250,-120]})});poeira(18);noite();capt('GOOD NIGHT, BOYS.',360,158,back(1.35,1.58,u)*(1+.015*sn(t*8)),56,1)}),
e1:pl((u,d,t)=>{const R=raio(u,1.2),su=u>1.25,p=ss(2.35,2.75,u),h=p*sn(u*18)*12;zoom(1.0+.07*ss(0,1.2,u)+(su?.03:0),360,720,()=>{quartoN(R,{jx:110,jy:330});mamae(su?lerp(400,440,p)+sn(t*30)*3:430+sn(t*2.5)*8,{treme:su?1:0,ore:su?1:0,f:su?{gx:u<1.9?-.9:0,gy:u<1.9?-.3:.85,lid:0,pup:.6,bh:[14,14],ba:[-.5,.5],o:u<1.7?.7:u<2.4?.25*Math.abs(sn(t*13)):0,w:20,k:-7,fixo:1}:{lid:1,fixo:1,bh:[3,3],ba:[-.15,.15],k:13,w:18,cora:.45}});
 cabec(360,710+h,690);trav(210-p*26,850+h,360,240);trav(520,850+h,360,240);const so=su?{lid:.1,fixo:1,gx:.1,gy:-.9,bh:[9,1],ba:[-.1,.2],k:3,w:13}:{lid:1,fixo:1,bh:[3,3],ba:[-.12,.12],k:10,w:13,cora:.5,o:0};guri(214-p*56,836+h+(su?0:sn(t*3)*4),1.95,{f:{...so,tilt:su?0:.12}});bicho(512-p*80,856+h+(su?0:sn(t*3+1)*4),1.75,{ore:0,pes:0,r:su?0:-.14,f:{...so,bh:su?[9,9]:[3,3]}});
 cober(968+h,{});garra(lerp(440,570,p),1085+h+(su?sn(t*52)*5:0),1.5,{cor:MX,tap:su?0:.35,ab:su?-.5:.3,de:[190,420],por:[250,-120]});
 if(!su)for(let i=0;i<3;i++){const l=(t*.5+i/3)%1;c.save();c.globalAlpha=Math.sin(l*PI);txt('Z',300+l*90+sn(t*3+i)*12,700-l*210,34+l*40,'#fff','center',12);c.restore()}});poeira(16);clar(R*.55);noite();capt('SCOOT OVER.',360,160,back(1.95,2.15,u)*(1+.03*sn(t*22)),76,1)},u=>({treme:u>1.2?14*Math.exp(-(u-1.2)*3)+(u>2.6?12*Math.exp(-(u-2.6)*5):0):0})),
};
