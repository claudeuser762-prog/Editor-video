import json,subprocess,sys
from concurrent.futures import ThreadPoolExecutor as X
import os
G=json.load(open('leg2.json'));seen=[];ids=set()
for g in G:
    if g['id'] not in ids:ids.add(g['id']);seen.append(g)
os.makedirs('cl',exist_ok=True)
def f(k):
    t=(seen[k]['a']+seen[k]['b'])/2;n=int(t*25)
    subprocess.run(['ffmpeg','-v','error','-y','-start_number',str(n),'-framerate','25','-i','qf/%05d.jpg','-vf',f"setpts=PTS+{n/25}/TB,ass=leg.ass,scale=400:-1",'-frames:v','1',f'cl/{k:03d}.jpg'],check=True)
with X(4) as p:list(p.map(f,range(len(seen))))
for i in range(2):subprocess.run(f"ffmpeg -v error -y -start_number {i*50} -i cl/%03d.jpg -vf tile=5x10 -frames:v 1 CL{i}.jpg",shell=True)
print(len(seen))
