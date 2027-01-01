# Som

`biblioteca/som/som.py` recorta gravações reais e mistura. Exemplo completo: `gaivota/som/trilha.py`.

- `rec('passoTenis', 1.1)`: um recorte, 10% mais rápido. Nomes em `biblioteca/som/recortes.json`.
- `Mesa(duração)` e `.poe(som, instante, dB, lado)`: põe o som no tempo. O instante é o do **contato**, não o do começo do arquivo.
- `sala()`: eco do lugar. `ar()`, `quebra()`, `graos()`: vento, desabamento, farelo.
- Instrumentos por código: `corda`, `arco` e outros. Música bem abaixo da voz.

**Regras**: som real, com peso, próprio da cena; nada de "pop", sininho ou efeito genérico. Ambiente contínuo por baixo de tudo. O curta fecha em -16 LUFS.

**Licença**: as gravações são CC0 (uso livre, sem crédito); autor e página de cada uma em `biblioteca/som/LICENCAS.md`. Gravação nova: conferir a licença e anotar no mesmo arquivo.

**Curta da gaivota**: a trilha original usava sons gerados num serviço pago, que não vêm no kit. No lugar entram gravações parecidas, e o grito da gaivota fica mudo. Para completar, ponha seus arquivos em `gaivota/som/gerados/` com os nomes usados no código (`grito0.mp3`, `asas0.mp3`...) e ajuste os instantes de corte em `g_()`.
