set -e; cd /home/user/nao; until grep -q FIM render.log; do sleep 5; done; cat render.log
ffmpeg -v error -y -framerate 25 -i q/%05d.jpg -i audio/final.wav -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -vf "scale=out_color_matrix=bt709:out_range=tv" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -shortest -movflags +faststart entrega/what-if-you-couldnt-say-no.mp4
node arte_r2.js; for a in A B; do ffmpeg -v error -y -i arte/capa$a.png -q:v 2 entrega/thumbnail-$a.jpg; done
ffprobe -v error -show_entries stream=codec_type,duration,width,height -of csv entrega/what-if-you-couldnt-say-no.mp4; ls -la entrega; bash olha.sh what-if-you-couldnt-say-no.mp4
