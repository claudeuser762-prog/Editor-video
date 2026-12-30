// capa horizontal 16:9: desenha em 1280x720 no alto da tela em pe e recorta
window.capa=()=>{K=VW/1280;J={x:0,y:0,w:1280,h:1280*16/9};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 c.fillStyle='#c9242b';c.fillRect(0,0,1280,2300);raios(1050,200,'#ffc247','#c9242b',22);
 const g=c.createRadialGradient(1050,200,130,1050,200,430);g.addColorStop(0,'rgba(255,248,200,.95)');g.addColorStop(1,'rgba(255,230,120,0)');c.fillStyle=g;c.fillRect(0,0,1280,720);
 c.save();c.clip(el(1050,196,170));terraC(1050,196,168);c.restore();linha(el(1050,196,170),13);
 bon('voce',825,905,2.0,{D:{p:[113,-280],m:[128,-176],palma:1,fr:1},E:cint(-1),f:{lid:.42,gx:.15,gy:0,bh:[0,11],ba:[.1,-.18],k:9,w:17}});
 txt('2X',335,150,210,'#fff','center',52);txt('EVERY DAY',335,322,96,'#fff','center',34);txt('DAY 78',335,530,152,'#ffd93c','center',48);
 return cv.toDataURL('image/png')};
