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
