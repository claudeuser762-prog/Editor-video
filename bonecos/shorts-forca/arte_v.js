// capas verticais dos shorts, em coordenadas 720x1280
const LW=720,LH_=1280;
const raiosV=(x,y,a,b,n=18)=>{const g=c.createRadialGradient(x,y,10,x,y,1050);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,LW,LH_);c.save();c.translate(x,y);c.globalAlpha=.13;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(130,-1700);c.lineTo(-130,-1700);c.fill()}c.restore()};
const estrV=n=>{let q=11;const rr=()=>{q=(q*16807)%2147483647;return q/2147483647};c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.35+rr()*.65;c.beginPath();c.arc(rr()*LW,rr()*LH_,1+rr()*2.2,0,7);c.fill()}c.globalAlpha=1};
const luz=(x,y,r,cor='255,205,90',a=.9)=>{const g=c.createRadialGradient(x,y,r*.2,x,y,r);g.addColorStop(0,`rgba(${cor},${a})`);g.addColorStop(1,`rgba(${cor},0)`);c.fillStyle=g;c.fillRect(0,0,LW,LH_)};
const mostraV=(n,x,y,r,cy,R0,rot)=>{for(const k in SET)SET[k].visible=false;for(const k in OBJ)OBJ[k].visible=k===n;sombra.forEach(m=>m.visible=false);sun.color.set(0xfff2dc);sun.intensity=3.4;sun.position.set(-8,10,12);hemi.color.set(0xd8d8ff);hemi.groundColor.set(0x906080);hemi.intensity=1.7;S.fog=null;R.setClearColor(0,0);
 const z=R0/r*360/Math.tan(15*PI/180),e=R0/r;cam.fov=30;cam.position.set(-(x-W/2)*e,cy+(y-H/2)*e,z);cam.rotation.set(0,0,0);cam.setViewOffset(W,H,0,0,LW,LH_);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);const o=OBJ[n];o.position.set(0,0,0);o.rotation.set(...rot);cam.layers.set(1);R.render(S,cam);cam.layers.enableAll&&cam.layers.enableAll();c.drawImage(R.domElement,0,0,LW,LH_)};
const bon=(w,x,y,k,o={},t=1)=>{TT=t;TP.env[w]=[];const g=G(w,0,o);g.o.f.lid=(o.f||{}).lid??g.o.f.lid;c.save();c.translate(x,y);c.scale(k,k);g.fn(t,g.o);c.restore()};
const fraseV=(y,rot,ls)=>{c.save();c.translate(360,y);c.rotate(rot);for(const p of[0,1,2]){let Y=0;for(const[s,k0,cor]of ls){let k=k0;c.font=`900 ${k}px Poppins,Montserrat,Inter,Arial`;const w=c.measureText(s).width;if(w>610)k*=610/w;if(p==2)txt(s,0,Y,k,cor);else if(p)txt(s,0,Y,k,NV,'center',k*.17);else txt(s,0,Y+8,k,NV,'center',k*.27);Y+=k*1.02}}c.restore()};
const tr={bh:[8,8],ba:[-.3,.3]};
const CAPAV={
s1(){raiosV(360,420,'#ffd45c','#ef7f22',20);luz(360,330,520,'255,244,190',.8);mostraV('bus',352,300,276,1.1,3.55,[0,-.16,-.04]);
 bon('voce',290,1140,2.38,{D:{p:[104,-312],m:[116,-180],palma:1,fr:1},E:cint(-1),f:{lid:.46,gx:.2,bh:[0,10],ba:[.1,-.16],k:4,w:14}});
 fraseV(955,-.04,[['DAY 10',182,'#ffc62e'],['ONE HAND',112,'#fff']])},
s2(){raiosV(360,520,'#5a48c8','#0d0833');estrV(120);luz(360,560,520,'150,130,255',.5);
 bon('voce',245,960,2.15,{E:frt(-1,60,-118,{ab:1}),D:frt(1,58,-120,{ab:1}),f:{lid:.34,gx:.6,gy:.3,...tr,k:-9,w:16,lagr:.8}});
 bon('bia',572,960,1.95,{E:alto(-1,.5),D:alto(1,.5),f:{lid:.05,gx:-.6,gy:-.4,...tr,k:-6,w:14}});
 fraseV(968,-.03,[['NO MORE',150,'#fff'],['HUGS',190,'#ffc62e']])},
s3(){raiosV(360,560,'#3fb489','#0c4a4e',20);luz(360,770,420,'255,236,170',.95);
 bon('voce',360,1330,3.15,{E:frt(-1,19,-72),D:frt(1,19,-72),f:{lid:.02,gx:0,gy:.75,pup:.7,...tr,k:-7,w:18},fim:()=>{suor(5,56,-210,1.1)}},1.2);
 ovoD(360,1052,4.5,.06);fraseV(200,-.03,[["HE CAN'T",128,'#fff'],['HOLD THIS',128,'#ffc62e']])}
};
window.capa=n=>{K=VW/LW;J={x:0,y:0,w:LW,h:LH_};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;CAPAV[n]();return cv.toDataURL('image/png')};
