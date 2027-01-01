// Quadro do boliche: pista de boliche. x,y = centro da cabeca em px; k = raio da cabeca em px / 108. Desenhado no dobro (3840 x 2160)
import {fileURLToPath} from 'node:url';import {png} from '../biblioteca/base/ver.mjs';import {svg} from '../biblioteca/base/desenho.mjs';import {E} from '../biblioteca/base/expressoes.mjs';
import {mover,pesoEm} from '../biblioteca/base/movimentos.mjs';import stick,{dados} from '../biblioteca/personagens/stickman.mjs';import campea,{campea as DC} from '../biblioteca/personagens/campea-de-boliche.mjs';
import {chaoDe} from '../biblioteca/base/juntas.mjs';import {colega,morador,gente} from '../biblioteca/personagens/colega.mjs';import bolaB from '../biblioteca/objetos2d/bola-de-boliche.mjs';
const A=fileURLToPath(new URL('./',import.meta.url));
// CADA UM TEM LUGAR NO CENARIO: X = metros para o lado, d = metros de distancia. O pe cai no chao 3D e ninguem ocupa o lugar de um objeto:
// janela em X -1.45 (peitoril ate -1.31), corredor ate -.45, maquina de bolas X -.37 a .33 em d 3.5 a 4.5, estante em X 2.55
export const FP=1350,HZ=520,H=.95,VP=560,pes=(X,d,m=.0027)=>[VP+X*FP/d,HZ+H*FP/d,FP/d*m];
const pl=(n,X,d,e,o={},adulto=0)=>{const [x,y,k]=pes(X,d,.0025),alt=adulto?437:409;return(adulto?morador:colega)(n,{x,y:y-alt*k,k,...E[e],...o})};
const C={};
C.p6=pl(6,-.80,9.6,'curioso',{vira:.5},1);C.p5=pl(8,-.94,8.1,'neutro',{vira:.6},1);C.p4=pl(12,-.80,6.9,'surpreso',{vira:.7});
C.p3=pl(7,-.95,5.9,'desconfiado',{vira:.7},1);C.p2=pl(4,-.80,4.95,'assustado',{vira:.7});C.p1=pl(2,-.98,4.0,'convencido',{vira:.6},1);
const [rx,ry,rk]=pes(.66,2.95),pc=mover(DC,'maosCintura',1);C.rival=campea({x:rx,y:ry-chaoDe(DC)*rk,k:rk,pose:{...pc,tronco:2,cab:4,rosto:{...E.convencido,vira:.42,pup:[.55,.55],ey:12}}});
const [sx,sy,sk]=pes(1.58,2.95,.0025),D=dados('moletom'),P={x:sx,y:sy-chaoDe(D)*sk,k:sk},pose={tronco:0,cab:-2,bE:{o:9,c:-6,m:'solta'},bD:{x:172,y:120,m:'aponta',p:0,dobra:1},rosto:{...E.tedio,vira:-.32,pup:[-.55,-.35]}};
const q=pesoEm(D,pose).d;C.stick=bolaB({x:P.x+q[0]*P.k,y:P.y+(q[1]-108)*P.k,k:P.k})+stick('moletom',{...P,pose});
const S=+(process.argv[2]??2);for(const n of["rival","stick"])await png(svg(C[n]),A+`s_${n}.png`,1920,1080,null);await Promise.all(Object.entries(C).map(([n,s])=>png(svg(s),A+`c_${n}.png`,1920*S,1080*S,null)));
