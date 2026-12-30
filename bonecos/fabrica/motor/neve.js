/* ===== ponto de onibus na neve ===== */
novo('neve');{const br=M(0xe6eefc),b2=M(0xcfdcf2),f=(w,h,d,m,x,y,z)=>{const o=box(w,h,d,m,x,y,z);o.castShadow=false;return o};
 f(200,.2,200,br,0,-.1,-60);f(200,.06,30,M(0x9aa8cc),0,.0,17);f(200,.14,3.1,b2,0,.02,.2);f(200,.2,.24,M(0xf4f8ff),0,.05,1.75);
 for(let i=0;i<9;i++){const m=add(new THREE.SphereGeometry(1,20,12),br,-8+i*2+(i%2)*.5,.0,-2.2-(i%3)*.5);m.scale.set(1.3,.35+i%3*.12,.7)}
 const pin=(x,z,k)=>{add(new THREE.CylinderGeometry(.13*k,.17*k,.8*k,8),M(0x5a3f3a),x,.4*k,z);for(let i=0;i<4;i++){add(new THREE.ConeGeometry((1.25-i*.25)*k,1.15*k,9),M(0x2f5a62),x,(1.1+i*.62)*k,z);add(new THREE.ConeGeometry((.95-i*.2)*k,.55*k,9),br,x,(1.44+i*.62)*k,z)}};
 pin(-3.4,-5,1.25);pin(3.6,-5.4,1.35);pin(-5.6,-7.5,1.7);pin(5.9,-8,1.6);pin(-1.7,-9,1.5);pin(1.9,-9.5,1.6);pin(.2,-13,1.9);pin(-8,-12,2);pin(8,-12,2.1);
 const w=M(0xa9714a);for(const y of[.62,.98,1.2])f(2.7,.13,y>.7?.08:.6,w,.05,y,y>.7?-1.3:-1.05).castShadow=true;f(2.7,.07,.6,br,.05,.72,-1.05);f(2.7,.07,.12,br,.05,1.3,-1.3);for(const s of[-1,1])box(.1,.65,.5,M(0x3a3550),.05+s*1.15,.32,-1.05);
 const L=new THREE.PointLight(0xffc878,26,9,1.6);L.position.set(1.6,4.3,1.1);GP.add(L)}
GP=S;
AMB.gelo={s:[0x9fb4ff,1.15,-6,12,9],h:[0x8494e6,0x5a6090,1.2],f:[0x2b3570,11,48],ceu:t=>{grad([[0,'#0a0d2e'],[.55,'#1c2660'],[1,'#3d4a94']]);neva(t,46,.55,.6)}};
// neve caindo no espaco do quadro; k = tamanho, v = vento
const neva=(t,n,k=1,a=.9,v=.25,q0=3)=>{let q=q0*131+7;const rr=()=>{q=(q*16807)%2147483647;return q/2147483647};c.save();c.fillStyle='#fff';const e=J.w/720;for(let i=0;i<n;i++){const x0=rr(),y0=rr(),s=.5+rr(),l=(y0+t*(.13+s*.09)*(1+v))%1.1,x=((x0+t*v*s*.5+sn(t*1.2+i)*.02)%1.1+1.1)%1.1;c.globalAlpha=a*(.45+s*.4);c.beginPath();const X=J.x+(x-.05)*J.w,Y=J.y+(l-.05)*J.h,r=(2+s*3.6)*k*e;if(v>1.2){c.ellipse(X,Y,r*(1+v*1.1),r*.7,.35,0,7)}else c.arc(X,Y,r,0,7);c.fill()}c.restore()};
/* pessoas em cada idade */
const VM='#d8343c',VM2='#b32833',cas=(b,o)=>({...b,cor:VM,cor2:VM2,tipo:'casaco',manga:2,mg:undefined,...o});
const garo={...Q.voce,lid:.12},cri={...garo,esc:.66,cb:1.2},t1={...garo,esc:.82,cb:1.08},t2={...garo,esc:.96},ad={...garo,esc:1.1,barba:1};
const pj={...Q.pai,gris:0,lid:.16},pm={...pj,gris:1},pg={...pj,cc:'#7f7b96',esc:1.02},pv={...pj,cc:'#e4e4f0',sob:'#a9a9bd',esc:.95,barba:0,lid:.3};
Object.assign(Q,{Fcri:cri,FcriC:cas(cri,{}),Ft1C:cas(t1,{}),Ft2C:cas(t2,{}),Fad:ad,FadC:cas(ad,{}),Fp0C:cas(pj,{}),Fp0:pj,Fp1:pm,Fp2:pg,Fp3:pv,Fp3C:cas(pv,{})});
for(const k in Q)if(k[0]=='F')SEED[k]=k.length+k.charCodeAt(k.length-1)%5;
// corpo do casaco: ate = altura da barra (0 = chao), w = largura
const casaco=(ate,w=54,o={})=>()=>{const p=new Path2D(`M-25 -152 C-52 -146 ${-w+4} -112 ${-w} ${ate} Q0 ${ate+13} ${w} ${ate} C${w-4} -112 52 -146 25 -152 Z`);forma(p,VM,10);linha(new Path2D(`M0 -138 Q3 ${(ate-138)/2} 0 ${ate+5}`),3.6);for(let y=-116;y<ate-10;y+=30){forma(el(10,y,5),'#ffd45c',1,{ol:2.4})}for(const s of[-1,1])linha(new Path2D(`M${s*20} ${Math.min(-62,ate-26)} h${s*18}`),4);const g=new Path2D('M-38 -146 Q0 -128 38 -146');linha(g,33);linha(g,24,'#fff1dc');c.save();c.globalAlpha=.5;linha(new Path2D('M-34 -150 Q0 -134 34 -150'),5,'#fff');c.restore()};
const punho=(h,w=17)=>{forma(el(h.p[0],h.p[1]-2,w,w*.92),VM,3);linha(new Path2D(`M${h.p[0]-w*.7} ${h.p[1]+w*.45} Q${h.p[0]} ${h.p[1]+w*.95} ${h.p[0]+w*.7} ${h.p[1]+w*.45}`),5,'#fff1dc')};
const gelado=(n=1,cap=0)=>(X,Y)=>{c.save();c.globalAlpha=.75*n;c.fillStyle='#ff6f7f';c.beginPath();c.ellipse(X*1.25+1,Y+12,8,7,0,0,7);c.fill();c.globalAlpha=.3*n;c.fillStyle='#6fa8ff';for(const s of[-1,1]){c.beginPath();c.ellipse(s*32+X*.7,Y+24,15,11,0,0,7);c.fill()}c.restore();if(cap){c.save();const s=cap;for(const o of[1,0])for(const[a,b,r]of[[-26,-66,13],[-4,-76,15],[20,-70,14],[-14,-70,12],[8,-73,13]]){const e=el(a,b,r*s,6.5*s);if(o)linha(e,6);else{c.fillStyle='#fff';c.fill(e)}};c.restore()}};
const bafo=(x,y,s=1,f=0)=>{const l=(TT*.8+f)%1;c.save();c.globalAlpha=.5*(1-l)*Math.min(1,l*6);c.fillStyle='#e9f1ff';for(const[a,b,r]of[[0,0,9],[13,-4,12],[27,-9,8]]){c.beginPath();c.arc(x+s*(a+l*34),y+b-l*22,r*(.5+l),0,7);c.fill()}c.restore()};
// tremor: a = forca
const tre=(t,a)=>({lean:sn(t*52)*2.1*a,dx:sn(t*57+1)*2.4*a});
const abraco=(a=1)=>({E:m_(-1,-14,-112,66,-84,{punho:1,fr:1}),D:m_(1,-14,-98,68,-78,{punho:1,fr:1})});
const frioF=(o={})=>({lid:.12,bh:[7,7],ba:[-.32,.32],w:15,o:.17,k:-2,...o});
const NC=(k,x,y,s='I\u2019M NOT COLD.',o={})=>balao(s,x,y,k,o.lado??1,'#fff',o.sz||46);
const idad=(n,u)=>pop(back(.02,.26,u),360,196,()=>{const p=rr_(-118,-44,236,88,44);linha(p,15);c.fillStyle='#fff';c.fill(p);txt('AGE '+n,0,4,54,NV)});
const NV_={set:'neve',amb:'gelo',cam:Z(34,0,2.2,9.4,9.1,0,.1),blur:0};
const luzC=()=>{const[x,y]=scr(V3(1.62,4.7,-.5)),k=esc(V3(0,0,0))*100;c.save();const g=c.createLinearGradient(x,y,x-1.4*k,y+5*k);g.addColorStop(0,'rgba(255,214,130,.34)');g.addColorStop(1,'rgba(255,214,130,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-.2*k,y);c.lineTo(x-3.6*k,y+5.1*k);c.lineTo(x+1.7*k,y+5.1*k);c.lineTo(x+.2*k,y);c.fill();c.restore()};
const PO=()=>posteE(1.72,-.75);
const cena_=(g,o={})=>({g:[...g,PO()],pre:luzC,extra:()=>{o.extra&&o.extra();neva(TT,30,1.05,.95,o.v??.25,5)},pos:o.pos,treme:o.treme});
// casaco solto no ar, segurado pela gola (origem = gola)
const casAr=(x,y,k,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);for(const s of[-1,1])membro([s*34,10],[s*62,34],[s*64,78],27,VM);c.translate(0,150);casaco(-34,54)();c.restore()};
const maoF=(t,cor,cor2,gente_)=>{const g=c.createLinearGradient(0,0,0,1280);g.addColorStop(0,'#101640');g.addColorStop(1,'#34408a');c.fillStyle=g;c.fillRect(-10,-10,740,1300);const h=c.createRadialGradient(520,360,20,520,360,620);h.addColorStop(0,'rgba(255,206,120,.42)');h.addColorStop(1,'rgba(255,206,120,0)');c.fillStyle=h;c.fillRect(-10,-10,740,1300)};
// mao grande tremendo, vista de perto
const maoG=(t,manga,pele,velha)=>{maoF(t);const a=9,x=360+sn(t*58)*a,y=610+Math.cos(t*49)*a*.7;c.save();c.translate(x,y);c.rotate(.06*sn(t*51));linha(new Path2D('M150 -720 Q130 -330 14 -120'),252);linha(new Path2D('M150 -720 Q130 -330 14 -120'),238,manga);linha(new Path2D('M196 -700 Q176 -330 62 -110'),70,'rgba(60,20,90,.15)');const P=new Path2D('M-96 -140 Q0 -100 104 -120');linha(P,74);linha(P,60,velha?'#ffffff':'#d99420');
 const D=[[-74,40,-104,170],[-28,62,-42,216],[24,62,24,212],[72,44,82,172]];linha(new Path2D('M92 -30 Q150 30 138 110'),66);linha(new Path2D('M92 -30 Q150 30 138 110'),50,pele);
 for(const o of[1,0])for(const[i,[ax,ay,bx_,by]]of D.entries()){const j=sn(t*47+i*1.7)*7,p=new Path2D(`M${ax} ${ay} Q${(ax+bx_)/2+j*.4} ${(ay+by)/2} ${bx_+j} ${by}`);linha(p,o?72:56,o?NV:pele)}forma(new Path2D('M-104 -62 Q-120 40 -78 82 Q0 118 82 80 Q120 30 104 -56 Q0 -92 -104 -62 Z'),pele,16,{ol:7});for(const[ax,ay,bx_,by]of D){linha(new Path2D(`M${ax} ${ay-6} L${lerp(ax,bx_,.35)} ${lerp(ay,by,.35)}`),46,pele)}
 for(const[ax,ay,bx_,by]of D){c.fillStyle='rgba(255,110,130,.4)';c.beginPath();c.arc(bx_+sn(t*47)*4,by,25,0,7);c.fill()}if(velha)for(const[a,b]of[[-44,-20],[8,-6],[50,-26]])linha(new Path2D(`M${a} ${b} q10 14 2 34`),5,'rgba(120,60,50,.4)');c.restore();
 for(const s of[-1,1])for(let i=0;i<3;i++)linha(new Path2D(`M${360+s*(196+i*30)} ${560+i*12} q${s*16} 38 0 76 q${s*-16} 38 0 76`),9,`rgba(205,226,255,${.75-.2*i})`)};
