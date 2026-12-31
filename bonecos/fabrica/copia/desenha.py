"""desenha.py RECEITA cenas.js [prova | 2,5,11] : (numeros = refazer so esses planos)
 redesenha cada plano da referencia, no tamanho exato da janela dele.
cenas.js tem CENAS=[(t,u,d)=>{...}, ...], uma funcao por plano; W=720 e H=altura da janela. Resultado em RECEITA/cenas (material pronto para fazer.py).
RECEITA/ajustes.json (opcional) corrige o que o olho leu errado: {"w":1080,"h":1920,"planos":{"1":{"janela":[0,.3,1,.7],"fundo":"borrado"}}}"""
import sys,os,json,subprocess,glob,shutil
from concurrent.futures import ThreadPoolExecutor
A=os.path.dirname(os.path.abspath(__file__));P=os.path.abspath(sys.argv[1]);C=os.path.abspath(sys.argv[2]);prova=len(sys.argv)>3 and sys.argv[3]=='prova';so=[int(q) for q in sys.argv[3].split(',')] if len(sys.argv)>3 and not prova else []
R=json.load(open(P+'/receita.json'))
if os.path.exists(P+'/ajustes.json'):
    a=json.load(open(P+'/ajustes.json'));[R.update({k:v}) for k,v in a.items() if k!='planos'];[R['planos'][int(i)-1].update(v) for i,v in a.get('planos',{}).items()];json.dump(R,open(P+'/receita.json','w'),ensure_ascii=False)
O=P+('/prova' if prova else '/cenas');so or shutil.rmtree(O,ignore_errors=True);os.makedirs(O,exist_ok=True);W,H,F=R['w'],R['h'],R['fps'];S=R['planos'];L=[]
for i,s in enumerate(S):
    x0,y0,x1,y1=s['janela'];n=round((S[i+1]['a'] if i+1<len(S) else R['dur'])*F)-round(s['a']*F);w,h=round((x1-x0)*W/2)*2,round((y1-y0)*H/2)*2;L.append({'i':i,'n':n,'d':n/F,'w':w//2 if prova else w,'h':h//2 if prova else h})
L=[q for q in L if not so or q['i']+1 in so]
g=[[] for _ in range(4)]
for q in sorted(L,key=lambda q:-q['n']):min(g,key=lambda z:sum(k['n'] for k in z)).append(q)
def vai(z):
    j=f'{O}/{z[0]}.json';json.dump({'cenas':C,'planos':z[1],'pasta':O,'fps':str(F),'prova':prova},open(j,'w'));r=subprocess.run(['node',A+'/desenha.js',j],capture_output=True,text=True);os.remove(j);return r.returncode,r.stdout+r.stderr
with ThreadPoolExecutor(4) as x:e=[m for k,m in x.map(vai,enumerate([z for z in g if z])) if k]
if e:sys.exit('\n'.join(e)[-1500:])
if prova:  # original em cima, desenho embaixo: comeco, meio e fim de cada plano
    from PIL import Image
    c=[]
    for i,s in enumerate(S):
        q=sorted(glob.glob(f'{P}/quadros/plano{i+1:03d}_*.jpg'));m=sorted(glob.glob(f'{O}/{i+1:03d}_*.jpg'));t=Image.new('RGB',(600,410))
        for k in range(3):
            if q:o=Image.open(q[min(k,len(q)-1)]);j=s['janela'];o=o.crop((int(j[0]*o.width),int(j[1]*o.height),int(j[2]*o.width),int(j[3]*o.height)));o.thumbnail((196,202));t.paste(o,(k*200,0))
            o=Image.open(m[k]);o.thumbnail((196,202));t.paste(o,(k*200,205))
        c.append(t)
    f=Image.new('RGB',(1800,415*((len(c)+2)//3)));[f.paste(t,(i%3*600,i//3*415)) for i,t in enumerate(c)];f.save(P+'/prova.jpg',quality=88);print('olhe',P+'/prova.jpg')
else:print(len(L),'planos desenhados em',O)
