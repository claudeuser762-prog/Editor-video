cd /home/user/sono/curto; mkdir -p qs; N=1359
for i in 0 1 2; do BUN=v.min.js node rs.js 1 qs $((N*i/3)):$((N*(i+1)/3)) 1 & done; wait
ls qs/*.jpg | wc -l; echo FIMQ
