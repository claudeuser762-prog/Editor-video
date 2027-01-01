const acha=t=>{let i=0;while(i<TP.sh.length-1&&t>=TP.sh[i+1].t-1e-6)i++;return TP.sh[i]};
window.quadro=t=>{const s=acha(t),P=D[s.id],u=t-s.t;if(!window.PRE){window.PRE=1;c.setTransform(K,0,0,K,0,0);TT=t;SH=s;coz(0);coz(1);sal();pon({});pon({p:1})}TT=t;SH=s;if(!P)throw Error('sem cena '+s.id);c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;c.fillStyle='#1b1650';c.fillRect(0,0,W,H);const tr=P.tr?P.tr(u,s.d):0;c.save();c.translate(sn(t*61)*tr,Math.cos(t*73)*tr);P.f(u,s.d,t);c.restore();return cv.toDataURL('image/jpeg',.93)};
// capa: o pai congelado, enorme, abracado ao casaco que ele nao veste
window.capa=()=>{TP.env={};SH={t:0,d:5,w:{}};TT=.62;c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 rai2('#1d3f9e','#2f62cc',860,360,14);const g=c.createRadialGradient(860,360,60,860,360,640);g.addColorStop(0,'rgba(215,240,255,.9)');g.addColorStop(1,'rgba(90,150,240,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 pes_('P1',925,265,3.9,'fri',{gx:-.35,gy:.1,lid:.02,o:.34,w:21,k:-5,bh:[10,10],ba:[-.42,.42],pup:.75,lagr:0},{gel:[1,1.5],...abraco()});
 cAr(330,335,2.35,-.07);linha(new Path2D('M330 352 V322 q0 -26 20 -26 q20 0 16 20'),12,'#cfd6ee');
 nevF(46,.6,2,.95);
 {const v=c.createRadialGradient(700,360,420,700,360,840);v.addColorStop(0,'rgba(10,8,50,0)');v.addColorStop(1,'rgba(10,8,50,.42)');c.fillStyle=v;c.fillRect(0,0,W,H)}
 c.save();c.translate(315,118);c.rotate(-.04);txt('WHY NOT',0,0,98,'#fff','center',38);txt('WEAR IT?',4,112,108,'#ffe23c','center',42);c.restore();
 return cv.toDataURL('image/png')};
window.pronto=1;
