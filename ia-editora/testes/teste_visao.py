"""Mede a visão contra vídeos cujos cortes conhecemos. python testes/teste_visao.py VIDEO LINHA.json"""
import json, sys
sys.path.insert(0, '.')
from ia.visao import analisa
r, l = analisa(sys.argv[1]), json.load(open(sys.argv[2]))
real = [c['ini'] / 30 for c in l['cenas'][1:]]
certos = sum(any(abs(a - b) < .35 for b in r['cortes']) for a in real)
print('reais', [(round(c['ini'] / 30, 2), c['transicao']) for c in l['cenas'][1:]]); print('medidos', list(zip(r['cortes'], r['transicoes_medidas'])))
print(f"achou {certos}/{len(real)}, a mais {sum(all(abs(a - b) >= .35 for b in real) for a in r['cortes'])}; bpm {r['som'].get('bpm')}")
