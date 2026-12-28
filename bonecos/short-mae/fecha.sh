cd /home/user/mae; N=$(ls qs/*.jpg | wc -l); [ $N = 1323 ] || { echo faltam quadros $N; exit 1; }; mkdir -p qf
for f in qs/*.jpg; do ln -sfn ../$f qf/$(basename $f); done
for i in $(seq 1315 1322); do ln -sfn /home/user/mae/entrega/cover-vertical.jpg qf/0$i.jpg; done
ffmpeg -v error -y -framerate 25 -i qf/%05d.jpg -i audio/final.wav -af apad -t 52.92 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -vf "scale=out_color_matrix=bt709:out_range=tv" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart entrega/short-mom-day-off.mp4
ffprobe -v error -show_entries stream=codec_type,duration,width,height -of csv entrega/short-mom-day-off.mp4; ls -la entrega; echo FIM
