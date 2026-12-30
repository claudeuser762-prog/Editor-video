AMB.capaF={s:[0xe8f2ff,2.6,-8,10,12],h:[0xffffff,0x8fb4e8,1.7],ceu:()=>{c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,VW,VH);c.restore()}};
const dente=(X,Y)=>{gelado(0,1)(X,Y);c.save();c.globalAlpha=.75;c.fillStyle="#ff6f7f";c.beginPath();c.ellipse(X*1.25+1,Y+12,8,7,0,0,7);c.fill();c.restore();const m=rr_(X-18,Y+20,36,15,6);linha(m,9);c.fillStyle='#fff';c.fill(m);linha(new Path2D(`M${X-16} ${Y+28} l5 -3 l5 5 l6 -5 l6 5 l5 -5 l5 3`),3)};
const FIG={
 paiA:()=>[300,G('Fp0',0,{...abraco(),lean:-3,rosto:dente,f:{...frioF({gx:.3,gy:.25,turn:.1,w:12,o:0,pup:.6,lid:0,bh:[12,12],ba:[-.46,.46]})}})],
 paiB:()=>[300,G("Fp0",0,{...abraco(),lean:4,rosto:dente,f:{...frioF({gx:-.3,gy:.35,turn:-.12,w:12,o:0,pup:.6,lid:0,bh:[12,12],ba:[-.5,.5]})}})],
 filho:()=>[230,G('FcriC',0,{E:m_(-1,56,-52,62,-96,{fr:1}),D:m_(1,56,-52,62,-96,{fr:1}),meio:casaco(-8,64),fim:()=>{for(const s of[-1,1])punho(m_(s,56,-50,0,0),21)},f:{gx:.1,gy:-.1,lid:1,fixo:1,k:13,w:19,bh:[6,6],tilt:.08,cora:.5}})],
 filhoOlha:()=>[230,G('FcriC',0,{E:m_(-1,56,-52,62,-96,{fr:1}),D:m_(1,56,-52,62,-96,{fr:1}),meio:casaco(-8,64),fim:()=>{for(const s of[-1,1])punho(m_(s,56,-50,0,0),21)},f:{gx:-.6,gy:-.6,lid:0,k:-5,w:13,o:.12,bh:[10,10],ba:[-.35,.35],turn:-.2}})]};
window.capa=()=>{TP.env={};SH={t:0,d:5};const t=1.31,[w,g]=FIG[window.__FIG||'paiA'](),h=w*16/9;J={x:640-w/2,y:(window.__FIG||"").startsWith("pai")?145:470-h/2,w,h};K=VW/w;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,VW,VH);
 cena({set:'nada',amb:'capaF',cam:()=>[34,0,1.75,8,0,1.8],faz:()=>({g:[g]})},0,1,t);return cv.toDataURL('image/png')};
window.pronto=1;
