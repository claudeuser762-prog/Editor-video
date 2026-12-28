# olha.sh: folhas do filme pronto, 1 quadro a cada 3 s
cd /home/user/nao; for k in 0 1 2; do ffmpeg -v error -y -ss $((k*176)) -t 176 -i entrega/$1 -vf "fps=1/3,scale=300:-1,tile=8x8" -frames:v 1 V$k.jpg & done; wait
