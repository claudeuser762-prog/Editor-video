/* node reconstrucao/junta.js : copia motor.js para dentro do index.html, entre as marcas */
const fs=require('fs'),p=require('path'),i=p.join(__dirname,'..','index.html'),A='<!--RECONSTRUCAO-->',B='<!--/RECONSTRUCAO-->';
let h=fs.readFileSync(i,'utf8');const m=fs.readFileSync(p.join(__dirname,'motor.js'),'utf8');if(/<\/script/i.test(m))throw new Error('motor.js não pode conter </script');const b=A+'\n<script>\n'+m+'</script>\n'+B;
const a=h.indexOf(A),z=h.indexOf(B);h=a>=0?h.slice(0,a)+b+h.slice(z+B.length):h.replace(/<\/body>\s*<\/html>\s*(<!--APP-FIM-->)?\s*$/,t=>b+'\n'+t);if(!h.includes(A))throw new Error('não achei o fim da página');
/* a aba nova entra no grupo Editar */
h=h.replace("['cut','ly','ef','adj','txt','frame']","['cut','rec','ly','ef','adj','txt','frame']");fs.writeFileSync(i,h);console.log('index.html atualizado');
