const acha=t=>{let i=0;while(i<TP.sh.length-1&&t>=TP.sh[i+1].t-1e-6)i++;return TP.sh[i]};
window.quadro=t=>{const s=acha(t),P=D[s.id],u=t-s.t;TT=t;SH=s;if(!P)throw Error('sem cena '+s.id);c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;c.fillStyle='#1b1650';c.fillRect(0,0,W,H);const tr=P.tr?P.tr(u,s.d):0;c.save();c.translate(sn(t*61)*tr,Math.cos(t*73)*tr);P.f(u,s.d,t);c.restore();return cv.toDataURL('image/jpeg',.93)};
// capa 2 (02/01/2027): "I'm fine" com sorriso forcado, e o monstro que cresce atras dela
window.capa=()=>{TP.env={};SH={t:0,d:5,w:{}};TT=.62;c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 rai2('#f2701d','#ffb52e',880,380,14);const g=c.createRadialGradient(880,380,60,880,380,640);g.addColorStop(0,'rgba(255,246,190,.95)');g.addColorStop(1,'rgba(255,150,40,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 bicho(930,470,5.5,{cor:MX,pel:MXs,cil:0,ore:.35,pes:0,frente:0,E:[-60,70],D:[60,70],f:fz('neu',{gx:-.75,gy:.3,o:0,lagr:0,pup:.45,k:9,w:13,lid:.2,bh:[2,2],ba:[.3,-.3]})});
 gr_('mae',300,415,3.45,'fel',{gx:-.05,gy:0,turn:0,o:0,k:16,w:26,lid:.02,pup:.62,lagr:1.3,ba:[-.4,.4],bh:[10,10],tilt:-.03});
 {const v=c.createRadialGradient(640,360,460,640,360,820);v.addColorStop(0,'rgba(60,10,40,0)');v.addColorStop(1,'rgba(60,10,40,.4)');c.fillStyle=v;c.fillRect(0,0,W,H)}
 c.save();c.translate(360,96);c.rotate(-.035);const b=new Path2D(),r=new Path2D('M-120 50 L-96 128 L-10 50 Z');b.roundRect(-318,-76,636,146,56);c.lineJoin='round';c.lineWidth=20;c.strokeStyle='#1b1240';c.stroke(b);c.stroke(r);c.fillStyle='#fff';c.fill(b);c.fill(r);c.restore();
 c.save();c.translate(360,96);c.rotate(-.035);txt('I’M FINE.',0,6,128,'#d3262f','center',0);c.restore();
 return cv.toDataURL('image/png')};
window.pronto=1;
