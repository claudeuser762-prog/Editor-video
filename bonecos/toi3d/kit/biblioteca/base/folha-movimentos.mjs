// Folha com 8 fases de cada movimento. uso: node biblioteca/base/folha-movimentos.mjs <saida.png> [personagem] [movimento ...]
import {ELENCO} from './elenco.mjs';import {NOMES,DUR,mover} from './movimentos.mjs';import {svg,T} from './desenho.mjs';import {png} from './ver.mjs';
const [saida,q='stickman-deserto',...so]=process.argv.slice(2),N=so.length?so:NOMES,P=ELENCO[q],col=2,k=.30,cw=118,lh=215,lin=Math.ceil(N.length/col);let s='';
N.forEach((n,i)=>{const X=(i%col)*960,Y=Math.floor(i/col)*lh,d=DUR[n]??2;s+=`<text x="${X+8}" y="${Y+22}" font-family="Segoe UI" font-weight="700" font-size="17" fill="${T}">${n}</text><path d="M${X} ${Y+lh-14}H${X+950}" stroke="#b9a9c4" stroke-width="2"/>`;
 for(let j=0;j<8;j++){const A=P.dados.alto??0,ch=409+A*(P.dados.pernaA??2),kk=k*409/ch*1.05;s+=P.desenha({x:X+70+j*cw,y:Y+lh-14-ch*kk,k:kk,pose:{solta:1,...mover(P.dados,n,d*j/8)}})}});
await png(svg(s,1920,lin*lh),saida,1920,lin*lh);
