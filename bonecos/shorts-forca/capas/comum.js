// capas verticais: tela logica 720x1280
const tudoR=()=>c.fillRect(-20,-20,760,1320);
const raios=(x,y,a,b,n=20)=>{const g=c.createRadialGradient(x,y,10,x,y,1050);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;tudoR();c.save();c.translate(x,y);c.globalAlpha=.13;c.fillStyle='#fff';for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,0);c.lineTo(110,-1700);c.lineTo(-110,-1700);c.fill()}c.restore()};
const estrelas=n=>{let q=11;const rr=()=>{q=(q*16807)%2147483647;return q/2147483647};c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.35+rr()*.65;c.beginPath();c.arc(rr()*720,rr()*1280,1+rr()*2.2,0,7);c.fill()}c.globalAlpha=1};
const halo=(x,y,r,cor)=>{const g=c.createRadialGradient(x,y,r*.3,x,y,r);g.addColorStop(0,cor);g.addColorStop(1,cor.replace(/[\d.]+\)$/,'0)'));c.fillStyle=g;tudoR()};
const bon=(w,x,y,k,o={},t=1)=>{TT=t;TP.env[w]=[];const g=G(w,0,o);g.o.f.lid=(o.f||{}).lid??g.o.f.lid;c.save();c.translate(x,y);c.scale(k,k);g.fn(t,g.o);c.restore()};
// titulo em linhas, cada uma ajustada a largura
const TITL=(ls,y,rot=-.035,cx=360)=>{c.save();c.translate(cx,y);c.rotate(rot);const L=[];let Y=0;for(const[s,cor,w,max]of ls){c.font='900 100px Poppins,Montserrat,Inter,Arial';const k=Math.min(max||999,100*w/c.measureText(s).width);Y+=k*.5;L.push([s,cor,k,Y]);Y+=k*.5}for(const p of[0,1])for(const[s,cor,k,yy]of L)txt(s,0,yy+(p?0:7),k,p?cor:NV,'center',p?k*.17:k*.27);for(const[s,cor,k,yy]of L)txt(s,0,yy,k,cor);c.restore()};
window.arte=n=>{K=VW/720;c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;TT=1;ARTE[n]();return cv.toDataURL('image/png')};
