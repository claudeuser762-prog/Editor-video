import subprocess,sys,os
W='/home/user/'
A={
'frio':[("w=352,h=w*16/9;J={x:640-w/2,y:340-h*.52","w=440,h=w*16/9;J={x:640-w/2,y:-118.6"),("// balao em duas linhas","c.translate(0,88);"),("txt('COLD.',360,304,146,'#1b7fe0');","txt('COLD.',360,304,146,'#1b7fe0');c.translate(0,-88);")],
'fotos':[("w=400,h=w*16/9;\n AMB.capaM","w=500,h=w*16/9;\n AMB.capaM"),("pol(0,352,566,1.62,-.05)","pol(0,352,672,1.34,-.05)"),("y:180-h*.52,w,h}","y:-268,w,h}"),("360,120,128","360,240,120"),("360,236,140","360,350,132")],
'mae':[("w=470,h=w*16/9;J={x:CX-w/2,y:330-h*.5","w=560,h=w*16/9;J={x:CX-w/2,y:-197"),("360,1120,142","360,985,136")],
'nao/curto':[("bonV('voce',375,1385,1.85","bonV('voce',372,1246,1.4"),("c.translate(360,132);c.rotate(-.03)","c.translate(360,258);c.scale(.85,.85);c.rotate(-.03)")],
'sono/curto':[("const e=655,r=585","const e=640,r=570"),("bonV('voce',360,752,2.4","bonV('voce',360,690,1.75"),("360,532,118","360,512,112"),("bonV('voce',352,1404,2.6","bonV('voce',352,1190,1.9"),("360,1112,110","360,985,106")],
}
d=sys.argv[1];os.chdir(W+d);s=open('v.js').read()
for a,b in A[d]:
    assert s.count(a)==1,(d,s.count(a),a); s=s.replace(a,b)
open('vtk.js','w').write(s)
subprocess.run('npx esbuild vtk.js --bundle --minify-whitespace --outfile=vtk.min.js --log-level=error',shell=True,check=True)
r=open('capa.js').read();assert 'v.min.js' in r and 'capa-vertical.png' in r
i=r.index('capa-vertical.png');j=max(r.rfind(q,0,i) for q in "'`\"")
open('capa_tk_run.js','w').write((r[:j+1]+'tk.png'+r[i+17:]).replace('v.min.js','vtk.min.js'))
subprocess.run(['node','capa_tk_run.js'],check=True)
