import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1280,H=720,OL=4.6,NV='#1c1440';
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.append(cv);let c=cv.getContext('2d');
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,W/H,.1,200);
const M=(col,o={})=>new THREE.MeshStandardMaterial({color:col,roughness:.85,...o});
const add=(g,m,x,y,z,p=S)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box=(w,h,d,m,x,y,z,p)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
// luz
const hemi=new THREE.HemisphereLight(0xbfd2ff,0x8a6a5a,1.5);S.add(hemi);
const sun=new THREE.DirectionalLight(0xffd09a,3.4);sun.position.set(-9,13,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:50});sun.shadow.bias=-.0006;S.add(sun);hemi.layers.enableAll();sun.layers.enableAll();
S.fog=new THREE.Fog(0xf6c9a0,16,75);
// rua
const chao=box(200,.2,200,M(0x5d5866),0,-.1,-60);chao.castShadow=false;
for(let z=6;z>-60;z-=4.2)box(.16,.01,1.9,M(0xf3dfb4),0,.006,z).castShadow=false;
for(const s of[-1,1]){box(4,.22,90,M(0xb8a59b),s*8.2,.1,-35);box(.25,.26,90,M(0xd8c8ba),s*6.15,.12,-35)}
const cores=[0xc9745a,0xd9a066,0x8f9fb8,0xb5667a,0xcdb08c,0x7f9a8c,0xc58a6a];
const vid=[M(0xffd98f,{emissive:0xffb84d,emissiveIntensity:.75}),M(0x56698c,{roughness:.25,metalness:.2})],bat=M(0xf3e6d3);
for(const s of[-1,1])for(let i=0;i<8;i++){const w=8,h=9+rnd()*7,z=2-i*8.4,x=s*(10.2+3),m=M(cores[(i*2+(s>0?3:0))%7]);box(6,h,w,m,x,h/2,z);box(6.5,.4,w+.3,bat,x,h,z);box(6.3,.25,w+.1,bat,x,3.1,z);
 for(let a=0;a<3;a++)for(let y=4.2;y<h-1.3;y+=2.3){const zz=z-2.5+a*2.5,X=s*10.2;box(.12,1.6,1.25,bat,X,y+.2,zz);box(.16,1.35,1,vid[rnd()<.4?0:1],X-s*.03,y+.2,zz);box(.35,.12,1.45,bat,X-s*.1,y-.65,zz)}
 box(.2,2,3,vid[i%2],s*10.15,1.4,z-1.6);const t=box(1.3,.12,3.4,M(i%2?0x3f7f7a:0xc2483f),s*9.7,2.65,z-1.6);t.rotation.z=s*.25;box(.2,2.2,1.1,M(0x5a3a30),s*10.15,1.2,z+2)}
// fundo da rua e arvores
box(16,17,4,M(0xa9869a),0,8.5,-66);
const arv=(x,z,k)=>{add(new THREE.CylinderGeometry(.12*k,.18*k,2.4*k,8),M(0x6b4635),x,1.2*k,z);for(let i=0;i<7;i++){const g=new THREE.IcosahedronGeometry((.75+rnd()*.4)*k,2);add(g,M([0x6f9a55,0x86ad5a,0x5c8a55][i%3]),x+(rnd()-.5)*1.5*k,(2.7+rnd()*1.2)*k,z+(rnd()-.5)*1.4*k)}};
for(let i=0;i<5;i++){arv(-7.4,-5-i*9,1.15);arv(7.4,-9-i*9,1.15)}
const poste=(x,z)=>{add(new THREE.CylinderGeometry(.06,.09,5,8),M(0x3a3550),x,2.5,z);add(new THREE.SphereGeometry(.24,16,12),M(0xfff0c0,{emissive:0xffd070,emissiveIntensity:1.4}),x,5.1,z)};for(let i=0;i<4;i++){poste(-6.5,-1-i*10);poste(6.5,-5-i*10)}
const carro=(x,z,col)=>{const g=new THREE.Group();add(new RoundedBoxGeometry(1.8,.75,4,4,.22),M(col,{roughness:.35}),0,.68,0,g);add(new RoundedBoxGeometry(1.55,.7,2.1,4,.25),M(0x33405e,{roughness:.2}),0,1.25,-.15,g);for(const a of[-1,1]){for(const b of[-1.2,1.2]){const r=add(new THREE.CylinderGeometry(.36,.36,.25,18),M(0x26222f),a*.82,.36,b,g);r.rotation.z=Math.PI/2}box(.4,.16,.08,M(0xfff3c8,{emissive:0xffe5a0,emissiveIntensity:.6}),a*.6,.78,2,g)}g.position.set(x,0,z);S.add(g)};
carro(-5,-7,0x4f86a8);carro(-5,-13,0xd8a13e);carro(5,-11,0xb4504a);carro(5,-17,0xe5ddd0);carro(-5,-20,0x7a6a9a);
// guarita
const gx=4.5,gz=-1.5;box(2.1,1.05,1.6,M(0xb8604c),gx,.52,gz);box(2.2,.1,1.7,bat,gx,1.1,gz);for(const a of[-1,1])for(const b of[-1,1])box(.1,1.5,.1,bat,gx+a*.98,1.85,gz+b*.73);box(1.9,1.4,.05,M(0x8fc3d0,{transparent:true,opacity:.45,roughness:.1}),gx,1.85,gz+.7);box(1.9,1.4,.05,M(0x6b8ea0),gx,1.85,gz-.7);add(new RoundedBoxGeometry(2.6,.28,2.1,3,.1),M(0x3f7f7a),gx,2.72,gz);
// sombras dos bonecos 2D
const inv=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
const sv=add(new THREE.CapsuleGeometry(.3,1.6,6,12),inv,0,1.15,0),sj=add(new THREE.CapsuleGeometry(.45,.9,6,12),inv,0,.95,0),sb=add(new THREE.BoxGeometry(8,2.2,2),inv,0,4,0);sv.receiveShadow=sj.receiveShadow=sb.receiveShadow=false;
// onibus
const bus=new THREE.Group();S.add(bus);const BL=8.2,BH=2.15,BD=2;
add(new RoundedBoxGeometry(BL,BH,BD,5,.28),M(0xe85d3f,{roughness:.4}),0,BH/2,0,bus);
{const h=add(new RoundedBoxGeometry(BL+.1,BH+.1,BD+.1,5,.32),new THREE.MeshBasicMaterial({color:0x1c1440,side:THREE.BackSide,toneMapped:false}),0,BH/2,0,bus);h.castShadow=h.receiveShadow=false}
box(BL-.5,.2,.05,M(0xfff0d8),0,.62,BD/2+.005,bus);box(BL-.5,.07,.05,M(0xf6b83c),0,.43,BD/2+.005,bus);
const JX=[-3.05,-1.95,-.85,.25,1.35],JW=.95,JH=.86,JY=1.38;for(const x of JX){box(JW+.12,JH+.12,.04,M(0x1c1440),x,JY,BD/2+.005,bus);box(JW,JH,.05,M(0x2f3f63,{roughness:.2}),x,JY,BD/2+.01,bus)}
box(.95,1.72,.05,M(0x1c1440),2.5,.98,BD/2+.005,bus);for(const a of[-.22,.22])box(.38,1.55,.06,M(0x7fb4c8,{roughness:.15}),2.5+a,.98,BD/2+.02,bus);
box(.65,JH,.05,M(0x7fb4c8,{roughness:.15}),3.45,JY,BD/2+.02,bus);
for(const x of[-2.7,1.55]){for(const z of[-.8,.92]){const w=add(new THREE.CylinderGeometry(.46,.46,.34,28),M(0x2a2436),x,.02,z,bus);w.rotation.x=Math.PI/2;const u=add(new THREE.CylinderGeometry(.22,.22,.36,20),M(0xd9d4da,{metalness:.3,roughness:.4}),x,.02,z+.01,bus);u.rotation.x=Math.PI/2}}
box(.08,.24,.4,M(0xfff3c8,{emissive:0xffe08a,emissiveIntensity:1}),BL/2,.5,.6,bus);box(.08,.24,.3,M(0xff5a4a,{emissive:0xff3020,emissiveIntensity:.8}),-BL/2,.5,.7,bus);
bus.traverse(o=>o.layers.set(1));
// ceu
const ceu=()=>{const g=c.createLinearGradient(0,0,0,H*.75);g.addColorStop(0,'#7fa6d6');g.addColorStop(.55,'#f3c6a5');g.addColorStop(1,'#ffdda6');c.fillStyle=g;c.fillRect(0,0,W,H)};
/* ---------- 2D ---------- */
const P=THREE.MathUtils,lerp=P.lerp,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},back=(a,b,x)=>{x=cl((x-a)/(b-a))-1;return 1+2.7*x*x*x+1.7*x*x};
const wob=(t,s)=>Math.sin(t*1.7+s)*.5+Math.sin(t*2.9+s*2.3)*.3+Math.sin(t*4.7+s*.7)*.2;
const forma=(p,f,k=8,o={})=>{c.lineJoin=c.lineCap='round';c.strokeStyle=NV;c.lineWidth=(o.ol||OL)*2;c.stroke(p);c.fillStyle=f;c.fill(p);if(k){c.save();c.clip(p);const cr=(dx,dy,col)=>{const q=new Path2D();q.rect(-900,-900,1800,1800);q.addPath(p,new DOMMatrix([1,0,0,1,dx,dy]));c.fillStyle=col;c.fill(q,'evenodd')};cr(-k,-k*.8,'rgba(60,20,90,.2)');cr(k*.38,k*.38,'rgba(255,236,190,.38)');c.restore()}};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
const linha=(p,w,col=NV)=>{c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.stroke(p)};
const membro=(a,m,b,w,f)=>{const p=new Path2D();p.moveTo(...a);p.quadraticCurveTo(...m,...b);linha(p,w+OL*2);linha(p,w,f);c.save();c.translate(w*.24,w*.12);linha(p,w*.42,'rgba(60,20,90,.16)');c.restore()};
const mao=(x,y,r,rot,f,aberta)=>{c.save();c.translate(x,y);c.rotate(rot);const D=aberta?[[-.95,-.75,.36],[-.35,-1.25,.36],[.35,-1.25,.36],[1,-.65,.36]]:[[.9,-.1,.4]];for(const o of[1,0])for(const[dx,dy,w]of D){const p=new Path2D();p.moveTo(dx*r*.3,dy*r*.3);p.lineTo(dx*r*1.15,dy*r*1.15);o?linha(p,w*r*1.8+OL*2):linha(p,w*r*1.8,f)}forma(el(0,0,r,r*.92),f,r*.28);if(aberta)for(const[dx,dy,w]of D){const p=new Path2D();p.moveTo(dx*r*.4,dy*r*.4);p.lineTo(dx*r*1.1,dy*r*1.1);linha(p,w*r*1.6,f)}c.restore()};
// f: lid 0..1, gx, gy, bh[E,D], ba[E,D], o, w, k, pup
const olho=(x,y,rx,ry,f,lid,pele,lado)=>{const p=el(x,y,rx,ry);if(lid>.93){const q=new Path2D();q.moveTo(x-rx,y+2);q.quadraticCurveTo(x,y+ry*.55,x+rx,y+2);linha(q,4.6);return}c.fillStyle='#fff';c.fill(p);c.save();c.clip(p);const px=x+f.gx*rx*.42,py=y+f.gy*ry*.42,g=c.createLinearGradient(0,py-ry*.7,0,py+ry*.7);g.addColorStop(0,'#160d38');g.addColorStop(1,'#5b3a93');c.fillStyle=g;const u=f.pup||1;c.beginPath();c.ellipse(px,py,rx*.62*u,ry*.68*u,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(px-rx*.2*u,py-ry*.24*u,rx*.2*u,0,7);c.arc(px+rx*.24*u,py+ry*.26*u,rx*.09*u,0,7);c.fill();const ly=y-ry+lid*ry*2;c.fillStyle=pele;c.fillRect(x-rx-2,y-ry-3,rx*2+4,ly-(y-ry)+3);if(lid>.02){const q=new Path2D();q.moveTo(x-rx-2,ly+lado*1.5);q.quadraticCurveTo(x,ly+3,x+rx+2,ly-lado*1.5);linha(q,5)}c.restore();linha(p,3.4)};
const sobr=(x,y,w,ang,arc,esp,col)=>{c.save();c.translate(x,y);c.rotate(ang);const p=new Path2D();p.moveTo(-w,2);p.quadraticCurveTo(0,-arc,w,2);linha(p,esp,col);c.restore()};
const boca=(x,y,f)=>{const w=f.w,o=f.o;if(o<.09){const p=new Path2D();p.moveTo(x-w,y-f.k*.4);p.quadraticCurveTo(x,y+f.k,x+w,y-f.k*.4);linha(p,4.4);return}const h=o*26,p=new Path2D();p.moveTo(x-w,y);p.bezierCurveTo(x-w*.7,y-h*.55,x+w*.7,y-h*.55,x+w,y);p.bezierCurveTo(x+w*.95,y+h*1.15,x-w*.95,y+h*1.15,x-w,y);linha(p,7);c.fillStyle='#5a1433';c.fill(p);c.save();c.clip(p);c.fillStyle='#ef6f7e';c.beginPath();c.ellipse(x,y+h*.85,w*.7,h*.45,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(x-w,y-h*.6,w*2,h*.38);c.restore()};
function voce(t,o){const f=o.f,B='#f0b02e',Bs='#d99420',PL='#eab58c',br=Math.sin(t*2.3)*1.6,lx=o.lean||0;
 // pernas
 for(const s of[-1,1]){membro([s*13+lx*.3,-72],[s*17,-40],[s*17,-10],21,'#3a4a86');c.save();c.translate(s*17,0);c.scale(s,1);forma(new Path2D('M-12 0 L-12 -13 Q3 -21 15 -10 Q23 -4 19 0 Z'),'#fbf6ee',4);c.restore()}
 c.save();c.translate(lx,br*.4);
 // braco livre atras
 const hf=o.maoL,bl=()=>{membro([-31,-132],hf.m,hf.p,24,hf.fr?B:Bs);mao(hf.p[0],hf.p[1],11.5,hf.r||0,PL,hf.ab)};if(!hf.fr)bl();
 // capuz atras
 forma(el(0,-146+br,37,18),Bs,5);
 // tronco
 const T=new Path2D();T.moveTo(-26,-150+br);T.bezierCurveTo(-46,-144,-43,-104,-41,-70);T.quadraticCurveTo(0,-60,41,-70);T.bezierCurveTo(43,-104,46,-144,26,-150+br);T.closePath();forma(T,B,9);
 {const q=new Path2D();q.moveTo(-24,-73);q.lineTo(-17,-97);q.lineTo(17,-97);q.lineTo(24,-73);linha(q,3.4);const h=new Path2D();h.moveTo(-40,-80);h.quadraticCurveTo(0,-70,40,-80);linha(h,3)}
 for(const s of[-1,1]){const sw=wob(t,s)*3,q=new Path2D();q.moveTo(s*9,-141);q.quadraticCurveTo(s*10+sw*.4,-128,s*9+sw,-116);linha(q,6.5);linha(q,3,'#fff7e6')}
 // cabeca
 const HX=(f.dx||0),HY=-198+br*1.3+(f.dy||0);c.save();c.translate(HX,HY);c.rotate(f.tilt||0);const tr=f.turn||0;
 for(const s of[-1,1])forma(el(s*49-tr*7,6,9,12),PL,3);
 const C=new Path2D();C.moveTo(0,-52);C.bezierCurveTo(36,-52,53,-26,51,4);C.bezierCurveTo(49,36,26,51,0,51);C.bezierCurveTo(-26,51,-49,36,-51,4);C.bezierCurveTo(-53,-26,-36,-52,0,-52);forma(C,PL,9);
 // cabelo
 const pt=[[-53,2],[-62,-20],[-49,-22],[-64,-47],[-41,-45],[-43,-74],[-20,-58],[-8,-86],[6,-60],[28,-80],[30,-54],[53,-59],[47,-34],[62,-26],[52,2]],K=new Path2D();pt.forEach((q,i)=>{const s=i%2?wob(t*1.3,i)*2.6-(o.vb||0)*i%3:0,x=q[0]+s,y=q[1]+s*.4+(i%2?(o.vb||0):0);i?K.lineTo(x,y):K.moveTo(x,y)});
 K.lineTo(45,-16);K.lineTo(36+tr*4,-36);K.lineTo(26+tr*5,-29);K.lineTo(12+tr*6,-42);K.lineTo(-3+tr*6,-31);K.lineTo(-18+tr*6,-42);K.lineTo(-30+tr*4,-29);K.lineTo(-43,-22);K.closePath();forma(K,'#2b2350',6);
 const X=tr*12,Y=12+(f.up||0);const L='#e2a67d';
 olho(-20+X,Y,14.5,15.5,f,f.lidL??f.lid,L,-1);olho(20+X,Y,14.5,15.5,f,f.lidR??f.lid,L,1);
 sobr(-21+X,Y-20-f.bh[0]*.8,14,f.ba[0],5,7,NV);sobr(21+X,Y-20-f.bh[1]*.8,14,f.ba[1],5+f.bh[1]*.4,7,NV);
 {const n=new Path2D();n.moveTo(X*1.25-2,Y+9);n.quadraticCurveTo(X*1.25+6,Y+15,X*1.25-2,Y+17);linha(n,3.2)}
 c.fillStyle='rgba(230,90,90,.22)';for(const s of[-1,1]){c.beginPath();c.ellipse(s*34+X*.7,Y+20,8,5,0,0,7);c.fill()}
 boca(X*1.1,Y+26,f);c.restore();
 if(hf.fr)bl();
 // braco que segura
 const h=o.maoR;membro([30,-134],h.m,h.p,25,B);{const q=new Path2D(),a=Math.atan2(h.p[1]-h.m[1],h.p[0]-h.m[0]);c.save();c.translate(...h.p);c.rotate(a+Math.PI/2);c.beginPath();forma(new Path2D('M-15 2 h30 v10 h-30 z'),Bs,3);c.restore()}
 if(h.bus){c.save();c.translate(h.p[0],h.p[1]-6);const palm=new Path2D();palm.moveTo(-9,10);palm.bezierCurveTo(-14,2,-32,-2,-34,-9);palm.quadraticCurveTo(-30,-14,-18,-12);palm.lineTo(24,-12);palm.quadraticCurveTo(36,-12,33,-6);palm.bezierCurveTo(26,0,14,2,9,10);palm.closePath();forma(palm,PL,3);for(const x of[-6,6,17]){const q=new Path2D();q.moveTo(x,-10);q.lineTo(x-1,-3);linha(q,2.6)}c.restore()}else mao(h.p[0],h.p[1]-8,12,h.r||0,PL,h.ab);
 c.restore()}
function jorge(t,o){const f=o.f,PL='#c98a63',CZ='#cfcad6',U='#8fc6e6',br=Math.sin(t*9)*1.5;
 for(const s of[-1,1]){membro([s*20,-52],[s*22,-30],[s*22,-9],25,'#33396b');c.save();c.translate(s*22,0);c.scale(s,1);forma(new Path2D('M-14 0 Q-14 -17 4 -17 Q22 -12 19 0 Z'),'#5a3d3a',4);c.restore()}
 c.save();c.translate(o.lean||0,br*.3);
 const T=new Path2D();T.moveTo(-26,-128);T.bezierCurveTo(-52,-122,-70,-78,-54,-48);T.quadraticCurveTo(0,-32,54,-48);T.bezierCurveTo(70,-78,52,-122,26,-128);T.closePath();forma(T,U,11);
 {const q=new Path2D();q.moveTo(-57,-56);q.quadraticCurveTo(0,-38,57,-56);linha(q,13);linha(q,7,'#6b4030');forma(new Path2D('M-8 -53 h16 v11 h-16 z'),'#f3c14a',2,{ol:2.5})}
 forma(new Path2D('M-6 -126 L6 -126 L10 -78 L0 -66 L-10 -78 Z'),'#33396b',3,{ol:3});forma(new Path2D('M24 -104 h20 v18 l-10 7 l-10 -7 z'),'#f3c14a',3,{ol:3});
 c.save();c.translate(f.dx||0,-168+br+(f.dy||0));c.rotate(f.tilt||0);const X=(f.turn||0)*12;
 for(const s of[-1,1]){forma(el(s*47,8,9,12),PL,3);const q=new Path2D();q.moveTo(s*40,-22);q.quadraticCurveTo(s*62,-26,s*57,-10);q.quadraticCurveTo(s*64,0,s*52,8);q.lineTo(s*42,4);q.closePath();forma(q,CZ,4)}
 const C=new Path2D();C.moveTo(0,-48);C.bezierCurveTo(34,-48,48,-24,48,6);C.bezierCurveTo(50,40+f.o*9,26,48+f.o*14,0,48+f.o*14);C.bezierCurveTo(-26,48+f.o*14,-50,40+f.o*9,-48,6);C.bezierCurveTo(-48,-24,-34,-48,0,-48);forma(C,PL,9);
 c.save();c.globalAlpha=.55;c.fillStyle='#fff';c.beginPath();c.ellipse(-18,-34,11,5,-.45,0,7);c.fill();c.restore();
 for(let i=0;i<3;i++){const q=new Path2D(),a=(i-1)*7;q.moveTo(a,-47);q.quadraticCurveTo(a+4,-60,a+9+wob(t*3,i)*4,-62-i);linha(q,3)}
 olho(-17+X,-6,14,17,f,f.lid,'#b87a55',-1);olho(17+X,-6,14,17,f,f.lid,'#b87a55',1);
 sobr(-19+X,-29-f.bh[0]*.5,13,f.ba[0],6,7.5,'#8d879c');sobr(19+X,-29-f.bh[1]*.5,13,f.ba[1],6,7.5,'#8d879c');
 boca(X,27,f);forma(el(X*1.3,11,10,8),'#d99a74',3,{ol:3});
 const m=f.o*3,G=new Path2D();G.moveTo(X,17-m);G.bezierCurveTo(X+18,10-m,X+32,20-m,X+36,30-m*2);G.quadraticCurveTo(X+18,31-m,X,25-m);G.quadraticCurveTo(X-18,31-m,X-36,30-m*2);G.bezierCurveTo(X-32,20-m,X-18,10-m,X,17-m);forma(G,CZ,4,{ol:3.6});c.restore();
 for(const s of[-1,1]){const h=s<0?o.L:o.R;membro([s*42,-112],h.m,h.p,25,U);mao(h.p[0],h.p[1],14,h.r,PL,true)}
 c.restore()}
const gota=(x,y,r,a)=>{c.save();c.translate(x,y);c.rotate(a);forma(new Path2D(`M0 ${-r*1.7} C ${r*.5} ${-r*.6} ${r} ${-r*.2} ${r} ${r*.25} A ${r} ${r} 0 0 1 ${-r} ${r*.25} C ${-r} ${-r*.2} ${-r*.5} ${-r*.6} 0 ${-r*1.7} Z`),'#9fe0f7',r*.3,{ol:2.4});c.restore()};
const scr=v=>{const q=v.clone().project(cam);return[(q.x+1)*W/2,(1-q.y)*H/2]};
const esc=p=>{const a=scr(p),b=scr(p.clone().add(new THREE.Vector3(0,1,0)));return Math.hypot(a[0]-b[0],a[1]-b[1])/100};
function boneco(fn,pos,t,o){const[x,y]=scr(pos),k=esc(pos);c.save();c.translate(x,y);c.scale(k,k);fn(t,o);c.restore()}
// passageiros
function rosto(tp,t,A){const pisca=(t*.7+tp*.37)%1.9<.1?1:0;const f={gx:.1,gy:.5,lid:Math.max(pisca,.15),pup:1};
 if(tp===0){f.lid=Math.max(pisca,.42);f.gy=.55;const o=el(0,-41,15,13);forma(o,'#e8e4ee',4);membro([-34,48],[-24,34],[0,40],15,'#a24b7d');forma(el(0,56,34,28),'#a24b7d',6);forma(el(0,0,31,33),'#f0c4a4',6);const h=new Path2D('M-33 2 C-38 -40 38 -40 33 2 C22 -18 -22 -18 -33 2 Z');forma(h,'#e8e4ee',5);olho(-11,4,8.5,9,f,f.lid,'#dba988',-1);olho(11,4,8.5,9,f,f.lid,'#dba988',1);const g=new Path2D();g.arc(-11,4,12,0,7);g.moveTo(23,4);g.arc(11,4,12,0,7);linha(g,2.6,'#7a3a5e');const y=A*-2;sobr(-12,-13+y,9,.38,3,5,'#9a93aa');sobr(12,-13+y,9,-.38,3,5,'#9a93aa');const b=new Path2D('M-8 22 Q0 16 8 22');linha(b,3.6);membro([-30,52],[0,40],[26,50],14,'#a24b7d');membro([30,56],[0,48],[-24,58],14,'#b85a8e')}
 if(tp===1){const w=Math.sin(t*13)*.4;forma(el(0,52,27,26),'#4fa87a',6);membro([22,48],[42,30],[34+w*10,2],12,'#4fa87a');mao(34+w*14,-6,8.5,w,'#a86b48',true);forma(el(0,8,29,28),'#a86b48',6);forma(new Path2D('M-31 8 C-38 -34 38 -34 31 8 C24 -8 10 -14 0 -8 C-10 -14 -24 -8 -31 8 Z'),'#3a2338',5);f.lid=pisca;olho(-10,11,8,9.5,f,f.lid,'#935a3b',-1);olho(12,11,8,9.5,f,f.lid,'#935a3b',1);boca(1,24,{w:9,o:.42,k:3})}
 if(tp===4)return;
 if(tp===3){const b=Math.sin(t*1.9);c.save();c.translate(6,6+b*2);c.rotate(.2+b*.03);forma(el(0,14,38,44),'#c2583f',6);forma(el(0,58,34,26),'#7a5bb0',6);forma(el(0,4,28,31),'#e9b48a',6);forma(new Path2D('M-31 6 C-36 -42 36 -42 31 6 C20 -18 0 -20 -31 6 Z'),'#c2583f',5);for(const s of[-1,1]){const q=new Path2D();q.moveTo(s*11-7,6);q.quadraticCurveTo(s*11,12,s*11+7,6);linha(q,3.6)}const o=3+b*1.5;forma(el(0,20,o,o+1),'#5a1433',0,{ol:2});const p=new Path2D();p.arc(0,2,35,3.4,6.02);linha(p,9);linha(p,4,'#f3c14a');for(const s of[-1,1])forma(el(s*33,6,7,11),'#f3c14a',3);c.restore()}
 if(tp===2){const q=wob(t*5,2)*2;forma(el(0,56,36,28),'#4a5890',6);forma(new Path2D('M-5 32 h10 l3 30 h-16 z'),'#e85d3f',2,{ol:2.6});forma(el(0,q*.4,29,34),'#f6d2ae',6);forma(new Path2D('M-31 -4 C-34 -42 26 -46 31 -6 C18 -14 4 -26 -12 -22 C-22 -20 -28 -14 -31 -4 Z'),'#a8562f',5);f.lid=0;f.pup=.55;olho(-10,3,9,11,f,0,'#e2b690',-1);olho(12,3,9,11,f,0,'#e2b690',1);sobr(-11,-16,8,-.3,3,4.6,NV);sobr(13,-16,8,.3,3,4.6,NV);boca(1,21,{w:9,o:.28+.1*Math.sin(t*22),k:0});for(const s of[-1,1])mao(s*33,34+q,9,0,'#f6d2ae',true)}}
function passageiros(t,A){[[0,2],[1,0],[2,1],[3,4],[4,3]].forEach(([j,tp])=>{const x=JX[j],q=(dx,dy)=>scr(bus.localToWorld(new THREE.Vector3(x+dx*JW/2,JY+dy*JH/2,BD/2+.04)));const v=[q(-1,-1),q(-1,1),q(1,1),q(1,-1)];const p=new Path2D();v.forEach((a,i)=>i?p.lineTo(...a):p.moveTo(...a));p.closePath();c.save();c.clip(p);const m=q(0,-.12),k=Math.hypot(v[0][0]-v[3][0],v[0][1]-v[3][1])/112;const g=c.createLinearGradient(0,v[1][1],0,v[0][1]);g.addColorStop(0,'#ffe2a3');g.addColorStop(1,'#d99a63');c.fillStyle=g;c.fillRect(v[1][0]-9,v[1][1]-9,900*k,900*k);c.save();c.translate(...m);c.rotate(-bus.rotation.z);c.scale(k,k);rosto(tp,t+j,A);c.restore();c.globalAlpha=.2;c.fillStyle='#fff';c.beginPath();c.moveTo(v[1][0]+k*12,v[1][1]);c.lineTo(v[1][0]+k*38,v[1][1]);c.lineTo(v[0][0]+k*8,v[0][1]);c.lineTo(v[0][0]-k*18,v[0][1]);c.fill();c.restore()})}
/* ---------- direcao ---------- */
const D=window.__T,CT=D.cuts,env=(n,t)=>{const e=D.env[n],x=t*25,i=Math.floor(x);return lerp(e[i]||0,e[i+1]||0,x-i)};
const pisc=(t,...q)=>{let v=0;for(const a of q){const d=t-a;if(d>0&&d<.2)v=Math.max(v,d<.07?d/.07:d<.11?1:1-(d-.11)/.09)}return v};
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),PV=V3(-.9,0,0),PJ=V3(3,0,.3);
window.quadro=function(T0){const t=T0;let s=0;while(s<4&&t>=CT[s+1])s++;const u=t-CT[s],d=CT[s+1]-CT[s],q=u/d;
 // onibus: peso, quicada, balanco
 const hx=s===1||s===3?.9:.74;let by=3.06+Math.sin(t*2.3)*.035,rz=Math.sin(t*1.55)*.022,qk=0;
 if(s===0){const a=u-1.75;if(a>0&&a<1.1){qk=Math.abs(Math.sin(a*Math.PI/.55))*(a<.55?.34:.12);by+=qk;rz+=Math.sin(a*6)*.03}}
 if(s===2)rz+=Math.sin(t*5)*.012;if(s===4){rz+=Math.sin(u*3.2)*.02}
 bus.position.set(PV.x+hx,by,-.35);bus.rotation.set(0,s===4?0:-.09,rz);bus.updateMatrixWorld(true);
 sb.position.set(bus.position.x,by+1.1,-.35);sb.rotation.z=rz;sv.position.set(PV.x,1.15,0);sj.position.set(PJ.x,.95,.3);sj.visible=true;
 // camera
 let blur=0,shx=0,shy=0;const at=V3(0,0,0);
 const E=ss(0,1,q);
 if(s===0){cam.fov=34;cam.position.set(lerp(.9,.35,E),lerp(1.5,1.75,E),lerp(14.2,12.4,E));at.set(lerp(.7,.35,E),2.5,0);blur=1.6}
 if(s===1){cam.fov=26;const z=lerp(5.2,4.5,q);cam.position.set(PV.x+.25,1.85,z);at.set(PV.x+.12,1.98,0);blur=5}
 if(s===2){cam.fov=30;const z=lerp(5.9,5.1,back(0,.45,u));cam.position.set(PJ.x-.35,1.5,z);at.set(PJ.x-.05,1.42,0);blur=4;const e=env('jorge',t);shx=Math.sin(t*61)*e*5;shy=Math.cos(t*73)*e*4}
 if(s===3){cam.fov=26;cam.position.set(PV.x+.1,1.9,lerp(3.95,3.75,q));at.set(PV.x+.05,1.98,0);blur=6}
 if(s===4){cam.fov=34;cam.position.set(lerp(-.95,-.85,E),2.7,lerp(8.1,7.6,E));at.set(-.85,3.22,0);blur=3.2}
 cam.updateProjectionMatrix();cam.lookAt(at);cam.updateMatrixWorld(true);
 // fundo
 c.setTransform(1,0,0,1,0,0);c.filter='none';ceu();cam.layers.set(0);R.setClearColor(0,0);R.render(S,cam);c.filter=blur?`blur(${blur}px)`:'none';c.drawImage(R.domElement,-14+shx,-8+shy,W+28,H+16);c.filter='none';
 {const g=c.createRadialGradient(W*.5,H*.42,20,W*.5,H*.42,W*.55);g.addColorStop(0,'rgba(255,214,150,.32)');g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 c.save();c.translate(shx,shy);
 const eb=S.fog;S.fog=null;cam.layers.set(1);R.render(S,cam);S.fog=eb;c.drawImage(R.domElement,0,0);
 if(s===0||s===4||s===2)passageiros(t,s===4?ss(.2,.5,u):0);
 // sombra de contato
 for(const[p,w]of[[PV,.52],[PJ,.66]]){const[x,y]=scr(p),k=esc(p)*100;c.fillStyle='rgba(30,15,50,.32)';c.beginPath();c.ellipse(x,y,w*k,w*k*.14,0,0,7);c.fill()}
 // voce
 const hy=-(by*100)+4+ (-0),hs=[hx*100+Math.sin(rz)*0,hy+0];
 const f={gx:0,gy:.1,lid:.5,bh:[0,0],ba:[.05,-.05],o:0,w:11,k:-2,tilt:Math.sin(t*1.1)*.02,turn:.15};
 const o={f,maoR:{p:[hs[0],hs[1]+8],m:[hx*100+26,-170],bus:true},maoL:{p:[-47,-66],m:[-62,-100],r:.2},lean:0,vb:0};
 f.dy=qk*-14;o.vb=qk*-12;
 if(s===0){f.lid=Math.max(.5,pisc(t,.75,2.9));f.gx=-.2;const a=ss(1.45,1.7,u)*(1-ss(2.95,3.2,u));f.gx=lerp(f.gx,.75,a);f.gy=lerp(f.gy,-.5,a);f.bh=[0,a*7];f.tilt+=a*.05;o.lean=Math.sin(t*2.3)*1}
 if(s===1){ // bocejo
  const a=ss(.25,.7,u)*(1-ss(1.35,1.75,u));f.lid=lerp(.5,1,ss(.3,.55,u)*(1-ss(1.45,1.8,u)));f.lid=Math.max(f.lid,pisc(u,1.95));f.o=a*1.05+(a>.2?Math.sin(t*20)*.02:0);f.w=lerp(11,13,a);f.bh=[a*9,a*9];f.ba=[-.2*a,.2*a];f.dy=-a*6;f.tilt=-a*.07;f.up=-a*5;
  const b=ss(.3,.7,u)*(1-ss(1.35,1.7,u));const z=Math.sin(u*24)*b;o.maoL={p:[lerp(-47,-60,b)+z*3,lerp(-66,-226,b)+z*5],m:[lerp(-62,-118,b),lerp(-100,-140,b)],r:lerp(.2,.7,b),ab:b>.4,fr:b>.4};o.vb=z*2}
 if(s===3){ // para, olha pra cima devagar
  const a=ss(.38,.62,u);f.gx=lerp(-.1,.55,a);f.gy=lerp(.1,-.95,a);f.lid=lerp(.5,.24,a);f.lid=Math.max(f.lid,pisc(u,.16));f.bh=[0,back(.55,.78,u)*11];f.ba=[.05,-.16*a];f.tilt=a*.06;f.k=-4;f.turn=lerp(-.35,.3,a);f.up=-a*2}
 if(s===4){const e=env('voce',t);f.o=e*.85;f.w=10+e*2;f.gx=.35;f.gy=-.9;f.lid=Math.max(.3,pisc(u,.3,1.9));f.bh=[5,8];f.ba=[-.18,.18];f.k=u>1.6?5:1;f.tilt=.05+Math.sin(u*3)*.02;const b=back(.75,1.05,u),w=Math.sin(u*14)*b;o.maoL={p:[lerp(-47,-84,b)+w*5,lerp(-66,-196,b)],m:[lerp(-62,-92,b),lerp(-100,-118,b)],r:w*.3,ab:b>.3}}
 boneco(voce,PV,t,o);
 // jorge
 if(s===0||s===2){const e=env('jorge',t),g={gx:-.55,gy:-.55,pup:.62,lid:0,bh:[6,6],ba:[-.35,.35],o:.12,w:13,k:-4,turn:-.45,tilt:0};const a=t*(s===2?13:9),j={f:g,lean:0};let up=1;
  if(s===0)up=back(2.3,2.7,u);else{g.o=.1+e*1.15;g.w=13+e*5;g.dy=-e*5;g.tilt=Math.sin(t*9)*.05;j.lean=Math.sin(t*6)*3;g.bh=[7+e*5,7+e*5]}
  if(s===0&&up<.5){g.pup=.9;g.bh=[0,0];g.ba=[0,0]}
  const Hh=(sg,ph)=>({p:[sg*lerp(58,82,up)+Math.sin(a+ph)*8*up,lerp(-60,-186,up)+Math.cos(a+ph)*9*up],m:[sg*lerp(76,92,up),lerp(-90,-122,up)],r:sg*.25+Math.sin(a+ph)*.3*up});j.L=Hh(-1,0);j.R=Hh(1,1.9);
  boneco(jorge,PJ,t,j);
  if(s===2){const[x,y]=scr(PJ),k=esc(PJ);c.save();c.translate(x,y);c.scale(k,k);for(let i=0;i<6;i++){const l=(t*1.7+i/6)%1,sg=i%2?1:-1;gota(sg*(58+l*52),-195-l*46+l*l*85+i*5,5.5*(1-l*.5),sg*(.9+l))}c.restore()}}
 c.restore();
 // cor e vinheta
 {const g=c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.68);g.addColorStop(0,'rgba(40,10,60,0)');g.addColorStop(1,'rgba(40,10,60,.42)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 // rotulo
 if(s===0){const k=back(.3,.6,u);if(u>.3){c.save();c.translate(122,60);c.scale(k*.88,k*.88);c.beginPath();c.roundRect(-92,-36,184,72,36);c.fillStyle='#fff';c.strokeStyle=NV;c.lineWidth=7;c.stroke();c.fill();c.fillStyle=NV;c.font='800 38px Poppins,Montserrat,Inter,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('Dia 10',0,3);c.restore()}}
 return cv.toDataURL('image/jpeg',.94)};
window.pronto=1;
