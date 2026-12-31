#!/bin/bash
# copiar.sh REFERENCIA.mp4 PASTA [MATERIAL falas.txt]
# MATERIAL = pasta com imagens e videos, ou um cenas.js (planos redesenhados, ver exemplo/)
# sem MATERIAL: so le o video e escreve a receita. Com MATERIAL: monta, compara e mostra a nota.
set -e; A="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$A/../.deps"; bash "$A/../instala_copia.sh" "$A/../.deps"; P="$A/../.deps/voz/bin/python"
export PYTHONWARNINGS=ignore
[ -f "$2/receita.json" ] || "$P" "$A/ver.py" "$1" "$2"
[ -z "$3" ] && { echo "Receita em $2/RECEITA.md"; exit 0; }
M="$3"; case "$3" in *.js) "$P" "$A/desenha.py" "$2" "$3"; M="$2/cenas";; esac
"$P" "$A/fazer.py" "$2" "$M" "$2/video.mp4" $4; "$P" "$A/comparar.py" "$2" "$2/video.mp4" "$1"
