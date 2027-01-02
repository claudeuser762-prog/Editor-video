/* personagens do short-monstro (mesmo desenho) */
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
