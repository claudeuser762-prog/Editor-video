import sys,glob
from PIL import Image
d,o,n,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);F=sorted(glob.glob(d+'/*.jpg'))
h=w*16//9;im=Image.new('RGB',(n*w,-(-len(F)//n)*h))
for i,f in enumerate(F):im.paste(Image.open(f).resize((w,h)),(i%n*w,i//n*h))
im.save(o,quality=88);print(len(F),[f[-9:-4] for f in F])
