// desenha.js TRABALHO.json : abre as cenas e grava os quadros (chamado por desenha.py)
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),J=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),M=__dirname+'/../motor/',L=f=>fs.readFileSync(M+f,'utf8');
const pega=(f,ns)=>{const l=L(f).split('\n');return ns.map(n=>l.find(x=>x.startsWith('const '+n+'='))||(()=>{throw Error('motor mudou: '+n)})()).join('\n')};
let b2=L('base.js');b2=b2.slice(b2.indexOf('const wob='),b2.indexOf('function jorge('));const gota=L('base.js').split('\n').find(x=>x.startsWith('const gota='));
const js=`const OL=4.6,NV='#1c1440',PI=Math.PI,sn=Math.sin,W=720;let c,H=0,TT=0;const cv=document.createElement('canvas');c=cv.getContext('2d');
const lerp=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},back=(a,b,x)=>{x=cl((x-a)/(b-a))-1;return 1+2.7*x*x*x+1.7*x*x};
${b2}\n${gota}\n${L('gente.js')}\n${pega('d1.js',['txt','pop'])}\n${pega('pecas.js',['rr_','quad','vinc'])}
/* ---- pecas do redesenho ---- */
const rnd=s=>{let q=s*7919+13;return()=>(q=(q*16807)%2147483647)/2147483647};
const fundo=(...p)=>{const g=c.createLinearGradient(0,0,0,H);p.forEach((k,i)=>g.addColorStop(i/(p.length-1),k));c.fillStyle=g;c.fillRect(-90,-90,W+180,H+180)};
const luz=(x,y,r,cor,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,cor);g.addColorStop(1,cor.replace(/[\\d.]+\\)$/,'0)'));c.save();c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
const borra=(px,f)=>{c.save();c.filter='blur('+px*cv.width/720+'px)';f();c.restore()};
const banho=(cor,modo='multiply',a=1)=>{c.save();c.globalCompositeOperation=modo;c.globalAlpha=a;c.fillStyle=cor;c.fillRect(-90,-90,W+180,H+180);c.restore()};
const vinheta=(a=.6)=>{const g=c.createRadialGradient(360,H/2,H*.35,360,H/2,520);g.addColorStop(0,'rgba(0,0,10,0)');g.addColorStop(1,'rgba(0,0,10,'+a+')');c.fillStyle=g;c.fillRect(-90,-90,W+180,H+180)};
const pisca=(s=0)=>{const x=(TT+s*1.37)%(2.4+s%3*.4);return x<.2?(x<.07?x/.07:x<.11?1:1-(x-.11)/.09):0};
const cara=(o={},s=1)=>{const f={gx:0,gy:.1,bh:[0,0],ba:[.05,-.05],tilt:sn(TT*1.6+s)*.03,turn:0,o:0,w:12,k:5,lid:.1,...o};if(!f.fixo)f.lid=Math.max(f.lid,pisca(s));return f};
// pessoa com o ROSTO em (x,y) e tamanho k (1 = rosto com 104 de altura)
const P=(w,x,y,k,o={})=>{const q=typeof w=='string'?Q[w]:w,e=q.esc||1;c.save();c.translate(x,y+sn(TT*2.1+x)*1.6*k);c.scale(k/e*(o.vira||1),k/e);c.rotate(o.rot||0);c.translate(0,198-(q.cb?46:0));gente(TT,{...o,q,f:cara(o.f,x%5)});c.restore()};
// sentado de frente (joelhos abertos) ou encolhido (joelhos no peito)
const senta=(w,x,y,k,o={})=>{const q=typeof w=='string'?Q[w]:w;c.save();const e=q.esc||1;c.translate(x,y+sn(TT*2.1+x)*1.2*k);c.scale(k/e,k/e);c.translate(0,198);c.save();c.beginPath();c.rect(-400,-700,800,700-68);c.clip();gente(TT,{...o,q,f:cara(o.f,x%5)});c.restore();{const p=new Path2D('M-22 -72 Q0 -64 22 -72');linha(p,34);linha(p,25,q.calca)}
 for(const s of[-1,1]){const J=o.enc?[s*27,-104]:[s*46,-58],F=o.enc?[s*33,-8]:[s*42,-4];membro([s*18,-74],o.enc?[s*50,-60]:[s*36,-80],J,26,q.calca);membro(J,[(J[0]+F[0])/2+s*3,(J[1]+F[1])/2],F,24,q.calca);c.save();c.translate(F[0],F[1]+8);c.scale(s,1);forma(new Path2D('M-12 0 L-12 -13 Q3 -21 15 -10 Q23 -4 19 0 Z'),q.sap,4);c.restore()}
 if(o.frente)o.frente();c.restore()};
const maoNaCabeca=s=>m_(s,41,-222,96,-120,{ab:1,fr:1,r:-s*.5});
const cidade=(y,cores,o={})=>{const r=rnd(o.s||3);let x=-40;while(x<760){const w=34+r()*46,h=(o.h||150)*(.35+r()*.75),k=cores[Math.floor(r()*cores.length)];c.fillStyle=k;c.fillRect(x,y-h,w,h+4);if(r()<.35)c.fillRect(x+w*.4,y-h-22,w*.2,24);if(o.jan){c.fillStyle=o.jan;for(let a=x+6;a<x+w-7;a+=11)for(let b=y-h+9;b<y-6;b+=14)if(r()<(o.den||.45)){c.globalAlpha=.55+.45*sn(TT*2+a*b);c.fillRect(a,b,5,7)}c.globalAlpha=1}else{c.fillStyle='rgba(255,255,255,.25)';for(let b=y-h+8;b<y-6;b+=13)c.fillRect(x+5,b,w-10,3)}x+=w+2+r()*8}};
const estrelas=(n,h,s=4)=>{const r=rnd(s);c.fillStyle='#fff';for(let i=0;i<n;i++){const x=r()*720,y=r()*h;c.globalAlpha=.35+.6*Math.abs(sn(TT*2.2+i*1.7));c.beginPath();c.arc(x,y,.8+r()*2,0,7);c.fill()}c.globalAlpha=1};
const tijolos=(a,b,h)=>{c.fillStyle=a;c.fillRect(-90,-90,900,h+90);const r=rnd(5);for(let y=-20,l=0;y<h;y+=30,l++)for(let x=-60+(l%2)*34;x<760;x+=68){c.fillStyle=b[Math.floor(r()*b.length)];c.fillRect(x,y,63,25)}};
const lagrimas=(X,Y,n=1)=>{for(const s of[-1,1])for(let i=0;i<n;i++){const l=(TT*.9+i/n+(s>0?.4:0))%1;gota(s*24+X,Y+14+l*34,4.6*(1-l*.3),0)}};
const confete=(n,s=2)=>{const r=rnd(s),K=['#e2483c','#ffd23c','#4a79d8','#d84fa0','#3fb489'];for(let i=0;i<n;i++){const x0=r()*760-20,v=150+r()*170,y=((r()*900+TT*v)%(H+80))-40,g=r()*7,w=16+r()*22;c.save();c.translate(x0+sn(TT*3+g)*22,y);c.rotate(g+TT*(2+r()*3));c.scale(1,.35+.65*Math.abs(sn(TT*6+g)));c.fillStyle=K[i%5];c.beginPath();c.roundRect(-w/2,-6,w,12,4);c.fill();c.restore()}};
${fs.readFileSync(J.cenas,'utf8')}
window.faz=(i,w,h,t,d)=>{if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}const k=w/720;H=h/k;TT=t+i*.71;c.setTransform(k,0,0,k,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';c.save();(CENAS[i]||(()=>{throw Error('falta desenhar o plano '+(i+1))}))(t,t/d,d);c.restore();return cv.toDataURL('image/jpeg',.94).slice(23)};window.pronto=1`;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERRO',e.message);process.exit(1)});await p.setContent('<body></body>');await p.addScriptTag({content:js});await p.waitForFunction('window.pronto',{timeout:15000});
for(const s of J.planos){if(J.prova){for(const u of[.08,.5,.93])fs.writeFileSync(`${J.pasta}/${String(s.i+1).padStart(3,'0')}_${u}.jpg`,Buffer.from(await p.evaluate(a=>faz(...a),[s.i,s.w,s.h,s.d*u,s.d]),'base64'));continue}
 const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',J.fps,'-i','-','-c:v','libx264','-crf','12','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',`${J.pasta}/${String(s.i+1).padStart(3,'0')}.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let n=0;n<s.n;n++){const q=Buffer.from(await p.evaluate(a=>faz(...a),[s.i,s.w,s.h,n/J.fps,s.d]),'base64');if(!f.stdin.write(q))await new Promise(r=>f.stdin.once('drain',r))}
 f.stdin.end();if(await new Promise(r=>f.on('close',r)))process.exit(1)}
await b.close()})().catch(e=>{console.log('ERRO',e.message);process.exit(1)});
