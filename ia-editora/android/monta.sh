#!/usr/bin/env bash
# Monta o APK sem Gradle. Precisa de: ANDROID_HOME (build-tools e platform 35), Java 17+, Node.
# CHAVE=arquivo.jks SENHA=... para assinar. A chave NÃO vai para o repositório: sem ela não dá para atualizar o app instalado.
set -euo pipefail
cd "$(dirname "$0")"
BT=${BT:-$(ls -d "$ANDROID_HOME"/build-tools/* | tail -1)}; AJ=$ANDROID_HOME/platforms/android-35/android.jar; F=build
: "${CHAVE:?defina CHAVE}" "${SENHA:?defina SENHA}"
[ -d ../motor/node_modules ] || (cd ../motor && npm ci)
rm -rf $F; mkdir -p $F/{assets,classes,dex,gen}
ES="../motor/node_modules/.bin/esbuild --bundle --minify --target=chrome100 --log-level=warning"
export NODE_PATH=$PWD/../motor/node_modules
$ES web/quadro.jsx --jsx=transform --define:process.env.NODE_ENV='"production"' --outfile=$F/assets/quadro.js
$ES web/app.js --outfile=$F/assets/app.js
cp web/*.html web/fontes.css $F/assets/
cp ../motor/node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2 $F/assets/anton.woff2
cp ../motor/node_modules/@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2 $F/assets/archivo.woff2
"$BT/aapt2" compile --dir res -o $F/res.zip
"$BT/aapt2" link -I "$AJ" --manifest AndroidManifest.xml -A $F/assets --java $F/gen ${DEPURA:+--debug-mode} -o $F/base.apk $F/res.zip
javac -nowarn --release 17 -cp "$AJ" -d $F/classes $(find java $F/gen -name '*.java') 2>&1 | grep -v -e JAVA_TOOL -e '^Note' || true
"$BT/d8" --release --min-api 29 --lib "$AJ" --output $F/dex $(find $F/classes -name '*.class')
(cd $F/dex && zip -qj ../base.apk classes.dex)
"$BT/zipalign" -f -p 4 $F/base.apk $F/alinhado.apk
"$BT/apksigner" sign --v2-signing-enabled true --v3-signing-enabled true --ks "$CHAVE" --ks-pass env:SENHA --out $F/NEXUS-AI.apk $F/alinhado.apk
"$BT/apksigner" verify $F/NEXUS-AI.apk && ls -la $F/NEXUS-AI.apk
