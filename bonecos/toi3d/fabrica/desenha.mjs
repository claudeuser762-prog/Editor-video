// Desenha os quadros do estilo toi3d dentro da fabrica: fundo 3D pronto + gente 2D viva + frente 3D + legenda.
// node desenha.mjs OBRA DIR LISTA K      LISTA = "a:b" ou "id@.45,id@.9"      node desenha.mjs OBRA capa ARQ.png K
import fs from 'node:fs';import {pathToFileURL,fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const B=new URL('../kit/biblioteca/base/',import.meta.url),{createCanvas,loadImage,GlobalFonts}=createRequire(fileURLToPath(new URL('x.js',B)))('@napi-rs/canvas');
const {mover,atuar,doCorpo,DUR}=await import(new URL('movimentos.mjs',B)),{E,fala,pisca}=await import(new URL('expressoes.mjs',B)),{chaoDe,esqueleto}=await import(new URL('juntas.mjs',B)),{svg,T:TINTA}=await import(new URL('desenho.mjs',B)),{F}=await import('./familia.mjs');
for(const d of['/usr/share/fonts/opentype/inter','/usr/share/fonts/truetype/inter'])if(fs.existsSync(d))GlobalFonts.loadFontsFromDir(d);
// ---- curvas de camera (as do kit): comecam e param macias
const bez=(x,x1,y1,x2,y2)=>{if(x<=0)return 0;if(x>=1)return 1;let a=0,b=1,s;for(let i=0;i<22;i++){s=(a+b)/2;if(3*(1-s)**2*s*x1+3*(1-s)*s*s*x2+s**3<x)a=s;else b=s}return 3*(1-s)**2*s*y1+3*(1-s)*s*s*y2+s**3};
export const pico=x=>bez(x,.825,0,.15,1),suave=x=>bez(x,.695,0,.29,1),freio=x=>bez(x,.35,0,0,1),tardio=x=>bez(x,1,0,.75,1),longa=x=>bez(x,.37,0,.33,.98);
const CUR={pico,suave,freio,tardio,longa};
const [,,OBRA,DIR,LISTA,K_='1']=process.argv,K=+K_,J=f=>JSON.parse(fs.readFileSync(`${OBRA}/${f}`,'utf8')),TX=J('textos.json'),HZ=TX.formato=='horizontal',[LX,LY]=HZ?[1280,720]:[720,1280],W=Math.round(LX*K*(HZ?1:1.5)),H=Math.round(LY*K*(HZ?1:1.5)),U=W/LX;
const TP=J('tempo.json'),FD=`${OBRA}/${process.env.FUNDOS||'fundos'}`,mod=await import(pathToFileURL(`${OBRA}/cenas.mjs`)),C=mod.cenas,VOZ={voce:'leo',...(mod.voz??{})},LEG=!HZ&&fs.existsSync(`${OBRA}/s1/leg.json`)?J('s1/leg.json'):[];
const IM=new Map(),img=async f=>{if(!IM.has(f)){if(IM.size>6)IM.delete(IM.keys().next().value);IM.set(f,await loadImage(f))}return IM.get(f)};
const lim=(x,a,b)=>x<a?a:x>b?b:x,pr=x=>lim(x,0,1);
// quando: segundos, negativo = antes do fim, "@palavra" = na palavra falada
const qd=(s,q)=>typeof q=='string'?(s.w?.[q.slice(1).toLowerCase()]??(()=>{throw Error(`plano ${s.id}: nao existe a palavra ${q} (${Object.keys(s.w??{})})`)})()):q<0?s.d+q:q;
const trilha=(s,v,t,log)=>{if(typeof v=='number')return v;const [a,de=0,M=[]]=v;let r=log?Math.log(a):a;r+=de*t;for(const [w,d,q,c='pico'] of M)r+=(log?Math.log(q):q)*CUR[c]((t-qd(s,w))/d);return log?Math.exp(r):r};
// ajuda para as cenas
const api={mover,atuar,E,F,fala,pisca,DUR,pico,suave,freio,tardio,longa,lim,pr,
 mao:(n,p,l='D')=>{const d=F[n].d;return doCorpo(d,p,esqueleto({...d,pose:p}).br[l].mao)},chaoDe};
const cv=(w=W,h=H)=>{const c=createCanvas(w,h);return[c,c.getContext('2d')]},[base,g]=cv(),[gen,gg]=cv();
async function plano(s,t,i){const c=C[s.id];if(!c)throw Error('falta a cena '+s.id);const p=JSON.parse(fs.readFileSync(`${FD}/p_${c.fundo??s.id}.json`)),id=c.fundo??s.id,bg=await img(`${FD}/b_${id}.jpg`),q=c.cam??{},BW=bg.width,BH=bg.height,esc=BW/(HZ?2304:1296);
  // camera: z = 1 mostra o fundo inteiro; x,y = -1 a 1 dentro da folga que sobra
  const z=Math.max(1,trilha(s,q.z??[1.12,.022],t,1)),S=W/BW*z,fx=(BW*S-W)/2,fy=(BH*S-H)/2,tr=q.treme?qd(s,q.treme[0]):1e9,tm=t>=tr?Math.exp(-(t-tr)*6)*(q.treme[1]??10)*U:0;
  const X=-fx-lim(trilha(s,q.x??[0,.03],t)+.02*Math.sin(t*.9+i%7),-1,1)*fx+tm*Math.sin(t*61),Y=-fy-lim(trilha(s,q.y??[0,0],t)+.02*Math.sin(t*.7+1),-1,1)*fy+tm*Math.cos(t*53);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#1a0f33';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';g.drawImage(bg,X,Y,BW*S,BH*S);
  const st={id:s.id,d:s.d,w:s.w??{},q:x=>qd(s,x),i,T:s.t+t},G=[];
  for(const [n,fn] of Object.entries(c.gente??{})){const pe=p.g[n];if(!pe)throw Error(`plano ${s.id}: ${n} nao tem lugar no fundos.py`);const quem=n.split('_')[0],P=F[quem]??mod.elenco?.[quem];if(!P)throw Error('quem e '+quem+'?');
    let r=fn(t,st,api);if(!r)continue;if(!r.pose)r={pose:r};const d=r.d?{...P.d,...r.d}:P.d,ch=chaoDe(d),k=pe[2]*esc*S*(r.k??1),ve=Object.keys(TP.env).find(v=>(VOZ[v]??v)==quem),som=ve&&!r.calado?(TP.env[ve][i]??0):0;
    let rosto=r.pose.rosto;if(som>.14)rosto=fala(t,rosto);
    const x=X+pe[0]*esc*S+(r.dx??0)*k,y=Y+pe[1]*esc*S-ch*k+(r.dy??0)*k;
    G.push({z:pe[3]+(r.z??0),x,y,k,ch,r,s:`<g transform="translate(${x} ${y}) scale(${k})">${r.antes??''}</g>`+P.desenha({x,y,k,pose:{...r.pose,rosto}},r.d)+`<g transform="translate(${x} ${y}) scale(${k})">${r.depois??''}</g>`})}
  G.sort((a,b)=>b.z-a.z);const di=new Set(c.diante??[]),junta=async L=>{if(!L.length)return;
    g.save();g.filter=`blur(${6*U}px)`;for(const a of L)if(!a.r.semSombra){g.globalAlpha=.34*(1-pr((a.r.pose.ar??0)/260));g.fillStyle='#2c1252';g.beginPath();g.ellipse(a.x+(a.r.pose.x??0)*a.k,a.y+a.ch*a.k,104*a.k,15*a.k,0,0,7);g.fill()}g.restore();
    gg.globalCompositeOperation='source-over';gg.clearRect(0,0,W,H);gg.drawImage(await loadImage(Buffer.from(svg(L.map(a=>a.s).join(''),W,H))),0,0,W,H);
    const L2=c.luz;if(L2){gg.globalCompositeOperation='source-atop';if(L2.sombra){const [cor,f]=L2.sombra;gg.globalAlpha=f;gg.globalCompositeOperation='source-atop';gg.fillStyle=cor;gg.fillRect(0,0,W,H)}
      for(const [px,py,rr,cor,f] of L2.focos??[]){const a=X+px*BW*S,b=Y+py*BH*S,R=rr*BW*S,gr=gg.createRadialGradient(a,b,0,a,b,R);gr.addColorStop(0,cor);gr.addColorStop(1,cor+'00');gg.globalAlpha=typeof f=='function'?f(t):f;gg.fillStyle=gr;gg.fillRect(0,0,W,H)}gg.globalAlpha=1}
    g.drawImage(gen,0,0)};
  await junta(G.filter((a,j)=>!di.has(Object.keys(c.gente)[j])&&!a.r.diante));
  if(p.frente)g.drawImage(await img(`${FD}/m_${id}.png`),X,Y,BW*S,BH*S);
  await junta(G.filter(a=>a.r.diante));
  // clarao do lugar (tv, abajur, fogo): soma por cima de tudo
  for(const [px,py,rr,cor,f] of c.brilho??[]){const a=X+px*BW*S,b=Y+py*BH*S,R=rr*BW*S,gr=g.createRadialGradient(a,b,0,a,b,R);gr.addColorStop(0,cor);gr.addColorStop(1,cor+'00');g.save();g.globalCompositeOperation='screen';g.globalAlpha=typeof f=='function'?f(t):f;g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  // extra: desenho em coordenadas de tela 720x1280 ou 1280x720
  const ex=c.extra?.(t,st,api);if(ex)g.drawImage(await loadImage(Buffer.from(svg(`<g transform="scale(${U})">${ex}</g>`,W,H))),0,0,W,H);
  // passagens: corte seco e o padrao
  const en=c.entra;if(en=='memoria'&&t<.28){g.fillStyle=`rgba(44,4,106,${(1-t/.28)**1.3})`;g.fillRect(0,0,W,H)}
  if(en=='impacto'&&t<.09){g.save();g.globalCompositeOperation='difference';g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.restore()}
  if(en=='chicote'&&t<.24){const f=(1-t/.24)**2,[a,q2]=cv();q2.drawImage(base,0,0);for(let j=0;j<9;j++){g.globalAlpha=1/(j+1);const dx=(f*W*.5)+(j-4)*f*W*.05;g.drawImage(a,dx-(dx>0?0:0),0,W,H);if(dx>0)g.drawImage(a,0,0,2,H,0,0,dx,H)}g.globalAlpha=1}
  if(en=='tapa'&&t<.3){const x0=W*(-.1+1.5*freio(t/.3));g.fillStyle=c.tapaCor??'#2c1a4a';g.beginPath();g.moveTo(x0,0);g.quadraticCurveTo(x0-W*.18,H/2,x0,H);g.lineTo(W*1.6,H);g.lineTo(W*1.6,0);g.fill()}}
function legenda(T){const l=LEG.find(q=>T>=q.a&&T<q.b);if(!l)return;let f=64*U;const fo=()=>{g.font=`900 ${f}px "Inter Black","Inter"`;return l.p.map(w=>g.measureText(w[0]).width)};let m=fo(),es=g.measureText(' ').width*1.1;const tot=()=>m.reduce((a,b)=>a+b,0)+es*(m.length-1);while(tot()>W*.86){f*=.94;m=fo();es=g.measureText(' ').width*1.1}
  const po=.86+.14*freio((T-l.a)/.12),sh=TP.sh.findLast(s=>T>=s.t),y=(C[sh.id].leg??960)*U;let x=-tot()/2;g.save();g.translate(W/2,y);g.scale(po,po);g.textBaseline='alphabetic';g.lineJoin='round';
  l.p.forEach((w,j)=>{const ativa=T>=w[1]-.03&&(j+1>=l.p.length||T<l.p[j+1][1]-.03);g.strokeStyle='#2c046a';g.lineWidth=15*U;g.strokeText(w[0],x,0);g.fillStyle=ativa?'#ffd23c':'#ffffff';g.fillText(w[0],x,0);x+=m[j]+es});g.restore()}
async function quadro(i){const T=i/25,s=TP.sh.findLast(s=>T>=s.t-1e-6)??TP.sh[0];await plano(s,T-s.t,i);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;legenda(T);return base}
if(DIR=='capa'){const c=mod.capa;const s={id:'capa',t:0,d:4,w:{}};C.capa=c;await plano(s,c.t??1,0);const k=c.k??1;if(c.texto){const L=c.texto;for(const o of L){const f=o.f*U;g.save();g.translate(o.x*U,o.y*U);g.rotate((o.g??0)*Math.PI/180);g.textAlign='center';g.lineJoin='round';g.font=`900 ${f}px "Inter Black","Inter"`;g.strokeStyle='#2c046a';g.lineWidth=f*.26;g.strokeText(o.t,0,0);g.fillStyle=o.cor??'#fff';g.fillText(o.t,0,0);g.restore()}}fs.writeFileSync(LISTA,base.toBuffer('image/png'));process.exit()}
fs.mkdirSync(DIR,{recursive:true});let q;if(/^\d+:\d+$/.test(LISTA)){const[a,z]=LISTA.split(':').map(Number);q=[];for(let i=a;i<z;i++)q.push(i)}else q=LISTA.split(',').map(x=>{const[id,f]=x.split('@'),s=TP.sh.find(s=>s.id==id);return Math.round((s.t+s.d*(+f))*25)});
const t0=Date.now();let n=0;for(const i of q){const A=`${DIR}/${String(i).padStart(5,'0')}.jpg`;if(/:/.test(LISTA)&&fs.existsSync(A))continue;try{const b=await quadro(i);fs.writeFileSync(A+'.t',b.toBuffer('image/jpeg',93));fs.renameSync(A+'.t',A);n++}catch(e){console.log('ERRO quadro',i,String(e.stack).slice(0,500));process.exit(1)}}
console.log(n,'quadros',((Date.now()-t0)/1000).toFixed(0)+'s');
