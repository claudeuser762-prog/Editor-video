/* nucleo.js: formato do projeto, keyframes, mídia quadro a quadro, desenho das camadas e pacote .zip.
   Projeto (P): w,h,fps,n (quadros) · cortes [{q,tipo,de,ate}] · trilhas [{id,nome,itens}] de baixo para cima · som [{id,nome,itens}] · origem
   Item: id, tipo (imagem|video|texto|efeito|toi), ini, fim (quadros), kf {x,y,escala,giro,opacidade,ganho,borrao,forca:[[quadro,valor]]}
     imagem/video: arq, w, h (tamanho natural em pontos do projeto), de (quadro inicial dentro do arquivo), rec [x,y,w,h] (recorte, em fração do arquivo)
     texto: palavras [{s,ini,acende,apaga}], linhas, fonte, peso, tam, cor, contorno, sombra, destaque ; viva=false: a letra ainda está na imagem original
            orig: letra lida no vídeo (serve para apagar a original por baixo da nova)
   x,y em fração da tela (centro do item); entre dois keyframes o valor anda em linha reta. */
const RC={ARQ:{},ouve:new Set()};
(()=>{
const PD=RC.PD={x:.5,y:.5,escala:1,giro:0,opacidade:1,ganho:1,forca:0,borrao:0};
RC.PAR={x:['Horizontal',-1,2,.001,100,'%'],y:['Vertical',-1,2,.001,100,'%'],escala:['Tamanho',.02,8,.002,100,'%'],giro:['Giro',-360,360,.1,1,'°'],opacidade:['Opacidade',0,1,.01,100,'%'],ganho:['Luz',0,3,.01,100,'%'],borrao:['Desfoque',0,.08,.0005,1000,'‰'],forca:['Força',0,1,.01,100,'%']};
RC.ideia=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const lim=RC.lim=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- keyframes ---------- */
const val=RC.val=(k,q,p)=>{if(!k||!k.length)return PD[p];if(q<=k[0][0])return k[0][1];const u=k[k.length-1];if(q>=u[0])return u[1];let a=0,b=k.length-1;while(b-a>1){const m=(a+b)>>1;if(k[m][0]<=q)a=m;else b=m}const x=k[a],y=k[b];return x[1]+(y[1]-x[1])*(q-x[0])/(y[0]-x[0])};
RC.poeKf=(it,p,q,v)=>{const k=it.kf[p]=it.kf[p]&&it.kf[p].length?it.kf[p]:[];q=lim(Math.round(q),it.ini,it.fim-1);const i=k.findIndex(z=>z[0]===q);if(i>=0)k[i][1]=v;else{k.push([q,v]);k.sort((a,b)=>a[0]-b[0])}};
RC.poeValor=(it,p,q,v)=>{const k=it.kf[p];if(!k||k.length<2)it.kf[p]=[[it.ini,v]];else RC.poeKf(it,p,q,v)};
/* tira os pontos que a linha reta já explica */
RC.simplifica=(k,tol)=>{if(k.length<3)return k.length===2&&Math.abs(k[0][1]-k[1][1])<=tol?[k[0]]:k;const g=new Uint8Array(k.length);g[0]=g[k.length-1]=1;const S=[[0,k.length-1]];while(S.length){const[a,b]=S.pop();let m=0,im=-1;const A=k[a],B=k[b];for(let i=a+1;i<b;i++){const e=Math.abs(k[i][1]-(A[1]+(B[1]-A[1])*(k[i][0]-A[0])/(B[0]-A[0])));if(e>m){m=e;im=i}}if(m>tol){g[im]=1;S.push([a,im],[im,b])}}const r=k.filter((_,i)=>g[i]);return r.length===2&&Math.abs(r[0][1]-r[1][1])<=tol?[r[0]]:r};
RC.desloca=(it,d)=>{it.ini+=d;if(it.chave)for(const p in it.chave.kf)it.chave.kf[p].forEach(z=>z[0]+=d);it.fim+=d;for(const p in it.kf)it.kf[p].forEach(z=>z[0]+=d);(it.palavras||[]).forEach(w=>{for(const c of['ini','acende','apaga'])if(w[c]!=null)w[c]+=d});return it};
RC.copia=o=>JSON.parse(JSON.stringify(o));
RC.itens=P=>P.trilhas.flatMap(t=>t.itens);
RC.acha=(P,id)=>{for(const g of['trilhas','som'])for(const t of P[g]){const i=t.itens.find(z=>z.id===id);if(i)return{t,i,som:g==='som'}}return null};
RC.novoP=(w,h,fps,n)=>({app:'reconstrucao',versao:2,w,h,fps,n,origem:{},cortes:[],trilhas:[['cenas','Cenas'],['elementos','Elementos'],['efeitos','Efeitos'],['textos','Textos']].map(([id,nome])=>({id,nome,itens:[]})),som:[],falas:[]});
/* ---------- zip ---------- */
RC.leZip=async blob=>{const n=blob.size,f=new DataView(await blob.slice(Math.max(0,n-65558)).arrayBuffer());let e=-1;for(let i=f.byteLength-22;i>=0;i--)if(f.getUint32(i,true)===0x06054b50){e=i;break}if(e<0)throw new Error('Esse arquivo não é um pacote de projeto (.zip).');
 const q=f.getUint16(e+10,true),tam=f.getUint32(e+12,true),ini=f.getUint32(e+16,true),d=new DataView(await blob.slice(ini,ini+tam).arrayBuffer()),T=new TextDecoder(),o={};let p=0;
 for(let i=0;i<q;i++){if(d.getUint32(p,true)!==0x02014b50)throw new Error('Pacote danificado.');const m=d.getUint16(p+10,true),cs=d.getUint32(p+20,true),nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),off=d.getUint32(p+42,true),nome=T.decode(new Uint8Array(d.buffer,p+46,nl));p+=46+nl+xl+cl;
  const h=new DataView(await blob.slice(off,off+30).arrayBuffer()),a=off+30+h.getUint16(26,true)+h.getUint16(28,true);let b=blob.slice(a,a+cs);if(m===8)b=await new Response(b.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();else if(m)throw new Error('Pacote com compressão desconhecida.');if(!nome.endsWith('/'))o[nome]=b}
 return o};
const CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c>>>0}return t})();
RC.fazZip=async o=>{const pt=[],ct=[],E=new TextEncoder();let off=0,n=0;for(const[k,b]of Object.entries(o)){let c=~0;for(let s=0;s<b.size;s+=8e6){const u=new Uint8Array(await b.slice(s,s+8e6).arrayBuffer());for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8)}c=~c>>>0;const nm=E.encode(k),h=new DataView(new ArrayBuffer(30)),z=new DataView(new ArrayBuffer(46));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,2048,true);h.setUint32(14,c,true);h.setUint32(18,b.size,true);h.setUint32(22,b.size,true);h.setUint16(26,nm.length,true);z.setUint32(0,0x02014b50,true);z.setUint16(4,20,true);z.setUint16(6,20,true);z.setUint16(8,2048,true);z.setUint32(16,c,true);z.setUint32(20,b.size,true);z.setUint32(24,b.size,true);z.setUint16(28,nm.length,true);z.setUint32(42,off,true);pt.push(h.buffer,nm,b);ct.push(z.buffer,nm);off+=30+nm.length+b.size;n++}
 const cs=ct.reduce((a,x)=>a+x.byteLength,0),f=new DataView(new ArrayBuffer(22));f.setUint32(0,0x06054b50,true);f.setUint16(8,n,true);f.setUint16(10,n,true);f.setUint32(12,cs,true);f.setUint32(16,off,true);return new Blob([...pt,...ct,f.buffer],{type:'application/zip'})};
const TIPO={mp4:'video/mp4',mov:'video/quicktime',webm:'video/webm',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',flac:'audio/flac',m4a:'audio/mp4',mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',ttf:'font/ttf'};
RC.mimo=(n,b)=>b.type?b:new Blob([b],{type:TIPO[n.split('.').pop().toLowerCase()]||''});
/* ---------- vídeo: qualquer quadro, no tempo exato, sem depender do tocador do navegador ---------- */
class Filme{
 constructor(blob){this.blob=blob;this.cur=new Map()}
 async abre(){if(this.pronto)return this.pronto;return this.pronto=(async()=>{const M=Mediabunny;this.ent=new M.Input({source:new M.BlobSource(this.blob),formats:M.ALL_FORMATS});const v=this.v=await this.ent.getPrimaryVideoTrack();if(!v)throw new Error('Esse arquivo não tem imagem de vídeo.');if(!await v.canDecode())throw new Error('Este navegador não consegue abrir o formato desse vídeo ('+(await v.getCodec())+'). Tente no Chrome, ou converta para MP4 comum (H.264).');
  this.w=await v.getDisplayWidth();this.h=await v.getDisplayHeight();this.a=await this.ent.getPrimaryAudioTrack();this.t0=await v.getFirstTimestamp();return this})()}
 async ritmo(){/* passa por todos os pacotes: tempo de cada quadro e quadros por segundo de verdade */
  const ps=new Mediabunny.EncodedPacketSink(this.v),T=[];let fim=0;for await(const p of ps.packets(undefined,undefined,{metadataOnly:true})){T.push(p.timestamp);fim=Math.max(fim,p.timestamp+p.duration)}T.sort((a,b)=>a-b);this.tempos=T;const d=T.slice(1).map((t,i)=>t-T[i]).filter(x=>x>1e-4).sort((a,b)=>a-b),m=d.length?d[d.length>>1]:1/30;let f=1/m;const med=(T.length-1)/((T[T.length-1]-T[0])||1);if(Math.abs(med-f)/f<.03)f=med;const TX=[24000/1001,24,25,30000/1001,30,48,50,60000/1001,60],c=TX.reduce((a,b)=>Math.abs(b-f)<Math.abs(a-f)?b:a);if(Math.abs(f-c)<c*.0004+.004)f=c;this.fps=f;this.dur=fim-this.t0;this.n=Math.max(1,Math.round(this.dur*f));this.variavel=d.length>4&&d[Math.floor(d.length*.98)]>m*1.6;return this}
 /* quadro que está na tela no tempo t; cada leitor (chave) anda para a frente sem voltar a decodificar */
 async quadro(t,chave='x'){await this.abre();let c=this.cur.get(chave);if(!c){if(this.cur.size>=6){const v=[...this.cur.entries()].sort((a,b)=>a[1].uso-b[1].uso)[0];this.fecha(v[0])}c={fila:Promise.resolve(),at:null,px:null,it:null};this.cur.set(chave,c)}c.uso=performance.now();
  const r=c.fila.then(async()=>{t=Math.max(t+this.t0,this.t0)+1e-4;if(!c.it||c.at&&t<c.at.timestamp-1e-3||c.at&&t>c.at.timestamp+1.6){if(c.it)c.it.return();if(c.at)c.at.close();if(c.px)c.px.close();c.at=c.px=null;c.it=new Mediabunny.VideoSampleSink(this.v).samples(t);c.at=(await c.it.next()).value||null;c.px=c.at&&(await c.it.next()).value||null}
   while(c.px&&c.px.timestamp<=t){c.at.close();c.at=c.px;c.px=(await c.it.next()).value||null}if(!c.at&&!c.fim){c.it=null}return c.at});c.fila=r.catch(()=>{});return r}
 fecha(k){for(const[ch,c]of[...this.cur])if(k==null||ch===k){this.cur.delete(ch);c.fila.then(()=>{if(c.it)c.it.return();if(c.at)c.at.close();if(c.px)c.px.close()}).catch(()=>{})}}
}
RC.Filme=Filme;
/* ---------- arquivos do projeto ---------- */
const img={},fil={};
RC.poeArq=(n,b)=>{RC.ARQ[n]=RC.mimo(n,b);delete img[n];if(fil[n]){fil[n].fecha();delete fil[n]}return n};
RC.limpaArq=()=>{for(const n in fil)fil[n].fecha();for(const o of[img,fil,RC.ARQ])for(const n in o)delete o[n]};
RC.filme=n=>fil[n]||(fil[n]=new Filme(RC.ARQ[n]));
RC.imagem=async n=>{if(img[n])return img[n];const b=RC.ARQ[n];if(!b)return null;return img[n]=await createImageBitmap(b)};
/* ---------- fontes ---------- */
const VAR={Montserrat:1,Inter:1,Roboto:1,OpenSans:1,Arimo:1,Oswald:1,PlayfairDisplay:1,Cinzel:1,SourceSans3:1,Nunito:1,Raleway:1};
RC.FONTES={...Object.fromEntries(Object.keys(VAR).map(k=>[k,[400,500,600,700,800,900]])),Poppins:[400,500,700,900],Lato:[400,900],Anton:[400],BebasNeue:[400],Bangers:[400],CormorantSC:[500],Tinos:[400]};
const FF={};RC.fonte=(f,p)=>{const a=VAR[f]?f:f+'-'+p;return FF[a]||(FF[a]=(async()=>{const loc=RC.ARQ['fontes/'+a+'.ttf'],ff=new FontFace('RC-'+a,loc?await loc.arrayBuffer():'url(fontes/'+a+'.ttf)',VAR[f]?{weight:'100 900'}:{});await ff.load();document.fonts.add(ff)})().catch(()=>{}))};
RC.fontesDe=P=>Promise.all(RC.itens(P).filter(i=>i.tipo==='texto').map(i=>RC.fonte(i.fonte,i.peso)));
/* ---------- texto ---------- */
const mc=document.createElement('canvas').getContext('2d');
RC.medidas=(it,k)=>{const tam=it.tam*k,f=(VAR[it.fonte]?it.peso||400:'normal')+' '+tam+'px "RC-'+it.fonte+(VAR[it.fonte]?'':'-'+it.peso)+'", '+it.fonte+', system-ui, sans-serif';mc.font=f;const ex=it.estica||1,es=(it.espaco||0)*tam,larg=s=>mc.measureText(s).width*ex+es*Math.max(0,s.length-1),sp=mc.measureText(' ').width*ex*(it.vao==null?1:it.vao)+es*2,o=[];let i=0;
 it.linhas.forEach((n,l)=>{const ws=it.palavras.slice(i,i+n),L=ws.map(w=>larg(w.s)),t=L.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let x=-t/2+(it.alinha||0)*t/2;ws.forEach((w,j)=>{o.push([i+j,w.s,x,l*(it.entrelinha||1.2)*tam,L[j]]);x+=L[j]+sp});i+=n});return{f,ex,es,tam,o}};
const rgb=RC.rgb=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+(a==null?1:a)+')';
const texto=RC.texto=(g,it,q,W,H,k)=>{const M=RC.medidas(it,k),{ex,es,tam}=M;let ac=-1;it.palavras.forEach((w,i)=>{if(w.acende!=null&&w.acende<=q&&(it.caixa_palavra||q<(w.apaga||1e9)))ac=i});const e=val(it.kf.escala,q,'escala');
 g.save();g.translate(val(it.kf.x,q,'x')*W,val(it.kf.y,q,'y')*H);g.rotate(val(it.kf.giro,q,'giro')*Math.PI/180);g.scale(e,e);g.font=M.f;g.textAlign='left';g.textBaseline='alphabetic';g.lineJoin='round';g.miterLimit=2;
 const cada=f=>M.o.forEach(([i,s,x,y])=>{const w=it.palavras[i];if(w.ini!=null&&w.ini>q)return;g.save();g.translate(x,y);g.scale(ex,1);if(es){mc.font=M.f;let p=0;for(const ch of s){f(ch,p,i);p+=mc.measureText(ch).width+es/ex}}else f(s,0,i);g.restore()});
 if(it.caixa){const p=(it.caixa.margem==null?.25:it.caixa.margem)*tam;g.fillStyle=rgb(it.caixa.cor,it.caixa.op);for(const y of new Set(M.o.map(z=>z[3]))){const L=M.o.filter(z=>z[3]===y),a=L[0],b=L[L.length-1];g.fillRect(a[2]-p,y-tam*.78-p*.6,b[2]+b[4]-a[2]+2*p,tam*.9+p*1.2)}}
 const bw=(it.contorno||0)*tam,cor=i=>i===ac&&it.destaque?it.destaque:it.palavras[i].cor||it.cor,cp=it.caixa_palavra;
 const pinta=ok=>{const fu=it.futuro==null?1:it.futuro,al=g.globalAlpha,so=it.sombra;const som=()=>{if(so){g.shadowColor=rgb(so.cor,so.op);g.shadowBlur=so.borra*tam*2*e;g.shadowOffsetX=so.dx*tam*e;g.shadowOffsetY=so.dy*tam*e}};
  const op=i=>al*(cp&&i>ac?fu:1);if(bw>.3)cada((s,p,i)=>{if(!ok(i))return;g.save();g.globalAlpha=op(i);som();g.strokeStyle=rgb(it.cor_contorno||[0,0,0]);g.lineWidth=bw*2;g.strokeText(s,p,0);g.restore()});cada((s,p,i)=>{if(!ok(i))return;g.save();g.globalAlpha=op(i);if(bw<=.3)som();g.fillStyle=rgb(cor(i));g.fillText(s,p,0);g.restore()})};
 if(!cp)pinta(()=>1);else{pinta(i=>i!==ac);const z=M.o[ac];if(z){const pp=cp.pop||[0],pe=pp[lim(Math.floor(q-it.palavras[ac].acende),0,pp.length-1)]||0,cx=(dy,c,op)=>{const x=z[2]-(cp.lado+pe)*tam,y=z[3]+dy-(cp.cima+pe)*tam,w=z[4]+2*(cp.lado+pe)*tam,h=(cp.cima+cp.baixo+2*pe)*tam;g.fillStyle=rgb(c,op);g.beginPath();g.roundRect(x,y,w,h,Math.min(h/2,(cp.raio||0)*tam));g.fill()};if(cp.sombra)cx(cp.sombra.dy*tam,cp.sombra.cor,cp.sombra.op);cx(0,cp.cor,cp.op);pinta(i=>i===ac)}}
 g.restore()};
/* área ocupada pelo texto no quadro q, em fração da tela */
RC.caixaTexto=(it,q,W,H,k,f=.12)=>{const M=RC.medidas(it,k),e=val(it.kf.escala,q,'escala'),x=val(it.kf.x,q,'x')*W,y=val(it.kf.y,q,'y')*H,m=M.tam*f+(it.contorno||0)*M.tam*1.2+2,X0=Math.min(...M.o.map(z=>z[2]))-m,X1=Math.max(...M.o.map(z=>z[2]+z[4]))+m,Y0=-M.tam*.95-m,Y1=Math.max(...M.o.map(z=>z[3]))+M.tam*.3+m;return[x+X0*e,y+Y0*e,x+X1*e,y+Y1*e]};
/* ---------- apagar a letra original: preenche só os pontos dela com o que está em volta ---------- */
RC.preenche=(d,m,w,h)=>{const P=[];let c=new Float32Array(w*h*4);for(let i=0;i<w*h;i++)if(!m[i]){c[i*4]=d[i*4];c[i*4+1]=d[i*4+1];c[i*4+2]=d[i*4+2];c[i*4+3]=1}P.push([c,w,h]);let a=w,b=h;
 while(a>1||b>1){const a2=Math.max(1,(a+1)>>1),b2=Math.max(1,(b+1)>>1),n=new Float32Array(a2*b2*4);for(let y=0;y<b;y++)for(let x=0;x<a;x++){const i=(y*a+x)*4,j=((y>>1)*a2+(x>>1))*4,p=c[i+3];n[j]+=c[i]*p;n[j+1]+=c[i+1]*p;n[j+2]+=c[i+2]*p;n[j+3]+=p}let falta=0;for(let j=0;j<n.length;j+=4){const p=n[j+3];if(p>0){n[j]/=p;n[j+1]/=p;n[j+2]/=p;n[j+3]=Math.min(1,p)}else falta++}P.push([n,a2,b2]);c=n;a=a2;b=b2;if(!falta)break}
 for(let l=P.length-2;l>=0;l--){const[f,fw,fh]=P[l],[g,gw,gh]=P[l+1];for(let y=0;y<fh;y++)for(let x=0;x<fw;x++){const i=(y*fw+x)*4,p=f[i+3];if(p>=1)continue;const gx=lim((x-.5)/2,0,gw-1),gy=lim((y-.5)/2,0,gh-1),x0=gx|0,y0=gy|0,x1=Math.min(gw-1,x0+1),y1=Math.min(gh-1,y0+1),u=gx-x0,v=gy-y0;for(let k=0;k<3;k++){const z=(g[(y0*gw+x0)*4+k]*(1-u)+g[(y0*gw+x1)*4+k]*u)*(1-v)+(g[(y1*gw+x0)*4+k]*(1-u)+g[(y1*gw+x1)*4+k]*u)*v;f[i+k]=f[i+k]*p+z*(1-p)}f[i+3]=1}}
 const f=P[0][0];for(let i=0;i<w*h;i++)if(m[i]){d[i*4]=f[i*4];d[i*4+1]=f[i*4+1];d[i*4+2]=f[i*4+2]}};
const ap=document.createElement('canvas'),apg=ap.getContext('2d',{willReadFrequently:true});
RC.mascaraTexto=(o,q,W,H,k,x0,y0,w,h,fo=.05)=>{ap.width=w;ap.height=h;const ex=Math.max(1.6,o.tam*k*fo);apg.translate(-x0,-y0);texto(apg,{...o,cor:[255,255,255],destaque:null,cor_contorno:[255,255,255],contorno:(o.contorno||0)+ex/(o.tam*k),sombra:null,palavras:o.palavras.map(p=>({...p,cor:null}))},q,W,H,k);if(o.sombra)texto((apg.translate(o.sombra.dx*o.tam*k,o.sombra.dy*o.tam*k),apg),{...o,cor:[255,255,255],cor_contorno:[255,255,255],contorno:(o.contorno||0)+ex/(o.tam*k)+o.sombra.borra*.8,sombra:null,palavras:o.palavras.map(p=>({...p,cor:null}))},q,W,H,k);const d=apg.getImageData(0,0,w,h).data,m=new Uint8Array(w*h);for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>40;return m};
const apaga=(g,it,q,W,H)=>{const o=it.orig,k=H/it.__ph,t=o.fim!=null?lim(q,o.ini,o.fim-1):q,b=RC.caixaTexto(o,t,W,H,k,.25),x0=Math.max(0,Math.floor(b[0])-6),y0=Math.max(0,Math.floor(b[1])-6),x1=Math.min(W,Math.ceil(b[2])+6),y1=Math.min(H,Math.ceil(b[3])+6),w=x1-x0,h=y1-y0;if(w<2||h<2)return;const m=RC.mascaraTexto(o,t,W,H,k,x0,y0,w,h),T=g.getTransform(),d=g.getImageData(x0+T.e,y0+T.f,w,h);RC.preenche(d.data,m,w,h);g.putImageData(d,x0+T.e,y0+T.f)};
/* ---------- um quadro ---------- */
const chave=i=>i.arq+'|'+(i.ini-(i.de||0));
RC.vivos=(P,q,t)=>t.oculta?[]:t.itens.filter(i=>i.ini<=q&&q<i.fim&&!i.oculto);
/* deixa prontos os quadros de vídeo e as imagens que aparecem no quadro q */
RC.prepara=async(P,q)=>{const M=new Map(),E=[];for(const t of P.trilhas)for(const i of RC.vivos(P,q,t)){if(i.chave)E.push(RC.imagem(i.chave.arq).then(s=>M.set('c|'+i.chave.arq,s)));if(i.tipo==='video'&&RC.ARQ[i.arq])E.push(RC.filme(i.arq).quadro((q-i.ini+(i.de||0)+.5)/P.fps*(i.vel||1),chave(i)).then(s=>M.set(i.id,s)));else if(i.tipo==='imagem'&&i.arq)E.push(RC.imagem(i.arq).then(s=>M.set(i.id,s)))}await Promise.all(E);return M};
RC.desenha=(g,P,q,W,H,M,so)=>{g.save();g.beginPath();g.rect(0,0,W,H);g.clip();g.fillStyle=P.fundo||'#000';g.fillRect(0,0,W,H);
 for(const t of P.trilhas)for(const it of RC.vivos(P,q,t)){if(so&&!so(it,t))continue;const K=it.kf,op=val(K.opacidade,q,'opacidade');
  if(it.tipo==='texto'){if(it.viva===false)continue;if(it.orig&&!it.semApagar){it.__ph=P.h;apaga(g,it,q,W,H)}if(op>.002){g.save();g.globalAlpha=Math.min(1,op);texto(g,it,q,W,H,H/P.h);g.restore()}continue}
  if(op<=.002)continue;g.save();g.globalAlpha=Math.min(1,op);
  if(it.tipo==='efeito'){const f=val(K.forca,q,'forca');if(f>.002){g.globalAlpha=Math.min(1,f);g.fillStyle=it.cor?rgb(it.cor):it.efeito==='claro'?'#fff':'#000';g.fillRect(0,0,W,H)}g.restore();continue}
  if(it.tipo==='toi'){if(RC.toi)RC.toi.desenha(g,it,q,W,H,P);g.restore();continue}
  const im=M&&M.get(it.id);if(!im){if(it.vaga)vaga(g,it,q,W,H,P);g.restore();continue}
  const e=val(K.escala,q,'escala'),ga=val(K.ganho,q,'ganho'),bo=val(K.borrao,q,'borrao')*Math.max(W,H),f=[];if(bo>.25)f.push('blur('+bo.toFixed(2)+'px)');if(Math.abs(ga-1)>.004)f.push('brightness('+ga.toFixed(3)+')');
  g.translate(val(K.x,q,'x')*W,val(K.y,q,'y')*H);g.rotate(val(K.giro,q,'giro')*Math.PI/180);g.scale(e*W/P.w,e*H/P.h);if(f.length)g.filter=f.join(' ');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const iw=im.displayWidth||im.width,ih=im.displayHeight||im.height,r=it.rec||[0,0,1,1],A=[r[0]*iw,r[1]*ih,r[2]*iw,r[3]*ih,-it.w/2,-it.h/2,it.w,it.h];const rc=it.chave&&!it.semChave&&recorta(it,im,A,q,W,H,P,M);if(rc)g.drawImage(rc,0,0,rc.width,rc.height,-it.w/2,-it.h/2,it.w,it.h);else if(im.draw)im.draw(g,...A);else g.drawImage(im,...A);g.restore()}
 g.restore()};
/* elemento recortado: do pedaço de vídeo fica só o que é diferente do fundo da cena, com borda macia */
const kc=[0,1].map(()=>{const c=document.createElement('canvas');return[c,c.getContext('2d',{willReadFrequently:true})]});
function recorta(it,im,A,q,W,H,P,M){const f=M.get('c|'+it.chave.arq);if(!f)return null;const w=Math.max(1,Math.round(it.w*W/P.w)),h=Math.max(1,Math.round(it.h*H/P.h)),[[a,ga],[b,gb]]=kc;if(a.width!==w||a.height!==h){a.width=b.width=w;a.height=b.height=h}ga.clearRect(0,0,w,h);for(const g of[ga,gb]){g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'}const B=[...A.slice(0,4),0,0,w,h];if(im.draw)im.draw(ga,...B);else ga.drawImage(im,...B);
 const c=it.chave,r=it.rec||[0,0,1,1],K=c.kf,t=q,e=val(K.escala,t,'escala'),ga_=val(K.ganho,t,'ganho');gb.setTransform(1,0,0,1,0,0);gb.fillStyle='#000';gb.fillRect(0,0,w,h);gb.setTransform(w/it.w,0,0,h/it.h,-r[0]*P.w*w/it.w,-r[1]*P.h*h/it.h);gb.translate(val(K.x,t,'x')*P.w,val(K.y,t,'y')*P.h);gb.rotate(val(K.giro,t,'giro')*Math.PI/180);gb.scale(e,e);gb.filter=Math.abs(ga_-1)>.004?'brightness('+ga_.toFixed(3)+')':'none';gb.drawImage(f,-c.w/2,-c.h/2,c.w,c.h);gb.filter='none';
 const da=ga.getImageData(0,0,w,h),x=da.data,y=gb.getImageData(0,0,w,h).data;for(let i=0;i<x.length;i+=4){const d=Math.max(Math.abs(x[i]-y[i]),Math.abs(x[i+1]-y[i+1]),Math.abs(x[i+2]-y[i+2]));x[i+3]=d<=6?0:d>=20?255:(d-6)*18.2}ga.putImageData(da,0,0);return a}
function vaga(g,it,q,W,H,P){const e=val(it.kf.escala,q,'escala');g.translate(val(it.kf.x,q,'x')*W,val(it.kf.y,q,'y')*H);g.rotate(val(it.kf.giro,q,'giro')*Math.PI/180);g.scale(e*W/P.w,e*H/P.h);const w=it.w,h=it.h;g.fillStyle='#2f3f4a';g.fillRect(-w/2,-h/2,w,h);g.strokeStyle='#5d7484';g.lineWidth=Math.max(2,P.h/360);g.beginPath();const s=P.h/9;for(let x=-w/2;x<=w/2;x+=s){g.moveTo(x,-h/2);g.lineTo(x,h/2)}for(let y=-h/2;y<=h/2;y+=s){g.moveTo(-w/2,y);g.lineTo(w/2,y)}g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.min(w,h)*.34+'px system-ui';g.fillText(it.vaga,0,0)}
RC.mudou=()=>RC.ouve.forEach(f=>f());
/* ---------- abrir um pacote (deste editor ou da fábrica) ---------- */
RC.abrePacote=async blob=>{const a=await RC.leZip(blob);if(!a['projeto.json'])throw new Error('Falta o projeto.json dentro do pacote.');const P=RC.confere(JSON.parse(await a['projeto.json'].text()));delete a['projeto.json'];RC.limpaArq();for(const k in a)RC.poeArq(k,a[k]);await RC.fontesDe(P);return P};
RC.guardaPacote=P=>{const usa=new Set();for(const t of[...P.trilhas,...P.som])for(const i of t.itens){if(i.arq)usa.add(i.arq);if(i.chave)usa.add(i.chave.arq)}const o={'projeto.json':new Blob([JSON.stringify(P,(k,v)=>k.startsWith('__')?undefined:v)])};for(const k in RC.ARQ)if(usa.has(k)||k.startsWith('fontes/'))o[k]=RC.ARQ[k];return RC.fazZip(o)};
RC.confere=P=>{const num=v=>typeof v==='number'&&isFinite(v),cor=c=>Array.isArray(c)&&c.length===3&&c.every(num);if(!P||P.app!=='reconstrucao'||!Array.isArray(P.trilhas)||!(P.w>0&&P.h>0&&P.fps>0&&P.n>0)||P.w*P.h>9e6)throw new Error('O projeto dentro do pacote não é deste editor.');
 for(const t of P.trilhas){t.nome=String(t.nome||t.id);t.itens=(t.itens||[]).filter(i=>i&&i.id&&num(i.ini)&&num(i.fim)&&i.fim>i.ini&&['imagem','video','texto','efeito','toi'].includes(i.tipo));for(const i of t.itens){i.id=String(i.id);i.kf=i.kf&&typeof i.kf==='object'?i.kf:{};for(const k in i.kf)if(!(k in PD)||!Array.isArray(i.kf[k])||!i.kf[k].every(z=>Array.isArray(z)&&num(z[0])&&num(z[1])))delete i.kf[k];
   if(i.tipo==='texto'){i.palavras=(i.palavras||[]).map(w=>({...w,s:String(w.s)}));if(!Array.isArray(i.linhas)||i.linhas.reduce((a,b)=>a+b,0)!==i.palavras.length)i.linhas=[i.palavras.length];if(!RC.FONTES[i.fonte])i.fonte='Inter';if(!RC.FONTES[i.fonte].includes(i.peso)&&!VAR[i.fonte])i.peso=RC.FONTES[i.fonte][0];if(!cor(i.cor))i.cor=[255,255,255];if(i.na_cena&&i.viva==null){i.viva=!i.oculto;i.oculto=false}}}}
 if(!Array.isArray(P.som)){P.som=(P.audio||[]).map(a=>({id:a.id,nome:a.nome||a.id,itens:[{id:'som_'+a.id,arq:a.arq,ini:0,fim:P.n,de:0,kf:{volume:(a.kf&&a.kf.volume)||[[0,1]]},mudo:!!a.mudo}]}));delete P.audio}
 for(const t of P.som)t.itens=(t.itens||[]).filter(i=>num(i.ini)&&num(i.fim));P.cortes=(P.cortes||[]).filter(c=>num(c.q));P.origem=P.origem||{};P.falas=P.falas||[];return P};
})();
