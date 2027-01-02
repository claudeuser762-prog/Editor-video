const acha=t=>{let i=0;while(i<TP.sh.length-1&&t>=TP.sh[i+1].t-1e-6)i++;return TP.sh[i]};
window.quadro=t=>{const s=acha(t),P=D[s.id],u=t-s.t;if(!window.PRE){window.PRE=1;c.setTransform(K,0,0,K,0,0);TT=t;SH=s}TT=t;SH=s;if(!P)throw Error('sem cena '+s.id);c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;c.fillStyle='#1b1650';c.fillRect(0,0,W,H);const tr=P.tr?P.tr(u,s.d):0;c.save();c.translate(sn(t*61)*tr,Math.cos(t*73)*tr);P.f(u,s.d,t);c.restore();return cv.toDataURL('image/jpeg',.93)};
// capa: voce no centro da Terra, enorme, com a bola; Pancake la em cima no buraco
window.capa=()=>{TP.env={};SH={t:0,d:5,w:{}};TT=.62;c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 rai2('#7a1f3a','#9a2f3c',870,380,16);halo(870,380,620,'255,200,90',.95);
 u_('U',880,300,3.9,'gri',{gx:-.25,gy:-.55,o:.75,w:24,pup:.5,lid:0},{D:m_(1,70,-92,84,-90,{punho:1,fr:1}),E:m_(-1,70,-92,84,-90,{punho:1,fr:1})});
 bola(560,590,3.1,-.3);
 {const v=c.createRadialGradient(760,360,420,700,360,860);v.addColorStop(0,'rgba(20,4,30,0)');v.addColorStop(1,'rgba(20,4,30,.5)');c.fillStyle=v;c.fillRect(0,0,W,H)}
 c.save();c.translate(300,170);c.rotate(-.04);txt('3,959',0,0,178,'#ffe23c','center',50);txt('MILES DOWN',4,136,82,'#fff','center',32);c.restore();
 forma(el(190,520,164,158),'#8a5032',10,{ol:9});forma(el(190,520,138,132),'#8fd8f6',0,{ol:6});pk_(190,520,1.5,'tri',{gx:.6,gy:-.3,pup:1.3,lid:0,bh:[10,10],ba:[-.5,.5],turn:.3},{corpo:0,brilho:1});
 return cv.toDataURL('image/png')};
window.pronto=1;
