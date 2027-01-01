# O que muda de um computador para outro: fontes e placa de video.
import os
_F={'ariblk.ttf':['Arial Black.ttf'],'arialbd.ttf':['Arial Bold.ttf'],'segoeuib.ttf':['Arial Bold.ttf'],'segoeprb.ttf':['Bradley Hand Bold.ttf','Arial Bold.ttf']}
_D=['C:/Windows/Fonts','/System/Library/Fonts/Supplemental','/Library/Fonts',os.path.expanduser('~/.fonts'),'/usr/share/fonts/truetype/msttcorefonts','/usr/share/fonts/truetype/dejavu']
def fonte(n):       # caminho da fonte pedida ou da mais parecida; None se nao houver nenhuma
    for a in [n]+_F.get(n,[])+['DejaVuSans-Bold.ttf']:
        for d in _D:
            if os.path.exists(os.path.join(d,a)):return os.path.join(d,a)
def fonte_b(n):     # a mesma, dentro do Blender (sem nenhuma, usa a fonte interna)
    import bpy;p=fonte(n)
    return bpy.data.fonts.load(p if p else '<builtin>',check_existing=True)
def placa(S):       # Cycles na melhor placa disponivel; sem placa, usa o processador
    import bpy;P=bpy.context.preferences.addons['cycles'].preferences
    for t in('OPTIX','CUDA','HIP','METAL','ONEAPI'):
        try:P.compute_device_type=t;P.get_devices()
        except Exception:continue
        D=[d for d in P.devices if d.type==t]
        if D:
            for d in P.devices:d.use=d.type==t
            S.cycles.device='GPU';return t
    S.cycles.device='CPU';return 'CPU'
