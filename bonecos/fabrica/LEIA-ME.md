# Fábrica de shorts

Um comando transforma uma pasta de história em short pronto. Faz só o formato aprovado: vertical, sem fala, 25 a 30 s. Vídeo com narração e vídeo longo ainda não passam por aqui (ver `../filme-nao` e `../short-mae`).

    python3 fazer.py PASTA prova   # folha de cenas: olhar antes
    python3 fazer.py PASTA capa    # só a capa
    python3 fazer.py PASTA         # tudo, e confere

## A pasta de uma história
| Arquivo | O que tem |
|---|---|
| `roteiro.js` | planos: nome, duração, música (`mus`) e efeitos (`sfx: [[segundo, nome]]`, negativo conta do fim) |
| `f.js` | cenas: `D` com um item por plano (`set`, `amb`, `cam`, `faz`), personagens por idade em `Q` |
| `vista.json` | `V`: [centro x, largura, centro y] por plano; menor largura = rosto maior. `ZP`: textos e balões = [cx-w/2, cy-h*.475, w/720], com h = w*16/9. Plano `set:'nada'` usa V [360,720,608] e fica sem ZP |
| `capa.js` | `window.capa`, desenhada em 720x1280; o importante entre y 167 e 1060. Termina com `window.pronto=1` |
| `textos.json` | nome do arquivo, título, descrição e comentário fixado, em inglês |
| `fotos_gera.js` | opcional: só quando a história usa fotos impressas (`FD` em `f.js`) |

`modelo/` é o short "Mom Was Never in the Photos". Copiar a estrutura, **nunca** a história, os objetos ou o final.
Músicas: praia, calma, triste, coracao, esperanca, voo, noite, tensa, folga, marcha, valsa, cabeca, orgao, silencio. Efeitos: ver `SF` em `motor/som.py`.

## O que a conferência reprova
Tamanho, falta de som, duração fora de 15 a 59 s, volume, buraco de som nos primeiros 15 s, primeiro quadro apagado, trecho preto, lavado ou parado, segunda cena depois de 4 s, título longo ou com hashtag. História, rosto, sobreposição e emoção **só olhando** as folhas `conferir-*.jpg`.
