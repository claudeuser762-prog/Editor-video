"""Mede canais do YouTube pelas paginas publicas: inscritos, views e quanto cada video passou da media do canal.
uso: referencias.py QUANTOS @canal|UC... [...]      (ex.: referencias.py 8 @toi-histoire @Iflord)
     referencias.py dono ID_DE_VIDEO [...]          (diz de qual canal e o video)
So le /@canal, /videos e /shorts. Nao usa a busca do YouTube (fechada a robos) nem contorna verificacao: achar canais pela busca da web."""
import re,sys,json,subprocess
from concurrent.futures import ThreadPoolExecutor
def pega(u):return subprocess.run(['curl','-s','-L','-m','30','-H','Accept-Language: en-US',u],capture_output=True,text=True,errors='replace').stdout
def anda(o):
    if isinstance(o,dict):
        yield o
        for v in o.values():yield from anda(v)
    elif isinstance(o,list):
        for v in o:yield from anda(v)
def ext(s):
    m=re.search(r'([\d.,]+)\s*(thousand|million|billion|[KMB])?\b',s or '');return float(m[1].replace(',',''))*{None:1,'thousand':1e3,'million':1e6,'billion':1e9,'K':1e3,'M':1e6,'B':1e9}[m[2]] if m else 0
def um(c):
    b='https://www.youtube.com/'+(c if c.startswith('@') else 'channel/'+c);S=0;V={}
    for aba in('','videos','shorts'):
        t=pega(b+'/'+aba);m=re.search(r'var ytInitialData = (\{.*?\});</script>',t,re.S)
        if not m:continue
        sm=re.search(r'"([\d.,]+(?: (?:thousand|million|billion)|[KMB])?) subscribers?',t);S=S or ext(sm[1] if sm else '')
        for o in anda(json.loads(m[1])):
            if 'lockupViewModel' in o:
                l=o['lockupViewModel'];s=json.dumps(l,ensure_ascii=False);n=(l.get('metadata',{}).get('lockupMetadataViewModel',{}).get('title') or {}).get('content','');v=re.search(r'"([\d.,]+(?: thousand| million| billion|[KMB])?) views"',s);q=re.search(r'"(\d+ \w+ ago)"',s);d=re.search(r'"(\d+:[\d:]+)"',s)
                if v and l.get('contentType','').endswith('VIDEO'):V[l.get('contentId')]=(ext(v[1]),'video',d[1] if d else '',q[1] if q else '',n)
            if 'shortsLockupViewModel' in o:
                l=o['shortsLockupViewModel'];s=json.dumps(l,ensure_ascii=False);x=l.get('overlayMetadata',{});y=re.search(r'"videoId": "([^"]+)',s);v=re.search(r'"([\d.,]+[KMB]?) views"',s)
                if y:V[y[1]]=(ext(v[1]) if v else 0,'short','','',x.get('primaryText',{}).get('content',''))
    return c,S,V
def dono(v):
    import urllib.parse
    o=pega('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+v,safe=''))
    try:return v,urllib.parse.unquote(json.loads(o)['author_url']).split('youtube.com/')[1].replace('channel/','')
    except (ValueError,KeyError,IndexError):return v,'nao achei'
if __name__=='__main__':
    if len(sys.argv)<3:sys.exit(__doc__)
    with ThreadPoolExecutor(3) as x:
        if sys.argv[1]=='dono':
            for r in x.map(dono,sys.argv[2:]):print(*r)
            sys.exit()
        for c,S,V in x.map(um,sys.argv[2:]):
            L=sorted(V.values(),key=lambda a:-a[0]);med=L[len(L)//2][0] if L else 0
            print(f'## {c} | {S:,.0f} inscritos | {len(L)} videos lidos | mediana {med:,.0f}'+('' if L else ' (nada lido: nome errado ou pagina mudou)'))
            K=int(sys.argv[1]);M=[('+',v) for v in L[:K]]+[('-',v) for v in L[K:][-3:]]
            for s_,(v,a,d,q,n) in M:print(f'  {s_} {v:>12,.0f} | {v/max(med,1):6.1f}x a mediana | {v/max(S,1):6.1f}x os inscritos | {a} {d} {q} | {n[:95]}')
