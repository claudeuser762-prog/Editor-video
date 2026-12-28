
const raiosV=(x,y,a,b,n=20)=>{const g=c.createRadialGradient(x,y,10,x,y,1050);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,720,1280);c.save();c.translate(x,y);c.globalAlpha=.13;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(130,-1700);c.lineTo(-130,-1700);c.fill()}c.restore()};
const bonV=(w,x,y,k,o={},t=1)=>{TT=t;TP.env[w]=[];const g=G(w,0,o);g.o.f.lid=(o.f||{}).lid??g.o.f.lid;c.save();c.translate(x,y);c.scale(k,k);g.fn(t,g.o);c.restore()};
const torre=(L,a=0)=>{let h=0;vinc(-104,-2,208,13,'#c98a56',4,3);L.forEach(([n,x,r],i)=>{c.save();c.translate(x,-h);c.rotate(r);if(n==='cabra')cabra(0,0,1.15,{});else IT_[n][1]();c.restore();h+=(n==='cabra'?0:IT_[n][0])+5})};

window.capa=()=>{K=VW/720;J={x:0,y:0,w:720,h:1280};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;SH={t:0,d:5};
 raiosV(360,640,'#8ff0e4','#118a9c');
 bonV('voce',375,1385,1.85,{E:frt(-1,42,-116),D:PALMA(),f:{lid:.5,gx:.12,gy:.05,k:-4,w:13,bh:[0,5],ba:[.06,-.12]},fim:()=>{caneca(-74,-122,1.25,{});c.save();c.translate(4,-298);c.scale(.79,.79);torre([['piano',0,-.02],['canoa',6,.03],['cabra',4,-.02]]);c.restore()}});
 for(const o of[1,0]){c.save();c.translate(360,132);c.rotate(-.03);txt('YES',0,o*12,220,o?NV:'#fff','center',o?56:38);txt('× 1,000,000',0,138+o*8,88,o?NV:'#ffd23c','center',o?36:24);c.restore()}
 return cv.toDataURL('image/png')};
