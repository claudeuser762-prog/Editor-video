// enquadramento vertical por plano: [centro x, largura visivel, centro y]; sem valor = automatico
const V=window.__V||{};
// caixa dos elementos presos a tela: [dx,dy,escala] no espaco 1280x720
const ZP=window.__ZP||{};
for(const k in D)D[k].id=k;
const VC={};
const vista=(s)=>{if(VC[s.id])return VC[s.id];const P0=D[s.id],m=V[s.id]||[];const q=.6,[fv,x,y,z]=P0.cam(q);let g=[];try{J={x:0,y:0,w:W,h:H};TT=s.t+q*s.d;SHx=s;cam.fov=fv;cam.clearViewOffset();cam.position.set(x,y,z);const a=P0.cam(q);cam.lookAt(a[4],a[5],0);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);g=P0.faz(q*s.d,s.d,TT).g.map(v=>{const X=v.pos.x-x,D_=z-v.pos.z;return 640+X/(D_*Math.tan(fv*PI/360))*360})}catch(e){console.log('ERRO vista',s.id,e.message)}
 g=g.filter(v=>v>-50&&v<1330);const a=g.length?Math.min(...g):640,b=g.length?Math.max(...g):640;const w=m[1]||Math.max(660,(b-a)+400),cx=m[0]||(a+b)/2,h=w*16/9;return VC[s.id]={x:cx-w/2,y:(m[2]||375)-h*.475,w,h}};
let SHx;
const tela=()=>{K=VW/720;c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1};
const LEG=window.__L||[];const TIT=window.__TIT;
function legenda(t){const g=LEG.find(g=>t>=g.a&&t<g.b);if(!g)return;let sz=66;const med=()=>{c.font=`900 ${sz}px Poppins,Montserrat,Inter,Arial`;const e=c.measureText(' ').width;return[g.p.map(w=>c.measureText(w[0]).width),e]};let[L,e]=med();let T=L.reduce((a,b)=>a+b,0)+e*(L.length-1);if(T>600){sz*=600/T;[L,e]=med();T=L.reduce((a,b)=>a+b,0)+e*(L.length-1)}
 const k=.86+.14*back(g.a,g.a+.14,t);c.save();c.translate(360,930);c.scale(k,k);let x=-T/2;const it=g.p.map((w,i)=>{const X=x+L[i]/2;x+=L[i]+e;return[w[0],X,t>=w[1]-.03&&t<(g.p[i+1]?g.p[i+1][1]-.03:g.b)]});for(const o of[1,0])for(const[w,X,on]of it)txt(w,X,0,sz,o?NV:on?'#ffd23c':'#fff','center',o?20:0);c.restore()}
function titulo(t,l){if(!l)return;const k=back(.1,.4,t)*(1-ss(l.f-.25,l.f,t));if(k<=0)return;pop(k,360,l.y||292,()=>l.x.forEach((s,i)=>{txt(s,0,i*62,54,i%2?'#ffc62e':'#fff','center',18)}))}
window.quadro=t=>{let i=0;while(i<TP.sh.length-1&&t>=TP.sh[i+1].t-1e-6)i++;const s=TP.sh[i],P0=D[s.id],u=t-s.t;J=vista(s);K=VW/J.w;cena(P0,u,s.d,t);const a=i?D[TP.sh[i-1].id].dia:null;tela();J={x:0,y:0,w:720,h:1280};if(P0.dia)HUD(P0.dia,u,!a||a[0]!==P0.dia[0]);titulo(t,TIT);const F=window.__FIM;if(F&&t>TP.end-F.d)titulo(t-(TP.end-F.d),{...F,f:99});legenda(t);return cv.toDataURL('image/jpeg',.94)};
window.pronto=1;

window.capa=()=>{K=VW/720;J={x:0,y:0,w:720,h:1280};c.setTransform(K,0,0,K,0,0);c.filter='none';c.globalAlpha=1;
 c.save();c.beginPath();c.moveTo(0,0);c.lineTo(720,0);c.lineTo(720,400);c.lineTo(0,490);c.clip();raios(225,250,'#ff8a5c','#b3303a',16);mostra('halter',205,104,165,0,1.5,[0,0,.05]);bon('voce',205,582,1.53,{E:{p:[-60,-305],m:[-92,-190],punho:1,fr:1},D:{p:[60,-315],m:[92,-190],punho:1,fr:1},f:{lid:1,fixo:1,bh:[-5,-5],ba:[.42,-.42],o:.24,w:17,k:0,cora:.8},fim:()=>suor(6,58,-215,1.2)},1.2);c.restore();
 c.save();c.beginPath();c.moveTo(0,490);c.lineTo(720,400);c.lineTo(720,1280);c.lineTo(0,1280);c.clip();raios(462,600,'#7a4fd0','#150b3d');estrelas(90);const g=c.createRadialGradient(462,600,120,462,600,430);g.addColorStop(0,'rgba(255,205,90,.95)');g.addColorStop(1,'rgba(255,205,90,0)');c.fillStyle=g;c.fillRect(0,0,720,1280);c.restore();
 linha(new Path2D('M-20 492 L740 398'),16,'#fff');
 terraC(462,590,188);bon('voce',240,1322,1.87,{D:{p:[116,-296],m:[128,-180],palma:1,fr:1},E:cint(-1),f:{lid:.46,gx:.2,bh:[0,9],ba:[.1,-.16],k:5,w:14}});
 txt('DAY 1',535,300,104,'#fff','center',30);txt('DAY 78',360,1130,158,'#ffc62e','center',42);return cv.toDataURL('image/png')};
