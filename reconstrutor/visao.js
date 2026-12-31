/* visao.js (roda em segundo plano): contas sobre TODOS os quadros.
   cortes: acha corte seco, fusão, tela lisa e clarão. cena: mede a câmera (posição, zoom, giro), a luz e o que se mexe sozinho. */
const MW=32,MH=18,MB=MW*MH*3;
const lim=(v,a,b)=>v<a?a:v>b?b:v,med=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[s.length>>1]:0};
function ncc(a,oa,b,ob,n){let sa=0,sb=0,aa=0,bb=0,ab=0;for(let i=0;i<n;i++){const x=a[oa+i],y=b[ob+i];sa+=x;sb+=y;aa+=x*x;bb+=y*y;ab+=x*y}const va=aa-sa*sa/n,vb=bb-sb*sb/n;if(va<n*2&&vb<n*2)return Math.abs(sa-sb)/n<6?1:0;return(ab-sa*sb/n)/Math.sqrt(Math.max(1,va*vb))}
function cortes({mini:P,G,n,w,h,fps}){
 const L=new Float32Array(n),D=new Float32Array(n),S=new Float32Array(n),wh=w*h;
 for(let q=0;q<n;q++){let s=0,s2=0,d=0;const o=q*MB;for(let i=0;i<MB;i++){const v=P[o+i];s+=v;s2+=v*v;if(q)d+=Math.abs(v-P[o+i-MB])}L[q]=s/MB;S[q]=Math.sqrt(Math.max(0,s2/MB-L[q]*L[q]));D[q]=d/MB}
 const C=[];
 for(let q=1;q<n;q++){if(D[q]<4)continue;const v=[];for(let i=Math.max(1,q-7);i<=Math.min(n-1,q+7);i++)if(i!==q)v.push(D[i]);const m=med(v);if(D[q]<Math.max(5,2.6*m+2))continue;const r=ncc(G,(q-1)*wh,G,q*wh,wh);
  /* clarão ou flash de um quadro: antes e depois são a mesma cena */
  let volta=0;for(const k of[2,3,4])if(q-1>=0&&q-1+k<n){let d=0;for(let i=0;i<MB;i++)d+=Math.abs(P[(q-1)*MB+i]-P[(q-1+k)*MB+i]);if(d/MB<D[q]*.3)volta=1}
  let dt=0;{/* corte de verdade troca a tela toda; um elemento que aparece muda só um pedaço */let c=0;for(let i=0;i<MW*MH;i++){const o=q*MB+i*3,e=Math.abs(P[o]-P[o-MB])+Math.abs(P[o+1]-P[o-MB+1])+Math.abs(P[o+2]-P[o-MB+2]);if(e>24)c++}dt=c/(MW*MH)}
  if(!volta&&(r<.62&&dt>.35||dt>.8&&r<.9&&D[q]>12)){if(C.length&&q-C[C.length-1].q<3){if(D[q]>D[C[C.length-1].q])C[C.length-1].q=q;continue}C.push({q,tipo:'corte',de:q,ate:q,nota:+(1-r).toFixed(3)})}}
 /* passagem por tela lisa (preto, branco ou uma cor) */
 const lisa=q=>S[q]<2.5&&corLisa(q);const corLisa=q=>{let m=[0,0,0],e=0;for(let i=0;i<MW*MH;i++)for(let k=0;k<3;k++)m[k]+=P[q*MB+i*3+k];m=m.map(v=>v/(MW*MH));for(let i=0;i<MW*MH;i++)for(let k=0;k<3;k++)e+=Math.abs(P[q*MB+i*3+k]-m[k]);return e/MB<2};
 /* fusões: cada quadro do meio é mistura do primeiro com o último */
 const seco=C.map(c=>c.q),F=[],Ks=[...new Set([.2,.35,.5,.75,1,1.4].map(s=>Math.max(5,Math.round(fps*s))))];
 for(const K of Ks)for(let a=0;a+K<n;a+=2){const z=a+K;if(seco.some(c=>c>a&&c<=z))continue;let ad=0,mm=0;for(let i=0;i<MB;i++){const d=P[z*MB+i]-P[a*MB+i];ad+=Math.abs(d);mm+=d*d}ad/=MB;if(ad<9)continue;
  const mede=q=>{let s=0;for(let i=0;i<MB;i++)s+=(P[q*MB+i]-P[a*MB+i])*(P[z*MB+i]-P[a*MB+i]);const w=s/mm;let e=0;const c=lim(w,0,1);for(let i=0;i<MB;i++)e+=Math.abs(P[q*MB+i]-P[a*MB+i]-c*(P[z*MB+i]-P[a*MB+i]));return[w,e/MB/ad]};
  const m=mede((a+z)>>1);if(m[1]>.13||m[0]<.12||m[0]>.88)continue;const w=[];let e=0,vai=0,passo=0;for(let q=a;q<=z;q++){const[u,r]=mede(q);w.push(u);e+=r;if(w.length>1){const d=u-w[w.length-2];if(d<0)vai-=d;passo=Math.max(passo,d)}}e/=w.length;if(e>.1||passo>.5||vai>.25)continue;
  const x=w.findIndex(u=>u>.035);let y=w.length-1;while(y>0&&w[y-1]>.965)y--;if(y-x<2)continue;F.push({de:a+Math.max(0,x-1),ate:a+y,nota:e+vai*.4-.0015*(x>1)-.0015*(y<w.length-2),w:w.slice(Math.max(0,x-1),y+1)})}
 F.sort((a,b)=>a.nota-b.nota);const ok=[];for(const f of F)if(!ok.some(o=>f.de<=o.ate+3&&f.ate>=o.de-3))ok.push(f);
 for(const f of ok){/* uma tela que só clareia, ou um objeto entrando, não é troca de cena */const a=f.de,z=Math.min(n-1,f.ate);const r=ncc(G,a*wh,G,z*wh,wh);if(r>.8)continue;const la=lisa(a),lz=lisa(z);let c=0;for(let i=0;i<MW*MH;i++){const o=z*MB+i*3,p=a*MB+i*3;if(Math.abs(P[o]-P[p])+Math.abs(P[o+1]-P[p+1])+Math.abs(P[o+2]-P[p+2])>24)c++}if(c/(MW*MH)<.45)continue;C.push(la||lz?{q:la?a+1:z,tipo:L[la?a:z]<40?'preto':L[la?a:z]>215?'branco':'cor',de:la?a+1:z,ate:la?a+1:z,rampa:[a,z],w:f.w}:{q:(a+z)>>1,tipo:'fusao',de:a+1,ate:z,w:f.w.map(v=>+lim(v,0,1).toFixed(3)),nota:+f.nota.toFixed(3)})}
 /* troca de tela por deslize, cortina ou empurrão: parada antes, parada depois, e quase tudo mudou no meio */
 const muda=(a,z)=>{let c=0;for(let i=0;i<MW*MH;i++){const o=z*MB+i*3,p=a*MB+i*3;if(Math.abs(P[o]-P[p])+Math.abs(P[o+1]-P[p+1])+Math.abs(P[o+2]-P[p+2])>24)c++}return c/(MW*MH)};
 {const K=Math.round(fps*1.1),PQ=Math.max(2,Math.round(fps*.25));let a=PQ;while(a+K<n){let z=0;if(D[a+1]>1.2&&muda(a-PQ,a)<.25)for(let k=6;k<=K;k+=2){if(a+k+PQ>=n)break;if(muda(a,a+k)>.7&&muda(a+k,a+k+PQ)<.25){z=a+k;break}}if(z&&!C.some(c=>c.ate>=a-2&&c.de<=z+2)){C.push({q:(a+z)>>1,tipo:'passagem',de:a+1,ate:z,w:[]});a=z}else a++}}
 C.sort((a,b)=>a.q-b.q);const r=[];for(const c of C){const u=r[r.length-1];if(c.q<2||c.q>n-2)continue;if(u&&c.q-u.q<3&&c.tipo!=='corte')continue;r.push(c)}
 /* clarões (a tela toda pula para o claro e volta) */
 const cl=[];for(let q=2;q<n-2;q++)if(L[q]>L[q-1]+22&&L[q]>L[q-2]+22){let z=q;while(z<n-1&&z-q<fps*.7&&L[z]>L[q-2]+10)z++;if(z-q<fps*.7&&!r.some(c=>Math.abs(c.q-q)<2)){cl.push({de:q,ate:z,forca:+lim((L[q]-L[q-2])/255,0,1).toFixed(2)});q=z}}
 return{cortes:r,claroes:cl,luz:L,mudanca:D}}
/* ---------- câmera ---------- */
const meia=(I,w,h)=>{const a=w>>1,b=h>>1,o=new Float32Array(a*b);for(let y=0;y<b;y++)for(let x=0;x<a;x++){const i=y*2*w+x*2;o[y*a+x]=(I[i]+I[i+1]+I[i+w]+I[i+w+1])/4}return[o,a,b]};
const suave=(I,w,h)=>{const t=new Float32Array(w*h),o=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;t[i]=(I[i-(x>0)]+2*I[i]+I[i+(x<w-1)])/4}for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;o[i]=(t[i-(y>0?w:0)]+2*t[i]+t[i+(y<h-1?w:0)])/4}return o};
const pir=(I,w,h)=>{const p=[[suave(I,w,h),w,h]];while(p.length<4&&p[p.length-1][1]>40)p.push(meia(...p[p.length-1]));return p};
function modelo(p){return p.map(([T,w,h])=>{const X=[],cx=(w-1)/2,cy=(h-1)/2;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,gx=(T[i+1]-T[i-1])/2,gy=(T[i+w]-T[i-w])/2,m=Math.abs(gx)+Math.abs(gy);if(m>2.2)X.push([m,i,x-cx,y-cy,gx,gy])}if(X.length>2600){/* espalha os pontos pela tela */const p=X.length/2600;const Y=[];for(let k=0;k<X.length;k+=p)Y.push(X[k|0]);return{T,w,h,X:Y}}return{T,w,h,X}})}
/* c (escala e giro, número complexo) e t (deslocamento, em pontos do nível 0) que levam o quadro de referência ao quadro I */
function alinha(M,p,ini){let[cr,ci,tx,ty]=ini,g=1,b=0,conf=0;for(let l=Math.min(M.length,p.length)-1;l>=0;l--){const{T,w,h,X}=M[l],[I]=p[l],cx=(w-1)/2,cy=(h-1)/2,es=1<<l;if(X.length<24)continue;let ux=tx/es,uy=ty/es;
  for(let v=0;v<(l?14:10);v++){const E=[],A=[];let sI=0,sT=0,sTT=0,sIT=0,nn=0;for(const s of X){const px=cr*s[2]-ci*s[3]+ux+cx,py=ci*s[2]+cr*s[3]+uy+cy,x0=Math.floor(px),y0=Math.floor(py);if(x0<0||y0<0||x0>=w-1||y0>=h-1){A.push(null);continue}const fx=px-x0,fy=py-y0,i=y0*w+x0,z=(I[i]*(1-fx)+I[i+1]*fx)*(1-fy)+(I[i+w]*(1-fx)+I[i+w+1]*fx)*fy;A.push(z);const t=T[s[1]];sI+=z;sT+=t;sTT+=t*t;sIT+=t*z;nn++}
   if(nn<20||nn<X.length*.12){conf=0;break}const vT=sTT-sT*sT/nn;if(vT>nn){g=lim((sIT-sI*sT/nn)/vT,.03,3);b=(sI-g*sT)/nn}
   for(let k=0;k<X.length;k++)if(A[k]!=null)E.push(Math.abs((A[k]-b)/g-T[X[k][1]]));const sg=Math.max(1.5,med(E.length>700?E.filter((_,i)=>i%4===0):E)*1.6);
   const H=new Float64Array(16),r=new Float64Array(4);for(let k=0;k<X.length;k++){if(A[k]==null)continue;const s=X[k],e=(A[k]-b)/g-T[s[1]],w_=1/(1+(e/sg)**2),J=[s[4]*s[2]+s[5]*s[3],-s[4]*s[3]+s[5]*s[2],s[4],s[5]];for(let i=0;i<4;i++){r[i]+=w_*J[i]*e;for(let j=i;j<4;j++)H[i*4+j]+=w_*J[i]*J[j]}}
   for(let i=0;i<4;i++){for(let j=0;j<i;j++)H[i*4+j]=H[j*4+i];H[i*5]*=1.0005;H[i*5]+=1e-3}const d=resolve(H,r);if(!d){conf=0;break}
   const ar=1+d[0],ai=d[1],dd=ar*ar+ai*ai,nr=(cr*ar+ci*ai)/dd,ni=(ci*ar-cr*ai)/dd;ux-=nr*d[2]-ni*d[3];uy-=ni*d[2]+nr*d[3];cr=nr;ci=ni;if(Math.abs(d[2])+Math.abs(d[3])+(Math.abs(d[0])+Math.abs(d[1]))*w/2<.01)break}
  tx=ux*es;ty=uy*es}
 return{p:[cr,ci,tx,ty],g,b}}
function resolve(H,r){const n=4,A=[];for(let i=0;i<n;i++)A.push([...H.slice(i*n,i*n+n),r[i]]);for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;if(Math.abs(A[p][i])<1e-9)return null;[A[i],A[p]]=[A[p],A[i]];for(let j=0;j<n;j++)if(j!==i){const f=A[j][i]/A[i][i];for(let k=i;k<=n;k++)A[j][k]-=f*A[i][k]}}return A.map((l,i)=>l[n]/l[i])}
/* diferença entre a referência levada até o quadro e o quadro: por ponto, já sem luz e sem tremido de borda */
function sobra(T,I,w,h,[cr,ci,tx,ty],g,b,heat,lim_){const cx=(w-1)/2,cy=(h-1)/2,d=cr*cr+ci*ci;let c=0,n=0,sI=0;const e=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x-cx-tx,v=y-cy-ty,rx=(cr*u+ci*v)/d+cx,ry=(-ci*u+cr*v)/d+cy,x0=Math.floor(rx),y0=Math.floor(ry);if(x0<0||y0<0||x0>=w-1||y0>=h-1){e[y*w+x]=-1;continue}const fx=rx-x0,fy=ry-y0,i=y0*w+x0,z=(T[i]*(1-fx)+T[i+1]*fx)*(1-fy)+(T[i+w]*(1-fx)+T[i+w+1]*fx)*fy;e[y*w+x]=Math.abs(I[y*w+x]-g*z-b)}
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(e[i]<0)continue;n++;const m=(e[i]*2+Math.max(0,e[i-1])+Math.max(0,e[i+1])+Math.max(0,e[i-w])+Math.max(0,e[i+w]))/6;if(m>lim_){c++;if(heat)heat[i]++}}return[n?c/n:1,n/(w*h)]}
function cena({G,w,h,n,fps}){const wh=w*h,F=q=>G.subarray(q*wh,q*wh+wh);
 const st=q=>{let s=0,s2=0;const f=F(q);for(let i=0;i<wh;i++){s+=f[i];s2+=f[i]*f[i]}return[s/wh,Math.sqrt(Math.max(0,s2/wh-(s/wh)**2))]};
 /* referência: quadro do meio, com contraste */
 let ref=n>>1,mx=0;for(const f of[.5,.35,.65,.2,.8]){const q=lim(Math.round(n*f),0,n-1),s=st(q)[1];if(s>mx*1.25){mx=s;ref=q}}
 if(mx<3.5&&st(0)[1]<3.5&&st(n-1)[1]<3.5)return{tipo:'lisa',ref};
 const pr=pir(F(ref),w,h),M=modelo(pr),T=new Array(n),g=new Float32Array(n).fill(1),b=new Float32Array(n),fr=new Float32Array(n),vis=new Float32Array(n),id=[1,0,0,0];T[ref]=id;
 const pobre=M[0].X.length<60;
 for(const s of[1,-1]){let u=id;for(let q=ref+s;q>=0&&q<n;q+=s){if(pobre){T[q]=id;continue}{/* quadro igual ao vizinho: a câmera não andou */const x=F(q),y=F(q-s);let d=0;for(let i=0;i<wh;i+=3)if(Math.abs(x[i]-y[i])>7)d++;if(d<wh*.0004){T[q]=u;g[q]=g[q-s];b[q]=b[q-s];continue}}const p=pir(F(q),w,h);let a=alinha(M,p,u);const cand=[a];if(Math.hypot(a.p[2]-u[2],a.p[3]-u[3])>w*.05||Math.hypot(a.p[0]-u[0],a.p[1]-u[1])>.06)cand.push({p:u,g:1,b:0},{p:id,g:1,b:0});let m=9;for(const c of cand){const e=sobra(pr[0][0],p[0][0],w,h,c.p,c.g,c.b,null,16)[0];if(e<m-.004){m=e;a=c}}const k=Math.hypot(a.p[0],a.p[1]);if(!(k>.2&&k<5))a={p:u,g:1,b:0};T[q]=a.p;g[q]=a.g;b[q]=a.b;u=a.p}}
 const heat=new Float32Array(wh),R=pr[0][0];for(let q=0;q<n;q++){const I=suave(F(q),w,h);if(pobre)g[q]=1;[fr[q],vis[q]]=sobra(R,I,w,h,T[q],g[q],b[q],heat,14)}
 /* luz medida só vale se explica o quadro melhor do que "sem mudança de luz" */
 const h0=new Float32Array(wh);for(let q=0;q<n;q++)if(Math.abs(g[q]-1)>.03||Math.abs(b[q])>4){const e=sobra(R,suave(F(q),w,h),w,h,T[q],1,0,null,14)[0];if(fr[q]>.3||e<fr[q]*1.5+.02||Math.abs(b[q])>14&&Math.abs(b[q]-255*(1-g[q]))>26){g[q]=1;b[q]=0;fr[q]=e}}
 /* fundo parado com coisas em cima? compara com o quadro "do meio" de cada ponto ao longo da cena */
 {const m=Math.min(15,n),Qs=Array.from({length:m},(_,i)=>Math.round(i*(n-1)/Math.max(1,m-1))),B=new Uint8Array(wh),v=new Uint8Array(m);for(let i=0;i<wh;i++){for(let k=0;k<m;k++){const x=G[Qs[k]*wh+i];let j=k;while(j>0&&v[j-1]>x){v[j]=v[j-1];j--}v[j]=x}B[i]=v[m>>1]}const BS=suave(B,w,h),h2=new Float32Array(wh),f2=new Float32Array(n);for(let q=0;q<n;q++)f2[q]=sobra(BS,suave(F(q),w,h),w,h,id,1,0,h2,14)[0];const a=med(fr),c=med(f2),ja=T.every((t,q)=>t===id||Math.abs(t[0]-1)+Math.abs(t[1])<.004&&Math.abs(t[2])+Math.abs(t[3])<.5);if(c<.45&&(c<=a+.01||ja&&c<a+.04)&&(a>.012||c<.012)){for(let q=0;q<n;q++){T[q]=id;g[q]=1;b[q]=0;fr[q]=f2[q];vis[q]=1}heat.set(h2)}
  else{/* onde a medida não valeu, a câmera fica no último lugar certo */const bom=q=>fr[q]<.38&&vis[q]>.3;if(bom(ref))for(const s of[1,-1]){let u=ref;for(let q=ref+s;q>=0&&q<n;q+=s)bom(q)?u=q:(T[q]=T[u],g[q]=1,b[q]=0)}}}
 /* sem câmera (só luz ou parada)? fica com a identidade, que não treme */
 const parada=T.every(t=>Math.abs(t[0]-1)<.0035&&Math.abs(t[1])<.0035&&Math.abs(t[2])<.32&&Math.abs(t[3])<.32);if(parada)for(let q=0;q<n;q++)T[q]=id;
 const o=[...fr].sort((x,y)=>x-y),p50=o[n>>1],p95=o[Math.min(n-1,Math.floor(n*.95))];
 /* regiões que se mexem sozinhas */
 const gw=24,gh=Math.max(6,Math.round(gw*h/w)),Q=new Uint8Array(gw*gh);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(heat[y*w+x]>Math.max(1,n*.02))Q[Math.floor(y/h*gh)*gw+Math.floor(x/w*gw)]=1;
 const D=new Uint8Array(Q);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(Q[y*gw+x])for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+c;if(X>=0&&Y>=0&&X<gw&&Y<gh)D[Y*gw+X]=1}
 const cx=[],V=new Uint8Array(gw*gh);for(let i=0;i<D.length;i++)if(D[i]&&!V[i]){const f=[i];V[i]=1;let a=[gw,gh,0,0];while(f.length){const k=f.pop(),x=k%gw,y=k/gw|0;a=[Math.min(a[0],x),Math.min(a[1],y),Math.max(a[2],x+1),Math.max(a[3],y+1)];for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v,j=Y*gw+X;if(X>=0&&Y>=0&&X<gw&&Y<gh&&D[j]&&!V[j]){V[j]=1;f.push(j)}}}cx.push([a[0]/gw,a[1]/gh,a[2]/gw,a[3]/gh])}
 return{tipo:p95<.012?'imagem':'mexe',ref,T,g,b,p50,p95,vis,parada,caixas:cx,area:cx.reduce((s,c)=>s+(c[2]-c[0])*(c[3]-c[1]),0)}}
/* ---------- som: separa em faixas que, somadas, dão o original ---------- */
function fft(re,im,inv){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}for(let L=2;L<=n;L<<=1){const a=2*Math.PI/L*(inv?1:-1),wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=L){let cr=1,ci=0;for(let k=0;k<L/2;k++){const u=i+k,v=u+L/2,x=re[v]*cr-im[v]*ci,y=re[v]*ci+im[v]*cr;re[v]=re[u]-x;im[v]=im[u]-y;re[u]+=x;im[u]+=y;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}
function som({E,D,sr}){const N=2048,H=512,B=N/2+1,n=E.length,K=Math.ceil(n/H)+4,jan=new Float32Array(N);for(let i=0;i<N;i++)jan[i]=.5-.5*Math.cos(2*Math.PI*i/N);
 /* uma FFT leva os dois canais: esquerdo na parte real, direito na imaginária */
 const mag=new Float32Array(K*B),lado=new Float32Array(K*B),re=new Float64Array(N),im=new Float64Array(N),fase=k=>{const o=k*H-N+H;for(let i=0;i<N;i++){const j=o+i;re[i]=j>=0&&j<n?E[j]*jan[i]:0;im[i]=j>=0&&j<n?D[j]*jan[i]:0}fft(re,im)};
 for(let k=0;k<K;k++){fase(k);for(let f=0;f<B;f++){const g=(N-f)%N,lr=(re[f]+re[g])/2,li=(im[f]-im[g])/2,rr=(im[f]+im[g])/2,ri=(re[g]-re[f])/2,m=Math.hypot(lr+rr,li+ri)/2,s=Math.hypot(lr-rr,li-ri)/2;mag[k*B+f]=m+s;lado[k*B+f]=s/(m+s+1e-9)}}
 const mediana=new Float32Array(17),M=(get,c)=>{for(let i=0;i<c;i++){const v=get(i);let j=i;while(j>0&&mediana[j-1]>v){mediana[j]=mediana[j-1];j--}mediana[j]=v}return mediana[c>>1]};
 /* energia de fala: banda da voz, no centro, com o vaivém das sílabas */
 const fz=sr/N,ban=(k,a,b)=>{let s=0;for(let f=Math.round(a/fz);f<b/fz;f++)s+=mag[k*B+f]**2*(1-lado[k*B+f]);return s},ev=new Float32Array(K),et=new Float32Array(K);for(let k=0;k<K;k++){ev[k]=Math.sqrt(ban(k,250,3400));let s=0;for(let f=0;f<B;f++)s+=mag[k*B+f]**2;et[k]=Math.sqrt(s)}
 const piso=new Float32Array(K),jw=Math.round(sr/H*.6);for(let k=0;k<K;k++){let m=1e9;for(let i=Math.max(0,k-jw);i<=Math.min(K-1,k+jw);i+=2)m=Math.min(m,ev[i]);piso[k]=m}
 const saida=[0,1,2,3].map(()=>[new Float32Array(n),new Float32Array(n)]),norma=new Float32Array(n),r2=new Float64Array(N),i2=new Float64Array(N);
 for(let k=0;k<K;k++){fase(k);const R0=re.slice(),I0=im.slice(),m=[new Float32Array(B),new Float32Array(B),new Float32Array(B),new Float32Array(B)];const vz=lim((ev[k]/(piso[k]+1e-6)-1.3)/2.2,0,1);
  for(let f=0;f<B;f++){const c=mag[k*B+f],hz=f*fz,ha=M(i=>mag[lim(k-8+i,0,K-1)*B+f],17),pe=M(i=>mag[k*B+lim(f-8+i,0,B-1)],17),pp=pe*pe/(ha*ha+pe*pe+1e-12),cent=lim(1-lado[k*B+f]*2.2,0,1),fala=hz>90&&hz<9000?cent*vz*lim(1.15-lim(piso[k]*.02*(hz<4000?1:2),0,.5),0,1)*(hz<180?.6:1):0;
   const perc=lim((pp-.55)*3.2,0,1)*(1-fala*.85),v=fala*(1-perc),resto=1-perc-v,gr=hz<140?lim((180-hz)/60,0,1):0;m[0][f]=v;m[1][f]=perc;m[2][f]=resto*gr;m[3][f]=resto*(1-gr)}
  for(let s=0;s<4;s++){for(let f=0;f<N;f++){const a=m[s][f<B?f:N-f];r2[f]=R0[f]*a;i2[f]=I0[f]*a}fft(r2,i2,true);const o=k*H-N+H;for(let i=0;i<N;i++){const j=o+i;if(j<0||j>=n)continue;saida[s][0][j]+=r2[i]*jan[i];saida[s][1][j]+=i2[i]*jan[i];if(!s)norma[j]+=jan[i]*jan[i]}}
  if(k%200===0&&typeof postMessage==='function')postMessage({prog:k/K})}
 for(const s of saida)for(const c of s)for(let i=0;i<n;i++)c[i]/=norma[i]||1;/* a última faixa leva o arredondamento: a soma fecha com o original */
 for(let c=0;c<2;c++){const o=c?D:E;for(let i=0;i<n;i++)saida[3][c][i]=o[i]-saida[0][c][i]-saida[1][c][i]-saida[2][c][i]}
 /* falas e batida */
 const dt=H/sr,on=[],lv=med(ev.filter(x=>x>0))*.55;let a=-1;const F=[];for(let k=0;k<K;k++){const f=ev[k]>Math.max(lv,piso[k]*1.8,.4);if(f&&a<0)a=k;if(a>=0&&(!f||k===K-1)){let z=k;let vazio=0;while(vazio<.22/dt&&z<K){if(ev[z]>Math.max(lv,piso[z]*1.8,.4))vazio=0;else vazio++;z++}if(z>=K||vazio>=.22/dt){if((k-a)*dt>.12)F.push({a:+(a*dt).toFixed(2),z:+(k*dt).toFixed(2)});a=-1}}}
 const J=[];for(const f of F){const u=J[J.length-1];if(u&&f.a-u.z<.28)u.z=f.z;else J.push({...f})}
 let ant=null;for(let k=0;k<K;k++){let s=0;if(k)for(let f=2;f<B;f+=2)s+=Math.max(0,Math.log1p(mag[k*B+f])-Math.log1p(mag[(k-1)*B+f]));on.push(s)}const mo=on.reduce((x,y)=>x+y,0)/K;let mb=0,bpm=0;for(let b=70;b<=170;b++){const p=60/b/dt;let s=0;for(let k=Math.ceil(p*2);k<K;k++)s+=(on[k]-mo)*((on[Math.round(k-p)]-mo)+.5*(on[Math.round(k-2*p)]-mo));if(s>mb){mb=s;bpm=b}}
 const v0=on.reduce((s,x)=>s+(x-mo)**2,0)||1;let q2=0;for(let i=0;i<n;i++)q2+=E[i]*E[i]+D[i]*D[i];return{faixas:saida,falas:J,bpm:mb/v0>.18?bpm:0,volume:+(10*Math.log10(q2/(2*n)+1e-12)).toFixed(1)}}
if(typeof postMessage==='function'&&typeof document==='undefined')onmessage=e=>{const{id,f,d}=e.data;try{const r=f==='cortes'?cortes(d):f==='cena'?cena(d):som(d),tr=f==='som'?r.faixas.flat().map(x=>x.buffer):[];postMessage({id,r},tr)}catch(er){postMessage({id,erro:String(er&&er.stack||er)})}};
