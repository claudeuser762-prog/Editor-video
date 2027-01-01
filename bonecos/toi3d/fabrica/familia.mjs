// A FAMILIA DO CANAL no traco 2D deste estilo. Desenho proprio; usa as juntas, rostos e movimentos do kit (MIT, GuiaLab).
// uso: F.leo.desenha({x,y,k,pose})   dados em F.leo.d   (pes em chaoDe(d))
import {T,f,m,r,corta,bola,pessoa} from '../kit/biblioteca/base/desenho.mjs';
import {chaoDe} from '../kit/biblioteca/base/juntas.mjs';
const PM=['#d99a66','#b06a58','#f2bd8a'],PE=['#a9683f','#7a3f45','#c98a5c'],CB=['#2c2340','#191028','#5a4a80'],CM=['#6b3f35','#40222f','#9a6550'];
const BR={bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
const ESP='M-112 6L-134 -40L-104 -50L-122 -94L-78 -92L-76 -134L-36 -112L-14 -152L14 -114L50 -144L60 -102L104 -112L98 -66L132 -52L112 6C100 -30 78 -50 46 -44L22 -58L0 -40L-26 -60L-48 -42C-78 -48 -100 -28 -112 6Z';
const espetado=f(ESP,CB[0])+corta(ESP,m('M-140 10L-140 -60L-106 -48L-84 -34L-104 10Z',CB[1])+r('M46 -128L42 -100M88 -100L74 -74',CB[2],7,'opacity=".8"'));
const capuz='M-66 82C-84 94 -80 116 -54 121C-24 134 24 134 54 121C80 116 84 94 66 82Z';
const casa=(alto,x)=>({alto,vira:0,pup:[0,0],boca:'reta',...BR,...x});
export const leo=casa(18,{pernaA:2.2,pele:PM,roupa:['#f7b32b','#c9772b','#ffdb80'],barra:'#d98a2b',punho:'#d98a2b',calca:['#3f5fa8','#2a3272','#7d98d8'],sapato:['#fff3df','#e2452f'],cora:'#e0603f',cabelo:espetado,
 atrasCab:f(capuz,'#f7b32b')+corta(capuz,m('M-110 70H-62C-66 98 -48 116 -28 132H-110Z','#c9772b','opacity=".85"')),frente:r('M-14 128C-18 146 -11 158 -15 172M14 128C19 142 11 154 16 166',T,8.5)+r('M-14 128C-18 146 -11 158 -15 172M14 128C19 142 11 154 16 166','#fff1da',4)+r('M-46 292L-32 252H32L46 292','#c9772b',4.5)});
const CP='M-112 2C-124 -86 -74 -136 -2 -136C72 -136 124 -86 112 2C104 -18 98 -36 84 -50C50 -44 20 -52 0 -70C-24 -46 -58 -42 -88 -48C-100 -34 -106 -16 -112 2Z';
export const pai=casa(70,{pernaA:2.6,pele:PM,larg:1.06,roupa:['#3f9a5c','#25655a','#86cf8e'],manga:['#fff6ea','#c9b3d6','#ffffff'],punho:'#fff6ea',calca:['#7a5238','#4a2c3a','#a87c58'],sapato:['#4a2c3a','#2c1a30'],cora:'#d0603f',
 cabelo:f(CP,CB[0])+corta(CP,m('M-130 20C-122 -80 -84 -124 -36 -140H-140Z',CB[1])+r('M34 -116Q74 -98 92 -58',CB[2],7,'opacity=".8"')),oculos:{r:40,cor:'#8a4a2a'},
 frente:f('M-38 106L0 170L38 106L26 96H-26Z','#fff6ea',4)+f('M-10 122H10L15 196L0 214L-15 196Z','#f07c1f',4)+f('M-12 110H12L9 128H-9Z','#f07c1f',4)+[236,272].map(y=>m(bola(0,y,5),'#ffd45c')).join('')});
const CF='M-110 -4C-122 -92 -70 -130 0 -130C70 -130 122 -92 110 -4C98 -40 66 -66 24 -74C-6 -48 -62 -38 -110 -4Z';
export const mae=casa(52,{pele:PM,roupa:['#1f9a8c','#1a5f74','#6ad6c4'],calca:['#5a3f8c','#33245e','#8a70c0'],sapato:['#e2452f','#fff3df'],cora:'#ff7a6a',cilios:1,atrasCab:f(bola(0,-132,44),CM[0])+r('M-22 -146q20 -18 44 -4',CM[1],6)+f('M-114 -8C-126 -120 126 -120 114 -8C126 30 118 62 96 78H-96C-118 62 -126 30 -114 -8Z',CM[0]),
 cabelo:f(CF,CM[0])+corta(CF,m('M-130 10C-122 -80 -80 -120 -36 -140H-140Z',CM[1])+r('M36 -108Q74 -92 88 -52',CM[2],7,'opacity=".8"'))+m(bola(-106,50,8)+bola(106,50,8),'#ffc233'),
 frente:f('M-40 168H40L52 318H-52Z','#fff1da',4)+r('M-40 168L-34 104M40 168L34 104',T,11)+r('M-40 168L-34 104M40 168L34 104','#fff1da',5)+f('M-24 232H24V262Q24 272 14 272H-14Q-24 272 -24 262Z','#fff1da',3.4)+m(bola(-16,196,6)+bola(0,206,6)+bola(16,196,6),'#e8553f')});
const pufe=s=>f(`M${s*92} -46C${s*128} -84 ${s*172} -58 ${s*168} -12C${s*178} 26 ${s*140} 56 ${s*108} 34C${s*84} 16 ${s*80} -22 ${s*92} -46Z`,CM[0])+r(`M${s*118} -36Q${s*150} -30 ${s*150} 4`,CM[2],6,'opacity=".8"')+m(bola(s*98,2,11),'#ffc233');
export const mia=casa(0,{pele:PE,roupa:['#e2452f','#a3285a','#ff8f70'],calca:['#3f7fc8','#2a3f8c','#86b8ee'],sapato:['#ffc233','#fff3df'],cora:'#e0503f',cilios:1,atrasCab:pufe(-1)+pufe(1),cabelo:f(CF,CM[0])+corta(CF,m('M-130 10C-122 -80 -80 -120 -36 -140H-140Z',CM[1])),
 frente:f('M-50 180H50L60 297H-60Z','#3f7fc8',4)+r('M-46 184L-40 110M46 184L40 110',T,17)+r('M-46 184L-40 110M46 184L40 110','#3f7fc8',9)+m(bola(-44,190,6)+bola(44,190,6),'#ffc233')+f('M-22 212H22V240Q22 250 12 250H-12Q-22 250 -22 240Z','#3f7fc8',3.4)});
const BRANCO=['#f1ecf6','#b9aacf','#ffffff'],lat='M-112 26C-128 -6 -124 -50 -98 -74C-104 -40 -98 -10 -92 20ZM112 26C128 -6 124 -50 98 -74C104 -40 98 -10 92 20Z',topo='M-98 -66C-92 -122 -44 -148 2 -140C48 -148 94 -122 98 -66C84 -72 66 -84 46 -84C34 -72 14 -76 4 -88C-10 -74 -32 -72 -44 -84C-66 -84 -84 -74 -98 -66Z';
// avo do YouWake: cabelo branco, bigode, cardigan vinho, calca creme
export const avo=casa(60,{pernaA:2.4,pele:['#d6a07a','#a8645c','#f0c49c'],larg:1.04,roupa:['#9c3550','#5c1f4a','#d0667a'],punho:'#5c1f4a',calca:['#c9a878','#8a6050','#ead2a4'],sapato:['#5a3a3c','#33202e'],cora:'#d0603f',
 atrasCab:f(lat,BRANCO[0])+m('M-112 26C-128 -6 -124 -50 -98 -74C-116 -44 -112 -4 -104 24Z',BRANCO[1]),cabelo:f(topo,BRANCO[0])+corta(topo,m('M-110 -60C-90 -110 -60 -128 -30 -140H-130Z',BRANCO[1]))+r('M30 -120Q62 -112 78 -88','#ffffff',6),oculos:{r:36,cor:'#8a6a3a'},
 bigode:{vira:0,svg:f('M0 58C-14 47 -38 51 -47 69C-31 76 -12 73 0 66C12 73 31 76 47 69C38 51 14 47 0 58Z',BRANCO[0],4)},bocaY:20,
 frente:f('M-34 106L0 186L34 106L24 96H-24Z','#fff6ea',4)+r('M0 186V330',T,4)+[214,254,294].map(y=>f(bola(13,y,6),'#ffc233',3)).join('')+r('M-66 250H-34M34 250H66',T,4)});
// o menino igual, do YouWake: so a cor do moletom muda
export const outro=(()=>{const V=['#e2452f','#a3285a','#ff8f70'],t=x=>typeof x=='string'?x.replaceAll('#f7b32b',V[0]).replaceAll('#c9772b','#a3285a').replaceAll('#ffdb80',V[2]):x;return{...leo,roupa:V,barra:'#b8324a',punho:'#b8324a',atrasCab:t(leo.atrasCab),frente:t(leo.frente)}})();
export const F=Object.fromEntries(Object.entries({leo,pai,mae,mia,avo,outro}).map(([n,d])=>[n,{d,chao:chaoDe(d),desenha:(o,x={})=>pessoa({x:0,y:0,k:1,...d,...x,...o})}]));
