const raiosV=(x,y,a,b,n=20)=>{const g=c.createRadialGradient(x,y,10,x,y,900);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-60,-60,840,1400);c.save();c.translate(x,y);c.globalAlpha=.16;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(130,-1700);c.lineTo(-130,-1700);c.fill()}c.restore()};
window.capa=()=>{TP.env={};SH={t:0,d:5};const t=1.02;AMB.capaT={s:[0xfff0d0,3.4,-8,10,12],h:[0xffffff,0x9ab8b0,1.7],ceu:()=>{c.save();c.setTransform(VW/720,0,0,VW/720,0,0);raiosV(360,520,'#7ff0d2','#0b7f86');c.restore()}};
 const CX=640,w=470,h=w*16/9;J={x:CX-w/2,y:330-h*.5,w,h};K=VW/w;
 cena({set:'nada',amb:'capaT',cam:()=>[34,0,2.5,10,0,2.5],faz:()=>({o:{casaM:[-1.15,4.9,-5.5,2.86,.42]},g:[pendura(t,1.02,1.72,2.42,{f:olhG({gx:.1,gy:.35,o:.75,w:19,pup:.68,lid:0})}),posteE(1.02),coisa('sofa',-1.12,1.55,-1,.5,.95)]})},0,1,t);
 tela();J={x:0,y:0,w:720,h:1280};txt('DAY OFF',360,1120,142,'#ffd23c','center',42);return cv.toDataURL('image/png')};
window.pronto=1;
