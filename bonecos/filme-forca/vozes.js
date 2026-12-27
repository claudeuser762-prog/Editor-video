const {chromium}=require('playwright'),fs=require('fs'),R=require('./roteiro.js');
// voz, velocidade  (o tom da Bia e do treinador é ajustado no som.py)
const Q={nar:['k:pm_alex',1.03],voce:['p:faber',.97],mae:['k:pf_dora',1.05],bia:['k:pf_dora',.86],jorge:['k:pm_santa',1.12],treino:['p:cadu',1.08]};
const parte=+process.argv[2],F=[];R.forEach(([id,l])=>l.forEach(([w,t],i)=>F.push([id+'_'+i,w,t])));
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('http://127.0.0.1:8766/editor/index.html');await p.waitForFunction(()=>window.__falaLocal,{timeout:60000});
for(const [n,w,t] of F.filter(f=>(f[1]=='nar')==(parte<2)).filter((_,i)=>parte>1||i%2==parte)){const [v,s]=Q[w];const r=await p.evaluate(async([v,t,s])=>{const r=await window.__falaLocal(v,t,s);const i=new Int16Array(r.d.length);r.d.forEach((x,k)=>i[k]=Math.max(-1,Math.min(1,x))*32767);let o='';const u=new Uint8Array(i.buffer);for(let k=0;k<u.length;k+=8192)o+=String.fromCharCode(...u.subarray(k,k+8192));return{sr:r.sr,b:btoa(o)}},[v,t,s]);
const d=Buffer.from(r.b,'base64'),h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+d.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(r.sr,24);h.writeUInt32LE(r.sr*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(d.length,40);fs.writeFileSync('audio/'+n+'.wav',Buffer.concat([h,d]))}
console.log('parte',parte,'ok');await b.close()})()
