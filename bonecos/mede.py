#!/usr/bin/env python3
"""Mede ritmo de um video: python3 mede.py PASTA [PASTA...]  (le tempo.json e vista.json)"""
import json,statistics as st,sys,os
print(f"{'pasta':14}{'dur':>6}{'cortes/min':>11}{'mediana':>9}{'metade do meio':>16}{'maior':>7}{'fala<=0,3s':>11}  tamanhos seguidos")
for p in sys.argv[1:]:
    t=json.load(open(p+'/tempo.json'));sh=t['sh'];d=[x['d'] for x in sh];q=st.quantiles(d,n=4)
    f=[x['l'][0][1]<=.3 for x in sh if x['l']];r='-'
    v=os.path.join(p,'vista.json')
    if os.path.exists(v):
        V=json.load(open(v)).get('V',{});k=[];
        for x in sh:
            w=V.get(x['id'],[0,0,0])[1];k.append(None if w==720 or not w else 'perto' if w<=470 else 'medio' if w<=560 else 'aberto')
        m=c=1;a=None
        for i in range(1,len(k)):
            c=c+1 if k[i] and k[i]==k[i-1] else 1
            if c>m:m,a=c,sh[i]['id']
        r=f"{m} ({k[[x['id'] for x in sh].index(a)]}, ate {a})" if a else '1'
    print(f"{os.path.basename(p.rstrip('/')):14}{sum(d):6.1f}{60*len(d)/sum(d):11.0f}{st.median(d):9.2f}{f'{q[0]:.1f} a {q[2]:.1f}':>16}{max(d):7.1f}{(f'{100*sum(f)/len(f):.0f}%' if f else '-'):>11}  {r}")
