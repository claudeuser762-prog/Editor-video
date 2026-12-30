import base64,io,glob
from PIL import Image
o=[];n=len(glob.glob('ft/*.png'));S=Image.new('RGB',(4*270,2*300))
for i in range(n):
    a=Image.open(f'ft/{i}.png').convert('RGB').crop((0,360,1080,1560));S.paste(a.resize((270,300)),(i%4*270,i//4*300));b=io.BytesIO();a.resize((720,800),Image.LANCZOS).save(b,'JPEG',quality=90);o.append('data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode())
S.save('ft.jpg');open('fotos.js','w').write('const FOTO='+repr(o)+';')
