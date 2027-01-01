// EXPRESSOES (Escola): olho oval, palpebra que corta reto ou inclinado, sobrancelha grossa e solta, boca pequena. As de antes estao em expressoes-antigas.mjs.
// uso: stickman('moletom', {...E.bravo})  ou, em movimento, pose:{rosto:E.bravo}. junta(E.bravo, {boca:'berro'}) troca so uma peca.
// sb / sbD = sobrancelha (sbD so a direita da tela): altura [fora, meio, dentro] acima do olho. palp / palpD = palpebra [fora, dentro], 0 aberta a 1 fechada.
// pup = para onde olha; vira = rosto desliza para o lado; ey = para cima (menos) ou para baixo (mais); rubor 0 a 1; suor 1 a 3; brilho 0 apaga o olho; solto:1 abre o olho inteiro (no boneco preto a palpebra corta sempre um pouco)
const base={novo:1,solto:0,redondo:0,fecha:0,lagrima:0,abre:1,ey:15,bocaY:0,bocaX:0,palp:[0,0],palpD:0,sb:[8,12,9],sbD:0,rubor:0,suor:0,olheira:0,sopro:0,brilho:1,pupK:1,olhoK:1,boca:'reta'};
const j=(...x)=>Object.assign({},base,...x);export const junta=(...x)=>Object.assign({},...x);
export const S={neutra:[8,12,9],alta:[17,25,19],brava:[13,6,-6],furiosa:[19,7,-11],triste:[-1,12,19],aflita:[4,19,26],feliz:[12,20,14],cansada:[-3,6,8],reta:[5,5,4]};
// nada de olhos arregalados (redondos com pupila pequena): no susto o olho cresce em altura e a pupila continua grande
export const E={
  neutro:j({}),
  serio:j({palp:[.16,.2],sb:S.reta}),
  feliz:j({sb:S.feliz,boca:'ri',rubor:.55,ey:12}),
  rindo:j({fecha:'ri',sb:[14,23,15],boca:'ri',rubor:.75,ey:10,bocaY:-2}),
  gargalhando:j({fecha:'ri',sb:[18,27,17],boca:'gargalha',rubor:.9,ey:2,lagrima:0}),
  bravo:j({palp:[.06,.34],sb:S.brava,boca:'triste',lS:14}),
  furioso:j({palp:[.02,.42],sb:S.furiosa,boca:'berro',lS:15.5,ey:8,rubor:0}),
  irritado:j({palp:[.1,.36],sb:S.brava,boca:'dentes',lS:14}),
  vergonha:j({palp:[.34,.2],sb:S.aflita,boca:'oval',rubor:1,suor:1,pup:[.55,.7],ey:20,brilho:.9}),
  lerdo:j({palp:[.46,.4],palpD:[.62,.56],sb:[2,7,6],sbD:[16,22,14],boca:'lerda',pup:[-.25,-.1],pupK:.95,brilho:0,ey:18}),
  convencido:j({palp:[.42,.44],sb:[7,6,1],sbD:[17,30,9],boca:'convencida',lS:13,pup:[.15,.2],brilho:.6}),
  deboche:j({palp:[.42,.46],sb:[10,8,1],sbD:[18,31,10],boca:'deboche',lS:13,pup:[.3,.2],brilho:.6,ey:12}),
  tedio:j({palp:[.45,.45],sb:[3,3,3],boca:'reta',pup:[0,.25],brilho:.5}),
  triste:j({palp:[.36,.08],sb:S.triste,boca:'triste',pup:[0,.55],ey:24,bocaY:-3,abre:.94}),
  chorando:j({fecha:1,sb:S.aflita,boca:'choro',lagrima:.3,rubor:.5,ey:18}),
  cansado:j({palp:[.5,.42],sb:S.cansada,boca:'triste',brilho:0,olheira:1,ey:24,pup:[0,.5]}),
  sono:j({palp:[.62,.58],sb:S.cansada,boca:'oval',brilho:0,ey:21,pup:[0,.6]}),
  dormindo:j({fecha:1,sb:[2,8,6],boca:'u',ey:21}),
  assustado:j({solto:1,olhoK:1.15,sb:S.aflita,boca:'grito',suor:2,ey:7,bocaY:7,brilho:1.15}),
  surpreso:j({solto:1,olhoK:1.12,sb:S.alta,boca:'o',ey:9,bocaY:6,brilho:1.15}),
  nervoso:j({palp:[.12,0],sb:S.aflita,boca:'onda',suor:3,pup:[.7,.15],rubor:.35}),
  alivio:j({fecha:1,sb:[4,15,14],boca:'sopra',sopro:1,suor:1,ey:17}),
  curioso:j({solto:1,olhoK:1.08,sb:[8,14,9],sbD:[18,30,16],boca:'oval',pup:[.55,-.2],ey:9,incl:7}),
  pensativo:j({palp:[.12,.12],sb:[4,6,3],sbD:[15,25,14],boca:'torta',pup:[.75,-.9],ey:11}),
  desconfiado:j({palp:[.4,.46],sb:[7,5,0],sbD:[12,20,8],boca:'torta',pup:[.8,.1],brilho:.6}),
  determinado:j({palp:[.05,.24],sb:S.brava,boca:'reta',lS:13}),
  dor:j({fecha:'forte',sb:[10,7,-2],boca:'dentes',suor:1,lS:13}),
  nojo:j({palp:[.3,.42],sb:[10,6,-3],sbD:[2,5,1],boca:'onda',pup:[-.5,.3],ey:17}),
  piscadela:j({fecha:'pisca',sb:[10,18,12],sbD:[2,6,3],boca:'convencida',rubor:.5})
};
const ruido=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
// piscada natural: a cada 2 a 4 s, com 0,13 s fechado
export const pisca=(t,r={},sem=0)=>{const c=Math.floor(t/2.9),q=c*2.9+.5+ruido(c+sem)*1.9;return t>q&&t<q+.13&&!r.fecha?{...r,fecha:1}:r};
// fala: troca de boca cerca de 9 vezes por segundo; falas = [[inicio,fim],...] em segundos (sem lista = fala o tempo todo)
export const fala=(t,r={},falas)=>{if(falas&&!falas.some(([a,b])=>t>=a&&t<b))return r;const n=Math.floor(t*9),b=['a','e','reta','o','e','a','u','reta','e'];return{...r,boca:b[Math.floor(ruido(n)*b.length)]}};
