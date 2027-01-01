#!/bin/bash
# Previa em 960x540, 1 quadro a cada 12, com folha de conferencia: bash gaivota/previa.sh     so personagens: SEMFUNDO=1 bash gaivota/previa.sh
D="$(cd "$(dirname "$0")" && pwd)"; cd "$D"; PY=${PYTHON:-python}
[ -z "$SEMFUNDO" ] && bash ../biblioteca/base/blender.sh -b --factory-startup -P cenas.py -- todos 50 8 previa 12 2>&1 | grep -E "Error|^PLANO"
for i in 0 1 2 3; do node anima.mjs previa pr $i 4 .5 & done; wait
$PY folha.py pr quadros/folha.jpg 8 480 $(ls quadros/pr | sed 's/q0*\([0-9][0-9]*\)\.jpg/\1/' | paste -sd, -) && echo folha: quadros/folha.jpg
