# Criador de sites

Descreve-se o negócio em uma frase e a ferramenta monta o site completo, editável e pronto para publicar.

| Arquivo | O que faz |
| --- | --- |
| `index.html`, `app.css`, `app.js` | Tela: projetos, prévia editável, painel, publicação |
| `ia.js` | Instruções da IA, leitura da resposta em tempo real e aplicação das mudanças |
| `modelos.js` | Geração automática sem IA, por ramo de negócio |
| `motor.js` | Transforma a descrição do site em HTML/CSS/JS, confere e gera o ZIP |
| `artes.js`, `icones.js` | Ilustrações nas cores do tema e ícones |

Não precisa de instalação: basta servir a pasta. A IA só funciona dentro do Claude; fora dele, a criação usa os modelos.

Para criar um tipo novo de seção: acrescente em `TIPOS` e em `R`, dentro de `motor.js`. Formulário, instruções da IA e lista de seções se atualizam sozinhos.
