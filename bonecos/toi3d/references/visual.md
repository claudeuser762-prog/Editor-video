# Visual

Padrão do kit; veja `assets/visual-*.jpg`. O `ESTILO.md` do projeto manda mais que este arquivo. Não redesenhar nem mudar proporção, cor ou contorno sem pedido. Medidas em `numeros.md`.

## Personagens (sempre 2D)
| Item | Valor |
|---|---|
| Contorno | roxo-escuro `#2c046a`, nunca preto; 2,1% do diâmetro da cabeça |
| Altura | 2,4 a 2,9 cabeças; stickman adolescente, cerca de 3 |
| Roupa | justa no corpo em todos: ombro redondo, cintura fina, barra no quadril |
| Rosto | sobrancelha a 41% da altura da cabeça, olho a 58%, boca a 79% |
| Olhos | cortados por pálpebra reta, meio fechados |
| Sombra no corpo | faixa lisa à esquerda; brilho fino à direita |

- **Stickman:** cabeça preta `#1d1826`, sombra lilás `#54418f` à esquerda, olhos brancos, sobrancelhas `#cbbaf3`, boca clara. Usa **moletom laranja** `#f57c1f`, justo, capuz rente ao pescoço, cordão creme, sem raio nem símbolo. É adolescente, não criança. Sem o moletom: `stickman('forte')`.
- **Outras pessoas:** pele, cabelo e roupa naturais. Só o stickman é preto.

## Cenário (sempre 3D)
- Formas simples de canto macio, foscas, sem contorno.
- Textura pintada em manchas: cerca de .9 na natureza e no que é velho; .35 a .4 em lugar novo e limpo (`mancha` em `por`, `LIMPO` na cena).
- Piso neutro, uma ou duas cores fortes por cena e espaço livre em volta dos personagens.
- Fundo levemente desfocado.

## Personagem dentro do cenário
- Cada pessoa tem um lugar em metros no 3D e o pé cai no chão de lá. Ninguém ocupa o lugar de um objeto; o que está na frente cobre quem está atrás.
- Objeto segurado que é 3D (barra, taco): camadas corpo, objeto, mãos. A mão fecha em volta dele.
- Peso proporcional ao número: 500 kg = dez anilhas de 25 kg por lado, barra bem mais larga que os ombros.
- Corpo forte: **sem camiseta**. Tronco da cor da pele, sem contorno laranja, poucas linhas lilás de músculo. Não pode parecer camisa vestida.
- Quadril e pernas são uma silhueta só: nada de bola ou círculo azul aparecendo sob a roupa no agachamento ou no abdominal.

## Luz
- Luz creme, sombra puxando para o violeta. Sol 2 a 3,4 vezes mais claro que a sombra.
- Toda pessoa e todo objeto têm sombra de contato; na rua, também sombra projetada (`sombra`).
- Noite: céu roxo-azulado e uma fonte quente que tinge quem está perto (`tom` e `brilho`).

- **Óculos e bigode** são peças separadas, que acompanham o rosto; nunca desenhar dentro do cabelo.
- Corpo e pernas em exercício: `assets/exercicios.jpg`.
