// CLOSES: rosto de perfil, mao que aponta, palma aberta em primeira pessoa e pernas de perto. Tamanhos em px do quadro 1080p.
import {T,f,m,r,corta,bola,rosto,PRETO} from './desenho.mjs';
// rosto virado de verdade: some na borda da cabeca. usar com costas:1 e cabelo:perfil(...)
export const perfil=(o,depois='')=>corta(bola(0,0,108),rosto(o))+r(bola(0,0,108),T,4.7)+depois;
// tubo grande com sombra e dobras
export const manga=(d,w,[c,s,b],l=11)=>r(d,T,w+2*l)+r(d,c,w)+r(d,s,w*.28,`transform="translate(${-w*.3} ${w*.1})"`)+r(d,b,w*.06,`transform="translate(${w*.2} ${-w*.24})" opacity=".8"`);
export function aponta(x,y,ang,k=1,P=PRETO){const [c,s,l,li]=P,D=li??T;const d=(p,w)=>r(p,T,w+9)+r(p,c,w)+r(p,D,2.6,`transform="translate(0 ${-w*.24})" opacity=".8"`);
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${k})">`+d('M20 -16L98 -20',25)+f('M-34 -30Q6 -40 30 -26Q38 4 26 32Q-4 42 -34 30Z',c,4.6)+d('M8 8Q42 4 40 14',21)+d('M4 28Q34 28 32 34',19)+d('M-14 -20Q14 -34 34 -6',21)+m('M-34 -28q-6 28 0 56l12 2q-8 -30 0 -60z',s)+'</g>'}
// palma para cima; dedos apontam para cima; lado 1 = polegar na esquerda
// fecha: 0 = aberta, 1 = dedos dobrados
export function palma(x,y,ang,lado=1,k=1,P=PRETO,fecha=0){const [c,s,l,li]=P,D=li??T;const d=(p,w)=>r(p,T,w+11)+r(p,c,w)+r(p,s,w*.2,`transform="translate(${-w*.3} 4)" opacity=".9"`);
  const pal='M-66 -34C-74 20 -58 74 -40 122H44C60 70 76 20 68 -40C40 -66 -40 -66 -66 -34Z';
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${k*lado} ${k})">`+d(`M-38 -40L${-58+18*fecha} ${-142+86*fecha}`,44)+d(`M6 -50L4 ${-172+106*fecha}`,46)+d(`M46 -40L${66-18*fecha} ${-142+86*fecha}`,44)+d(`M-46 40Q${-96+20*fecha} ${22+10*fecha} ${-128+92*fecha} ${-34+44*fecha}`,44)+f(pal,c,5.5)+corta(pal,m('M-80 -60h26q-10 100 18 190h-60z',s))+r('M-34 -40L-36 -48M6 -48V-60M44 -40l2 -8',c,40)
  +r('M-48 -12Q0 14 52 -22M-44 14Q-2 28 26 104M-10 -8Q20 24 50 20',D,3.4,'opacity=".75"')+r('M-66 -92l28 -6M-8 -112h26M50 -96l28 6M-104 0l22 -16',D,fecha>.25?0:3,'opacity=".6"')+'</g>'}

// PERNAS DE PERTO, com joelho e tornozelo. perna(quadril, joelho, tornozelo, cores), meia(tornozelo), tenis(x,y,lado,giro)
export const VERDE=['#3f9a6a','#23605f','#86d08c'];
export const pernaPerto=(q,j,t,[c,s,b]=VERDE,w=144)=>{const v=(a,z,k)=>[a[0]+(z[0]-a[0])*k,a[1]+(z[1]-a[1])*k],d=`M${q}L${v(j,q,.55)}Q${j} ${v(j,t,.55)}L${t}`;return r(d,T,w+22)+r(d,c,w)+r(d,s,w*.28,`transform="translate(${-w*.32} 6)"`)+r(d,b,8,`transform="translate(${w*.25} -10)" opacity=".8"`)};
export const meia=(x,y,giro=0,c='#fff1da',l='#e2452f')=>`<g transform="rotate(${giro} ${x} ${y})">`+r(`M${x} ${y-62}V${y}`,T,86)+r(`M${x} ${y-62}V${y}`,c,66)+r(`M${x-33} ${y-40}h66M${x-33} ${y-18}h66`,l,9)+'</g>';
export const tenisPerto=(x,y,lado=1,giro=0,c='#5a4fd0',s='#2c2c8a')=>`<g transform="translate(${x} ${y}) rotate(${giro}) scale(${lado} 1)">`+f('M-78 0C-84 -70 -60 -104 -12 -100C30 -98 50 -60 104 -50C142 -42 150 -20 146 0Z',c,11)+corta('M-78 0C-84 -70 -60 -104 -12 -100C30 -98 50 -60 104 -50C142 -42 150 -20 146 0Z',m('M-90 -110h44q-20 60 -4 120h-50z',s)+m('M92 -60h70v70h-70z','#fff3df'))+f('M-84 -8H152Q158 22 136 24H-66Q-88 22 -84 -8Z','#fff3df',9)+r('M14 -84l24 -14M34 -70l24 -16M56 -58l22 -16','#fff3df',9)+'</g>';
