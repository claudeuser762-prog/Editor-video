#!/bin/bash
# bash quadro-boliche/fazer.sh [rapido]: cenario no Cycles + personagens + montagem
cd "$(dirname "$0")/.."; PY=${PYTHON:-python}
node quadro-boliche/gente.mjs      # antes do cenario: a sombra dos personagens usa estes desenhos
for m in "" mascara; do bash biblioteca/base/blender.sh -b --factory-startup -P quadro-boliche/cena.py -- cycles $1 $m 2>&1 | grep -E "Error|TEMPO|line"; done
$PY quadro-boliche/junta.py cycles
