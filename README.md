# Editor de Vídeo — site

Editor de vídeo com IA que roda direto no navegador, no celular ou no computador, sem instalar e sem créditos.

- `index.html`: página inicial do site.
- `editor/`: o editor completo em modo independente (sem Claude), instalável como app (PWA) e com funcionamento offline depois da primeira visita.
- `editor/voz/`: modelos de IA que rodam no aparelho:
  - vozes Faber, Cadu e Kokoro;
  - legenda automática (Whisper);
  - recorte de fundo (MODNet);
  - remoção de ruído (RNNoise, Apache-2.0).
- `editor-de-video-provedores.html`: versão anterior, com provedores de IA.

Para hospedar: GitHub Pages servindo a raiz deste repositório. Qualquer servidor estático com HTTPS também funciona.
