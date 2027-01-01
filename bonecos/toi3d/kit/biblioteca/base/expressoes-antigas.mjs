// EXPRESSOES ANTIGAS, guardadas para comparar e para refazer os videos ja feitos (gaivota).
import {CORTE} from './desenho.mjs';CORTE.justo=0;   // esses videos tambem guardam o corte de roupa antigo
// Importar este arquivo no lugar de expressoes.mjs: ele poe os rostos antigos tambem nos movimentos daquele video.
// cada uma e so uma combinacao de olho, sobrancelha e boca. Servem para o stickman e para qualquer pessoa.
// uso: stickman('deserto', {...E.bravo})  ou, em movimento, pose:{rosto:E.bravo}. junta(E.bravo, B.sorri) troca so uma peca.
// sobrancelha: s(fora, meio, dentro) = altura de cada ponta em relacao a palpebra; mais negativo = mais alta
export const s=(f,m,d,f2=f,m2=m,d2=d)=>({sE:[f,m,d],sD:[d2,m2,f2]});
export const S={neutra:s(-22,-27,-22),alta:s(-38,-48,-40),brava:s(-34,-20,-9),triste:s(-15,-27,-38),aflita:s(-26,-42,-50),desconfiada:s(-16,-15,-11,-38,-50,-34),curiosa:s(-28,-36,-30,-42,-56,-42),feliz:s(-32,-42,-33),cansada:s(-16,-20,-20)};
export const O={neutro:{abre:1},meio:{abre:.62},semicerrado:{abre:.5},redondo:{redondo:1,abre:1.05,pupR:9},susto:{redondo:1,abre:1.1,pupR:6.5},grande:{abre:1.25,ey:9},fechado:{fecha:1},rindo:{fecha:'ri'},apertado:{fecha:'forte'}};
export const B=Object.fromEntries(['reta','sorri','ri','triste','torta','o','sem','a','e','u','grito','choro','dentes','onda'].map(b=>[b,{boca:b}]));
const j=(...x)=>Object.assign({redondo:0,fecha:0,lagrima:0,abre:1,ey:15,bocaY:0},...x);export const junta=j;
// nada de olhos arregalados (redondos, com pupila pequena): susto e surpresa usam a palpebra reta aprovada, com sobrancelha alta e boca
const V={
  neutro:j(O.neutro,S.neutra,B.reta,{pup:[0,0]}),feliz:j(O.neutro,S.feliz,B.ri,{pup:[0,-.2]}),bravo:j(O.neutro,S.brava,B.dentes,{abre:.8,pup:[0,.1]}),
  assustado:j(O.neutro,S.aflita,B.grito,{abre:1.02,ey:8,bocaY:8,pup:[0,.25]}),triste:j(O.meio,S.triste,B.triste,{abre:.8,pup:[0,.8]}),desconfiado:j(O.semicerrado,S.desconfiada,B.torta,{abre:.58,pup:[.85,-.4]}),
  curioso:j(O.grande,S.curiosa,B.sorri,{abre:1.25,ey:4,bocaY:13,pup:[.5,.1],incl:9}),surpreso:j(O.neutro,S.alta,B.o,{abre:1.08,ey:11,bocaY:3,pup:[0,.15]}),
  rindo:j(O.rindo,S.feliz,B.ri),chorando:j(O.fechado,S.aflita,B.choro,{lagrima:.3}),sono:j(O.semicerrado,S.cansada,B.reta,{abre:.4,pup:[0,.9]}),dormindo:j(O.fechado,S.cansada,B.u),
  dor:j(O.apertado,S.brava,B.dentes),nojo:j(O.semicerrado,S.brava,B.onda),nervoso:j(O.neutro,S.aflita,B.onda,{abre:.86,ey:12,pup:[.45,.35]}),pensativo:j(O.neutro,S.curiosa,B.torta,{pup:[.8,-1]}),determinado:j(O.neutro,S.brava,B.reta,{abre:.9})};
import {E,pisca,fala} from './expressoes.mjs';
for(const k in E)delete E[k];Object.assign(E,V);export {E,pisca,fala};
