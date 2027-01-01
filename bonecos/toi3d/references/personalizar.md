# Deixar do seu jeito

O kit é um ponto de partida. Pergunte tudo de uma vez, com o padrão já indicado, e grave em `ESTILO.md` na pasta do projeto.

| Escolha | Padrão | Onde mudar |
|---|---|---|
| Protagonista | stickman preto de moletom laranja, adolescente | `biblioteca/personagens/stickman.mjs`, tabela `ROUPAS` |
| Idioma e voz | o da pessoa; voz gravada por ela ou o serviço que ela já usa | nada no kit depende disso |
| Formato | 16:9, 24 quadros por segundo | `W`, `H` em `anima.mjs`; `LG`, `AL` em `cenas.py` |
| Cor de destaque | laranja `#f57c1f` | a roupa do protagonista e 1 ou 2 objetos por cena |
| Contorno | roxo-escuro `#2c046a` | constante `T` em `biblioteca/base/desenho.mjs` |

## Modelo de `ESTILO.md`

```markdown
# Estilo do canal
- Protagonista:
- Idioma e voz:
- Formato e duração:
- Cores:
- Aprovado (não mudar sem pedido):
- Recusado (não repetir):
```

As duas últimas linhas valem mais que todas: cada correção da pessoa vai para lá na hora, com o motivo.

## Protagonista novo

1. **Só roupa nova**: acrescente uma entrada em `ROUPAS`, copiando a mais parecida.
2. **Pessoa nova**: copie um arquivo de `biblioteca/personagens/` (por exemplo `kyle.mjs`), troque pele, cabelo e roupa. Pescoço, braços e pernas articulados já vêm prontos, e ele aparece sozinho em `ELENCO`.
3. Gere a ficha com frente, três quartos e 8 expressões: `node biblioteca/base/ficha.mjs <nome>`. Mostre e peça aprovação **antes** de usar em cena.
4. Rode `node biblioteca/base/teste-juntas.mjs`.

## Transformar em skill própria

Quando o estilo da pessoa estiver aprovado, copie a pasta da skill com outro nome, troque `name` e `description` no `SKILL.md`, ponha o `kit/` dela no lugar do original (sem `node_modules`, `quadros` e vídeos) e passe o `ESTILO.md` para `references/`.
