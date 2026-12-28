import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor as X
G=json.load(open('leg2.json'));os.makedirs('ck',exist_ok=True)
f=lambda k:subprocess.run(['ffmpeg','-v','error','-y','-ss',f"{(G[k]['a']+G[k]['b'])/2:.2f}",'-i','entrega/what-if-you-couldnt-say-no-captions.mp4','-vf','scale=290:-1','-frames:v','1',f'ck/{k:03d}.jpg'],check=True)
with X(4) as p:list(p.map(f,range(len(G))))
for i in range(3):subprocess.run(f"ffmpeg -v error -y -start_number {i*84} -i ck/%03d.jpg -vf tile=7x12 -frames:v 1 CK{i}.jpg",shell=True)
