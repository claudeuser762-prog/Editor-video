// LARA: 12 anos, cabelo ondulado cor de chiclete, moletom menta com capuz, covinha so de um lado. lara = capuz abaixado; laraCapuz = capuz na cabeca; covinha(0..1) mostra a covinha
import {T,L,f,m,r,corta,bola,tubo,mao,pessoa,grupo,listras,xadrez,flor,PRETO,pele1,pele2,pele3,pele4} from '../base/desenho.mjs';
const C=['#ff86b8','#c2468f','#ffc2dc'],J=['#45b7a8','#23708a','#9ce4d0'];
export const covinha=(k=1)=>k<=0?null:{svg:r('M66 46Q75 55 68 66','#8a3a4a',4.6,`opacity="${k}"`),vira:0};
const TOPO='M-112 22C-126 -86 -72 -136 2 -136C76 -136 126 -84 112 24C106 -18 84 -52 40 -74C18 -40 -56 -26 -84 -20C-98 -10 -106 2 -112 22Z';
const topo=f(TOPO,C[0])+corta(TOPO,m('M-130 30C-122 -90 -84 -126 -30 -140H-140Z',C[1],'opacity=".85"')+r('M-20 -112Q34 -118 70 -84',C[2],9,'opacity=".9"')+r('M40 -74Q28 -100 6 -118M-84 -20Q-70 -60 -40 -84',C[1],5,'opacity=".7"'));
const LADO='M-98 -40C-150 10 -118 60 -140 104C-156 146 -132 186 -92 190C-60 188 -52 150 -60 110L-56 20ZM98 -40C150 10 118 60 140 104C156 146 132 186 92 190C60 188 52 150 60 110L56 20Z';
const tras=f(LADO,C[0])+corta(LADO,m('M-104 -40C-128 10 -104 60 -122 110C-132 150 -116 180 -80 194H-170V-40Z',C[1],'opacity=".85"')+r('M116 20Q112 60 126 108Q134 140 118 166',C[2],8,'opacity=".8"'));
const cord=r('M-15 128C-19 146 -12 158 -16 176M15 128C20 142 12 154 17 170',T,9)+r('M-15 128C-19 146 -12 158 -16 176M15 128C20 142 12 154 17 170','#fff1da',4.2);
const CAPB='M-70 84C-88 96 -84 116 -58 121C-24 135 24 135 58 121C84 116 88 96 70 84Z',capB=f(CAPB,J[0])+corta(CAPB,m('M-120 74H-66C-70 102 -52 118 -30 134H-120Z',J[1],'opacity=".85"'));
export const lara={alto:42,pernaA:2.7,pernas:36,pele:pele1,roupa:J,barra:J[1],punho:J[1],calca:['#5b5fae','#33337a','#8f97dc'],sapato:['#ffc233','#fff3df'],vira:0,pup:[0,0],boca:'sorri',cora:'#ff7a8a',cilios:1,atrasCab:tras+capB,cabelo:topo,frente:cord,estampa:m('M0 196l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z','#ffe08a'),bE:['-66 152','-112 215','-90 262'],mE:['solta',0],bD:['66 152','112 215','90 262'],mD:['solta',0,-1]};
// capuz levantado: aro grosso em volta do rosto, com mechas saindo
const AR='M0 -152C-92 -152 -138 -84 -134 4C-131 66 -104 104 -66 124H66C104 104 131 66 134 4C138 -84 92 -152 0 -152Z',CAR='M-84 74C-106 34 -108 -30 -78 -72C-52 -104 52 -104 78 -72C108 -30 106 34 84 74C112 50 122 8 116 -36C106 -104 58 -132 0 -132C-58 -132 -106 -104 -116 -36C-122 8 -112 50 -84 74Z';
const aba=f(CAR,J[0])+r('M-92 40C-108 0 -98 -50 -70 -80',J[1],8,'opacity=".8"')+r('M40 -112Q84 -94 98 -50',J[2],8,'opacity=".8"')+f('M-86 30C-98 -20 -84 -70 -34 -92C10 -100 44 -92 60 -84C30 -70 -30 -60 -56 -34C-72 -14 -78 8 -86 30ZM86 34C94 -10 86 -54 62 -80C64 -40 72 0 86 34Z',C[0],4)+f('M-84 60C-104 92 -98 130 -80 152C-62 138 -62 104 -66 82ZM84 60C104 92 98 130 80 152C62 138 62 104 66 82Z',C[0],4);
export const laraCapuz={...lara,atrasCab:f(AR,J[0])+corta(AR,m('M-140 -10C-134 -100 -90 -150 -30 -160H-160V130H-70C-120 90 -130 40 -140 -10Z',J[1],'opacity=".85"')),cabelo:aba};
// de costas com capuz
const CC='M0 -128C-88 -128 -122 -70 -120 0C-118 62 -96 104 -58 124H58C96 104 118 62 120 0C122 -70 88 -128 0 -128Z';
export const laraCapuzCostas={...lara,costas:1,estampa:'',frente:'',atrasCab:'',cabelo:f(CC,J[0])+corta(CC,m('M-130 0C-130 -80 -80 -130 -30 -140H-140V130H-56C-110 90 -120 50 -130 0Z',J[1],'opacity=".85"')+r('M0 -128Q-8 0 0 124',J[1],5,'opacity=".7"')+r('M40 -104Q86 -70 88 -10',J[2],8,'opacity=".7"'))};
export const laraCostas={...lara,costas:1,estampa:'',frente:'',atrasCab:'',cabelo:f('M0 -134C-90 -134 -124 -72 -118 0C-114 40 -146 70 -140 120C-138 180 -90 196 -50 178C-20 194 20 194 50 178C90 196 138 180 140 120C146 70 114 40 118 0C124 -72 90 -134 0 -134Z',C[0])+r('M-60 -90C-90 -20 -60 60 -84 150M-8 -120C-20 -20 8 60 -10 172M52 -96C84 -10 54 70 76 156',C[1],6,'opacity=".7"')+r('M80 -70Q104 -20 96 40',C[2],9,'opacity=".8"')};
export default (o={})=>pessoa({x:0,y:0,k:1,...lara,...o});
