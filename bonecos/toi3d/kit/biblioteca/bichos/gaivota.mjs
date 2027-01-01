// GAIVOTA olhando para a direita; pes em (x,y). brava:1 = sobrancelha franzida. pose:{cab,cabX,cabY (cabeca), asa (0 fechada; 1 aberta; bate: -60 a 60 graus), pe1, pe2 (graus), corpo, pisca, bico}
import {T,L,n,f,m,r,tubo,corta,bola} from '../base/desenho-cais.mjs';
export function gaivota(x,y,k,o={}){
  const l=L/k*Math.min(1,.55+k*.35);const q=(d,c,ex={})=>f(d,c,{l,...ex});let s='';const p=o.pose;if(p){const pe=(a,x,g)=>`<g transform="rotate(${g??0} ${x} -40)">`+r(`M${x} -40L${x} -3`,T,6+2*l)+r(`M${x} -40L${x} -3`,'#ff9a2e',6)+q(a,'#ff9a2e')+'</g>';s+=pe('M-24 0L-12 -8L2 0Z',-12,p.pe1)+pe('M2 0L12 -8L30 0Z',12,p.pe2)+`<g transform="rotate(${p.corpo??0} 0 -60)">`+(p.asa?`<g transform="rotate(${(p.bate??0)*.9-8} 6 -92)">${q('M14 -98C-6 -132 -60 -150 -122 -142C-104 -126 -92 -120 -80 -116C-60 -92 -20 -78 8 -80Z','#8f95c0')}</g>`:'')}
  else s+=r('M-12 -34L-14 -3M12 -34L12 -3',T,6+2*l)+r('M-12 -34L-14 -3M12 -34L12 -3','#ff9a2e',6)+q('M-24 0L-14 -8L2 0Z','#ff9a2e')+q('M2 0L12 -8L30 0Z','#ff9a2e');
  s+=q('M-62 -66L-108 -58L-98 -72L-112 -78L-58 -84Z','#3a3560');
  const longe=p&&Math.hypot(p.cabX??0,p.cabY??0)>14;let dirP=84;
  const b=longe?'M46 -98C52 -84 50 -62 34 -46C14 -26 -30 -28 -52 -50C-70 -68 -64 -92 -40 -98C-14 -106 24 -116 46 -98Z':'M52 -118C50 -88 52 -66 34 -46C14 -26 -30 -28 -52 -50C-70 -68 -64 -92 -40 -98C-16 -102 0 -104 8 -124Z';
  s+=q(b,'#ffffff')+corta(b,m('M-80 -60C-40 -40 10 -30 44 -60V0H-80Z','#d9c9ea'));
  const asa=q('M10 -84C0 -56 -40 -50 -96 -62C-66 -72 -62 -104 -26 -102C-4 -102 12 -98 10 -84Z','#aab0d6')+r('M-20 -66C-44 -62 -60 -62 -74 -64M-10 -78C-30 -72 -48 -72 -60 -74',T,l*.7);
  s+=p?.asa?'':asa;if(longe){const a=(p.cab??0)*Math.PI/180,hx=24+p.cabX+6*Math.cos(a)+34*Math.sin(a),hy=-108+p.cabY+6*Math.sin(a)-34*Math.cos(a);dirP=Math.atan2(-80-hy,18-hx)*180/Math.PI-(p.cab??0);const d=`M18 -80Q${24+p.cabX*.3} ${-108+p.cabY*.45} ${hx} ${hy}`;s+=r(d,T,42+2*l)+m(bola(18,-78,23+l),'#ffffff')+r(d,'#ffffff',42)}      // pescoco que estica quando a cabeca vai longe
  if(p)s+=`<g transform="translate(${p.cabX??0} ${p.cabY??0}) rotate(${p.cab??0} 24 -108)">`;
  const c=bola(30,-142,37);s+=q(c,'#ffffff')+corta(c,m(`${bola(30,-142,40)} ${bola(37,-139,37)}`,'#d9c9ea','fill-rule="evenodd"'));
  if(!longe)s+=m('M4 -118C16 -108 40 -106 52 -116L48 -100H4Z','#ffffff');
  s+=r(c,T,l,'stroke-dasharray="188 60" transform="rotate('+(34+dirP)+' 30 -142)"');
  s+=q('M60 -146C82 -148 100 -140 104 -126C96 -128 80 -124 60 -128Z','#ff9a2e')+r('M62 -136Q82 -136 98 -130',T,l*.65)+m(bola(88,-130,3.6),'#e2352a');
  s+=p?.pisca?r('M22 -142Q39 -132 56 -142',T,l*1.1)+r('M18 -166L50 -168',T,l*1.25):m('M24 -152H54C54 -138 48 -131 39 -131C30 -131 24 -138 24 -152Z',T)+r('M19 -152H57',T,l*1.25)+r(o.brava?'M20 -170L52 -162':'M18 -166L50 -168',T,l*1.25)+m(bola(45,-146,3),'#b9a5e8');
  if(p){s+='</g>'+(p.asa?`<g transform="rotate(${p.bate??0} 6 -88)">${q('M16 -92C-4 -130 -70 -152 -140 -138C-120 -122 -106 -116 -92 -112C-70 -84 -24 -66 6 -70Z','#aab0d6')+r('M-96 -128C-70 -126 -44 -116 -26 -100M-84 -114C-64 -108 -44 -98 -30 -86',T,l*.7)}</g>`:'')+'</g>'}
  return `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
}

export default (o={})=>gaivota(o.x??0,o.y??0,o.k??1,o);
