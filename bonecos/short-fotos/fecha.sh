cd /home/user/fotos; N=$(ls qf/*.jpg | wc -l); [ $N = 722 ] || { echo faltam quadros $N; exit 1; }
ffmpeg -v error -y -framerate 25 -i qf/%05d.jpg -i audio/final.wav -af apad -t 28.88 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -vf "scale=out_color_matrix=bt709:out_range=tv" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart entrega/short-mom-photos.mp4
ffprobe -v error -show_entries stream=codec_type,duration,width,height -of csv entrega/short-mom-photos.mp4
