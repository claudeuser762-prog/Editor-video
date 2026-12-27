J={x:0,y:0,w:720,h:1280};
const mostra=(n,x,y,r,cy,R0,rot)=>{for(const k in SET)SET[k].visible=k==='espaco'&&n==='terra';for(const k in OBJ)OBJ[k].visible=k===n;sombra.forEach(m=>m.visible=false);sun.color.set(0xfff2dc);sun.intensity=3.4;sun.position.set(-8,10,12);hemi.color.set(0xb0b8ff);hemi.groundColor.set(0x504080);hemi.intensity=1.5;S.fog=null;R.setClearColor(0,0);
 const z=R0/r*360/Math.tan(15*PI/180),e=R0/r;cam.fov=30;cam.position.set(-(x-W/2)*e,cy+(y-H/2)*e,z);cam.rotation.set(0,0,0);cam.setViewOffset(W,H,0,0,720,1280);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);const o=n==='terra'?terra:OBJ[n];if(n==='terra')o.rotation.set(...rot);else{o.position.set(0,0,0);o.rotation.set(...rot)}cam.layers.set(n==='terra'?0:1);R.render(S,cam);c.drawImage(R.domElement,0,0,720,1280)};
const terraC=(x,y,r)=>{linha(el(x,y,r+2),20);mostra('terra',x,y,r,-4,4,[.35,5.7,.25]);const g=c.createRadialGradient(x-r*.4,y-r*.45,r*.1,x,y,r);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,10,80,.35)');c.fillStyle=g;c.fill(el(x,y,r))};
const ARTE={
forca(){raios(360,470,'#7a4fd0','#150b3d');estrelas(130);halo(505,455,430,'rgba(255,205,90,.95)');terraC(505,455,205);
 bon('voce',300,1390,2.75,{D:{p:[84,-264],m:[118,-160],palma:1,fr:1},E:bx(-1),f:{lid:.46,gx:.25,gy:-.05,bh:[0,11],ba:[.1,-.16],k:-5,w:13,turn:.2,tilt:.04}});
 TITL([['DAY 78','#ffc62e',590]],88)},
s1(){raios(360,520,'#ffd45c','#f0731c');mostra('bus',362,505,205,1.35,2.2,[0,-.12,.07]);
 bon('voce',330,1400,2.75,{D:{p:[86,-279],m:[122,-172],palma:1,fr:1},E:cint(-1),f:{lid:.46,gx:.15,gy:-.05,bh:[0,11],ba:[.1,-.16],k:7,w:14,turn:.1,tilt:.04}});
 TITL([['DAY 10','#fff',590]],100)},
s2(){raios(360,560,'#5a48c8','#0d0833');estrelas(110);
 bon('bia',545,1330,2.75,{E:m_(-1,74,-128,72,-104,{ab:1,fr:1,r:-.6}),D:m_(1,56,-150,72,-112,{ab:1,fr:1,r:.6}),f:{gx:-.8,gy:-.6,turn:-.35,k:-6,w:12,lid:.05,bh:[6,6],ba:[-.32,.32],lagr:.6}});
 bon('voce',205,1330,3,{E:frt(-1,46,-128,{ab:1}),D:m_(1,52,-124,74,-96,{ab:1,fr:1}),f:{gx:.6,gy:.25,turn:.15,lid:.1,k:-9,w:15,bh:[8,8],ba:[-.36,.36],lagr:.9}});
 TITL([["DON'T",'#fff',430],['HUG ME','#ffc62e',600]],78)},
s3(){raios(360,640,'#6fd0b0','#176a5c');halo(330,980,330,'rgba(255,240,170,.8)');
 bon('voce',350,1440,3.65,{E:frt(-1,16,-106,{palma:1}),D:{p:[44,-122],m:[90,-92],fr:1},rosto:manchas('#ffc93c','#ffc93c'),f:{gy:.75,gx:-.1,lid:.12,bh:[7,7],ba:[-.28,.28],k:-8,w:13,o:.2},fim:()=>{ovoD(-12,-124,1.5,.06);c.strokeStyle=NV;c.lineWidth=2.6;c.lineJoin='round';c.stroke(new Path2D('M-31 -128 L-24 -122 L-18 -130 L-11 -121 L-4 -129 L2 -122 L7 -127'));suor(6,58,-215,1.2)}});
 TITL([["HE CAN'T",'#fff',500],['HOLD AN EGG','#ffc62e',640]],96)}
};
