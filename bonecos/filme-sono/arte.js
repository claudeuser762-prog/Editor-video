const raios=(x,y,a,b,n=18)=>{const g=c.createRadialGradient(x,y,10,x,y,900);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.translate(x,y);c.globalAlpha=.13;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(110,-1500);c.lineTo(-110,-1500);c.fill()}c.restore()};
const estrelas=n=>{let q=11;const rr=()=>{q=(q*16807)%2147483647;return q/2147483647};c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.35+rr()*.65;c.beginPath();c.arc(rr()*W,rr()*H,1+rr()*2.2,0,7);c.fill()}c.globalAlpha=1};
const bon=(w,x,y,k,o={},t=1)=>{TT=t;TP.env[w]=[];const g=G(w,0,o);g.o.f.lid=(o.f||{}).lid??g.o.f.lid;c.save();c.translate(x,y);c.scale(k,k);g.fn(t,g.o);c.restore()};
const olheira=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);for(const s of[-1,1]){c.strokeStyle='rgba(96,52,120,.55)';c.lineWidth=5;c.lineCap='round';for(const d of[0]){c.beginPath();c.moveTo(s*20-13+d*.3,d);c.quadraticCurveTo(s*20,8+d,s*20+13-d*.3,d);c.stroke()}}c.restore()};
const noiteA=(x,y)=>{raios(x,y,'#5a48c8','#0d0833');estrelas(130)};
const ARTE={
capaA(){noiteA(900,260);luaD(1130,120,74);
 bon('voce',350,1090,3.3,{E:bx(-1),D:bx(1),f:{lid:.1,lidR:.52,gx:.12,gy:0,pup:.72,bh:[9,-3],ba:[-.12,-.2],k:-7,w:15,tilt:-.05,cora:.6},fim:()=>olheira(-1,-172,1.1)});
 c.save();c.translate(935,300);c.rotate(.05);c.scale(1,1);relog(3,'00',0,0,1.95,'#ff5a4a');c.restore();
 c.save();c.translate(915,585);c.rotate(-.04);txt('NIGHT 200',-20,8,126,NV,'center',46);txt('NIGHT 200',-20,0,126,'#ffc62e','center',30);c.restore()},
capaB(){c.save();c.beginPath();c.moveTo(0,0);c.lineTo(690,0);c.lineTo(590,H);c.lineTo(0,H);c.clip();raios(310,330,'#ffd45c','#f08a1c',16);bon('voce',305,850,2.5,{E:alto(-1,.2),D:alto(1,.6),f:{lid:0,k:12,w:18,o:.5,bh:[9,9],pup:1.08}});c.restore();
 c.save();c.beginPath();c.moveTo(690,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(590,H);c.clip();noiteA(980,300);luaD(1190,90,52);bon('voce',965,930,2.75,{E:bx(-1),D:bx(1),f:{lid:.5,gx:0,gy:.2,...triste,k:-8,w:14,lagr:.8}});c.restore();
 linha(new Path2D(`M690 -20 L587 ${H+20}`),17,'#fff');txt('NIGHT 1',290,640,112,'#fff','center',32);txt('NIGHT 200',942,640,112,'#ffc62e','center',34)}
};
window.arte=n=>{c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;TT=1;ARTE[n]();return cv.toDataURL('image/png')};
