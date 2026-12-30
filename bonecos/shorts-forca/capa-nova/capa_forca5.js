// capas com rosto grande: DAY 1 sofrendo com a barra x DAY 78 com a Terra na mao. window.__M='h' ou 'v'
const bravo={lid:1,fixo:1,bh:[-5,-5],ba:[.42,-.42],o:.24,w:17,k:0,cora:.8};
const pasmo={lid:0,gx:.5,gy:-.12,bh:[14,14],ba:[-.12,.12],o:.62,w:15,k:4,pup:.8,lagr:0};
const terraS=(x,y,r)=>{c.save();c.clip(el(x,y,r+2));terraC(x,y,r);c.restore();linha(el(x,y,r+2),14)};
const halo5=(x,y,a,b)=>{const g=c.createRadialGradient(x,y,a,x,y,b);g.addColorStop(0,'rgba(255,214,100,.98)');g.addColorStop(1,'rgba(255,205,90,0)');c.fillStyle=g;c.fillRect(0,0,J.w,J.h)};
const forte=(hx,hy,k,x,y)=>bon('voce',x,y,k,{D:{p:[(hx-x)/k,(hy-y)/k],m:[(hx-x)/k+6,-112],palma:1,fr:1},E:cint(-1),f:pasmo},1);
const fraco=(x,y,k,hy)=>bon('voce',x,y,k,{E:{p:[-62,(hy-y)/k],m:[-94,-190],punho:1,fr:1},D:{p:[62,(hy-y)/k],m:[94,-190],punho:1,fr:1},f:bravo,fim:()=>suor(4,50,-215,1.2)},1.2);
const poli=(...p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip()};
window.capa=()=>{const h=window.__M==='h';K=VW/(h?1280:720);J={x:0,y:0,w:h?1280:720,h:h?1280*16/9:1280};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 if(h){
  c.save();poli([0,0],[455,0],[375,720],[0,720]);raios(200,330,'#ff9a5c','#b3202f',16);mostra('halter',206,112,182,0,1.5,[0,0,.05]);fraco(203,800,2.05,112);c.restore();
  c.save();poli([455,0],[1280,0],[1280,720],[375,720]);raios(1080,230,'#7a4fd0','#150b3d',20);estrelas(120);halo5(1085,210,120,400);
  terraS(1092,196,165);forte(1092,362,3.35,735,1010);c.restore();
  linha(new Path2D('M457 -20 L373 740'),14,'#fff');
  txt('DAY 1',196,640,112,'#fff','center',34);txt('DAY 78',900,630,150,'#ffd23c','center',44);
 }else{
  c.save();poli([0,0],[720,0],[720,425],[0,500]);raios(215,330,'#ff9a5c','#b3202f',16);mostra('halter',208,193,150,0,1.5,[0,0,.05]);fraco(205,692,1.5,193);c.restore();
  c.save();poli([0,500],[720,425],[720,1280],[0,1280]);raios(560,640,'#7a4fd0','#150b3d',20);estrelas(110);halo5(560,640,110,400);
  terraS(560,622,140);forte(560,762,2.78,240,1312);c.restore();
  linha(new Path2D('M-20 502 L740 423'),15,'#fff');
  txt('DAY 1',540,330,112,'#fff','center',34);txt('DAY 78',455,1000,120,'#ffd23c','center',40);
 }return cv.toDataURL('image/png')};
