const raios=(x,y,a,b,n=18)=>{const g=c.createRadialGradient(x,y,10,x,y,900);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.translate(x,y);c.globalAlpha=.13;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(110,-1500);c.lineTo(-110,-1500);c.fill()}c.restore()};
const estrelas=n=>{let q=11;const rr=()=>{q=(q*16807)%2147483647;return q/2147483647};c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.35+rr()*.65;c.beginPath();c.arc(rr()*W,rr()*H,1+rr()*2.2,0,7);c.fill()}c.globalAlpha=1};
const bon=(w,x,y,k,o={},t=1)=>{TT=t;TP.env[w]=[];const g=G(w,0,o);g.o.f.lid=(o.f||{}).lid??g.o.f.lid;c.save();c.translate(x,y);c.scale(k,k);g.fn(t,g.o);c.restore()};
const olheira=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);for(const s of[-1,1]){c.strokeStyle='rgba(96,52,120,.55)';c.lineWidth=5;c.lineCap='round';for(const d of[0]){c.beginPath();c.moveTo(s*20-13+d*.3,d);c.quadraticCurveTo(s*20,8+d,s*20+13-d*.3,d);c.stroke()}}c.restore()};
const noiteA=(x,y)=>{raios(x,y,'#5a48c8','#0d0833');estrelas(130)};
const torre=(L,a=0)=>{let h=0;vinc(-104,-2,208,13,'#c98a56',4,3);L.forEach(([n,x,r],i)=>{c.save();c.translate(x,-h);c.rotate(r);if(n==='cabra')cabra(0,0,1.15,{});else IT_[n][1]();c.restore();h+=(n==='cabra'?0:IT_[n][0])+5})};
const ARTE={
capaA(){raios(420,420,'#8ff0e4','#118a9c',20);
 bon('voce',405,850,1.5,{E:frt(-1,42,-116),D:PALMA(),f:{lid:.5,gx:.12,gy:.05,k:-4,w:13,bh:[0,5],ba:[.06,-.12]},fim:()=>{caneca(-74,-122,1.25,{});c.save();c.translate(4,-298);c.scale(.8,.8);torre([['piano',0,-.02],['canoa',6,.03],['cabra',4,-.02]]);c.restore()}});
 c.save();c.translate(915,250);c.rotate(-.04);txt('YES',0,14,280,NV,'center',70);txt('YES',0,0,280,'#fff','center',48);c.restore();
 c.save();c.translate(905,460);c.rotate(-.04);txt('× 1,000,000',0,8,104,NV,'center',42);txt('× 1,000,000',0,0,104,'#ffd23c','center',28);c.restore()},
capaB(){raios(900,360,'#8f86ff','#2c1a86',20);
 bon('voce',330,1010,3,{E:alto(-1,.4),D:{p:[112,-172],m:[96,-112],ab:1,fr:1},f:{lid:0,gx:.85,gy:0,o:.75,w:17,k:-4,bh:[11,11],ba:[-.2,.2],pup:.7},fim:()=>suor(8,58,-215,1.1)});
 c.save();c.translate(1010,668);c.rotate(.03);palavra('NO',0,0,1.85,{anda:.9,cor:'#e2483c',oculos:1,f:{gx:.6,lid:.3,fixo:1},costas:()=>malinha(-122,-86,1.15,-.06)});c.restore();
 c.save();c.translate(845,135);c.rotate(-.04);txt('COME BACK!',0,9,112,NV,'center',48);txt('COME BACK!',0,0,112,'#ffd23c','center',32);c.restore()}
};
window.arte=n=>{c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;TT=1;SH={t:0,d:5};ARTE[n]();return cv.toDataURL('image/png')};
