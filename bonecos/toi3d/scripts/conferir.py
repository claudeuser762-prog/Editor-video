"""Diz o que falta no computador para usar o TOI Style. Nao instala nada. uso: python scripts/conferir.py"""
import glob,importlib.util,os,shutil,sys
falta=0
def diz(nome,ok,como):
    global falta;print(('ok     ' if ok else 'FALTA  ')+nome+('' if ok else '  ->  '+como));falta+=not ok
bl=os.environ.get('BLENDER') or shutil.which('blender') or next(iter(sorted(glob.glob('C:/Program Files/Blender Foundation/*/blender.exe'))[::-1]+glob.glob('/Applications/Blender.app/Contents/MacOS/Blender')),None)
diz('Python 3.10 ou mais novo',sys.version_info>=(3,10),'python.org')
diz('Blender (testado no 5.2)',bool(bl),'blender.org; em outra pasta, defina a variavel BLENDER')
diz('Node.js',bool(shutil.which('node') and shutil.which('npm')),'nodejs.org')
diz('ffmpeg',bool(shutil.which('ffmpeg')),'ffmpeg.org; no Windows: winget install Gyan.FFmpeg')
diz('bash',bool(shutil.which('bash')) or os.path.exists('C:/Program Files/Git/bin/bash.exe'),'no Windows, vem com o Git: git-scm.com')
for m,p in(('numpy','numpy'),('scipy','scipy'),('PIL','pillow')):diz('Python: '+p,importlib.util.find_spec(m) is not None,'pip install '+p)
print('Opcional: numba deixa os instrumentos mais rapidos (pip install numba).')
sys.exit(1 if falta else 0)
