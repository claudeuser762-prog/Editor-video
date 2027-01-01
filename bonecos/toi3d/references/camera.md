# Câmera contínua

Método do guia aberto paullabs.github.io/historias-em-codigo/movimento.md. Ferramenta: `biblioteca/base/camera.py`.

**Ideia:** nada anda em velocidade constante e a câmera nunca para. Cada movimento é uma parcela; as parcelas se somam e se sobrepõem.

1. **Somar, não trocar.** valor = início + deriva × tempo + soma dos movimentos. Cada movimento tem quando começa, quanto dura, quanto muda e uma curva.
2. **Emendar.** O próximo movimento começa de 0,3 a 1,3 s antes de o anterior acabar. Começar no fim exato congela a imagem.
3. **Chegar na palavra.** O movimento termina na palavra importante. Para ajustar, mudar o começo, nunca a chegada.
4. **Deriva.** Depois do último movimento, a câmera continua andando bem devagar até o corte.
5. **Zoom multiplica.** Usar `Zoom`, que soma no logaritmo; somar direto na lente faz o zoom acelerar errado.
6. **Um de cada vez.** Nunca duas coisas grandes andando para lados opostos ao mesmo tempo.
7. **Mola com moderação.** Na câmera, no máximo 3% além do alvo e uma volta. Em rosto, 8 a 14%.

| Curva | Uso |
|---|---|
| `pico` | trocar de enquadramento (padrão) |
| `suave` | empurrão de câmera e movimentos emendados |
| `freio` | objeto, palavra ou número que entra |
| `tardio` | algo que sai de cena |
| `longa` | deriva longa e fundo |

**Conferir:** `confere(funcao, duração)`. Entre dois picos de velocidade, o ponto mais lento fica entre 10% e 85% do menor pico; abaixo de 10%, a câmera quase parou. Nenhum trecho parado por mais de 1 segundo.

O guia não trata de corte, foco, lente nem tremor: nisso valem `numeros.md` e `visual.md`.
