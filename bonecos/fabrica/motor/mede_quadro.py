#!/usr/bin/env python3
"""Brilho dos quadros: python3 mede_quadro.py VIDEO.mp4 [...]  Acusa trecho escuro, lavado ou parado."""
import subprocess,sys,numpy as np
W,H,F=108,192,5
for v in sys.argv[1:]:
    b=subprocess.run(['ffmpeg','-v','error','-i',v,'-vf',f'fps={F},scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(b,np.uint8).reshape(-1,H,W,3).astype(float);Y=a@[.2126,.7152,.0722];m=Y.mean((1,2));s=Y.std((1,2))
    d=np.abs(np.diff(Y,axis=0)).mean((1,2))
    def tr(x):
        o=[];i=0
        while i<len(x):
            if x[i]:
                j=i
                while j<len(x) and x[j]:j+=1
                o.append(f'{i/F:.1f}-{j/F:.1f}s');i=j
            else:i+=1
        return ' '.join(o) or 'nenhum'
    par=[];i=0
    while i<len(d):
        j=i
        while j<len(d) and d[j]<.25:j+=1
        if (j-i)/F>=1.5:par.append(f'{i/F:.1f}-{j/F:.1f}s')
        i=max(j,i+1)
    baixo=Y[:,int(H*.75):].std((1,2)).mean();meio=Y[:,int(H*.3):int(H*.45)].std((1,2)).mean()
    print(f"{v.split('/')[-1]}\n  brilho medio {m.mean():.0f} (de {m.min():.0f} a {m.max():.0f}, 0-255); quadro 0: {m[0]:.0f}, contraste {s[0]:.0f}\n  escuro (<50): {tr(m<50)}\n  lavado (contraste<25): {tr(s<25)}\n  parado 1,5 s ou mais: {' '.join(par) or 'nenhum'}\n  detalhe na faixa dos rostos {meio:.0f}, no quarto de baixo {baixo:.0f}")
