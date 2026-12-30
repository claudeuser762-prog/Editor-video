# Criador de sites

Descreve-se o negócio em uma frase e a ferramenta monta o site completo, editável e pronto para publicar.

| Arquivo | O que faz |
| --- | --- |
| `index.html`, `app.css`, `app.js` | Tela: projetos, prévia editável, painel, publicação |
| `ia.js` | Instruções da IA, leitura da resposta em tempo real e aplicação das mudanças |
| `modelos.js` | Geração automática sem IA, por ramo de negócio |
| `motor.js` | Transforma a descrição do site em HTML/CSS/JS, confere e gera o ZIP |
| `servidor.js` | Ligação do navegador com o servidor próprio |
| `netlify/edge-functions/api.js` | Servidor: guarda os segredos, publica os sites e repassa a IA |
| `artes.js`, `icones.js` | Ilustrações nas cores do tema e ícones |

Sem o servidor, basta servir a pasta: a criação usa os modelos. A IA funciona dentro do Claude ou pelo servidor.

## Servidor na Netlify (botão "Colocar no ar")

1. Em app.netlify.com, escolha **Add new project > Import an existing project > GitHub** e selecione este repositório.
2. Branch: a que contém esta pasta. **Base directory: `criador-de-sites`**. O resto vem do `netlify.toml`.
3. Gere um token em **User settings > Applications > Personal access tokens**.
4. Em **Project configuration > Environment variables**, crie (marcando "Contains secret values"):
   - `SENHA`: 12 caracteres ou mais; protege a ferramenta.
   - `PUBLICAR_TOKEN`: o token do passo 3.
5. Publique de novo (**Deploys > Trigger deploy**), abra o endereço e toque em **Entrar**.

| Variável opcional | Efeito |
| --- | --- |
| `ANTHROPIC_API_KEY` | IA nesta versão, cobrada na sua conta da Anthropic |
| `USAR_IA=sim` | IA pelo AI Gateway da Netlify, cobrada em créditos da Netlify |
| `MODELO_IA` | Troca o modelo |

Créditos: cada publicação em produção gasta 15. O plano gratuito tem 300 por mês e, quando acabam, todos os sites da conta saem do ar.

Testes do servidor: `npm install && npm test`.

Para criar um tipo novo de seção: acrescente em `TIPOS` e em `R`, dentro de `motor.js`. Formulário, instruções da IA e lista de seções se atualizam sozinhos.
