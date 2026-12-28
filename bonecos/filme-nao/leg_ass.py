import json
G=json.load(open('leg.json'));T={s['id']:s for s in json.load(open('tempo.json'))['sh']}
from math import ceil
F=[]
for g in G:
    for w,t in g['p']:
        if not F or F[-1]['id']!=g['id'] or F[-1]['p'][-1][0][-1] in '.!?':F.append({'id':g['id'],'p':[],'b':0})
        F[-1]['p'].append([w,t]);F[-1]['b']=g['b']
# "No? No! No, no, no!" numa linha so
H=[]
for f in F:
    if H and f['id']=='n7' and H[-1]['id']=='n7':H[-1]['p']+=f['p'];H[-1]['b']=f['b']
    else:H.append(f)
MX=34;G=[]
def L(P):return sum(len(w)+1 for w,_ in P)-1
for f in H:
    P=f['p'];n=len(P);best={0:(0,None)};K=max(1,ceil(L(P)/MX));alvo=L(P)/K
    for e in range(1,n+1):
        for a in range(e):
            l=L(P[a:e])
            if l<=MX and a in best:
                c=best[a][0]+(l-alvo)**2/30+8+(0 if e==n or P[e-1][0][-1]==',' else 6)+(12 if P[e-1][0].lower() in('a','an','the','of','to','for','and','your','is','in','on','that','this','it\'s','with','his','my','you') and e<n else 0)+(15 if e-a==1 and n>1 else 0)
                if e not in best or c<best[e][0]:best[e]=(c,a)
    cut=[];e=n
    while e:cut.append(e);e=best[e][1]
    cut=[0]+cut[::-1]
    for a,e in zip(cut,cut[1:]):G.append({'id':f['id'],'a':P[a][1]-.04,'b':P[e][1]-.04 if e<n else f['b'],'p':P[a:e]})
for x,y in zip(G,G[1:]):x['b']=min(x['b'],y['a'])
json.dump(G,open('leg2.json','w'))
Y={'f6':498,'f7':498,'f2':680,'g1':682,'g2':682,'h3':682,'k7':682}
ts=lambda x:'%d:%02d:%05.2f'%(x//3600,x//60%60,x%60)
o=['[Script Info]','ScriptType: v4.00+','PlayResX: 1920','PlayResY: 1080','WrapStyle: 2','ScaledBorderAndShadow: yes','YCbCr Matrix: TV.709','','[V4+ Styles]','Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding','Style: L,Inter Black,108,&H00FFFFFF,&H00FFFFFF,&H0040141C,&H8040141C,0,0,0,0,100,100,0,0,1,10,3,5,40,40,40,1','','[Events]','Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text']
for k,g in enumerate(G):
    s=T[g['id']];nx=G[k+1]['a'] if k+1<len(G) else 1e9;b=min(max(g['b'],min(g['b']+.35,g['a']+9)),nx,s['t']+s['d']);y=round(Y.get(g['id'],648)*1.5);P=g['p']
    # so frases com mais de uma palavra destacam a palavra falada
    for i,(w,t) in enumerate(P):
        a=g['a'] if i==0 else t-.03;e=P[i+1][1]-.03 if i+1<len(P) else b
        if e-a<.01:continue
        tx=' '.join((r'{\c&H3CD2FF&}'+x+r'{\c&HFFFFFF&}') if j==i and len(P)>1 else x for j,(x,_) in enumerate(P))
        pop=r'\fscx88\fscy88\t(0,110,\fscx100\fscy100)' if i==0 else ''
        o.append(f'Dialogue: 0,{ts(a)},{ts(e)},L,,0,0,0,,{{\\pos(960,{y}){pop}}}{tx}')
open('leg.ass','w').write('\n'.join(o)+'\n');print(len(o)-14,'eventos')
