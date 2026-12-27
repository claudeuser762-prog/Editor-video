# uso: prova.sh nome plano@fracao,...   (12 por folha)
set -e; cd /home/user/sono; rm -rf p_$1; timeout 100 node render.js p_$1 $2; ffmpeg -v error -y -pattern_type glob -i "p_$1/*.jpg" -vf "scale=640:-1,tile=3x6" -frames:v 1 $1.jpg
