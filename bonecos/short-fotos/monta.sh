cd /home/user/fotos; python3 prepara.py | grep -v "P.rect\|1160\|Q636"; [ "$1" = f ] && { node fotos_gera.js; python3 fotos_cola.py; python3 prepara.py >/dev/null; }; true
