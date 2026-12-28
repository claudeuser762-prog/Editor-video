AMB.capaF={s:[0xe8f2ff,2.6,-8,10,12],h:[0xffffff,0x8fb4e8,1.7],ceu:()=>{c.save();c.setTransform(VW/720,0,0,VW/720,0,0);
 const g=c.createRadialGradient(270,560,60,270,560,1000);g.addColorStop(0,'#8fe3ff');g.addColorStop(.45,'#2f9fea');g.addColorStop(1,'#1546a8');c.fillStyle=g;c.fillRect(0,0,720,1280);
 c.translate(270,560);c.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<16;i++){c.rotate(PI/8);c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1300);c.lineTo(90,-1300);c.fill()}c.restore()}};
// pingente de gelo
const ping=(x,y,l,w=9)=>{forma(new Path2D(`M${x-w} ${y} Q${x-w*.5} ${y+l*.6} ${x} ${y+l} Q${x+w*.5} ${y+l*.6} ${x+w} ${y} Z`),'#d8f6ff',1,{ol:3.4})};
window.capa=()=>{TP.env={};SH={t:0,d:5};const t=1.31,w=352,h=w*16/9;J={x:640-w/2,y:340-h*.52,w,h};K=VW/w;
 cena({set:'nada',amb:'capaF',cam:()=>[34,0,1.75,8,0,1.8],faz:()=>({g:[G('Fp0',-.36,{...abraco(),lean:-3,
  rosto:(X,Y)=>{gelado(.8,1)(X,Y);const m=rr_(X-18,Y+20,36,15,6);linha(m,9);c.fillStyle='#fff';c.fill(m);linha(new Path2D(`M${X-16} ${Y+28} l5 -3 l5 5 l6 -5 l6 5 l5 -5 l5 3`),3)},
  f:{...frioF({gx:.35,gy:.1,turn:.12,w:12,o:0,pup:.7,lid:0,bh:[11,11],ba:[-.42,.42]})}}),
  G('FcriC',.56,{E:m_(-1,56,-52,62,-96,{fr:1}),D:m_(1,56,-52,62,-96,{fr:1}),meio:casaco(-8,64),fim:()=>{for(const s of[-1,1])punho(m_(s,56,-50,0,0),21)},f:{gx:.1,gy:-.1,lid:1,fixo:1,k:13,w:19,bh:[6,6],tilt:.08,cora:.5}},.5)],
  pre:()=>{const[x,y]=scr(V3(.56,.85,0)),R=esc(V3(0,0,0))*150,g=c.createRadialGradient(x,y,R*.2,x,y,R);g.addColorStop(0,'rgba(255,196,84,.95)');g.addColorStop(.6,'rgba(255,170,70,.5)');g.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)},
  extra:()=>{loc(V3(-.36,0,0),()=>{for(const i of[0,1])linha(new Path2D(`M${-70-i*11} -168 q-8 18 0 36 q8 18 0 36`),6,'#fff')});}})},0,1,t);
 tela();J={x:0,y:0,w:720,h:1280};neva(t,30,1.5,.95,.25,5);
 // balao em duas linhas
 const p=rr_(52,96,616,286,74),r=new Path2D('M196 368 L222 440 L286 368 Z');for(const[x,l]of[[488,30],[520,46],[552,78],[586,50]])ping(x,376,l,15);linha(p,20);linha(r,20);c.fillStyle='#fff';c.fill(p);c.fill(r);
 txt('I\u2019M NOT',360,176,132,NV);txt('COLD.',360,304,146,'#1b7fe0');
 return cv.toDataURL('image/png')};
