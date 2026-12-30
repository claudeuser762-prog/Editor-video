// capa: a mae enorme, com lagrima e a camera; atras, a foto da familia sem ela
window.capa=()=>{TP.env={};SH={t:0,d:5};const t=1.31,w=385,h=w*16/9;
 AMB.capaM={s:[0xfff0d0,2.6,-6,10,12],h:[0xffffff,0xe0a070,1.7],ceu:()=>{c.save();c.setTransform(VW/720,0,0,VW/720,0,0);const g=c.createRadialGradient(360,560,40,360,560,1000);g.addColorStop(0,'#ffe27a');g.addColorStop(.5,'#ff9d3c');g.addColorStop(1,'#d84a3a');c.fillStyle=g;c.fillRect(0,0,720,1280);c.save();c.translate(360,560);c.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<16;i++){c.rotate(PI/8);c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1300);c.lineTo(90,-1300);c.fill()}c.restore();const k0=K;K=VW/720;pol(4,345,545,1.6,-.04);K=k0;c.restore()}};
 J={x:640-w*.655,y:-5,w,h};K=VW/w;
 cena({set:'nada',amb:'capaM',cam:()=>[34,0,1.75,8,0,1.8],faz:()=>({g:[G('Hma',0,{...comCam(-98,{un:1}),f:{gx:-.1,gy:-.5,turn:0,lid:.02,bh:[11,11],ba:[-.46,.46],k:-9,w:16,lagr:1,pup:1.15}},.9)]})},0,1,t);
 tela();J={x:0,y:0,w:720,h:1280};txt('WHERE\u2019S MOM?',360,232,80,'#ffe23c','center',30);
 return cv.toDataURL('image/png')};
Promise.all(IMG.map(i=>i.decode())).then(()=>window.pronto=1);
