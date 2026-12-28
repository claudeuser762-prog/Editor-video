import sys
from PIL import Image
# recorte medido no print do dono (158-1598) e recorte central 3:4 (240-1680)
fs=sys.argv[2:];im=Image.new('RGB',(len(fs)*330,1360),'#fff')
for i,f in enumerate(fs):
    a=Image.open(f).convert('RGB').resize((1080,1920));y=0
    for t,b in((0,1920),(158,1598),(240,1680)):
        q=a.crop((0,t,1080,b)).resize((300,round((b-t)*300/1080)));im.paste(q,(i*330,y));y+=q.height+12
im.save(sys.argv[1])
