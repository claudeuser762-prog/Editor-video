// Junta o motor de desenho da skill "toi-style" num arquivo só para o navegador.
// uso: node toi/empacota.js PASTA_DA_SKILL SAIDA   (o arquivo gerado não vai para o repositório: a licença da skill é de quem a enviou)
const fs=require('fs'),path=require('path'),[, ,sk,out]=process.argv,M=['engine/core','engine/character','engine/sets','engine/fx','library/world1','library/world2','library/world3','library/world4','library/world5'];
let s='(()=>{const D={},C={};D["@napi-rs/canvas"]=m=>{m.exports={createCanvas:(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c},Path2D:window.Path2D}};const base=(a,b)=>{if(b[0]!==".")return b;const p=a.split("/").slice(0,-1);for(const x of b.replace(/\\.js$/,"").split("/"))x===".."?p.pop():x!=="."&&p.push(x);return p.join("/")};const R=n=>{if(C[n])return C[n].exports;const m=C[n]={exports:{}};D[n](m,m.exports,b=>R(base(n,b)));return m.exports};\n';
for(const m of M)s+='D['+JSON.stringify(m)+']=(module,exports,require)=>{'+fs.readFileSync(path.join(sk,m+'.js'),'utf8')+'\n};\n';
fs.writeFileSync(out,s+'window.TOI_MOTOR=()=>R("library/world5")})();\n');console.log(out,fs.statSync(out).size);
