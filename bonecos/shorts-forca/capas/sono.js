const olheira=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);for(const s of[-1,1]){c.strokeStyle='rgba(96,52,120,.55)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(s*20-13,0);c.quadraticCurveTo(s*20,8,s*20+13,0);c.stroke()}c.restore()};
const ARTE={sono(){raios(360,480,'#5a48c8','#0d0833');estrelas(150);luaD(600,330,62);
 bon('voce',360,1420,3.25,{E:bx(-1),D:bx(1),f:{lid:.1,lidR:.52,gx:.05,gy:-.1,pup:.72,bh:[9,-3],ba:[-.12,-.2],k:-7,w:15,tilt:-.05,cora:.6},fim:()=>olheira(-1,-172,1.1)});
 c.save();c.translate(350,390);c.rotate(-.05);relog(3,'00',0,0,1.6,'#ff5a4a');c.restore();TITL([['NIGHT 200','#ffc62e',630]],96)}};
