// Quadro do supino: supino visto dos pes. Cada junta tem lugar em metros (X para o lado, d distancia, z altura) e cai na tela pela mesma camera do Blender.
// Saem camadas separadas: corpo (atras da barra) e bracos (maos fechadas por cima da barra). node gente.mjs [k 0..1] [escala]
import {readFileSync} from 'node:fs';import {fileURLToPath} from 'node:url';import {png} from '../biblioteca/base/ver.mjs';
import {svg} from '../biblioteca/base/desenho.mjs';import {dados} from '../biblioteca/personagens/stickman.mjs';import {supinoFrente,lente} from '../biblioteca/base/supino.mjs';import {E} from '../biblioteca/base/expressoes.mjs';
const A=fileURLToPath(new URL('./',import.meta.url)),M=JSON.parse(readFileSync(A+'medidas.json'));
export const P=lente(M);
const k=+(process.argv[2]??0),S=+(process.argv[3]??2),nome=process.argv[4]??'';
const c=supinoFrente(dados('forte'),{P,M,k,rosto:{...E.tedio,ey:-58,pup:[0,-.45]}});
await Promise.all(Object.entries(c).map(([n,s])=>png(svg(s),A+`c_${n}${nome}.png`,1920*S,1080*S,null)));
