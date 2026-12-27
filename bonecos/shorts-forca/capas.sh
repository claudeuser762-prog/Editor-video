cd /home/user/shorts; cat vert.js capas.js > capav.js && npx esbuild capav.js --bundle --minify-whitespace --outfile=capav.min.js --log-level=error || exit 1
cat > rc.js <<'J'
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.setContent('<body></body>');await p.addScriptTag({content:`window.__K=1;window.__T=${fs.readFileSync('s1/tempo.json','utf8')};`});await p.addScriptTag({path:'capav.min.js'});await p.waitForFunction('window.pronto');for(const n of['c1','c2','c3']){await p.evaluate(n=>window.capa(n),n);const d=await p.evaluate(n=>window.capa(n),n);fs.writeFileSync(n+'.png',Buffer.from(d.split(',')[1],'base64'))}await b.close()})()
J
node rc.js; ffmpeg -y -v error -i c1.png -i c2.png -i c3.png -filter_complex "hstack=3,scale=1800:-1" capas.png
