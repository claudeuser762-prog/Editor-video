#!/bin/bash
# instala_reconstruir.sh DEPS : tudo do instala_copia.sh + as fontes livres (OFL/Apache) em que os textos sao reconhecidos + o baixador de links
set -e
bash "$(dirname "$0")/instala_copia.sh" "$1"
cd "$1"; [ -f reconstruir.pronta ] && exit 0
uv pip install -q -p voz yt-dlp; mkdir -p fontes; U=https://raw.githubusercontent.com/google/fonts/main/ofl
while read -r a b; do curl -sfL -o "fontes/$a" "$U/$b" & done <<'L'
Montserrat.ttf montserrat/Montserrat%5Bwght%5D.ttf
SourceSans3.ttf sourcesans3/SourceSans3%5Bwght%5D.ttf
Nunito.ttf nunito/Nunito%5Bwght%5D.ttf
Raleway.ttf raleway/Raleway%5Bwght%5D.ttf
Poppins-400.ttf poppins/Poppins-Regular.ttf
Poppins-500.ttf poppins/Poppins-Medium.ttf
Poppins-700.ttf poppins/Poppins-Bold.ttf
Poppins-900.ttf poppins/Poppins-Black.ttf
Inter.ttf inter/Inter%5Bopsz,wght%5D.ttf
Roboto.ttf roboto/Roboto%5Bwdth,wght%5D.ttf
OpenSans.ttf opensans/OpenSans%5Bwdth,wght%5D.ttf
Lato-400.ttf lato/Lato-Regular.ttf
Lato-900.ttf lato/Lato-Black.ttf
Arimo.ttf arimo/Arimo%5Bwght%5D.ttf
Oswald.ttf oswald/Oswald%5Bwght%5D.ttf
Anton-400.ttf anton/Anton-Regular.ttf
BebasNeue-400.ttf bebasneue/BebasNeue-Regular.ttf
Bangers-400.ttf bangers/Bangers-Regular.ttf
PlayfairDisplay.ttf playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf
Cinzel.ttf cinzel/Cinzel%5Bwght%5D.ttf
CormorantSC-500.ttf cormorantsc/CormorantSC-Medium.ttf
Tinos-400.ttf tinos/Tinos-Regular.ttf
L
wait; [ "$(ls fontes/*.ttf | wc -l)" = 22 ]; touch reconstruir.pronta
