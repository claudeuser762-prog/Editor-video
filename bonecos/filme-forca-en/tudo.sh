cd /home/user/filme_en; N=$(python3 -c "import json;print(round(json.load(open('tempo.json'))['end']*25))"); mkdir -p q
for k in 1 2 3; do for i in 0 1 2; do node rfilme.js q $((N*i/3)):$((N*(i+1)/3)) 1.5 & done; wait; [ $(ls q/*.jpg | wc -l) = $N ] && break; done; echo FIM $(ls q/*.jpg | wc -l) de $N
