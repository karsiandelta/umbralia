#!/bin/sh
# Uso: TOOLS=<build-tools> JAR=<android.jar> KS=<clave.jks> KSPASS_FILE=<archivo> OUT=<salida.apk> ./build.sh
set -e
cd "$(dirname "$0")"; B=$(mktemp -d)
$TOOLS/aapt2 compile --dir res -o $B/res.zip
$TOOLS/aapt2 link -o $B/base.apk -I $JAR --manifest AndroidManifest.xml $B/res.zip
javac -nowarn --release 11 -classpath $JAR -d $B/classes $(find java -name '*.java')
$TOOLS/d8 --release --min-api 26 --lib $JAR --output $B $(find $B/classes -name '*.class')
(cd $B && zip -q base.apk classes.dex)
$TOOLS/zipalign -f 4 $B/base.apk $B/aligned.apk
$TOOLS/apksigner sign --ks $KS --ks-pass file:$KSPASS_FILE --out "$OUT" $B/aligned.apk
