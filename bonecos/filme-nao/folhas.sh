# folhas.sh prefixo frac ids...  -> folhas de 18 em paralelo (3)
P=$1; F=$2; shift 2; A=("$@"); n=0; for((i=0;i<${#A[@]};i+=18)); do L=$(printf "%s@$F," "${A[@]:i:18}"); (bash prova.sh $P$n "${L%,}" 2>&1 | grep -v "quadros$\|quadros [0-9]*s" ) & n=$((n+1)); [ $((n%3)) = 0 ] && wait; done; wait
