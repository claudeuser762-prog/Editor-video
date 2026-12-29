// capa: segura a Terra com uma mao e tem medo de abracar a irma
window.capa=()=>{K=VW/720;J={x:0,y:0,w:720,h:1280};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 raios(190,330,'#6a45c9','#140a3a',18);estrelas(90);
 let g=c.createRadialGradient(190,330,110,190,330,470);g.addColorStop(0,'rgba(255,205,90,.95)');g.addColorStop(1,'rgba(255,205,90,0)');c.fillStyle=g;c.fillRect(0,0,720,1280);
 g=c.createRadialGradient(560,820,20,560,820,300);g.addColorStop(0,'rgba(255,120,120,.55)');g.addColorStop(1,'rgba(255,120,120,0)');c.fillStyle=g;c.fillRect(0,0,720,1280);
 c.save();c.translate(-177,-320);terraC(360,640,142);c.restore();
 bon('voce',282,1206,2.32,{E:{p:[-42,-316],m:[-112,-200],palma:1,fr:1},D:frt(1,30,-104,{ab:1}),lean:-3,f:{lid:.1,gx:.65,gy:.35,bh:[10,10],ba:[-.36,.36],k:-8,w:15,lagr:.9,pup:.95},fim:()=>suor(4,58,-215,1.1)},1.2);
 bon('bia',553,1206,2.3,{E:{p:[-92,-122],m:[-66,-74],ab:1,fr:1},D:{p:[84,-122],m:[62,-74],ab:1,fr:1},f:{lid:.04,gx:-.65,gy:-.5,bh:[8,8],ba:[-.3,.3],k:-4,w:12,pup:1.1}},1.1);
 txt('TOO',528,236,112,'#fff','center',30);txt('STRONG',528,340,76,'#fff','center',26);txt('TO HUG',528,440,86,'#ffd23c','center',28);return cv.toDataURL('image/png')};
