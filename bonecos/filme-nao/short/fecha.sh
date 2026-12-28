set -e; cd /home/user/nao/curto; until grep -q quadros qs.log; do sleep 5; done; ls qs | wc -l
ffmpeg -v error -y -i capa-vertical.png -q:v 2 ../entrega/cover-vertical.jpg
for i in $(seq 1010 1024); do ln -sf /home/user/nao/entrega/cover-vertical.jpg qs/0$i.jpg; done
nice ffmpeg -v error -y -framerate 25 -i qs/%05d.jpg -i s1/audio/final.wav -af apad -t 41 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -vf "scale=out_color_matrix=bt709:out_range=tv" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart ../entrega/short-you-cant-say-no.mp4
ffprobe -v error -show_entries stream=codec_type,duration,width,height -of csv ../entrega/short-you-cant-say-no.mp4
ffmpeg -v error -y -i ../entrega/short-you-cant-say-no.mp4 -vf "fps=1,scale=180:-1,tile=11x4" -frames:v 1 fim.jpg
