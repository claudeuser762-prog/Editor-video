cd /home/user/sono/curto; E=/home/user/sono/entrega
for f in qs2/*.jpg; do ln -sfn ../$f qf/$(basename $f); done
nice ffmpeg -v error -y -framerate 25 -i qf/%05d.jpg -i s1/audio/final.wav -af apad -t 54.96 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -vf "scale=out_color_matrix=bt709:out_range=tv" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart $E/short-200-days-awake.mp4
ffprobe -v error -show_entries stream=codec_type,duration,width,height -of csv $E/short-200-days-awake.mp4
for t in 0 1 38.8 39.6 40.4 41.2 42 54.7; do ffmpeg -v error -y -ss $t -i $E/short-200-days-awake.mp4 -frames:v 1 -vf scale=230:-1 r$t.jpg; done
ffmpeg -v error -y -i r0.jpg -i r1.jpg -i r38.8.jpg -i r39.6.jpg -i r40.4.jpg -i r41.2.jpg -i r42.jpg -i r54.7.jpg -filter_complex hstack=8 rev.jpg; echo FIM
