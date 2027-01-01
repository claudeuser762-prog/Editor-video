# Maca de hospital com colchao, travesseiro, manta e rodas; colchao em z=.62, 2 m em x
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(manta='#e8553f'):
    F=mat('#b9b6cc',.05,.35);cx(0,.42,.34,1.96,.78,.08,F,.02);cx(0,.42,.42,1.94,.82,.2,mat('#fffaf0',.05,.9),.06);cx(-.72,.42,.6,.42,.62,.14,mat('#ffffff',.04,.9),.06);cx(.42,.42,.43,1.0,.86,.215,mat(manta,.08,.9),.05);cx(-.1,.42,.44,.1,.865,.213,mat('#ffc233',.06,.9),.03)
    for s in(-1,1):
        cx(s*.98,.42,.3,.05,.8,.72,F,.02)
        for y in(.1,.74):cil(s*.86,y,.1,.025,.28,F,12);cil(0,0,-.03,.08,.06,mat('#2b2745',0,.6),18,M=deitado(s*.86,y,.08))
