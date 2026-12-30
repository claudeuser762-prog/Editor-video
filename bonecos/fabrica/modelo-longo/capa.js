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

const braco_=(x0,y0,x1,y1,cor,pl,k=1,dob=0)=>{const mx=(x0+x1)/2+dob*(y1-y0)*.25,my=(y0+y1)/2-dob*(x1-x0)*.25;membro([x0,y0],[mx,my],[x1,y1],46*k,cor);c.save();c.translate(x1,y1);c.scale(2.3*k,2.3*k);const p=new Path2D('M-9 10 C-14 2 -32 -2 -34 -9 Q-30 -14 -18 -12 L24 -12 Q36 -12 33 -6 C26 0 14 2 9 10 Z');forma(p,pl,3);for(const x of[-6,6,17])linha(new Path2D(`M${x} -10 L${x-1} -3`),2.6);c.restore()};
const segC=(n,x,y,k,r)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);if(n==='cabra')cabra(0,0,1,{s:-1});else if(n==='cabraE')cabra(0,0,1,{});else if(n==='fone')telefP(0,0,1,0);else IT_[n][1]();c.restore()};
const fita=(w,h,s,sz)=>{const p=new Path2D(),n=8;p.moveTo(-w/2,-h/2);p.lineTo(w/2,-h/2);for(let i=1;i<n;i++)p.lineTo(w/2+(i%2?4.5:0),-h/2+h*i/n);p.lineTo(w/2,h/2);p.lineTo(-w/2,h/2);for(let i=n-1;i>0;i--)p.lineTo(-w/2-(i%2?4.5:0),-h/2+h*i/n);p.closePath();forma(p,'#fffaf0',4,{ol:4.6});c.strokeStyle='rgba(120,90,60,.22)';c.lineWidth=1.6;for(const q of[[-w/2+7,-h*.3,9],[w/2-15,h*.2,9],[-w/2+5,h*.25,7]]){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+q[2],q[1]+3);c.stroke()}txt(s,0,1.5,sz,'#e2321f')};
const rostC=(x,y,k)=>bon('voce',x,y,k,{E:bx(-1),D:bx(1),f:{lid:0,gx:.12,gy:.05,o:0,w:1,k:0,bh:[15,15],ba:[-.34,.34],pup:.55,lagr:1,cora:.9},fim:()=>{suor(8,60,-222,1);c.save();c.translate(0,-152);c.rotate(-.06);fita(96,33,'YES',37);c.restore()}});
const P1='#8f5f42',P2='#eab58c',P3='#d69a6e',P4='#5f3d2c';
Object.assign(ARTE,{
capaC(){raios(640,360,'#ffb52e','#e0301e',22);
 braco_(-60,470,190,250,'#8a4fc0',P2,1.05,.2);segC('piano',205,226,1.75,-.07);
 braco_(1340,480,1085,250,'#2f86c9',P1,1.05,-.2);segC('cabra',1085,226,2.05,.05);
 braco_(-60,760,150,560,'#3f9a5a',P4,1,.2);segC('caixa',150,536,1.75,-.1);
 braco_(1340,760,1130,575,'#e87fb0',P3,1,-.2);segC('fone',1130,551,1.7,.08);
 rostC(640,1155,4)},
capaD(a='#ff5a45',b='#8c0f2c'){raios(420,380,a,b,22);
 braco_(-60,520,120,250,'#8a4fc0',P2,1,.2);segC('piano',130,228,1.45,-.09);
 braco_(-60,800,95,600,'#3f9a5a',P4,1,.2);segC('caixa',100,578,1.5,-.1);
 rostC(455,1150,3.95);
 braco_(1340,760,1040,664,'#2f86c9',P1,1.05,-.2);segC('cabraE',1040,642,2.2,.03);
 for(const o of[1,0]){c.save();c.translate(1000,122);c.rotate(-.05);txt('10',0,o*12,215,o?NV:'#fff','center',o?56:36);txt('YEARS',0,142+o*10,118,o?NV:'#ffe23c','center',o?42:28);c.restore()}},
capaD2(){ARTE.capaD('#4fc4ff','#1b3fae')},
capaD3(){ARTE.capaD('#ffe04a','#f58a12')},
capaE(){raios(400,520,'#58c8ff','#1a3aa6',22);
 bon('voce',400,1015,2.7,{E:frt(-1,46,-116),D:{p:[70,-150],m:[92,-100],ab:1,fr:1},f:{lid:0,gx:.1,gy:-.3,o:.9,w:20,k:0,bh:[12,12],ba:[-.3,.3],pup:.6,lagr:.7},fim:()=>suor(8,60,-215,1.1)});
 c.save();c.translate(385,325);c.scale(1.5,1.5);segC('gelad',-150,62,1.05,-.4);segC('planta',122,22,.95,.45);segC('piano',0,12,1.08,-.05);segC('cabraE',8,-112,.88,.03);c.restore();
 for(const o of[1,0]){c.save();c.translate(930,310);c.rotate(-.05);txt('YES!',0,o*13,235,o?NV:'#fff','center',o?66:44);txt('× 1,000,000',0,190+o*9,92,o?NV:'#ffe23c','center',o?38:26);c.restore()}}
});
window.arte=n=>{c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;TT=1;SH={t:0,d:5};ARTE[n]();return cv.toDataURL('image/png')};
window.capa=()=>window.arte('capaD');window.pronto=1;
