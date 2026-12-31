/* leitura.js: do arquivo de vídeo ao projeto editável. Passa por todos os quadros (duas vezes) e junta: cortes, cenas, câmera, elementos, textos, efeitos e som. */
(()=>{
const{lim,val,simplifica,ideia}=RC;
/* ---------- contas em segundo plano ---------- */
const nW=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1));let eq=null,ult=0;const esp=new Map();
const equipe=()=>eq||(eq=Array.from({length:nW},()=>{const w=new Worker('visao.js');w.livre=true;w.onmessage=e=>{const m=e.data;if(m.prog!=null){w.prog&&w.prog(m.prog);return}const p=esp.get(m.id);esp.delete(m.id);w.livre=true;roda();m.erro?p[1](new Error(m.erro)):p[0](m.r)};w.onerror=e=>{for(const[,p]of esp)p[1](new Error('Falha na conta em segundo plano: '+e.message));esp.clear()};return w}));
const fila=[];const roda=()=>{for(const w of equipe())if(w.livre&&fila.length){const t=fila.shift();w.livre=false;w.prog=t.prog;w.postMessage(t.m,t.tr)}};
const conta=RC.conta=(f,d,tr,prog)=>new Promise((ok,no)=>{const id=++ult;esp.set(id,[ok,no]);fila.push({m:{id,f,d},tr:tr||[],prog});roda()});
const novoC=(w,h,ler)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:!!ler,alpha:false})]};RC.novoC=novoC;
const parado=()=>{if(RC.parar)throw new Error('Parado por você.')};
const paraBlob=(c,t,q)=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('Memória insuficiente para a imagem.')),t,q));

RC.reconstroi=async(blob,op,prog)=>{
 const t0=performance.now(),passo=(n,f,x)=>prog&&prog(n,f,x),R={tempos:{}},marca=k=>R.tempos[k]=Math.round((performance.now()-t0)/1000);RC.parar=false;
 RC.limpaArq();const ext=/webm/.test(blob.type)?'webm':'mp4',FN='midia/fonte.'+ext;RC.poeArq(FN,blob);const F=RC.filme(FN);passo('Abrindo o vídeo',0);await F.abre();await F.ritmo();
 const cap=Math.min(1,1920/Math.max(F.w,F.h)),W=Math.round(F.w*cap/2)*2,H=Math.round(F.h*cap/2)*2,{fps,n}=F,P=RC.novoP(W,H,fps,n);
 P.origem={titulo:op.titulo||'Vídeo',autorizado:op.autorizado||'',link:op.link||'',autor:op.autor||''};P.fonte={arq:FN,quadros:F.tempos.length,w:F.w,h:F.h,variavel:F.variavel};
 /* 1. todos os quadros, em tamanho de análise */
 const lado=n<=5400?192:n<=14000?144:112,w=Math.round((W>=H?lado:lado*W/H)/4)*4,h=Math.round((W>=H?lado*H/W:lado)/4)*4,wh=w*h,MW=32,MH=18,G=new Uint8Array(n*wh),mini=new Uint8Array(n*MW*MH*3),[ca,ga]=novoC(w,h,1);ga.imageSmoothingQuality='high';
 const lx=Uint8Array.from({length:w},(_,x)=>x*MW/w|0),ly=Uint8Array.from({length:h},(_,y)=>y*MH/h|0);let ant=null,lidos=0;
 for(let q=0;q<n;q++){parado();const s=await F.quadro((q+.5)/fps,'le');if(s===ant&&q){G.copyWithin(q*wh,(q-1)*wh,q*wh);mini.copyWithin(q*MW*MH*3,(q-1)*MW*MH*3,q*MW*MH*3)}else if(s){lidos++;s.draw(ga,0,0,w,h);const d=ga.getImageData(0,0,w,h).data,m=new Float32Array(MW*MH*3),c=new Float32Array(MW*MH),o=q*wh;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2],j=ly[y]*MW+lx[x];G[o+i]=(r*77+g*150+b*29)>>8;m[j*3]+=r;m[j*3+1]+=g;m[j*3+2]+=b;c[j]++}for(let j=0;j<MW*MH;j++)for(let k=0;k<3;k++)mini[(q*MW*MH+j)*3+k]=m[j*3+k]/c[j]}ant=s;if(q%12===0){passo('Lendo todos os quadros',q/n,q+' de '+n);await new Promise(r=>setTimeout(r))}}
 F.fecha('le');P.fonte.lidos=lidos;marca('quadros');
 /* 2. cortes, fusões e clarões */
 passo('Achando cada corte',0);const C=await conta('cortes',{mini,G,n,w,h,fps});P.cortes=C.cortes.map(({w,...c})=>c);marca('cortes');
 /* cor de fundo de cada cena e quanto da tela ela ocupa (fundo liso de letreiro, por exemplo) */
 {const L=[0,...P.cortes.map(c=>c.q),n];P.fundos=[];for(let i=0;i<L.length-1;i++){const o=Math.min(n-1,(L[i]+L[i+1])>>1)*MW*MH*3,H=new Map();for(let k=0;k<MW*MH;k++){const j=o+k*3,c=(mini[j]>>4)<<8|(mini[j+1]>>4)<<4|mini[j+2]>>4,v=H.get(c)||[0,0,0,0];v[0]++;v[1]+=mini[j];v[2]+=mini[j+1];v[3]+=mini[j+2];H.set(c,v)}let m=[0];for(const v of H.values())if(v[0]>m[0])m=v;const cor=[1,2,3].map(k=>Math.round(m[k]/m[0]));let p=0;for(let k=0;k<MW*MH;k++){const j=o+k*3;if(Math.abs(mini[j]-cor[0])+Math.abs(mini[j+1]-cor[1])+Math.abs(mini[j+2]-cor[2])<60)p++}P.fundos.push({cor,parte:+(p/MW/MH).toFixed(3)})}}
 const LG=c=>c.tipo==='fusao'||c.tipo==='passagem';/* 3. cenas: câmera e o que se mexe */
 const L=[0,...C.cortes.flatMap(c=>LG(c)?[c.de,c.ate]:[c.q]),n],Z=[];for(let i=0,k=0;i<=C.cortes.length;i++){const a=C.cortes[i-1],z=C.cortes[i];Z.push({a:a?(LG(a)?a.ate:a.q):0,z:z?(LG(z)?z.de:z.q):n,ent:a||null,sai:z||null})}
 let fe=0;await Promise.all(Z.map(async(c,i)=>{if(c.z<=c.a){c.z=c.a+1}const g=G.slice(c.a*wh,c.z*wh);c.r=await conta('cena',{G:g,w,h,n:c.z-c.a,fps},[g.buffer]);fe+=c.z-c.a;passo('Medindo câmera e movimento',fe/n,'cena '+(i+1)+' de '+Z.length)}));marca('camera');
 const TR=Object.fromEntries(P.trilhas.map(t=>[t.id,t]));let ie=0;
 for(let i=0;i<Z.length;i++){parado();const c=Z[i],r=c.r,nm='cena_'+String(i+1).padStart(3,'0'),N=c.z-c.a;passo('Montando as cenas',i/Z.length,'cena '+(i+1)+' de '+Z.length);await new Promise(r=>setTimeout(r));
  const video=(id,a,z,rec,ex)=>({id,tipo:'video',ini:a,fim:z,de:a,arq:FN,w:(rec?rec[2]:1)*W,h:(rec?rec[3]:1)*H,...(rec?{rec}:{}),kf:rec?{x:[[a,rec[0]+rec[2]/2]],y:[[a,rec[1]+rec[3]/2]]}:{},...ex});
  let it=null;const cx=junta(r.caixas||[],6),ar=cx.reduce((s,c)=>s+(c[2]-c[0])*(c[3]-c[1]),0),fundo=r.tipo==='lisa'||r.tipo==='imagem'||N>=8&&(r.p50<.12||r.p50<.42&&ar<.75);
  if(fundo&&N>1){it=await imagemDaCena(F,c,r,nm,P,w,h).catch(e=>{console.warn(e);return null})}
  if(it){TR.cenas.itens.push(it);c.it=it;if(r.tipo==='mexe')for(const b of cx){const rec=[lim(b[0],0,1),lim(b[1],0,1),b[2]-b[0],b[3]-b[1]];if(rec[2]*rec[3]<.0008)continue;const e=video('elem_'+String(++ie).padStart(3,'0'),c.a,c.z,rec,{cena:nm,chave:{arq:it.arq,w:it.w,h:it.h,kf:RC.copia(it.kf)}});e.kf={x:[[c.a,b[0]+rec[2]/2]],y:[[c.a,b[1]+rec[3]/2]]};TR.elementos.itens.push(e)}}
  else{it=video(nm,c.a,c.z);TR.cenas.itens.push(it);c.it=it;c.video=1;/* a câmera medida fica anotada: o modelo do tipo usa */if(r.T&&!r.parada){it.camera=resumeCam(r,c,w,h)}}
  it.cena=nm}
 /* 4. fusões: entre duas cenas montadas, a segunda entra por opacidade; com filmagem, o trecho fica como no original */
 for(let i=1;i<Z.length;i++){const c=Z[i].ent;if(!c||!LG(c))continue;const A=Z[i-1],B=Z[i],pr=t=>TR.elementos.itens.some(e=>e.cena===t.it.cena);if(c.tipo==='fusao'&&!A.video&&!B.video&&!pr(A)&&!pr(B)){estica(A.it,c.ate,1);estica(B.it,c.de,-1);B.it.kf.opacidade=simplifica(c.w.map((v,j)=>[c.de-1+j,v]).filter(z=>z[0]>=c.de),.012)}
  else TR.cenas.itens.push(video2(c.tipo+'_'+String(i).padStart(3,'0'),c.de,c.ate,FN,W,H,c.tipo))}
 TR.cenas.itens.sort((a,b)=>a.ini-b.ini);
 P.efeitos=C.claroes.map(c=>({tipo:'clarao',...c}));
 marca('cenas');
 /* 5. som */
 passo('Separando o som',0);await somDoVideo(F,P,(f,x)=>passo('Separando o som',f,x)).catch(e=>{console.warn('som',e);P.semSom=String(e.message||e)});marca('som');
 /* 6. textos */
 if(op.textos!==false)await RC.leTextos(F,P,{G,w,h,Z},op,passo).catch(e=>{if(RC.parar)throw e;console.error(e);P.semTexto=String(e.message||e)});marca('textos');
 F.fecha();P.tempos=R.tempos;return P};

const video2=(id,a,z,arq,W,H,tipo)=>({id,tipo:'video',ini:a,fim:z,de:a,arq,w:W,h:H,kf:{},transicao:tipo,cena:id});
/* junta as caixas mais próximas até sobrar no máximo m */
const junta=(C,m)=>{C=C.map(c=>[...c]);const un=(a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])],ar=c=>(c[2]-c[0])*(c[3]-c[1]);while(C.length>1){let mi=1e9,p=null;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const u=ar(un(C[i],C[j]))-ar(C[i])-ar(C[j]);if(u<mi){mi=u;p=[i,j]}}if(C.length<=m&&mi>.002)break;const n=un(C[p[0]],C[p[1]]);C.splice(p[1],1);C[p[0]]=n}return C};RC.junta=junta;
/* continua o movimento da câmera na mesma velocidade até a ponta da fusão */
function estica(it,q,s){for(const p of['x','y','escala','giro']){const k=it.kf[p];if(!k||k.length<2)continue;const a=s>0?k[k.length-1]:k[0],o=s>0?a[0]-6:a[0]+6,b=[o,val(k,o,p)],v=(a[1]-b[1])/(a[0]-b[0]);s>0?k.push([q,a[1]+v*(q-a[0])]):k.unshift([q,a[1]+v*(q-a[0])])}if(s>0)it.fim=Math.max(it.fim,q);else it.ini=Math.min(it.ini,q)}
const kfCam=(r,c,w,h,o=[0,0],k=1)=>{const X=[],Y=[],E=[],G=[];r.T.forEach((t,j)=>{const q=c.a+j,e=Math.hypot(t[0],t[1]);X.push([q,.5+(t[0]*o[0]-t[1]*o[1]+t[2])/w]);Y.push([q,.5+(t[1]*o[0]+t[0]*o[1]+t[3])/h]);E.push([q,e*k]);G.push([q,Math.atan2(t[1],t[0])*180/Math.PI])});return{x:simplifica(X,.0005),y:simplifica(Y,.0005),escala:simplifica(E,.0008),giro:simplifica(G,.03)}};
const resumeCam=(r,c,w,h)=>{const k=kfCam(r,c,w,h);for(const p in k)k[p]=simplifica(k[p],p==='giro'?.4:.006).map(z=>[z[0]-c.a,+z[1].toFixed(4)]);return k};
/* a imagem limpa da cena: junta vários quadros já alinhados; cada ponto fica com o valor do meio, então o que passa na frente some e o que a câmera descobriu aparece */
async function imagemDaCena(F,c,r,nm,P,w,h){const{W,H}={W:P.w,H:P.h},{fps}=P,N=c.z-c.a;let T=r.T||Array(N).fill([1,0,0,0]);if(r.tipo==='lisa')T=Array(N).fill([1,0,0,0]);
 let x0=0,y0=0,x1=W,y1=H;const sx=W/w;x0=-W/2;x1=W/2;y0=-H/2;y1=H/2;let em=1;
 if(!r.parada&&r.T)for(const t of T){const d=t[0]**2+t[1]**2;em=Math.max(em,Math.sqrt(d));for(const[a,b]of[[-W/2,-H/2],[W/2,-H/2],[-W/2,H/2],[W/2,H/2]]){const u=a-t[2]*sx,v=b-t[3]*sx,X=(t[0]*u+t[1]*v)/d,Y=(-t[1]*u+t[0]*v)/d;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}}
 const lw=x1-x0,lh=y1-y0;if(lw>W*6||lh>H*6)return null;let k=Math.min(em,2,3200/Math.max(lw,lh)*1);k=Math.min(k,Math.sqrt(7e6/(lw*lh)));const cw=Math.round(lw*k),ch=Math.round(lh*k);
 const mv=r.tipo==='mexe'||!r.parada,m=!mv?1:cw*ch>4e6?5:9,Q=new Set([r.ref]);if(m>1)for(let i=0;i<m-1;i++)Q.add(Math.round((N-1)*(m===2?.5:i/(m-2))));const lz=q=>r.g?Math.abs(r.g[q]-1)+Math.abs(r.b[q])/60:0;let L=[...Q].filter(q=>q===r.ref||lz(q)<.12).sort((a,b)=>a-b);
 const cam=[];for(const q of L){const s=await F.quadro((c.a+q+.5)/fps,'img');if(!s)continue;const[a,g]=(()=>{const a=document.createElement('canvas');a.width=cw;a.height=ch;return[a,a.getContext('2d',{willReadFrequently:true})]})(),t=T[q],d=t[0]**2+t[1]**2;g.imageSmoothingQuality='high';g.setTransform(k,0,0,k,-x0*k,-y0*k);/* quadro -> referência */g.transform(t[0]/d,-t[1]/d,t[1]/d,t[0]/d,0,0);g.translate(-t[2]*sx,-t[3]*sx);s.draw(g,-W/2,-H/2,W,H);cam.push({a,g,e:Math.sqrt(d)})}
 F.fecha('img');if(!cam.length)return null;let sai=cam[0].a;
 if(cam.length>1){cam.sort((a,b)=>b.e-a.e);const[o,og]=(()=>{const a=document.createElement('canvas');a.width=cw;a.height=ch;return[a,a.getContext('2d',{willReadFrequently:true})]})();const fx=96,v=[0,0,0,0,0,0,0,0,0];for(let y=0;y<ch;y+=fx){const hh=Math.min(fx,ch-y),D=cam.map(z=>z.g.getImageData(0,y,cw,hh).data),O=og.createImageData(cw,hh),out=O.data;for(let i=0;i<out.length;i+=4){let n=0;const ok=[];for(let j=0;j<D.length&&ok.length<9;j++)if(D[j][i+3]>250)ok.push(j);if(!ok.length){for(let j=0;j<D.length;j++)if(D[j][i+3]>0){ok.push(j);break}if(!ok.length){out[i+3]=255;continue}}for(let q=0;q<3;q++){n=ok.length;for(let j=0;j<n;j++){const x=D[ok[j]][i+q];let u=j;while(u>0&&v[u-1]>x){v[u]=v[u-1];u--}v[u]=x}out[i+q]=n&1?v[n>>1]:(v[n/2-1]+v[n/2])/2}out[i+3]=255}og.putImageData(O,0,y)}sai=o}
 const arq=RC.poeArq('midia/'+nm+'.jpg',await paraBlob(sai,'image/jpeg',.96)),o=[(x0+x1)/2/sx,(y0+y1)/2/sx],kf=r.T?kfCam({T},c,w,h,o,1):{};
 for(const p in kf)if(kf[p].length===1&&Math.abs(kf[p][0][1]-RC.PD[p])<.0006)delete kf[p];const it={id:nm,tipo:'imagem',ini:c.a,fim:c.z,arq,w:lw,h:lh,kf};
 if(r.g&&r.tipo!=='lisa'){const a=[],g=[];for(let q=0;q<N;q++){const f=lim(r.b[q]>3?r.b[q]/255:0,0,1);a.push([c.a+q,f]);g.push([c.a+q,lim((r.g[q]+(r.b[q]<0?r.b[q]/110:0))/Math.max(.02,1-f),0,3)])}if(g.some(z=>Math.abs(z[1]-1)>.04))it.kf.ganho=simplifica(g,.012);if(a.some(z=>z[1]>.04))P.trilhas[2].itens.push({id:'clarao_'+nm.slice(5),tipo:'efeito',efeito:'claro',ini:c.a,fim:c.z,cena:nm,kf:{forca:simplifica(a,.012)}})}
 return it}
/* ---------- som ---------- */
RC.wav=(E,D,sr)=>{const n=E.length,b=new DataView(new ArrayBuffer(44+n*4)),s=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');b.setUint32(4,36+n*4,true);s(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,2,true);b.setUint32(24,sr,true);b.setUint32(28,sr*4,true);b.setUint16(32,4,true);b.setUint16(34,16,true);s(36,'data');b.setUint32(40,n*4,true);const v=new Int16Array(b.buffer,44);for(let i=0;i<n;i++){v[i*2]=lim(Math.round(E[i]*32767),-32768,32767);v[i*2+1]=lim(Math.round(D[i]*32767),-32768,32767)}return new Blob([b.buffer],{type:'audio/wav'})};
RC.pcm=async(F,dur)=>{/* o som inteiro, no relógio do vídeo */if(!F.a)return null;if(!await F.a.canDecode())throw new Error('O som desse vídeo está num formato que o navegador não abre.');const sk=new Mediabunny.AudioBufferSink(F.a);let sr=0,E,D;for await(const{buffer:b,timestamp:t}of sk.buffers()){if(!sr){sr=b.sampleRate;E=new Float32Array(Math.round(dur*sr));D=new Float32Array(E.length)}const o=Math.round((t-F.t0)*sr),x=b.getChannelData(0),y=b.numberOfChannels>1?b.getChannelData(1):x,i0=Math.max(0,-o),i1=Math.min(x.length,E.length-o);if(i1>i0){E.set(x.subarray(i0,i1),o+i0);D.set(y.subarray(i0,i1),o+i0)}}return sr?{E,D,sr}:null};
async function somDoVideo(F,P,prog){const a=await RC.pcm(F,P.n/P.fps);if(!a){P.semSom='O vídeo não tem som.';return}const{E,D,sr}=a;let pico=0;for(let i=0;i<E.length;i+=7)pico=Math.max(pico,Math.abs(E[i]));if(pico<1e-3){P.semSom='O som do vídeo é silêncio.';return}
 /* em pedaços de 60 s, para caber na memória do celular */
 const tam=60*sr,N=['voz','impactos','graves','musica'],nomes=['Voz','Batidas e impactos','Graves','Música e ambiente'],S=N.map(()=>[new Float32Array(E.length),new Float32Array(E.length)]),A={falas:[],bpms:[],vol:[]},pt=[];for(let o=0;o<E.length;o+=tam)pt.push(o);let f=0;
 await Promise.all(pt.map(async o=>{const m=Math.min(E.length,o+tam),mg=sr/2|0,a=Math.max(0,o-mg),z=Math.min(E.length,m+mg),r=await conta('som',{E:E.slice(a,z),D:D.slice(a,z),sr},[],null);r.faixas.forEach((c,i)=>c.forEach((x,k)=>S[i][k].set(x.subarray(o-a,m-a),o)));r.falas.forEach(l=>{const x=l.a+a/sr,y=l.z+a/sr;if(x>=o/sr&&x<m/sr)A.falas.push({a:+x.toFixed(2),z:+y.toFixed(2)})});if(r.bpm)A.bpms.push(r.bpm);A.vol.push(r.volume);prog(++f/pt.length)}));
 const en=S.map(c=>{let s=0;for(let i=0;i<c[0].length;i+=5)s+=c[0][i]**2+c[1][i]**2;return s}),to=en.reduce((x,y)=>x+y,0)||1;
 P.som=N.map((id,i)=>({id,nome:nomes[i],itens:[{id:'som_'+id,arq:RC.poeArq('som/'+id+'.wav',RC.wav(S[i][0],S[i][1],sr)),ini:0,fim:P.n,de:0,kf:{volume:[[0,1]]}}],parte:+(en[i]/to).toFixed(3)}));
 A.falas.sort((x,y)=>x.a-y.a);P.falas=A.falas;P.analiseSom={bpm:A.bpms.sort((x,y)=>x-y)[A.bpms.length>>1]||0,volume:+(A.vol.reduce((x,y)=>x+y,0)/A.vol.length).toFixed(1),fala:+(A.falas.reduce((s,f)=>s+f.z-f.a,0)/(P.n/P.fps)).toFixed(2)}}
/* ---------- sem autorização: fica só a montagem ---------- */
RC.soMontagem=P0=>{const P=RC.copia(P0);let v=0;P.trilhas=P.trilhas.filter(t=>t.id!=='retoques');for(const t of P.trilhas)t.itens=t.itens.filter(i=>!i.remendo&&!(i.chave&&i.w*i.h>P.w*P.h*.5)).map(i=>{if((i.tipo==='imagem'||i.tipo==='video')){const cam=i.camera;i={...i,tipo:'imagem',vaga:String(++v),arq:null,de:0};delete i.rec;delete i.camera;delete i.chave;if(cam&&t.id==='cenas'){i.kf={};for(const p in cam)i.kf[p]=cam[p].map(z=>[z[0]+i.ini,z[1]]);const e=(i.kf.escala||[[0,1]]).map(z=>z[1]),mn=Math.min(...e),dx=Math.max(0,...(i.kf.x||[]).map(z=>Math.abs(z[1]-.5))),dy=Math.max(0,...(i.kf.y||[]).map(z=>Math.abs(z[1]-.5))),f=lim((1+2*Math.max(dx,dy))/mn,1,1.6);i.w*=f;i.h*=f}}if(i.tipo==='texto'){i.palavras=i.palavras.map(w=>({...w,s:w.s===w.s.toUpperCase()&&/[A-Z]/.test(w.s)?'TEXTO'.slice(0,lim(w.s.length,2,5)):'Texto'.slice(0,lim(w.s.length,2,5))}));delete i.orig;delete i.viva;delete i.lido}return i});P.som=[];P.falas=P.falas.map(({a,z})=>({a,z}));delete P.fonte;P.origem={titulo:'Montagem com vagas',autorizado:'',link:'',autor:''};return P};
})();
