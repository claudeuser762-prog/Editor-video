"""Cria um projeto novo a partir do kit. uso: python scripts/novo.py <pasta-do-projeto>"""
import os,shutil,subprocess,sys
if len(sys.argv)!=2:sys.exit(__doc__)
K=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'kit');D=os.path.abspath(sys.argv[1])
if os.path.isdir(D) and os.listdir(D):sys.exit(f'A pasta {D} ja tem arquivos. Escolha uma pasta nova.')
shutil.copytree(K,D,dirs_exist_ok=True);print('kit copiado para',D)
npm=shutil.which('npm')
if not npm:sys.exit('Falta o Node.js. Depois de instalar, rode "npm install" em biblioteca/base.')
r=subprocess.run([npm,'install','--no-audit','--no-fund'],cwd=os.path.join(D,'biblioteca','base'))
print('Pronto. Comece por biblioteca/exemplo ou copie a pasta gaivota.' if r.returncode==0 else 'O npm install falhou: confira a internet e rode de novo em biblioteca/base.');sys.exit(r.returncode)
