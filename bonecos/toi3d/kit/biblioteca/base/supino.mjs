// SUPINO com barra e banco em 3D (objetos3d/barra-de-peso, banco-de-supino). O corpo e montado por juntas em metros e cai na tela pela mesma camera do Blender.
// supinoFrente(dados,{P,M,k,rosto}) -> {corpo, bracos}: a barra 3D entra no meio, atras dos punhos. k = 0 barra no peito, 1 bracos esticados
import {T,f,m,r,corta,cabeca,veste} from './desenho.mjs';
const mix=(a,b,k)=>a+(b-a)*k;
// camera livre igual a do Blender: M.cam, M.alvo em metros, M.FP em px (quadro de 1920). P([x,y,z]) -> [px,py,px por metro]
export function lente(M){const s=(a,b)=>a.map((v,i)=>v-b[i]),n=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const F=n(s(M.alvo,M.cam)),R=n(x(F,[0,0,1])),U=x(R,F);return p=>{const v=s(p,M.cam),z=d(v,F),e=M.FP/z;return[960+d(v,R)*e,540-d(v,U)*e,e]}}
// membro de largura variavel: pontos [x,y,raio] ligados por curva, com pontas redondas. a = 1 ponta reta no fim
export function membro(pts,{reto=0}={}){const n=pts.length,c=(a,b,d,e,t)=>.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t),Q=[];
  for(let i=0;i<n-1;i++){const p=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(n-1,i+2)]];for(let j=0;j<(i==n-2?13:12);j++)Q.push([0,1,2].map(u=>c(p[0][u],p[1][u],p[2][u],p[3][u],j/12)))}
  const N=Q.length,E=[],D=[],an=i=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(N-1,i+1)];return Math.atan2(b[1]-a[1],b[0]-a[0])},pt=(q,a)=>`${(q[0]+q[2]*Math.cos(a)).toFixed(1)} ${(q[1]+q[2]*Math.sin(a)).toFixed(1)}`;
  for(let i=0;i<N;i++){const a=an(i);E.push(pt(Q[i],a-Math.PI/2));D.push(pt(Q[i],a+Math.PI/2))}
  const cap=(q,a)=>Array.from({length:11},(_,j)=>pt(q,a+Math.PI*(j+1)/12));
  return'M'+[...E,...(reto?[]:cap(Q[N-1],an(N-1)-Math.PI/2)),...D.reverse(),...cap(Q[0],an(0)+Math.PI/2)].join('L')+'Z'}
// punho fechado em volta da barra que passa em (0,0): dedos por cima, polegar cruzado por baixo, pulso afinando. lado -1 ou 1
export function maoNaBarra(x,y,P,lado,k=1,giro=0){const [c,s,,li]=P,D=li??T;
  let o=f('M-33 -6C-36 -30 -22 -36 -2 -36C20 -37 35 -28 34 -6C34 12 26 24 17 38L14 50H-14L-17 38C-27 24 -33 12 -33 -6Z',c,4.7)+m('M-31 -4C-30 14 -22 26 -14 38L-12 48H-3C-6 34 -18 22 -20 2Z',s,'opacity=".85"');
  for(const [q,w,h] of[[22,19,-3],[1,21,0],[-20,20,-2]])o+=f(`M${q-w/2} ${-24+h*.3}Q${q-w/2} -35 ${q} -35Q${q+w/2} -35 ${q+w/2} -24V${3+h}Q${q+w/2} ${14+h} ${q} ${14+h}Q${q-w/2} ${14+h} ${q-w/2} ${3+h}Z`,c,4.2)+(li?r(`M${q-w*.22} -25V${2+h}`,li,2.4,'opacity=".8"'):'');
  o+=f(`M${-lado*30} 8Q${-lado*30} 24 ${-lado*14} 27Q${lado*2} 29 ${lado*3} 20Q${lado*3} 12 ${-lado*10} 13Q${-lado*18} 13 ${-lado*20} 6Z`,c,4.2);
  return`<g transform="translate(${x} ${y}) rotate(${giro}) scale(${k})">${o}</g>`}
export function supinoFrente(o0,{P,M,k=0,rosto={}}){const o=veste({...o0,...rosto}),h=M.banco,Y=M.barraD,zb=mix(M.baixo,M.alto,k),yb=mix(Y,Y+.08,k),[c,s,b,li]=o.pele,[jc,js,jb]=o.calca;
  const C=P([0,Y+.33,h+.28]),R=.285*C[2],L=R*2*.0215,at=(p,R_)=>{const q=P(p);return[q[0],q[1],R_*q[2]]},xy=p=>`${p[0].toFixed(1)} ${p[1].toFixed(1)}`,ln=(d,cor,w,x='')=>r(d,cor,w,x);
  // junta varias formas num corpo so: contorno por baixo de todas, sem linha entre elas
  const junto=(ds,cor)=>ds.map(d=>r(d,T,2*L)+m(d,T)).join('')+ds.map(d=>m(d,cor)).join('');
  // ---- cabeca encostada no banco, rosto virado para o teto
  let corpo=`<g transform="translate(${C[0]} ${C[1]}) rotate(${M.incl??0}) scale(${R/108})">${cabeca(o,rosto)}</g>`,bracos='';
  // ---- tronco: peito largo que afina ate a cintura, pescoco e trapezio
  const cl=P([0,Y+.09,h+.31]),pe=P([0,Y-.04,h+.30]),ci=P([0,Y-.40,h+.20]),lado=q=>({om:P([q*.205,Y+.04,h+.25]),pt:P([q*.225,Y-.07,h+.20]),cn:P([q*.150,Y-.37,h+.13]),qd:P([q*.155,Y-.50,h+.09])}),e=lado(-1),d=lado(1);
  const tr=`M${xy(e.qd)}L${xy(e.cn)}C${xy(P([-.17,Y-.22,h+.15]))} ${xy(P([-.235,Y-.16,h+.16]))} ${xy(e.pt)}C${xy(P([-.24,Y,h+.24]))} ${xy(P([-.215,Y+.06,h+.27]))} ${xy(P([-.12,Y+.09,h+.31]))}Q${xy(P([0,Y+.115,h+.32]))} ${xy(P([.12,Y+.09,h+.31]))}C${xy(P([.215,Y+.06,h+.27]))} ${xy(P([.24,Y,h+.24]))} ${xy(d.pt)}C${xy(P([.235,Y-.16,h+.16]))} ${xy(P([.17,Y-.22,h+.15]))} ${xy(d.cn)}L${xy(d.qd)}Z`;
  // bracos de cima: ombro, biceps cheio, cotovelo
  const cot=q=>[q*mix(.515,.375,k),mix(Y+.02,Y+.07,k),mix(h+.075,h+.47,k)],bra=q=>{const a=[q*.20,Y+.02,h+.22],z=cot(q),v=t=>a.map((x,i)=>mix(x,z[i],t));return membro([at(v(-.05),.082),at(v(.22),.104),at(v(.55),.101),at(v(.86),.074),at(v(1),.066)])};
  const B=[-1,1].map(bra);
  corpo+=junto([tr,...B],c);
  const S=C[2],px=v=>v*S;
  // sem camiseta: so a faixa lilas de sombra, igual a da cabeca e dos bracos
  const pq=(p,z=.31)=>xy(P([p[0],Y+p[1],h+z]));
  corpo+=corta(tr,m(tr,s)+`<g transform="translate(${px(.022)} ${px(-.012)})">${m(tr,c)}</g>`);
  // musculos: poucas linhas finas, com as pontas soltas
  const lm=o.musculo??li,w=L*.62;corpo+=[[-1,.98],[1,.98]].map(([q])=>ln(`M${pq([q*.022,-.115])}Q${pq([q*.10,-.135],.29)} ${pq([q*.165,-.085],.25)}`,lm,w)+[-.175,-.225,-.275].map((y,i)=>ln(`M${pq([q*.022,y],.28-i*.02)}L${pq([q*(.085-i*.006),y+.008],.27-i*.02)}`,lm,w)).join('')).join('')+ln(`M${pq([0,-.150],.29)}L${pq([0,-.315],.23)}M${pq([-.10,.045],.315)}Q${pq([-.05,.03],.325)} ${pq([-.02,.045],.325)}M${pq([.10,.045],.315)}Q${pq([.05,.03],.325)} ${pq([.02,.045],.325)}`,lm,w);
  // luz e sombra nos bracos: a mesma faixa lilas da cabeca
  const faixa=(dd,cor,dx,dy)=>corta(dd,m(dd,cor)+`<g transform="translate(${dx} ${dy})">${m(dd,c)}</g>`);
  corpo+=B.map((dd,i)=>faixa(dd,s,px(i?-.004:.016),px(i?-.020:-.026))).join('');
  // liga o ombro ao peito: apaga a divisa e deixa so a dobra da axila
  const musc=q=>{const i=q<0?0:1,A0=P([q*.20,Y+.02,h+.22]),Z=P(cot(q)),an=Math.atan2(Z[1]-A0[1],Z[0]-A0[0]),g=(t,l)=>{l*=q*S;return`${mix(A0[0],Z[0],t)-Math.sin(an)*l} ${mix(A0[1],Z[1],t)+Math.cos(an)*l}`};
    return corta(B[i],ln(`M${g(.02,.10)}Q${g(.16,.045)} ${g(.10,-.02)}`,li,w)+ln(`M${g(.42,-.052)}Q${g(.62,-.062)} ${g(.78,-.030)}M${g(.50,.040)}Q${g(.66,.050)} ${g(.80,.030)}`,li,w))};corpo+=musc(-1)+musc(1);
  // ---- calca: quadril no banco, coxa sobe ate o joelho, canela desce e o pe pisa na ponta do banco
  const J=q=>[q*.130,Y-.70,h+.36],T_=q=>[q*.145,Y-.90,h+.10],H=q=>[q*.072,Y-.47,h+.105];
  corpo+=junto([membro([at(H(-1),.102),at(H(1),.102)])],jc)+ln(`M${pq([-.14,-.425],.17)}Q${pq([0,-.42],.215)} ${pq([.14,-.425],.17)}`,js,L*2.2);
  const pernas=[1,-1].map(q=>{const co=membro([at(H(q),.096),at([q*.110,Y-.59,h+.25],.094),at(J(q),.078)]),ca=membro([at(J(q),.081),at([q*.135,Y-.775,h+.265],.079),at([q*.145,Y-.88,h+.13],.075),at(T_(q),.077)],{reto:1}),a=at(J(q),.09),z=at(T_(q),.09),t=at([q*.160,Y-1.04,h+.045],1),t0=at([q*.145,Y-.91,h+.10],1),an=Math.atan2(t[1]-t0[1],t[0]-t0[0])*180/Math.PI-90,u=t0[2]/500;
    const pf=(dd,dx)=>corta(dd,m(dd,js)+`<g transform="translate(${dx} ${-px(.012)})">${m(dd,jc)}</g>`);
    // tenis visto de cima e de frente: peito do pe, cadarco, bico e sola
    const te=`<g transform="translate(${t0[0]} ${t0[1]}) rotate(${an}) scale(${u})">`+f('M-31 22C-36 60 -38 84 -34 98Q-28 112 0 112Q28 112 34 98C38 84 36 60 31 22Z',o.sapato[1],L/u)+f('M-24 -16C-34 10 -40 50 -36 80Q-31 97 0 97Q31 97 36 80C40 50 34 10 24 -16Q12 -30 0 -30Q-12 -30 -24 -16Z',o.sapato[0],L/u)+m('M-22 -12C-31 12 -36 50 -33 78Q-29 90 -14 93C-24 66 -22 24 -12 -20Z','#d9c4cf','opacity=".75"')+r('M-13 14Q0 9 14 14M-14 30Q0 25 15 30',o.sapato[1],5)+'</g>';
    return junto([co],jc)+pf(co,px(.02))+junto([ca],jc)+pf(ca,px(.026))+corta(ca,ln(`M${a[0]+a[2]*.52} ${a[1]+a[2]*.2}L${z[0]+z[2]*.52} ${z[1]+z[2]}`,jb,L*1.1,'opacity=".75"'))+ln(`M${a[0]-a[2]*.30} ${a[1]-a[2]*.42}l${a[2]*.30} ${a[2]*.50}M${a[0]-a[2]*.02} ${a[1]-a[2]*.50}l${a[2]*.28} ${a[2]*.46}`,js,w*1.2)+te});
  corpo+=pernas.join('');
  // ---- antebraco e punho, por cima da barra
  for(const q of[-1,1]){const co=cot(q),mo=[q*M.mao,yb,zb],v=t=>co.map((x,i)=>mix(x,mo[i],t)),mp=P(mo),cp=P(co),an=Math.atan2(mp[1]-cp[1],mp[0]-cp[0])*180/Math.PI+90,km=.088*mp[2]/34;
    const pu=[mp[0]-Math.sin(an*Math.PI/180)*40*km,mp[1]+Math.cos(an*Math.PI/180)*40*km],pv=t=>{const g=at(v(t),1);return[mix(cp[0],pu[0],t),mix(cp[1],pu[1],t),g[2]]},D=membro([[...cp.slice(0,2),.070*cp[2]],[pv(.32)[0],pv(.32)[1],.080*cp[2]],[pv(.70)[0],pv(.70)[1],.058*cp[2]],[pu[0],pu[1],.046*cp[2]]]);
    const F_=(t,l)=>{const a=pv(t),A=an*Math.PI/180;return`${a[0]+Math.cos(A)*l*cp[2]} ${a[1]+Math.sin(A)*l*cp[2]}`};
    if(k>.5){const Bq=B[q<0?0:1];bracos+=junto([Bq,D],c)+faixa(Bq,s,px(.016),px(-.026))+faixa(D,s,px(.016),px(-.010))+m(membro([[...cp.slice(0,2),.050*cp[2]],[pv(.30)[0],pv(.30)[1],.056*cp[2]]]),c)+musc(q)}else bracos+=junto([D],c)+faixa(D,s,px(.016),px(-.010));
    bracos+=ln(`M${F_(.16,.030)}Q${F_(.36,.052)} ${F_(.56,.030)}M${F_(.30,-.012)}L${F_(.44,.004)}L${F_(.60,-.010)}`,li,w)+maoNaBarra(mp[0],mp[1],o.pele,q,km,an*.62+(M.barraGiro??0))}
  return{corpo,bracos}}
