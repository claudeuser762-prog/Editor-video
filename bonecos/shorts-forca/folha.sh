cd /home/user/shorts; D=f_$1_$(date +%s%N); timeout 100 node rs.js $1 $D $2 .5; ffmpeg -v error -y -pattern_type glob -i "$D/*.jpg" -vf "scale=270:-1,tile=8x3" -frames:v 1 folha$1.jpg
