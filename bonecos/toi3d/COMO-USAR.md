# Estilo toi3d: gente 2D desenhada dentro de cenário 3D

`kit/` é a cópia completa do **TOI Style 1.0.1, da GuiaLab** (licença MIT em `LICENSE`; gravações de som CC0), enviada pelo dono em 01/01/2027. `fabrica/` é nosso: liga o kit à fábrica do canal.

## Pedir um vídeo neste estilo
Basta o dono dizer "no estilo toi3d". A pasta do vídeo tem:

| arquivo | o que é |
|---|---|
| `textos.json` | `"estilo":"toi3d"`, título, descrição, comentário fixado, `"formato":"horizontal"` no longo |
| `roteiro.js` | falas, música e sons, igual aos outros vídeos. Som real do kit: `k:porta-frente` (volume: `k:corrida*.6`) |
| `fundos.py` | os lugares em 3D e a câmera de cada plano, em metros |
| `cenas.mjs` | quem aparece, pose por instante, movimento de câmera, luz nas pessoas, capa |
| `vozes.json` | opcional: voz de personagem novo |

`python3 bonecos/fabrica/fazer.py PASTA prova`, olhar a folha, e depois sem `prova` para a entrega. Exemplo completo: `bonecos/fabrica/modelo-toi3d`. Instalação (automática na primeira vez): `fabrica/instala.sh`.

## fundos.py
`from lugar import *` traz todo o kit: `cx` (caixa), `cil`, `bola`, `tri`, `fio`, `mat(cor,mancha,aspereza)`, `por('objeto',x,y,z,giro=)`, `luz`, `sol`, `ceu`, `texto`. Cada lugar é uma função; devolve a lista de objetos que passam na frente das pessoas.
`P('lugar',(câmera),(alvo),lente,foco,abertura,{'pai':(x,y,z)})`: x = lado, y = fundo, z = altura. A pessoa pisa exatamente nesse ponto e faz sombra de verdade no chão (quem anda ou sai do plano: `(x,y,z,1.3,0)`, sem sombra 3D parada). Um plano pode reaproveitar o fundo de outro com `fundo:'a1'`. `frente=False` quando nada do cenário cobre ninguém naquele ângulo: o render cai pela metade. Só o que mudou é renderizado de novo.

## cenas.mjs
- `cam:{z:[1.16,.015,[['@palavra',1.1,1.14,'pico']]],x:[0,.05],y:[0,0],treme:[.02,14]}`: valor inicial, deriva por segundo e movimentos `[quando, duração, quanto, curva]`. `quando` aceita segundos, negativo (antes do fim) ou `@palavra` dita. Curvas: pico, suave, freio, tardio, longa. `z` multiplica; os movimentos podem se sobrepor.
- `gente:{leo:(t,s,a)=>({pose:a.mover(a.F.leo.d,'andar',t),dx,d,depois,diante})}`: `a.mover` tem os 45 movimentos, `a.E` as 29 expressões, `a.mao` a posição da mão (para segurar coisa). A boca mexe sozinha quando a pessoa fala.
- `d:{senta:478}` senta de frente (pé a 478 unidades da cabeça); `d:{costas:1,cabelo}` de costas; `diante:1` fica na frente do que é 3D.
- `luz` tinge as pessoas com a luz do lugar; `brilho` soma clarão por cima (TV, abajur); `extra` desenha na tela; `leg` é a altura da legenda.
- `entra`: corte seco (padrão), `impacto`, `chicote`, `memoria` (roxo), `tapa` (algo cobre a tela).

Família pronta em `fabrica/familia.mjs`: leo, outro (o menino igual, de vermelho), pai, mae, mia, avo. Personagem só de um vídeo: exportar `elenco` no `cenas.mjs`. Móvel ou objeto novo entra em `kit/biblioteca/objetos3d/` para servir de novo.

## Limite daqui
Sem placa de vídeo, o cenário é uma imagem 3D grande por ângulo, e a câmera anda e aproxima dentro dela: não dá a volta ao redor dos objetos. Para isso existe o caminho original do kit (`kit/gaivota`), que calcula o 3D em cada quadro e é muito mais demorado.
