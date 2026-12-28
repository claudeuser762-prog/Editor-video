// capa: foto gigante da familia com o vazio da mae; mae na frente com a camera
window.capa=()=>{TP.env={};SH={t:0,d:5};const t=1.31,w=400,h=w*16/9;
 AMB.capaM={s:[0xfff0d0,2.6,-6,10,12],h:[0xffffff,0xe0a070,1.7],ceu:()=>{c.save();c.setTransform(VW/720,0,0,VW/720,0,0);const g=c.createRadialGradient(360,560,40,360,560,1000);g.addColorStop(0,'#ffe27a');g.addColorStop(.5,'#ff9d3c');g.addColorStop(1,'#d84a3a');c.fillStyle=g;c.fillRect(0,0,720,1280);c.save();c.translate(360,560);c.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<16;i++){c.rotate(PI/8);c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1300);c.lineTo(90,-1300);c.fill()}c.restore();const k0=K;K=VW/720;pol(0,352,566,1.62,-.05);K=k0;c.restore()}};
 J={x:640-w/2,y:180-h*.52,w,h};K=VW/w;
 cena({set:'nada',amb:'capaM',cam:()=>[34,0,1.75,8,0,1.8],faz:()=>({g:[G('Hma',.34,{...comCam(-86,{un:1}),f:{gx:-.45,gy:-.45,turn:-.2,lid:.05,bh:[9,9],ba:[-.42,.42],k:-6,w:14,lagr:1,pup:1.1}},.9)]})},0,1,t);
 tela();J={x:0,y:0,w:720,h:1280};txt('WHERE\u2019S',360,120,128,'#fff','center',34);txt('MOM?',360,236,140,'#ffe23c','center',36);
 return cv.toDataURL('image/png')};
Promise.all(IMG.map(i=>i.decode())).then(()=>window.pronto=1);
