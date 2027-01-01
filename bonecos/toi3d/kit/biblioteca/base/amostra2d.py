# Recorta os .png feitos por amostra2d.mjs e avisa se algum desenho saiu do quadro. uso: python biblioteca/base/amostra2d.py
import glob,os
from PIL import Image
AQ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for p in [x for d in('personagens','bichos','objetos2d') for x in sorted(glob.glob(f'{AQ}/{d}/*.png'))]:
    im=Image.open(p).convert('RGBA');b=im.getbbox()
    if im.size!=(1600,1600):continue
    if not b:print('VAZIO',p);continue
    if min(b[:2])<=0 or max(b[2:])>=1600:print('CORTADO',p)
    im.crop((max(0,b[0]-12),max(0,b[1]-12),min(1600,b[2]+12),min(1600,b[3]+12))).save(p)
