cd /home/user/fotos; D=$1; mkdir -p $D; shift; for l in "$@"; do BUN=v.min.js node rs.js 1 $D "$l" .4 & done; wait
