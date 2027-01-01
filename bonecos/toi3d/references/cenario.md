# Cenário

Bonito, em harmonia, sem peça estranha ou malfeita. Exemplos: `assets/cenario-boliche.jpg` e `cenario-supino.jpg`; código em `quadro-boliche/cena.py` e `quadro-supino/cena.py`.

## Peças prontas (`biblioteca/base/cenario.py`)

- `pint()` no lugar de `mat()` em toda superfície grande: veio na direção da tábua, tom próprio por peça, canto escurecido, quina gasta (só no Cycles). `mat()` em parede deixa manchas que parecem fumaça.
- `tabuas()`, `assoalho()`, `fio()`, `torno()`, `prego()`; `redondas()` depois da câmera, para bola perto da borda não virar ovo.

## Regras medidas

- **Parede em duas zonas**: parte de baixo colorida até uns 46% da altura, faixa contrastante de 6 a 10 cm, em cima mais clara e lisa. Rodapé de 10 a 15 cm. Nunca parede de uma cor só.
- **Quantidade** (a olho): plano aberto com 8 a 15 tipos de objeto e 40 a 65% da parede livre; médio, 6 a 11; close, 3 a 6 desfocados. Massas grandes nos cantos, centro do piso livre, nada pequeno e contrastante atrás do rosto.
- **Agrupar**: objetos em cima do armário, na prateleira, no gancho, embaixo do banco. Módulo repetido muda um pouco a cada vez.
- **Textura fraca**: ruído de 1 a 4 níveis em 255, nunca acima de 6. Desgaste só onde conta história.
- **Luz**: sol dividido pela sombra, na tela, 1,5 a 1,7 dentro e 1,9 a 2,3 fora. Em luz linear, 2,4 a 3,3 e 4,2 a 5,7. Borda do sol nítida, em forma de janela, dobrando sobre os objetos. Sombra fria, nunca preta.
- **Construção**: quina arredondada de 1 a 2 cm em móvel e 3 a 8 cm em estofado; espessura à vista; 2 a 4 detalhes por objeto (fecho, parafuso, puxador, costura). Tudo apoiado, preso ou pendurado, com sombra de contato.
- **Cor**: 2 cores de base e 1 ou 2 de destaque, que se repetem em objetos pequenos. Parede com saturação de 0,26 a 0,41; o personagem é o mais saturado.
- **Janela** com caixilho, peitoril e alguma coisa do lado de fora.

## Eevee e Cycles

- Eevee: `eevee.liga(S, amostras, escala, largura, altura)` e `eevee.sol(objeto)`. Com muitas luzes, `S.eevee.shadow_pool_size='1024'`, senão somem sombras.
- Escolha o motor por plano inteiro. Para misturar os dois no mesmo vídeo, renderize um quadro em cada e use `biblioteca/base/filtro.py` (`aprende`, depois `aplica`). Ele acerta cor e contraste; não cria reflexo que falte.

## Antes de mostrar, procurar

Perna ou viga que não encosta, objeto solto no ar, fresta de céu no canto, mancha sem origem, letra com o miolo fechado, a mesma cor em objetos vizinhos.
