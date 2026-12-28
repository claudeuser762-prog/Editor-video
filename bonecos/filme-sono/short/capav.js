const raiosV=(x,y,a,b,n=18)=>{const g=c.createRadialGradient(x,y,10,x,y,820);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,720,1280);c.save();c.translate(x,y);c.globalAlpha=.13;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(120,-1500);c.lineTo(-120,-1500);c.fill()}c.restore()};
const estV=n=>{let q=11;const rr=()=>{q=(q*16807)%2147483647;return q/2147483647};c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.35+rr()*.65;c.beginPath();c.arc(rr()*720,560+rr()*720,1+rr()*2.4,0,7);c.fill()}c.globalAlpha=1};
const bonV=(w,x,y,k,o={},t=1)=>{TT=t;TP.env[w]=[];const g=G(w,0,o);g.o.f.lid=(o.f||{}).lid??g.o.f.lid;c.save();c.translate(x,y);c.scale(k,k);g.fn(t,g.o);c.restore()};
window.capa=()=>{K=VW/720;J={x:0,y:0,w:720,h:1280};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;SH={t:0,d:5};
 const e=655,r=585;
 c.save();c.beginPath();c.moveTo(0,0);c.lineTo(720,0);c.lineTo(720,r);c.lineTo(0,e);c.clip();raiosV(360,300,'#ffd45c','#f08a1c');bonV('voce',360,752,2.4,{E:alto(-1,.2),D:alto(1,.6),f:{lid:0,k:12,w:18,o:.5,bh:[9,9],pup:1.08}});c.restore();
 c.save();c.beginPath();c.moveTo(0,e);c.lineTo(720,r);c.lineTo(720,1280);c.lineTo(0,1280);c.clip();raiosV(360,900,'#5a48c8','#0d0833');estV(110);luaD(642,690,44);bonV('voce',352,1404,2.6,{E:bx(-1),D:bx(1),f:{lid:.5,gx:0,gy:.2,...triste,k:-8,w:14,lagr:.8}});c.restore();
 linha(new Path2D(`M-20 ${e+2} L740 ${r-2}`),17,'#fff');
 txt('NIGHT 1',360,532,118,'#fff','center',34);txt('NIGHT 200',360,1112,110,'#ffc62e','center',32);return cv.toDataURL('image/png')};
