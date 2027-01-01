const acha=t=>{let i=0;while(i<TP.sh.length-1&&t>=TP.sh[i+1].t-1e-6)i++;return TP.sh[i]};
window.quadro=t=>{const s=acha(t),P=D[s.id],u=t-s.t;TT=t;SH=s;if(!P)throw Error('sem cena '+s.id);c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;c.fillStyle='#1b1650';c.fillRect(0,0,W,H);const tr=P.tr?P.tr(u,s.d):0;c.save();c.translate(sn(t*61)*tr,Math.cos(t*73)*tr);P.f(u,s.d,t);c.restore();return cv.toDataURL('image/jpeg',.93)};
// capa: o monstro apavorado chorando, enorme, e o rosto do menino olhando para ele
window.capa=()=>{TP.env={};SH={t:0,d:5,w:{}};TT=.62;c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 rai2('#16246e','#2c46a8',850,420,14);const g=c.createRadialGradient(880,440,60,880,440,620);g.addColorStop(0,'rgba(150,220,255,.75)');g.addColorStop(1,'rgba(60,90,220,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 enrol(880,470,4.1);bicho(880,452,3.65,{ore:.9,pes:0,frente:1,E:[-16,48],D:[16,48],f:fz('tri',{gx:-.12,gy:-.1,o:0,lagr:1.5,pup:1.3,cora:.5,k:-11,w:15,lid:.02,bh:[9,9]})});for(const[x,y,z]of[[770,560,26],[1004,566,30]])gota(x,y,z,0);enrolF(880,500,4.1);
 eu_(262,530,2.55,'sur',{gx:.85,gy:-.05,turn:.45,o:.5,w:17,pup:.62,bh:[15,15],tilt:.05});
 {const v=c.createRadialGradient(640,360,420,640,360,800);v.addColorStop(0,'rgba(10,8,50,0)');v.addColorStop(1,'rgba(10,8,50,.45)');c.fillStyle=v;c.fillRect(0,0,W,H)}
 c.save();c.translate(292,72);c.rotate(-.03);txt('WHY IS IT',0,0,74,'#fff','center',28);txt('CRYING?',8,104,122,'#ffe23c','center',38);c.restore();
 return cv.toDataURL('image/png')};
window.pronto=1;
