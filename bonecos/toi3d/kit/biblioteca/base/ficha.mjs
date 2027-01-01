// FICHA do personagem: frente e tres quartos, 8 expressoes e o rosto em pecas soltas.
// uso: node biblioteca/base/ficha.mjs [personagem]   -> fichas/<personagem>/ficha.png, pecas.png e pecas/<vista>/<expressao>/<peca>.svg|png
import {mkdirSync,writeFileSync} from 'node:fs';import {ELENCO} from './elenco.mjs';import {E} from './expressoes.mjs';
import {svg,T,f,m,r,bola,cabeca,olho,sobrancelha,boca,bochechas,gotas,PRETO} from './desenho.mjs';import {png,quadro} from './ver.mjs';import {chaoDe} from './juntas.mjs';
const nome=process.argv[2]??'stickman-deserto',P=ELENCO[nome],D=P.dados,X=['neutro','feliz','bravo','assustado','triste','convencido','lerdo','vergonha'];
const S=new URL(`../fichas/${nome.replace(/-deserto$/,'')}/`,import.meta.url),V={frente:{vira:0},'tres-quartos':{vira:.85,tres:1}};
const PE=[['bochechas',bochechas],['olho-esquerdo',o=>olho(o,0)],['sobrancelha-esquerda',o=>sobrancelha(o,0)],['olho-direito',o=>olho(o,1)],['sobrancelha-direita',o=>sobrancelha(o,1)],['boca',boca],['gotas',gotas]];
const base=v=>({...D,...V[v],costas:0}),com=(v,e)=>{const o={...base(v),...E[e]};if(o.pup)o.pup=[v=='frente'&&!['convencido','vergonha'].includes(e)?0:o.pup[0],o.pup[1]];return o};
const cab=(v,e)=>{const o=com(v,e);return`<g transform="rotate(${o.incl??0} 0 100)">${o.atrasCab??''}${cabeca(o)}</g>`},vazia=v=>(D.atrasCab??'')+cabeca({...base(v),costas:1});
const no=(s,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`,tx=(x,y,t,z=26,a='middle',w=700)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Segoe UI" font-weight="${w}" font-size="${z}" fill="${T}">${t}</text>`,cx=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${c}"/>`;
const NV={frente:'frente','tres-quartos':'três quartos'},FU='#e9dfd0',CL='#f6efe4';
// ---- ficha
{const ch=chaoDe(D),k=700/(ch+108),y0=190+108*k,chao=y0+ch*k,H=216*k;let s=cx(40,130,900,900,CL)+tx(60,86,'Ficha do personagem',44,'start');
 for(let i=0;i<=(ch+108)/216+.01;i++)s+=r(`M70 ${chao-i*H}H910`,'#b9a5cf',2,'stroke-dasharray="7 9"')+tx(76,chao-i*H-8,i?i+(i>1?' cabeças':' cabeça'):'chão',16,'start',400);
 const br={bE:{o:15,c:-10,m:'solta'},bD:{o:15,c:-10,m:'solta'}};
 ['frente','tres-quartos'].forEach((v,i)=>{const x=310+i*380;s+=`<ellipse cx="${x}" cy="${chao}" rx="${120*k}" ry="13" fill="${T}" opacity=".2"/>`+P.desenha({x,y:y0,k,costas:0,...V[v],pose:{solta:1,inteiro:1,...br,...(i?{tres:1}:{}),rosto:{...com(v,'neutro')}}})+tx(x,chao+58,NV[v],28)});
 X.forEach((e,i)=>{const x=985+(i%4)*228,y=130+Math.floor(i/4)*454;s+=cx(x,y,212,446,CL)+no(cab('frente',e),x+106,y+104,.76)+no(cab('tres-quartos',e),x+106,y+304,.76)+tx(x+106,y+428,e,24)});
 mkdirSync(S,{recursive:true});await png(svg(s,1920,1080),new URL('ficha.png',S),1920,1080,FU);writeFileSync(new URL('ficha.svg',S),svg(s,1920,1080))}
// ---- quadro de pecas
{let s=tx(60,70,'Peças do rosto',44,'start');const Y={'sobrancelha-esquerda':0,'olho-esquerdo':1,boca:2},L=['sobrancelha','olho','boca','montado'];
 ['frente','tres-quartos'].forEach((v,j)=>{const y=110+j*500;s+=cx(40,y,1840,480,CL)+tx(64,y+40,NV[v],26,'start');L.forEach((l,i)=>s+=tx(64,y+[98,186,276,400][i],l,20,'start',400));
  X.forEach((e,i)=>{const x=290+i*204,o=com(v,e);if(P.dados.pele===PRETO)s+=`<rect x="${x-92}" y="${y+56}" width="184" height="248" rx="16" fill="${PRETO[0]}"/>`;
   s+=no(sobrancelha(o,0)+sobrancelha(o,1),x,y+112,.95)+no(olho(o,0)+olho(o,1),x,y+158,.95)+no(boca(o),x,y+192,.95)+no(cab(v,e),x,y+382,.60)+tx(x,y+472,e,20)})});
 await png(svg(s,1920,1110),new URL('pecas.png',S),1920,1110,FU)}
// ---- arquivos soltos: todos no mesmo quadro de 480 x 480, basta empilhar que a peca cai no lugar
const Q='-120 -120 240 240',sai=async(p,s)=>{const x=svg(s,480,480,Q);writeFileSync(new URL(p+'.svg',S),x);await png(x,new URL(p+'.png',S),480,480,null)};let n=0,pior=0;
for(const v of Object.keys(V)){mkdirSync(new URL(`pecas/${v}/`,S),{recursive:true});await sai(`pecas/${v}/cabeca-sem-rosto`,vazia(v));
 for(const e of X){const o=com(v,e),d=`pecas/${v}/${e}/`;mkdirSync(new URL(d,S),{recursive:true});for(const [p,g] of PE){await sai(d+p,g(o));n++}
  const g=PE.map(([p,h])=>`<g id="${p}">${h(o)}</g>`).join('');writeFileSync(new URL(d+'montado.svg',S),svg(`<g id="cabeca">${vazia(v)}</g>`+g,480,480,Q));
  // prova: as pecas empilhadas dao o rosto inteiro
  if(!D.cabelo){const a=await quadro(svg(vazia(v)+g,240,240,Q),240,240),b=await quadro(svg((D.atrasCab??"")+cabeca(o),240,240,Q),240,240),x=a.getContext('2d').getImageData(0,0,240,240).data,y=b.getContext('2d').getImageData(0,0,240,240).data;for(let i=0;i<x.length;i++)pior=Math.max(pior,Math.abs(x[i]-y[i]))}}}
console.log(n,'pecas; diferenca maxima entre empilhado e inteiro:',pior);
