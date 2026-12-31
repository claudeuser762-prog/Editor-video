"""reconstruir.py VIDEO_OU_LINK PASTA [--autorizado "licenca ou quem autorizou"] : o caminho inteiro.
le todos os quadros > monta o projeto > corrige comparando com o original > gera o video > compara tudo > faz o pacote do editor"""
import os,sys,json,time,argparse,subprocess
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
def main():
    ap=argparse.ArgumentParser();ap.add_argument('video');ap.add_argument('pasta')
    for k in('autorizado','titulo','autor','link'):ap.add_argument('--'+k,default='')
    ap.add_argument('--voltas',type=int,default=2);a=ap.parse_args();D=os.path.abspath(a.pasta);os.makedirs(D,exist_ok=True);t=time.time();v=a.video;d=lambda m:print(f'== {m} [{time.time()-t:.0f} s]',flush=True)
    if v.startswith('http'):
        if not a.autorizado:sys.exit('Para baixar de um link, diga com --autorizado qual e a licenca ou quem autorizou. Sem isso, mande o arquivo: a montagem sai com vagas para o seu material.')
        s=D+'/baixado.%(ext)s';subprocess.run([sys.executable,'-m','yt_dlp','-q','--no-playlist','-f','bv*[height<=1920]+ba/b','--merge-output-format','mp4','--write-info-json','-o',s,v],check=True)
        i=json.load(open(D+'/baixado.info.json'));a.titulo=a.titulo or i.get('title','');a.autor=a.autor or i.get('uploader') or i.get('channel') or '';a.link=a.link or v;os.remove(D+'/baixado.info.json');v=D+'/baixado.mp4';d(f"baixado: {a.titulo} ({a.autor}; licenca informada no site: {i.get('license') or 'nenhuma'})")
    subprocess.run([sys.executable,A+'/ler.py',v,D,'--autorizado',a.autorizado,'--titulo',a.titulo,'--autor',a.autor,'--link',a.link],check=True);d('projeto montado')
    import projeto as pj,comparar,corrigir,empacota
    corrigir.corrige(D,a.voltas);P=json.load(open(D+'/projeto.json'));d('correcao terminada');pj.renderiza(P,D,D+'/reconstruido.mp4');d('video gerado')
    r,_=comparar.compara(D,D+'/reconstruido.mp4');print(json.dumps(r,indent=1,ensure_ascii=False));P['comparacao']=r;pj.salva(P,D);z=empacota.empacota(D,D+'/pacote.zip');d(f'pacote do editor: {z} ({os.path.getsize(z)/1e6:.0f} MB)')
if __name__=='__main__':main()
