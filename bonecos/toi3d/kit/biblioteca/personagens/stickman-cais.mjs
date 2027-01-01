// STICKMAN com a jaqueta turquesa do cais: mao aberta e sorvete. Cabeca em (0,0) com raio 108; pes em y=409
import {T,L,n,f,m,r,tubo,corta,bola} from '../base/desenho-cais.mjs';
import {desenho as sorvete} from '../objetos2d/sorvete.mjs';
const P='#1d1826',PS='#54418f',PL='#3b3352',D='#8a76c9';     // preto, sombra lilas, luz, linha dos dedos
const J='#00a99b',JS='#0b6f84',JL='#5be0cb';                 // jaqueta turquesa
const C='#333a78',CS='#23235a',CL='#5b66ac';
const dedo=(d,w=19)=>r(d,T,w+7)+r(d,P,w)+r(d,D,2.4,`transform="translate(${w*.28} 0)" opacity=".75"`);
export function corpo(){
  let s='';
  // pernas
  for(const [a,b,dx] of [[762,753,-1],[822,834,1]]){
    s+=tubo(`M${a} 800L${b} 905`,56,C,CS,CL);
    s+=r(`M${b-29} 912L${b+29} 912`,T,18)+r(`M${b-27} 912L${b+27} 912`,'#4b549b',9.5);   // barra dobrada
    const x=b+dx*3;
    s+=f(`M${x-29} 950C${x-38} 924 ${x-20} 916 ${x} 917C${x+20} 916 ${x+38} 924 ${x+29} 950Z`,'#fff3df');
    s+=corta(`M${x-29} 950C${x-38} 924 ${x-20} 916 ${x} 917C${x+20} 916 ${x+38} 924 ${x+29} 950Z`,m(`M${x-40} 912h22v44h-22z`,'#d9c3dc'));
    s+=f(`M${x-33} 943H${x+33}V949Q${x+33} 954 ${x+27} 954H${x-27}Q${x-33} 954 ${x-33} 949Z`,'#ff7a3d',{l:3.6})+r(`M${x-9} 925h18M${x-10} 933h20`,T,2.6);
  }
  // braco esquerdo da tela, esticado: "parem"
  s+=tubo('M733 706Q690 716 648 742',50,J,JS,JL);
  // tronco
  const tr='M742 652C716 668 706 706 703 748C701 782 696 806 694 830Q693 842 706 842H880Q893 842 892 830C889 800 885 770 881 742C877 700 866 668 840 652Z';
  s+=f(tr,J);
  s+=corta(tr,m('M680 640H738C722 700 722 790 726 850H680Z',JS,'opacity=".85"')+r('M868 690C874 730 876 770 879 806',JL,5,'opacity=".8"')
     +m('M690 818H900V846H690Z','#ffc233')+r('M690 818H900',T,3.2)+m('M690 818H727V846H690Z','#d98a2b'));
  s+=r('M783 660V816',T,3.4)+f('M777 700h12v17h-12z','#ffc233',{l:2.8});           // ziper
  s+=r('M722 772L746 800M856 772L836 800',T,3.2)+r('M741 742q8 6 5 16',T,2.4);
  s+=corta(tr,r('M690 842H896',T,L*2));
  // gola alta
  s+=f('M716 668C720 640 740 630 794 632C848 630 866 640 868 668C846 690 822 696 792 696C762 696 738 690 716 668Z',J)+corta('M716 668C720 640 740 630 794 632C848 630 866 640 868 668C846 690 822 696 792 696C762 696 738 690 716 668Z',m('M706 620H748C744 660 750 690 760 700H700Z',JS));
  // cabeca
  const hx=790,hy=545,R=108,cb=bola(hx,hy,R);
  s+=f(cb,P);
  s+=corta(cb,m(`${bola(hx,hy,R+6)} ${bola(hx+17,hy+7,R+1)}`,PS,'fill-rule="evenodd"')+m(`M${hx+40} ${hy-96}A106 106 0 0 1 ${hx+98} ${hy+36}A124 124 0 0 0 ${hx+40} ${hy-96}Z`,PL)+`<ellipse cx="${hx+40}" cy="${hy-72}" rx="21" ry="8" transform="rotate(33 ${hx+40} ${hy-72})" fill="#8d81ad" opacity=".75"/>`);
  s+=r(cb,T,L);
  // rosto virado para as gaivotas: olhos cortados pela palpebra
  const ex=hx-32,ey=hy+16;
  for(const [x,w,h] of [[ex-37,26,34],[ex+38,30,37]]){
    s+=m(`M${x-w} ${ey}H${x+w}C${x+w} ${ey+h*.75} ${x+w*.55} ${ey+h} ${x} ${ey+h}C${x-w*.55} ${ey+h} ${x-w} ${ey+h*.75} ${x-w} ${ey}Z`,'#ffffff');
    s+=corta(`M${x-w} ${ey}H${x+w}V${ey+h}H${x-w}Z`,m(bola(x-w*.38,ey+9,9.5),P));
  }
  s+=r(`M${ex-65} ${ey-31}Q${ex-42} ${ey-24} ${ex-14} ${ey-23}`,'#c9b8f2',9)+r(`M${ex+9} ${ey-26}Q${ex+34} ${ey-52} ${ex+66} ${ey-33}`,'#c9b8f2',9);
  s+=r(`M${ex-17} ${ey+57}Q${ex-1} ${ey+49} ${ex+16} ${ey+55}`,'#f1e9ff',6);
  // mao aberta
  s+=tubo('M655 738L641 747',44,'#ffc233');
  s+=dedo('M622 740L598 702',18)+dedo('M612 744L576 718',18)+dedo('M606 754L568 744',18)+dedo('M622 764L604 788',18);
  s+=f('M634 726C612 724 600 738 603 754C606 772 622 778 636 768C648 758 648 732 634 726Z',P,{l:4})+r('M612 748q6 12 18 14',D,2.6,'opacity=".8"');
  return s;
}
export function bracoComSorvete(){
  let s='';
  // braco direito da tela + casquinha
  s+=tubo('M853 706Q900 742 922 790Q946 772 948 742',50,J,JS,JL)+tubo('M949 744L950 733',44,'#ffc233');
  s+=sorvete();
  // mao fechada na casquinha
  s+=f('M930 722C926 704 936 694 950 696C966 694 976 706 972 724C968 740 936 740 930 722Z',P,{l:4});
  for(const y of [697,711,725]) s+=dedo(`M${976-(y-697)*.2} ${y}L${950} ${y+2}`,14);
  s+=dedo('M934 716L936 694',15);
  return s;
}

export default (o={})=>`<g transform="translate(${o.x??0} ${o.y??0}) scale(${o.k??1}) translate(-790 -545)">${corpo()+(o.semSorvete?'':bracoComSorvete())}</g>`;
