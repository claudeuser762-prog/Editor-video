/* ===== Base dos longos em 2D 16:9, tudo desenhado em 1280x720 ===== */
const LD='#8fd0f0';const VZ={};
/* ---------- emocoes ---------- */
const E_={neu:{lid:.1,bh:[3,3],ba:[.03,-.03],k:2,w:13},fel:{lid:.08,bh:[8,8],ba:[-.15,.15],k:11,w:16,cora:.4},tri:{lid:.28,bh:[6,6],ba:[-.38,.38],k:-6,w:13},bra:{lid:.2,bh:[-3,-3],ba:[.34,-.34],k:-3,w:14},des:{lid:.24,bh:[11,-2],ba:[-.1,.2],k:0,w:13},sur:{lid:0,bh:[13,13],ba:[-.3,.3],o:.4,w:14,pup:.7},med:{lid:0,pup:.55,bh:[11,11],ba:[-.44,.44],o:.3,w:17,k:-6},gri:{lid:0,pup:.42,bh:[14,14],ba:[-.5,.5],o:1,w:24,k:0},cal:{lid:.34,bh:[3,3],ba:[-.14,.14],k:7,w:14,cora:.35},cho:{lid:.2,bh:[8,8],ba:[-.46,.46],k:-8,w:14,lagr:1,cora:.35},dor:{lid:1,fixo:1,bh:[3,3],ba:[-.12,.12],k:10,w:14,cora:.45},org:{lid:.3,bh:[6,6],ba:[.1,-.1],k:13,w:17}};
const fz=(e,x={},v)=>{const f={gx:0,gy:0,...E_[e],...x};if(v){const q=env(v,TT);f.o=Math.max(f.o||0,q*.95);if(q>.09)f.w=Math.max(f.w,13)+q*4}return f};
/* ---------- atores: x,y = centro da cabeca, k = tamanho ---------- */
const eu_=(x,y,k,e,f={},o={})=>guri(x,y,k,{f:fz(e,{tilt:sn(TT*1.4+x)*.02,...f},'voce'),...o});
const pq=(x,y,k,e,f={},o={})=>{c.save();const q=Q.B7;eu_(x,y,k,e,f,o);c.restore()};
const gr_=(w,x,y,k,e,f={},o={})=>{const q=G(w,0,{...o,f:fz(e,{tilt:sn(TT*1.3+x)*.02,...f},VZ[w]||w)}).o,hy=w=='bia'?134:198*(Q[w].esc||1);c.save();c.translate(x,y);c.rotate(o.gira||0);c.translate(0,hy*k);c.scale(k,k);gente(TT,q);c.restore()};
const sc_=(x,y,k,e,f={},o={})=>bicho(x,y,k,{...o,f:fz(e,f,'sc')});
const fi_=(x,y,k,e,f={},o={})=>bicho(x,y,k,{cor:MX,pel:MXs,cil:1,pes:0,...o,f:fz(e,f,'fi')});
const ag_=(x,y,k,e,f={},o={})=>bicho(x,y,k,{cor:'#4fa27e',pel:'#3b8164',...o,f:fz(e,f,'ag')});
/* ---------- ganso ---------- */
const ganso=(x,y,k,o={})=>{const b=o.bee?Math.abs(sn(TT*17)):0,t=TT;c.save();c.translate(x,y);c.scale(k*(o.s||1),k);c.rotate(o.r||0);const P='#fbf8f0';
 if(!o.sempe)for(const s of[0,1]){const a=o.anda!=null?sn(o.anda+s*PI)*12:0;membro([6+s*18,-34],[6+s*18,-18],[4+s*18+a,-4],7,'#f08a2c');quad(`M${-12+s*18+a} 0 L${6+s*18+a} -9 L${12+s*18+a} 0 Z`,'#f08a2c',0,{ol:3})}
 quad('M62 -70 Q98 -84 100 -104 Q72 -106 50 -88 Z',P,4);forma(el(18,-64,56,36,-.08),P,8);quad(`M-6 -78 Q34 ${-96-b*12} 72 -66 Q40 -40 6 -48 Z`,'#e6e0d2',4,{ol:3.4});
 const n=new Path2D(`M-22 -72 C-58 -96 ${-16-b*16} -132 ${-34-b*22} ${-164+b*6}`);linha(n,34);linha(n,25,P);const hx=-36-b*22,hy=-170+b*6;forma(el(hx,hy,23,21),P,4);
 quad(`M${hx-15} ${hy-8} L${hx-50} ${hy-2-b*9} L${hx-15} ${hy+4} Z`,'#f08a2c',1,{ol:3.4});quad(`M${hx-13} ${hy+3} L${hx-44} ${hy+4+b*15} L${hx-11} ${hy+12} Z`,'#d9742a',1,{ol:3.4});
 if(o.fecha)linha(new Path2D(`M${hx-10} ${hy-5} h11`),4);else{c.fillStyle=NV;c.beginPath();c.arc(hx-4,hy-5,4.6,0,7);c.fill();linha(new Path2D(`M${hx-13} ${hy-15} L${hx+5} ${hy-10}`),4.4)}c.restore();
 if(o.bee&&!o.mudo)pop(.9+b*.15,x-k*(o.s||1)*120,y-k*225,()=>{c.rotate(-.08);txt('HONK!',0,0,58*Math.min(1.5,k*.9),'#ffe23c','center',22)})};
/* ---------- cenarios 2D ---------- */
const jan=(X,Y,w,h,R=0,o={})=>{vinc(X-w/2-20,Y-h/2-20,w+40,h+40,'#e9dcc8',12,8,7);c.save();c.clip(rr_(X-w/2,Y-h/2,w,h,4));const q=c.createLinearGradient(0,Y-h/2,0,Y+h/2);const dia=o.dia;q.addColorStop(0,dia?'#6fc0ee':R>.3?'#cfe0ff':'#141a4c');q.addColorStop(1,dia?'#dff4f4':R>.3?'#8fa8f0':'#36428e');c.fillStyle=q;c.fillRect(X-w,Y-h,w*2,h*2);
 if(R>.25){const b=new Path2D(`M${X-10} ${Y-h/2} L${X-46} ${Y-50} L${X+6} ${Y-40} L${X-50} ${Y+50} L${X+4} ${Y+56} L${X-30} ${Y+h/2}`);linha(b,20,'rgba(255,240,150,.6)');linha(b,9,'#fffbe0')}
 if(dia){c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<3;i++){const x=X-w/2+((TT*14+i*130)%(w+120))-60;for(const[a,b,r]of[[0,0,17],[20,-8,22],[42,0,17]]){c.beginPath();c.arc(x+a,Y-40+i*40+b,r,0,7);c.fill()}}}else if(!o.seco)for(let i=0;i<24;i++){const l=(TT*2.3+i*.137)%1,x=X-w/2+((i*61)%(w+40)),y=Y-h/2-30+l*(h+60);linha(new Path2D(`M${x} ${y} l-9 34`),3.6,'rgba(200,220,255,.65)')}
 if(o.fora)o.fora();c.restore();if(!o.aberta){vinc(X-5,Y-h/2,10,h,'#e9dcc8',2,2,4);vinc(X-w/2,Y-5,w,10,'#e9dcc8',2,2,4)}
 for(const s of[-1,1]){const v=sn(TT*2.2+s)*(o.aberta?34:10);quad(`M${X+s*(w/2+56)} ${Y-h/2-46} L${X+s*(w/2-30)} ${Y-h/2-46} Q${X+s*(w/2+14)+v} ${Y+20} ${X+s*(w/2-2)+v} ${Y+h/2+50} L${X+s*(w/2+66)+v*.5} ${Y+h/2+50} Z`,o.cort||'#e0588a',10,{ol:6})}vinc(X-w/2-76,Y-h/2-62,w+152,20,'#a5683f',10,4,6)};
// quarto deitado: parede, rodape, chao, janela, quadro, estante
const qua=(R=0,o={})=>{const d=o.dia,g=c.createLinearGradient(0,-60,0,720);g.addColorStop(0,o.c1||(d?'#7fb0dc':'#27357c'));g.addColorStop(1,o.c2||(d?'#a9cfe8':'#4656ab'));c.fillStyle=g;c.fillRect(-300,-300,1880,1400);c.fillStyle='rgba(170,190,255,.13)';for(let i=0;i<14;i++)c.fillRect(-280+i*140,-300,62,1400);
 if(!o.semj)jan(o.jx??1040,o.jy??230,o.jw??230,o.jh??270,R,o);
 if(!o.semq){const X=o.qx??170,Y=o.qy??210;c.save();c.translate(X,Y);c.rotate(-.03+sn(TT*1.1)*.006);vinc(-74,-56,148,112,'#f0b02e',5,5,6);c.fillStyle=d?'#dff1fb':'#2b3a86';c.fillRect(-60,-43,120,86);for(let i=0;i<7;i++){c.fillStyle=i%2?'#ffe27a':'#8fe6dc';c.beginPath();c.arc(-46+i*15,-20+((i*37)%50),4+i%3,0,7);c.fill()}forma(el(20,4,19),'#ff8a4a',3,{ol:3});linha(el(20,4,31,8,-.3),4,'#ffe27a');c.restore()}
 if(o.chao!==0){const y=o.chao||560;c.fillStyle=d?'#c89a6e':'#5a4a86';c.fillRect(-300,y,1880,700);for(let i=0;i<5;i++)linha(new Path2D(`M-300 ${y+i*i*14+i*10} H1600`),4,'rgba(20,10,60,.28)');vinc(-320,y-26,1920,28,d?'#f6ead6':'#8d8fce',2,3,5)}
 if(R>0){c.fillStyle=LU+R*.3+')';c.fillRect(-300,-300,1880,1400)}};
const brn=()=>{};
// cama de frente, centrada em x; y = topo da coberta; w = largura
const camaA=(x,y,w,o={})=>{cabec(x,y-300,w,420);if(o.n==2){trav(x-w*.23,y-85,w*.44,190);trav(x+w*.23,y-85,w*.44,190)}else trav(x,y-85,w*.6,200)};
const camaB=(x,y,w,o={})=>{const L=x-w/2-34,R=x+w/2+34,top=X=>y+sn(X*.014+TT*2.3)*5+(o.pux?o.pux*Math.exp(-(((X-(o.px??x))/110)**2)):0)-(o.m||[]).reduce((a,[mx,mh,ml])=>a+mh*Math.exp(-(((X-mx)/(ml||100))**2)),0);
 const p=new Path2D(`M${L-10} 1000 Q${L-24} ${y+120} ${L} ${top(L)}`);for(let X=L+20;X<R;X+=20)p.lineTo(X,top(X));p.lineTo(R,top(R));p.quadraticCurveTo(R+24,y+120,R+10,1000);p.closePath();forma(p,o.cor||CB,15,{ol:6.5});c.save();c.clip(p);
 for(let i=0;i<22;i++){const X=L+((i*.2617*w+i*23)%w),Y=y+110+((i*97)%420);c.save();c.translate(X,Y+(o.pux||0)*.5);c.rotate(i+sn(TT+i)*.1);c.scale(1.2,1.2);c.fillStyle=['#ffe27a','#8fe6dc','#ffe27a'][i%3];c.beginPath();for(let j=0;j<10;j++){const a=j*PI/5-PI/2,r=j%2?6:14;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();c.restore()}
 for(const q of[.18,.47,.8])linha(new Path2D(`M${L+w*q} ${y+90} q34 140 -14 330`),8,'rgba(10,70,100,.22)');c.restore();
 const b=new Path2D(`M${L} ${top(L)+30}`);for(let X=L+20;X<=R;X+=20)b.lineTo(X,top(X)+30);linha(b,74);linha(b,61,'#eafaff');const b2=new Path2D(`M${L} ${top(L)+50}`);for(let X=L+20;X<=R;X+=20)b2.lineTo(X,top(X)+50);linha(b2,7,'rgba(60,110,170,.25)');return top};
const abaj=(x,y,a=1)=>{vinc(x-70,y,140,300,'#8f5630',8,8,6);vinc(x-50,y+34,100,60,'#b0713f',6,4,4);forma(el(x,y+64,8),'#f0b02e',1,{ol:3});linha(new Path2D(`M${x} ${y-4} V${y-60}`),17);linha(new Path2D(`M${x} ${y-4} V${y-60}`),8,'#f0b02e');if(a){const g=c.createRadialGradient(x,y-80,10,x,y-80,330);g.addColorStop(0,`rgba(255,220,130,${.5*a})`);g.addColorStop(1,'rgba(255,220,130,0)');c.fillStyle=g;c.fillRect(x-340,y-420,680,680)}quad(`M${x-34} ${y-122} L${x+34} ${y-122} L${x+56} ${y-50} L${x-56} ${y-50} Z`,a?'#ffe9a0':'#9c8fc0',6,{ol:5})};
// embaixo da cama, deitado
const emb=(R=0,o={})=>{c.fillStyle=R>.3?'#3a3f8e':'#15133f';c.fillRect(-300,-300,1880,1400);const g=c.createRadialGradient(o.lx??720,430,40,o.lx??720,430,620);g.addColorStop(0,`rgba(110,110,220,${.34+R*.5})`);g.addColorStop(1,'rgba(30,26,90,0)');c.fillStyle=g;c.fillRect(-300,-300,1880,1400);
 c.fillStyle=R>.3?'#7a6aa8':'#3c3270';c.fillRect(-300,560,1880,600);for(let i=0;i<4;i++)linha(new Path2D(`M-300 ${560+i*i*14+i*12} H1600`),4.5,'rgba(15,10,50,.5)');
 if(!o.vazio){c.save();c.translate(1120+sn(TT*1.5)*12,600);c.rotate(sn(TT*1.5)*.4);forma(el(0,0,38),'#ff8a4a',8,{ol:5.5});linha(new Path2D('M-36 0 Q0 19 36 0 M0 -36 Q17 0 0 36'),5);c.restore();meia(110,610,.9)}};
const meia=(x,y,k,cor='#f0cf4a')=>{c.save();c.translate(x,y);c.scale(k,k);quad('M-40 20 L-26 -40 L16 -34 L10 10 L60 28 Q76 52 40 58 L-24 50 Z',cor,6,{ol:6});linha(new Path2D('M-28 -26 L14 -20'),6,'rgba(255,255,255,.7)');c.restore()};
const bei=(cor='#eafaff')=>{for(let i=0;i<11;i++)vinc(-130+i*146,62,92,40,'#7d4a2c',6,7,5.5);vinc(-320,-10,1920,86,'#b0713f',8,12,6.5);vinc(-320,-300,1920,306,cor,20,12,6.5);for(let i=0;i<10;i++)linha(new Path2D(`M${-60+i*150} -70 q20 40 0 70`),7,'rgba(70,110,180,.22)')};
const pen_=(x,y,k,e,f={})=>pend(x,y,k,{f:fz(e,{tilt:sn(TT*2.6)*.04,...f},'voce')});
const enr=(x,y,k,e,f={},o={})=>{const j=o.treme!=null?o.treme:1,X=x+sn(TT*59)*2.4*j;enrol(X,y,k);bicho(x,y,k*.9,{ore:.9,pes:0,frente:1,E:[-16,48],D:[16,48],...o,treme:1.1*j,f:fz(e,f,'sc')});enrolF(X,y,k)};
// corredor
const corr=(R=0)=>{const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,'#3a3570');g.addColorStop(1,'#5b4f93');c.fillStyle=g;c.fillRect(-300,-300,1880,1400);const Vx=640,Vy=300;quad('M-300 900 L430 440 L850 440 L1580 900 Z','#8a5a4a',0,{ol:5});quad('M-40 900 L545 440 L735 440 L1320 900 Z','#c2483f',0,{ol:4});for(const s of[-1,1]){quad(`M${640+s*900} -300 L${640+s*210} 130 L${640+s*210} 440 L${640+s*900} 880 Z`,'#4d4588',0,{ol:5});for(const[a,b]of[[330,500],[640,900]]){const y=z=>130+(z-210)*-.62,Y=z=>440+(z-210)*.64;quad(`M${640+s*a} ${Y(a)} L${640+s*a} ${y(a)+90} L${640+s*b} ${y(b)+150} L${640+s*b} ${Y(b)} Z`,'#d98a4e',0,{ol:5});forma(el(640+s*(b-40),(y(b)+150+Y(b))/2+20,9),'#f3c14a',1,{ol:3})}}
 quad('M430 130 L850 130 L850 440 L430 440 Z','#6a5fa8',0,{ol:5});jan(640,255,100,110,R,{})};
// garagem
const garg=()=>{c.fillStyle='#4a5378';c.fillRect(-300,-300,1880,1400);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<9;i++)for(let j=0;j<8;j++)c.fillRect(-280+i*220+(j%2)*110,-40+j*84,206,72);c.fillStyle='#6d6f88';c.fillRect(-300,560,1880,700);linha(new Path2D('M-300 560 H1600'),6);
 for(const y of[150,300]){vinc(40,y,420,18,'#a5683f',3,4,5);}const cs=['#d9483b','#f0b02e','#3f6fb5','#4fa87a'];for(let i=0;i<4;i++){vinc(62+i*96,94,70,56,cs[i],5,5,4.5);vinc(56+i*100,238,54,62,cs[(i+2)%4],8,5,4.5)}
 vinc(900,60,300,470,'#8fa3c8',4,8,6);for(let i=1;i<6;i++)linha(new Path2D(`M900 ${60+i*78} H1200`),4.5,'rgba(20,20,70,.45)');c.save();c.translate(640,120+sn(TT*1.6)*3);linha(new Path2D('M0 -420 V0'),5);forma(el(0,14,19),'#ffe9a0',2,{ol:4});const g=c.createRadialGradient(0,14,10,0,14,440);g.addColorStop(0,'rgba(255,226,140,.42)');g.addColorStop(1,'rgba(255,226,140,0)');c.fillStyle=g;c.fillRect(-450,-440,900,900);c.restore()};
const cxa=(x,y,k,s)=>{c.save();c.translate(x,y);c.scale(k,k);vinc(-90,-110,180,110,'#d9a066',4,10,5);c.fillStyle='#f3dfb4';c.fillRect(-14,-106,28,104);linha(new Path2D('M-86 -82 H86'),3.4);if(s)txt(s,0,-42,30,'#b8372c');c.restore()};
// escola
const esco=()=>{c.fillStyle='#f0d6a0';c.fillRect(-300,-300,1880,1400);c.fillStyle='#d9a066';c.fillRect(-300,520,1880,700);linha(new Path2D('M-300 520 H1600'),6);vinc(250,50,780,330,'#a5683f',6,8,6);c.fillStyle='#2f6f5f';c.fillRect(272,70,736,290);c.save();c.globalAlpha=.9;txt('PAGE 12',470,130,46,'#eafff4');for(let i=0;i<4;i++)linha(new Path2D(`M330 ${190+i*38} h${420-i*60} `),5,'rgba(234,255,244,.55)');c.restore();jan(1180,210,150,200,0,{dia:1,cort:'#f0b02e'});};
// casa por fora: q = quanto o teto levanta
const casaF=(R=0,q=0,o={})=>{const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,R>.3?'#7f93de':'#10123c');g.addColorStop(1,R>.3?'#b9c8f6':'#353f86');c.fillStyle=g;c.fillRect(-300,-300,1880,1400);if(R>.25){const b=new Path2D('M1050 -40 L1000 90 L1066 100 L990 230 L1050 236 L1010 360');linha(b,26,'rgba(255,240,150,.55)');linha(b,11,'#fffbe0')}
 for(let i=0;i<7;i++){const x=((i*260+TT*40)%1900)-280;c.fillStyle=R>.3?'#6a76b8':'#1d2156';for(const[a,b,r]of[[0,0,70],[80,-26,86],[170,0,70]]){c.beginPath();c.arc(x+a,30+(i%3)*34+b,r,0,7);c.fill()}}
 c.fillStyle='#27406a';c.fillRect(-300,600,1880,600);linha(new Path2D('M-300 600 H1600'),6);for(const[x,k]of[[120,1],[1170,1.15],[-60,1.3]]){c.save();c.translate(x,620);c.rotate(.07+sn(TT*3+x)*.05);c.scale(k,k);vinc(-13,-130,26,140,'#5a3a30',4,4,5);for(const[a,b,r]of[[0,-210,74],[-52,-160,54],[54,-164,56]])forma(el(a,b,r),'#2f6a5a',10,{ol:6});c.restore()}
 const cx=640,lz=o.luz??1;vinc(cx-230,300,460,304,'#d9b06a',4,14,7);for(const s of[-1,1]){vinc(cx+s*135-46,400,92,92,'#faf2e4',4,3,6);c.fillStyle=lz?'#ffe08a':'#28306a';c.fillRect(cx+s*135-36,410,72,72);linha(new Path2D(`M${cx+s*135} 408 v76 M${cx+s*135-38} 446 h76`),6,'#faf2e4')}vinc(cx-42,460,84,144,'#c2483f',4,6,6);forma(el(cx+24,535,7),'#f3c14a',1,{ol:3});
 if(o.dentro)o.dentro();c.save();c.translate(cx,300-q*150);c.rotate(q?sn(TT*14)*.03*q-.1*q:o.torto||0);vinc(110,-150,54,110,'#b8604c',3,5,6);quad('M-290 8 L-190 -170 L190 -170 L290 8 Z','#7a3f6b',14,{ol:7});for(let i=0;i<3;i++)linha(new Path2D(`M${-268+i*24} ${-34-i*44} H${268-i*24}`),5,'rgba(30,10,50,.35)');c.restore()};
const chuvF=(n=60,v=1)=>{for(let i=0;i<n;i++){const l=(TT*1.9*v+i*.173)%1,x=((i*97)%1500)-60-l*120,y=-60+l*860;linha(new Path2D(`M${x} ${y} l-14 46`),3.4,'rgba(200,220,255,.5)')}};
const clr=R=>{if(R>.02){c.fillStyle=LU+R*.42+')';c.fillRect(-300,-300,1880,1400)}};
const vin_=(a=.34)=>{const g=c.createRadialGradient(640,350,330,640,350,860);g.addColorStop(0,'rgba(20,8,50,0)');g.addColorStop(1,`rgba(20,8,50,${a})`);c.fillStyle=g;c.fillRect(-60,-60,1400,840)};
const poe=(n=16,cor='255,240,190')=>{for(let i=0;i<n;i++){const x=(i*173)%1280+sn(TT*1.3+i)*40,y=640-((TT*34+i*83)%640),a=.28+.28*sn(TT*4+i*1.7);c.fillStyle=`rgba(${cor},${a})`;c.beginPath();c.arc(x,y,2.6+i%3*1.4,0,7);c.fill()}};
const rai2=(a,b,x=640,y=330,n=16)=>{c.fillStyle=a;c.fillRect(-300,-300,1880,1400);c.save();c.translate(x,y);c.rotate(TT*.12);c.fillStyle=b;for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(-150,-1500);c.lineTo(150,-1500);c.fill()}c.restore()};
/* ---------- cenarios 3D da casa e da rua, desenhados uma vez ---------- */
const B3_={};const b3=(nome,set,amb,cm,o={})=>{if(!B3_[nome]){const tr=c.getTransform(),T0=TT;c.save();cena({set,amb,cam:cm,blur:o.blur??3,mesa:o.mesa,faz:()=>({g:[]})},0,1,1);c.restore();const v=document.createElement('canvas');v.width=cv.width;v.height=cv.height;v.getContext('2d').drawImage(cv,0,0);B3_[nome]=v;TT=T0;c.setTransform(tr)}c.drawImage(B3_[nome],-70,-40,1420,799)};
const coz=(n)=>b3('coz'+n,'cozinha',n?'noite':'cozinha',Z(33,-1,2.35,6.8));
const sal=()=>{b3('sal','sala','breu',Z(34,0,2.5,7.4),{blur:2});c.save();c.beginPath();c.rect(395,-60,520,500);c.clip();nevF(60,.9,1.3,.9);c.restore()};
const ruaD=()=>b3('rua','rua','rua',Z(38,0,2.1,8.5),{blur:2});
const bai=()=>b3('bai','bairro','dia8',Z(38,0,2,9),{blur:2});
/* ---------- objetos ---------- */
const moch=(x,y,k,o={})=>{c.save();c.translate(x,y);c.rotate(o.r||0);c.scale(k,k);if(o.dentro)o.dentro();vinc(-70,-80,140,160,'#3f6fb5',34,10,6);vinc(-48,-4,96,64,'#5a8ad0',14,6,5);linha(new Path2D('M-40 14 H40'),5);forma(el(0,22,7),'#f0b02e',1,{ol:3});c.restore()};
const carv=(x,y,k,o={})=>{c.save();c.translate(x,y);c.scale(k,k);carroD();c.restore()};
let HD_=[];const hud=f=>HD_.push(f);
const conta=(k,n)=>{if(k<=0)return;hud(()=>pop(k,1040,92,()=>{c.rotate(.03+sn(TT*3)*.01);const p=rr_(-200,-58,400,116,20);forma(p,'#fffaf0',6,{ol:6});txt('\u201CI\u2019M NOT SCARED\u201D',0,-25,33,'#8a4acb');txt('\u00D7 '+Math.round(n).toLocaleString('en-US'),0,24,54,NV)}))};
const grt=(s,x,y,k,sz=70,cor='#ffe23c')=>{if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.03);txt(s,0,0,sz,cor,'center',sz*.38);c.restore()};
const peluda=(x,y,r,cor=RX)=>{pelE(x,y,r,r,11,r*.22,cor,{k:5,r:TT*6})};
const coracao=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);forma(new Path2D('M0 18 C-34 -4 -20 -30 0 -13 C20 -30 34 -4 0 18 Z'),'#ff6f8e',3,{ol:3.4});c.restore()};
const cob2=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);vinc(-110,-34,220,68,CB,16,9,6);linha(new Path2D('M-106 0 H104'),5,'rgba(10,70,100,.5)');for(const a of[-70,-20,40,80]){c.fillStyle='#ffe27a';c.beginPath();c.arc(a,-16,6,0,7);c.fill()}c.restore()};
const fumo=(x,y,n=6)=>{for(let i=0;i<n;i++){const l=(TT*.6+i/n)%1;c.save();c.globalAlpha=(1-l)*.75;c.fillStyle='#8d87a8';c.beginPath();c.arc(x+sn(l*6+i)*24,y-l*260,16+l*48,0,7);c.fill();c.restore()}};
const tel_=(x,y,k)=>fone(x,y,k);
/* ---------- plano: z0->z1 em torno de (x,y); camera nunca para ---------- */
const S_=(z0,z1,x,y,f,o={})=>({f:(u,d,t)=>{HD_=[];if(!S_.pq){S_.pq=1;coz(1);diaB();noiteB()}/* fundos gravados inteiros antes de qualquer recorte */const e=u/d;zoom(lerp(z0,z1,e)+.006*sn(t*.9),x,y,()=>{c.translate(sn(t*.7)*4+(o.mv?sn(t*1.7)*o.mv:0),Math.cos(t*.55)*3+(o.mv?Math.cos(t*1.35)*o.mv*.6:0));f(u,d,t)},o.r?o.r*sn(t*.6):0);if(o.p!==0)poe(o.p||14,o.pc);if(o.h)o.h(u,d,t);vin_(o.v);for(const h of HD_)h()},tr:o.tr});
const w_=(n)=>pw(n,99);

// barraca de coberta com lanterna
const tenda=(f)=>{const g=c.createRadialGradient(640,640,60,640,420,760);g.addColorStop(0,'#ffe9a8');g.addColorStop(.28,'#58c9b4');g.addColorStop(.7,'#1c8f96');g.addColorStop(1,'#0d4f66');c.fillStyle=g;c.fillRect(-300,-300,1880,1400);for(let i=0;i<9;i++){const a=(i-4)*.3;linha(new Path2D(`M640 -260 Q${640+a*700} ${120+sn(TT*1.4+i)*10} ${640+a*1700} 900`),9,'rgba(8,60,80,.3)')}for(let i=0;i<20;i++){c.save();c.translate((i*211)%1280,((i*97)%430)+sn(TT+i)*4);c.globalAlpha=.55;txt('\u2605',0,0,26+i%3*8,i%3?'#ffe27a':'#aef3e8');c.restore()}f();
 forma(new Path2D('M-200 640 Q640 560 1480 640 L1480 1100 L-200 1100 Z'),'#eafaff',6);c.save();c.translate(640,640);vinc(-34,-20,68,110,'#d9483b',8,6,6);vinc(-48,-52,96,40,'#f0b02e',8,5,6);c.restore();const q=c.createRadialGradient(640,570,10,640,520,330);q.addColorStop(0,'rgba(255,244,190,.55)');q.addColorStop(1,'rgba(255,244,190,0)');c.fillStyle=q;c.fillRect(200,100,880,600)};
const fogo=(x,y,k)=>{for(let i=0;i<5;i++){const h=40+18*sn(TT*13+i*2);c.save();c.translate(x,y);c.scale(k,k);quad(`M${-66+i*28} 0 Q${-72+i*28} ${-20-h*.5} ${-54+i*28} ${-42-h} Q${-32+i*28} ${-20-h*.4} ${-40+i*28} 0 Z`,i%2?'#ffc62e':'#f0702e',0,{ol:3.4});c.restore()}};
