const {chromium}=require('playwright'),fs=require('fs');const [,,dir,lista]=process.argv;
(async()=>{fs.mkdirSync(dir,{recursive:true});const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.setContent('<body></body>');await p.addScriptTag({content:'window.__T='+fs.readFileSync('tempo.json')});await p.addScriptTag({path:'cena.min.js'});await p.waitForFunction('window.pronto');
const [a,z]=lista.split(':').map(Number);const q=z?(()=>{const o=[];for(let i=a;i<z;i++)o.push(i);return o})():lista.split(',').map(Number);const t0=Date.now();
for(const i of q){const d=await p.evaluate(i=>window.quadro(i/25),i);fs.writeFileSync(`${dir}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.slice(23),'base64'))}
console.log(q.length,'quadros',((Date.now()-t0)/1000).toFixed(1)+'s');await b.close()})()
