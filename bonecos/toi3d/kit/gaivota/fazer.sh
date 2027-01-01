#!/bin/bash
# FAZ O CURTA INTEIRO (Eevee, 2560x1440): bash gaivota/fazer.sh     so personagens e som: SEMFUNDO=1 bash gaivota/fazer.sh
# Funciona com a pasta em qualquer nome. O video sai com o nome da pasta.
D="$(cd "$(dirname "$0")" && pwd)"; cd "$D"; N="$(basename "$D")"; PY=${PYTHON:-python}
[ -z "$SEMFUNDO" ] && { for g in 1,5,7,10 2,3,4,6,8,9; do bash ../biblioteca/base/blender.sh -b --factory-startup -P cenas.py -- $g 133 32 fundo 1 2>&1 | grep -E "Error|^PLANO" & done; wait; }
[ "$1" = fundo ] && exit
rm -rf quadros/pronto; for i in 0 1 2 3 4 5 6; do node anima.mjs fundo pronto $i 7 1.3333333 & done; wait
$PY som/trilha.py
ffmpeg -v error -y -framerate 24 -i quadros/pronto/q%04d.jpg -i som/tudo.wav -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf "scale=out_color_matrix=bt709:out_range=tv" -c:a aac -b:a 192k -movflags +faststart "$N.mp4" && echo "pronto: $N.mp4"
