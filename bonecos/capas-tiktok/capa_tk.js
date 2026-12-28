// capa segura para TikTok: tudo que importa entre y=167 e y=1060 (de 1280)
window.capa=()=>{K=VW/720;J={x:0,y:0,w:720,h:1280};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 c.save();c.beginPath();c.moveTo(0,0);c.lineTo(720,0);c.lineTo(720,430);c.lineTo(0,515);c.clip();raios(210,340,'#ff8a5c','#b3303a',16);mostra('halter',200,232,126,0,1.5,[0,0,.05]);bon('voce',200,597,1.17,{E:{p:[-60,-305],m:[-92,-190],punho:1,fr:1},D:{p:[60,-315],m:[92,-190],punho:1,fr:1},f:{lid:1,fixo:1,bh:[-5,-5],ba:[.42,-.42],o:.24,w:17,k:0,cora:.8},fim:()=>suor(6,58,-215,1.2)},1.2);c.restore();
 c.save();c.beginPath();c.moveTo(0,515);c.lineTo(720,430);c.lineTo(720,1280);c.lineTo(0,1280);c.clip();raios(490,640,'#7a4fd0','#150b3d');estrelas(90);const g=c.createRadialGradient(490,640,100,490,640,390);g.addColorStop(0,'rgba(255,205,90,.95)');g.addColorStop(1,'rgba(255,205,90,0)');c.fillStyle=g;c.fillRect(0,0,720,1280);c.restore();
 linha(new Path2D('M-20 517 L740 428'),16,'#fff');
 terraC(490,624,168);bon('voce',188,1300,1.8,{D:{p:[168,-286],m:[150,-170],palma:1,fr:1},E:cint(-1),f:{lid:.46,gx:.2,bh:[0,9],ba:[.1,-.16],k:5,w:14}});
 txt('DAY 1',530,335,108,'#fff','center',30);txt('DAY 78',500,985,104,'#ffc62e','center',30);return cv.toDataURL('image/png')};
