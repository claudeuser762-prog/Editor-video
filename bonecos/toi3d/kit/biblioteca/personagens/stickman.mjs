// STICKMAN (protagonista): cabeca preta, olhos brancos cortados pela palpebra. Uma identidade, varias roupas.
// ele usa o moletom laranja: stickman('moletom', {x, y, k, ...E.bravo}); 'forte' = o mesmo sem camiseta, musculoso
// uso: stickman('moletom', {x, y, k}) -> cabeca em (x,y); k = raio da cabeca em px / 108; em pe, pes em y=chaoDe(dados('moletom')) = 548
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3} from '../base/desenho.mjs';
import blusinha from '../objetos2d/blusinha.mjs';
import mala from '../objetos2d/mala-de-mao.mjs';
import etiqueta from '../objetos2d/etiqueta-de-bagagem.mjs';
import palito from '../objetos2d/marshmallow.mjs';
import sorvete from '../objetos2d/sorvete.mjs';
import cais from './stickman-cais.mjs';
import {perfil,aponta} from '../base/closes.mjs';
import {E} from '../base/expressoes.mjs';
import engrenagem from '../objetos2d/engrenagem.mjs';
export const METAL=['#aeb6c8','#5f6288','#eef3ff'];
// capa: vento = -1 a 1 (para onde a barra vai), sobe = 0 a 1 (a barra levanta), frente = 1 cobre o corpo (de costas)
export const capa=(vento=0,sobe=0,frente=0)=>{const v=vento*90,s=sobe*150,y=392-s*.5,a=128+sobe*70,on=q=>Math.sin(q*2.1+vento*3)*12,
 d=`M-52 110C-92 150 ${-108+v*.3} 260 ${-a+v} ${y-s*.35}Q${-a*.62+v} ${y+18+on(1)} ${-a*.33+v} ${y-2}T${v} ${y+4+on(2)}T${a*.36+v} ${y}T${a+v} ${y-s*.35}C${108+v*.3} 260 92 150 52 110Q0 ${frente?88:128} -52 110Z`;
 return f(d,frente?'#3a2f6a':'#7a2350')+corta(d,frente?m(`M-60 100C-100 170 ${-120+v*.3} 270 ${-a-20+v} ${y+30}H${-a*.45+v}C${-60+v*.4} 280 -46 180 -34 100Z`,'#1f1746')+r(`M-14 130C-16 220 ${-20+v*.6} 300 ${-26+v} ${y}M22 130C30 220 ${40+v*.6} 300 ${48+v} ${y}`,'#1f1746',5)+r(`M60 140C84 220 ${96+v*.4} 300 ${104+v} ${y-20}`,'#7a6cc0',5,'opacity=".7"'):m(`M-60 100C-100 170 ${-120+v*.3} 270 ${-a-20+v} ${y+30}H${-a*.55+v}C${-80+v*.4} 280 -60 180 -34 100Z`,'#4a1546')+r(`M${-40+v*.4} 300L${-46+v} ${y}M${44+v*.4} 300L${50+v} ${y}`,'#4a1546',5))};
const peito=f('M-96 252H96V282H-96Z','#2b2850',4)+f('M-24 246H24V288H-24Z','#ffc233',4)+m('M-24 246h12v42h-12z','#c9782f')+f('M-60 128Q-74 92 -46 84Q0 116 46 84Q74 92 60 128Q0 160 -60 128Z','#3a2f6a')+m('M-60 128Q-74 92 -46 84L-34 92Q-46 116 -36 142Z','#1f1746')+f(bola(0,136,15),'#ffc233',4)+m(bola(-4,132,4),'#fff1c0');
const pelo='M-104 74q-22 16 -10 34q-20 18 0 36q-6 24 20 30q6 24 32 20q16 20 40 10q12 14 30 4q26 6 38 -14q28 0 30 -24q24 -10 14 -34q16 -20 -2 -36q8 -22 -10 -32q-94 64 -182 6z',capuz='M-88 84C-98 130 -60 176 2 180C62 176 100 130 88 82C50 116 -50 116 -88 84Z';
// jaqueta do cais com juntas: so entra em movimento; parada, vale o desenho original de stickman-cais.mjs
const golaC='M-74 123C-70 95 -50 85 4 87C58 85 76 95 78 123C56 145 32 151 2 151C-28 151 -52 145 -74 123Z',J=['#00a99b','#0b6f84','#5be0cb'];
export const CAIS={dono:{depois:'D',firme:'D'},pele:PRETO,roupa:J,barra:'#ffc233',punho:'#ffc233',calca:['#333a78','#23235a','#5b66ac'],sapato:['#fff3df','#ff7a3d'],vira:-1,pup:[-.8,0],boca:'triste',ey:16,sE:[-31,-24,-23],sD:[-26,-52,-33],
 frente:r('M-7 115V271',T,3.4)+f('M-13 155h12v17h-12z','#ffc233',2.8)+r('M-68 227L-44 255M66 227L46 255',T,3.2)+f(golaC,J[0])+corta(golaC,m('M-84 75H-42C-46 115 -40 145 -30 155H-90Z',J[1])),
 bE:['-57 161','-100 171','-142 197'],mE:['aberta',20,-1],bD:['63 161','132 245','156 192'],mD:['punho',0],depois:sorvete({x:166,y:220})};
const BL={bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
// MOLETOM LARANJA: roupa fixa do protagonista. Justo no corpo, capuz pequeno rente ao pescoco, cordao creme com no, bolso liso. Ele e adolescente: ALTO = 3 cabecas de altura
export const ALTO=62;const HEM=297+ALTO,LJ=['#f57c1f','#b8433f','#ffb36b'],CAPUZ='M-64 80C-80 92 -78 112 -54 117C-24 131 24 131 54 117C78 112 80 92 64 80Z';
export const capuzAtras=f(CAPUZ,LJ[0])+corta(CAPUZ,m('M-110 70H-64C-68 98 -50 114 -30 130H-110Z',LJ[1],'opacity=".85"'));
const nervuras=(y,w=70)=>{let d='';for(let x=-w+9;x<w;x+=10)d+=`M${x} ${y-18}V${y-4}`;return r(d,'#8f2f2f',2.4,'opacity=".6"')};
const moletomFrente=r('M0 128V146',LJ[1],3.4)+r('M-15 127C-19 145 -12 157 -16 173M15 127C20 141 12 153 17 167',T,9)+r('M-15 127C-19 145 -12 157 -16 173M15 127C20 141 12 153 17 167','#fff1da',4.2)+f(bola(-16,177,5.6),'#fff1da',2.8)+f(bola(17,171,5.6),'#fff1da',2.8)
 +m(`M-34 ${HEM-82}H34L37 ${HEM-73}H-37Z`,LJ[1],'opacity=".5"')+r(`M-52 ${HEM-36}L-34 ${HEM-82}H34L52 ${HEM-36}V${HEM-23}M-52 ${HEM-36}V${HEM-23}`,T,3.2)
 +r('M-62 214q8 6 11 15M63 206q-8 6 -10 16M-58 246q7 2 11 8',LJ[1],3.2,'opacity=".8"')+nervuras(HEM);
const CC='M-70 80C-78 108 -48 138 0 152C48 138 78 108 70 80C44 108 -44 108 -72 78Z';
export const capuzCostas=f(CC,LJ[0])+corta(CC,m('M-110 60H-62C-64 112 -38 138 -4 168H-110Z',LJ[1],'opacity=".85"')+r('M-46 110Q-24 128 0 137Q24 128 46 110',LJ[1],4.4,'opacity=".7"'));
export const ROUPAS={
  moletom:{alto:ALTO,pernaA:2.9,pernas:36,pele:PRETO,roupa:LJ,barra:'#c9502c',punho:'#c9502c',calca:['#3b4378','#23235a','#6470b0'],sapato:['#fff3df','#f57c1f'],vira:0,...BL,atrasCab:capuzAtras,frente:moletomFrente,estampa:'',...E.neutro},
  // o mesmo, visto por tras: capuz caido sobre as costas
  moletomCostas:{alto:ALTO,pernaA:2.9,pernas:36,costas:1,pele:PRETO,roupa:LJ,barra:'#c9502c',punho:'#c9502c',calca:['#3b4378','#23235a','#6470b0'],sapato:['#fff3df','#f57c1f'],vira:0,...BL,frente:nervuras(HEM),dono:{depois:'tronco'},depois:capuzCostas},
  // sem o moletom: o corpo forte que ele esconde (cena dos 500 kg). So o corpo muda
  forte:{alto:ALTO,pernaA:2.9,pernas:36,forte:1,pele:PRETO,roupa:PRETO,calca:['#3b4378','#23235a','#6470b0'],sapato:['#fff3df','#f57c1f'],vira:0,...BL,...E.tedio},
  // avental de hospital azul-claro de bolinhas, manga curta, chinelo
  hospital:{pele:PRETO,roupa:['#bfe3ee','#7f9fd0','#eefaff'],estampa:[0,1,2,3,4,5].map(j=>[-2,-1,0,1,2].map(i=>m(bola(i*42+(j%2)*21,122+j*32,5.5),'#4fa79f')).join('')).join(''),barra:'#4fa79f',calca:['#1d1826','#54418f','#8a76c9'],lp:.62,sapato:['#ff9a5a','#fff3df'],manga:['#bfe3ee','#7f9fd0','#eefaff'],mangaCurta:1,vira:0,pup:[0,0],boca:'reta',sE:[-22,-27,-22],sD:[-22,-27,-22],
  frente:f('M-40 108L0 158L40 108L26 100H-26Z','#4fa79f',4)+m('M-24 104L0 138L24 104Z',PRETO[0]),bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]},
  // camiseta amarela, close
  lavanderia:{dono:{depois:'maos'},alto:45,pele:PRETO,roupa:['#ffc233','#d98a2b','#ffe08a'],calca:null,vira:0,boca:'triste',sE:[-24,-26,-34],sD:[-30,-34,-22],manga:['#ffc233','#d98a2b','#ffe08a'],mangaCurta:1,gola:'#fff1da',frente:'',
  bE:['-68 152','-128 220','-108 218'],mE:['nada'],mD:['nada'],bD:['68 152','128 220','108 218'],depois:blusinha({y:232})+mao(-84,214,8,'punho',PRETO)+mao(84,214,172,'punho',PRETO,-1)},
  // sueter vermelho listrado, em pe, com mala
  deserto:{dono:{depois:'D',pendura:1},pele:PRETO,roupa:['#e8553f','#a3285a','#ff8f70'],barra:'#fff1da',calca:['#5a78b8','#35408a','#86a4dc'],sapato:['#ffc233','#fff3df'],vira:.7,pup:[.8,.2],boca:'reta',sE:[-26,-36,-24],sD:[-20,-22,-24],estampa:listras('#fff1da',165,200,60,22),
  bE:['-66 152','-112 215','-70 262'],mE:['solta',10],eAtras:0,bD:['68 152','112 215','96 268'],mD:['punho',10],depois:mala()},
  // camisa xadrez e gorro, sentado, com marshmallow
  acampamento:{dono:{meio:'maos'},pele:PRETO,roupa:['#e2452f','#8b1f55','#ff8a66'],estampa:xadrez('#5d1546','#ffc233'),manga:['#e2452f','#8b1f55','#ff8a66'],calca:['#4c5a9c','#2c2c70','#7486cc'],sapato:['#a5683c','#fff3df'],senta:392,vira:.85,pup:[.9,0],boca:'o',abre:1.1,sE:[-34,-42,-32],sD:[-32,-42,-34],punho:'#fff1da',
  bE:['-66 152','-104 214','-36 236'],mE:['solta',0],cabelo:f('M-104 -34C-104 -98 -56 -128 0 -128C56 -128 104 -98 104 -34C60 -58 -60 -58 -104 -34Z','#2f8f86')+corta('M-104 -34C-104 -98 -56 -128 0 -128C56 -128 104 -98 104 -34C60 -58 -60 -58 -104 -34Z',m('M-120 -20C-110 -90 -80 -120 -40 -130H-130Z','#1f5a70')+r('M-60 -120V-50M-30 -128V-54M0 -130V-54M30 -128V-54M60 -120V-50','#1f6f6c',4))+f('M-108 -42C-60 -70 60 -70 108 -42L106 -20C60 -46 -60 -46 -106 -20Z','#ffc233')+f(bola(0,-138,20),'#ffc233'),
  meio:palito(0,252,330,196),bD:['68 152','104 236','78 238'],mD:['punho',0]},
  // moletom laranja, sentado, com etiqueta
  aeroporto:{dono:{depois:'maos'},pele:PRETO,roupa:['#f29a2e','#b5533f','#ffd08a'],barra:'#2f3f86',calca:['#4f8a63','#2c5a62','#83bd8c'],sapato:['#fff3df','#e2452f'],senta:408,vira:.1,boca:'reta',sE:[-22,-26,-22],sD:[-30,-44,-30],
  frente:r('M0 112V270',T,3.4)+f('M-50 118Q0 156 50 118L40 96H-40Z','#f29a2e')+r('M-34 128Q0 148 34 128',T,2.6),
  bE:['-66 152','-118 214','-60 246'],mE:['solta',0],bD:['66 152','118 214','60 246'],mD:['solta',0,-1],
  depois:etiqueta()},
  // de costas: parca amarela com capuz de pelo, na neve
  neve:{dono:{depois:'tronco'},costas:1,alto:20,pele:PRETO,roupa:['#f5a623','#b5533f','#ffd98a'],barra:'#8b1f55',calca:['#3f4a8c','#23235a','#6a78c0'],sapato:['#8a5238','#fff3df'],punho:'#8b1f55',frente:r('M0 170V300M-60 250q30 12 56 4M60 250q-30 12 -56 4',T,3),
  bE:['-68 156','-118 226','-112 296'],mE:['solta',0],bD:['68 156','120 226','116 296'],mD:['solta',0,-1],depois:f(pelo,'#fff1da')+f(capuz,'#f5a623')+corta(capuz,m('M-100 80C-100 130 -70 170 -10 190H-110Z','#b5533f','opacity=".8"')),},
  // de perfil, close cortado na borda: jaqueta colegial verde e creme, apontando
  noite:{dir:1,costas:1,pele:PRETO,roupa:['#1fa08c','#23508c','#7fe0c0'],manga:['#fff1da','#b58ad0','#ffffff'],calca:null,cabelo:(x={})=>perfil({pele:PRETO,vira:1.75,pup:[.9,-.1],boca:'o',ey:4,abre:1.15,sE:[-30,-42,-34],sD:[-34,-42,-28],...x})},
  // sentado a mesa, virado para a esquerda: sueter azul-claro com gola, segurando uma engrenagem
  oficina:{dir:-1,dono:{depois:'E'},costas:1,pele:PRETO,roupa:['#e8553f','#8b1f55','#ff9a80'],estampa:listras('#ffc233',150,300,44,15),calca:null,punho:'#ffc233',cabelo:(x={})=>perfil({pele:PRETO,vira:-1.3,pup:[-.8,.6],boca:'reta',ey:14,sE:[-22,-30,-28],sD:[-34,-46,-30],...x}),gola:'#fff1da',
  bE:['-64 152','-108 226','-150 206'],mE:['nada'],bD:['64 152','60 236','-60 236'],mD:['solta',0],depois:engrenagem({x:-186,y:148,k:1.15})+mao(-174,194,-80,'punho',PRETO)},
  // pequeno, de costas: moletom laranja com mochila verde
  aquario:{costas:1,incl:-3,pele:PRETO,roupa:['#f2743a','#8b2a6a','#ffb080'],calca:['#5a5ab0','#2c2c70','#8a8ad8'],sapato:['#fff3df','#e2452f'],bE:['-66 152','-112 215','-94 268'],mE:['solta',0],bD:['66 152','112 215','94 268'],mD:['solta',0,-1],
  frente:f('M-56 126Q-58 112 -40 112H40Q58 112 56 126L62 262Q62 280 44 280H-44Q-62 280 -62 262Z','#3f9a5a')+m('M-54 118h22l-8 158h-20z','#23605f')+f('M-42 200H42V250Q42 264 28 264H-28Q-42 264 -42 250Z','#6fc06a',3.6)+r('M-42 218H42M-14 112q14 -20 28 0',T,3.4)+m(bola(18,232,7),'#ffc233')}
  ,// 9 anos: camiseta listrada verde e creme, bermuda, tenis vermelho
  menino:{pele:PRETO,roupa:['#3fa58c','#1f5f7a','#8fe0c4'],estampa:listras('#fff1da',150,300,46,18),mangaCurta:1,manga:['#3fa58c','#1f5f7a','#8fe0c4'],calca:['#d98a3a','#8a4636','#f5b56a'],sapato:['#e2452f','#fff3df'],vira:0,pup:[0,.2],boca:'reta',sE:[-24,-30,-26],sD:[-26,-30,-24],
  bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]},
  // 12 a 19 anos: moletom vinho com cordao
  jovem:{pele:PRETO,roupa:['#a8324f','#5a1a56','#e0607a'],barra:'#7a2450',punho:'#7a2450',calca:['#4a5a8a','#2a2c62','#7a8cc0'],sapato:['#fff3df','#3f9a8a'],vira:0,boca:'reta',sE:[-24,-28,-20],sD:[-20,-28,-24],
  frente:f('M-52 116Q0 164 52 116L42 94H-42Z','#a8324f')+r('M-18 138V176M18 138V172','#fff1da',4)+r('M-46 270Q-40 226 -30 222H30Q40 226 46 270',T,3),
  bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]},
  // 26 a 34 anos: jaleco aberto sobre sueter mostarda
  cientista:{pele:PRETO,roupa:['#fff6ea','#b7a3d6','#ffffff'],alto:14,calca:['#4a4a72','#28265a','#7676a6'],sapato:['#7a4636','#fff3df'],vira:0,boca:'reta',sE:[-24,-28,-20],sD:[-20,-28,-24],
  frente:f('M-26 108L-20 311H20L26 108Q0 128 -26 108Z','#e8a23a')+m('M-26 108L-20 311H-6L-10 114Z','#b5653f','opacity=".7"')+f('M-52 112L-20 176L-30 96ZM52 112L20 176L30 96Z','#fff6ea',4)+r('M38 196h32v34h-32z',T,3)+r('M48 196v-14M58 196v-10','#e2452f',5),
  bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]},
  // criador do universo: roupa cor de chumbo, luvas de metal, cinto largo e capa ate os pes (sem mascara)
  capa:{pele:PRETO,luva:METAL,roupa:['#6f7488','#3d3a66','#a9b0c4'],calca:['#4d5066','#2b2850','#7d829a'],sapato:['#8f96ac','#3d3a66'],punho:'#c9d0de',vira:0,boca:'reta',sE:[-24,-28,-20],sD:[-20,-28,-24],costasBaixo:capa(),
  frente:peito,bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]},
  // o mesmo, de costas: a capa cobre o corpo
  capaCostas:{pele:PRETO,luva:METAL,costas:1,roupa:['#6f7488','#3d3a66','#a9b0c4'],calca:['#4d5066','#2b2850','#7d829a'],sapato:['#8f96ac','#3d3a66'],punho:'#c9d0de',dono:{depois:'tronco'},
  bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1],depois:capa(0,0,1)}
};
// dados da roupa, para os movimentos: mover(dados('deserto'),'andar',t)
export const dados=r=>r=='cais'?CAIS:ROUPAS[r];
export default (roupa='moletom',o={})=>roupa=='cais'?(o.pose?pessoa({x:0,y:0,k:1,...CAIS,...o}):cais(o)):pessoa({x:0,y:0,k:1,...ROUPAS[roupa],...o});
