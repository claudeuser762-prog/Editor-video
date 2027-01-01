# Monta as folhas de amostra em biblioteca/. uso: python biblioteca/base/folhas.py
import glob,os
from maquina import fonte
from PIL import Image,ImageDraw,ImageFont
AQ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));F=ImageFont.truetype(fonte('segoeuib.ttf'),22)
def folha(nome,pastas,col,lado):
    A=[a for d in pastas for a in sorted(glob.glob(f'{AQ}/{d}/*.png'))];h=lado+40;lin=-(-len(A)//col);S=Image.new('RGB',(col*lado,lin*h),'#e9dfd0');D=ImageDraw.Draw(S)
    for i,a in enumerate(A):
        im=Image.open(a).convert('RGBA');im.thumbnail((lado-24,lado-24),1);x,y=i%col*lado,i//col*h;S.paste(im,(x+(lado-im.width)//2,y+12+(lado-24-im.height)//2),im);D.text((x+lado/2,y+lado+14),os.path.basename(a)[:-4],font=F,fill='#2c046a',anchor='mm')
    S.save(f'{AQ}/{nome}.png');print(nome,len(A))
folha('folha-2d',['personagens','bichos','objetos2d'],6,310);folha('folha-3d',['objetos3d'],8,250)
