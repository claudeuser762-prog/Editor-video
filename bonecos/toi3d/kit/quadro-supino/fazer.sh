#!/bin/bash
# bash quadro-supino/fazer.sh [rapido]: supino embaixo e em cima, os dois ao mesmo tempo
cd "$(dirname "$0")/..";B="bash biblioteca/base/blender.sh"; PY=${PYTHON:-python}
node quadro-supino/gente.mjs 0 2 _baixo & node quadro-supino/gente.mjs 1 2 _cima & for x in "0 baixo" "1 cima"; do $B -b --factory-startup -P quadro-supino/cena.py -- $x $1 2>&1 | grep -E "Error|TEMPO|line" & done; wait
$PY quadro-supino/junta.py baixo 0 & $PY quadro-supino/junta.py cima 1 & wait
