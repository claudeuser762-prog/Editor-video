# Regras do canal (aprovadas ou pedidas pelo dono)

- Estilo aprovado: personagens, cenários, edição e humor de `filme-forca-en`. Manter.
- Idioma: tudo em inglês (narração, tela, capa, textos). Medidas americanas.
- Retorno do vídeo 1 (2:58, 60 planos, corte a cada ~3 s): "muito acelerado e muito curto".
- Próximos vídeos:
  - Duração: 8 a 10 minutos.
  - Ritmo: planos de 4 a 7 s, com pausa depois de piada e de momento emocional. Rápido só em montagem.
  - Narração mais calma, com respiro entre as frases.
  - Mais história: um objetivo, um problema que cresce, relações entre os personagens, virada e final que fecha o começo.
  - Uma pergunta em aberto a cada ~60 s, para dar vontade de continuar.
- Nenhuma fala entra sem passar em `audita.py` (conferência palavra por palavra na mixagem final).
- Vídeo 2 (`filme-sono`, 8:08, 106 planos, média 4,6 s): primeiro feito com estas regras. Falta o retorno do dono.
- Objetos (papel, relógio, balão, escada) não podem cobrir o rosto de quem está em cena; conferir na folha de quadros.
- A pálpebra acompanha a sobrancelha (`ba`): use `ba` negativo na esquerda para tristeza, positivo para raiva.

## Padrão de retenção (pedido pelo dono: vale para todo vídeo e short novo)

1. **Gancho imediato:** abrir com a pergunta e a imagem mais forte já na tela. Sem introdução, logo ou saudação.
2. **Escalada:** cada etapa maior que a anterior, com contador na tela (dia, peso, noite), até o extremo.
3. **Virada:** quando a fórmula começaria a cansar, uma frase muda o rumo ("there's one part nobody warns you about"). No short, perto de um terço; no longo, antes da metade.
4. **Emoção:** um personagem querido e um objeto simples (a irmã, o ovo) dão motivo para se importar, além da piada.
5. **Troca visual frequente:** no short, cena nova a cada ~3 s em média. No vídeo longo vale o ritmo de 4 a 7 s acima, com movimento dentro do plano.
6. **Legendas grandes:** no short, palavra falada em destaque, fora da área dos botões, sem cobrir rosto. No longo, arquivo `.srt`.
7. **Final rápido:** terminar na piada ou na imagem final, sem despedida. No longo, a tela final vem logo em seguida.
8. **Capa de contraste:** antes contra depois (DAY 1 x DAY 78), entendida em um segundo. Texto curto, rosto e corpo livres, proporção natural, margem nas bordas.

Antes de entregar, conferir os 8 itens um a um e dizer ao dono se algum ficou de fora e por quê.
São práticas conhecidas, não garantia de resultado: quando houver dados do YouTube Studio, eles mandam mais que esta lista.

## Shorts

- 1080x1920, menos de 60 s, enquadramento refeito em pé (não recortar o vídeo deitado).
- Um short por vídeo, com a história inteira condensada: escolher cenas, nunca acelerar as falas.
- Capa vertical junto, também nos últimos 0,6 s do vídeo. Base: `shorts-forca/`.
