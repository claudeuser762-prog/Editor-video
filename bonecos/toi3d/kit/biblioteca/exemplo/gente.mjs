// personagens do exemplo: x,y = centro da cabeca em px; k = raio da cabeca em px / 108
import {fileURLToPath} from 'node:url';
import {svg} from '../base/desenho.mjs';import {png} from '../base/ver.mjs';
import stickman from '../personagens/stickman.mjs';import agente from '../personagens/agente-do-aeroporto.mjs';import turista from '../personagens/turista.mjs';
const C={turista:turista({x:300,y:352,k:.70}),agente:agente({x:1310,y:372,k:.72}),stick:stickman('aeroporto',{x:735,y:492,k:.90})};
const A=fileURLToPath(new URL('./',import.meta.url));
for(const [n,s] of Object.entries(C))await png(svg(s),A+`c_${n}.png`,1920,1080,null);
