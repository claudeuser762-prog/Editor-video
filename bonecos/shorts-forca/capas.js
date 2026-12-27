/* ---------- capas verticais 1080x1920 ---------- */
const CW=1080,CH=1920;
const cRaios=(x,y,a,b,n=18)=>{const g=c.createRadialGradient(x,y,20,x,y,1350);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,CW,CH);c.save();c.translate(x,y);c.globalAlpha=.12;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(150,-2400);c.lineTo(-150,-2400);c.fill()}c.restore()};
const luzC=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(0,0,CW,CH)};
const obj3=(n,x,y,r,R0,rot)=>{for(const k in SET)SET[k].visible=false;for(const k in OBJ)OBJ[k].visible=k===n;sun.color.set(0xfff2dc);sun.intensity=3.4;sun.position.set(-8,10,12);hemi.color.set(0xffffff);hemi.groundColor.set(0x705080);hemi.intensity=1.6;S.fog=null;R.setClearColor(0,0);
 const e=R0/r;cam.fov=30;cam.position.set(-(x-W/2)*e,(y-H/2)*e,e*360/Math.tan(15*PI/180));cam.rotation.set(0,0,0);cam.setViewOffset(W,H,0,0,CW,CH);cam.updateMatrixWorld(true);const o=OBJ[n];o.position.set(0,0,0);o.rotation.set(...rot);cam.layers.enableAll();R.render(S,cam);c.drawImage(R.domElement,0,0,CW,CH)};
const bon=(w,x,y,k,o={},t=1)=>{TT=t;TP.env[w]=[];const g=G(w,0,o);c.save();c.translate(x,y);c.scale(k,k);g.fn(t,g.o);c.restore()};
const tit=(L,x,y,r=-.04)=>{c.save();c.translate(x,y);c.rotate(r);for(const p of[0,1,2])for(const[s,dy,k,col]of L){if(p==0)txt(s,0,dy+k*.06,k,NV,'center',k*.3);if(p==1)txt(s,0,dy,k,NV,'center',k*.22);if(p==2)txt(s,0,dy,k,col)}c.restore()};
const AM='#ffc62e';
const CAPA={
c1(){cRaios(540,980,'#35b3ff','#123a9c');luzC(540,900,620,'255,240,170',.9);obj3('bus',540,985,500,4.1,[.05,-.16,.07]);
 bon('voce',450,2090,4,{D:{p:[98,-256],m:[130,-170],palma:1,fr:1},E:cint(-1),f:{lid:.44,gx:.3,gy:-.05,bh:[0,11],ba:[.1,-.16],k:7,w:15,turn:.2,tilt:.04}});
 tit([['2X STRONGER',0,138,'#fff'],['EVERY DAY',165,172,AM]],540,370)},
c2(){cRaios(540,1000,'#5b57d6','#120a38');luzC(540,1150,700,'255,120,150',.5);
 bon('voce',345,1850,3.85,{lean:-5,E:m_(-1,72,-150,72,-108,{ab:1,fr:1,r:-.5}),D:m_(1,40,-138,74,-92,{ab:1,fr:1,r:.3}),f:{gx:.7,gy:.35,turn:.35,lid:.04,bh:[8,8],ba:[-.38,.38],k:-8,w:15,o:.14,lagr:1,tilt:-.05},fim:()=>suor(4,60,-225,1.1)},1.2);
 bon('bia',815,1850,3.9,{E:m_(-1,72,-160,78,-108,{ab:1,fr:1,r:-.4}),D:m_(1,80,-168,84,-112,{ab:1,fr:1,r:.5}),f:{gx:-.7,gy:-.5,turn:-.35,lid:.03,bh:[6,6],ba:[-.12,.12],k:9,w:15,o:.45,cora:.4}});
 tit([["DON'T",0,220,'#fff'],['HUG HER',200,196,'#ff5a5a']],540,360)},
c3(){cRaios(540,1180,'#3fb39a','#0e3b4a');luzC(540,1250,650,'255,225,120',.75);
 bon('voce',540,2060,5,{E:frt(-1,16,-84,{palma:1}),D:{p:[46,-104],m:[92,-88],fr:1},rosto:manchas('#ffc93c','#ffc93c'),f:{gy:.85,gx:-.05,lid:.05,fixo:1,bh:[8,8],ba:[-.3,.3],k:-7,w:14,o:.1},fim:()=>{ovoD(-14,-116,1.55,-.06);suor(6,58,-220,1.1);}},1.25);
 tit([['STRONGEST',0,150,'#fff'],['VS. 1 EGG',172,176,AM]],540,370)}
};
window.capa=n=>{K=1;J={x:0,y:0,w:CW,h:CH};c.setTransform(1,0,0,1,0,0);c.filter='none';c.globalAlpha=1;CAPA[n]();return cv.toDataURL('image/png')};
