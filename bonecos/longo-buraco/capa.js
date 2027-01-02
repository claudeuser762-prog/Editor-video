const acha=t=>{let i=0;while(i<TP.sh.length-1&&t>=TP.sh[i+1].t-1e-6)i++;return TP.sh[i]};
window.quadro=t=>{const s=acha(t),P=D[s.id],u=t-s.t;if(!window.PRE){window.PRE=1;c.setTransform(K,0,0,K,0,0);TT=t;SH=s}TT=t;SH=s;if(!P)throw Error('sem cena '+s.id);c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;c.fillStyle='#1b1650';c.fillRect(0,0,W,H);const tr=P.tr?P.tr(u,s.d):0;c.save();c.translate(sn(t*61)*tr,Math.cos(t*73)*tr);P.f(u,s.d,t);c.restore();return cv.toDataURL('image/jpeg',.93)};
// capa: o menino enorme olhando a bola sumir no buraco, Pancake ao lado
window.capa=()=>{TP.env={};SH={t:0,d:5,w:{}};TT=.62;c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 noiteB();c.fillStyle='rgba(24,18,84,.25)';c.fillRect(-60,-60,1400,840);halo(860,330,620,'255,200,110',.5);
 u_('U',880,300,3.5,'gri',{gx:-.35,gy:.75,o:.75,w:24,pup:.55,lid:0},{D:m_(1,92,-140,92,-100,{ab:1,fr:1}),E:m_(-1,92,-140,92,-100,{ab:1,fr:1})});
 pk_(290,410,2.2,'tri',{gx:.5,gy:.6,turn:.3,pup:1.3,lid:0,bh:[10,10],ba:[-.5,.5]},{brilho:1,ore:.3});
 c.fillStyle='#1b1038';burac(640,770,590);bola(585,610,2.4,-.3);
 {const v=c.createRadialGradient(700,360,420,700,360,860);v.addColorStop(0,'rgba(20,4,50,0)');v.addColorStop(1,'rgba(20,4,50,.5)');c.fillStyle=v;c.fillRect(0,0,W,H)}
 c.save();c.translate(330,120);c.rotate(-.04);txt('IT NEVER',0,-28,112,'#fff','center',44);txt('LANDED',6,88,138,'#ffe23c','center',48);c.restore();
 return cv.toDataURL('image/png')};
window.pronto=1;
