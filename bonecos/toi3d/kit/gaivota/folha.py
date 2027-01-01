# folha de conferencia: python gaivota/folha.py <pasta> <saida.jpg> <colunas> <largura> q1,q2,...
import sys,os;AQ=os.path.dirname(os.path.abspath(__file__))
from PIL import Image,ImageDraw
p,s,c,l,q=sys.argv[1:];c,l=int(c),int(l);q=[int(x) for x in q.split(',')];h=l*9//16;S=Image.new('RGB',(c*l,-(-len(q)//c)*h))
for i,n in enumerate(q):im=Image.open(f'{AQ}/quadros/{p}/q{n:04d}.jpg').resize((l,h));ImageDraw.Draw(im).text((6,4),str(n),fill='red');S.paste(im,(i%c*l,i//c*h))
S.save(s)
