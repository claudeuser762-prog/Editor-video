# Painel de parede com ferramentas penduradas: serrote, martelo, chaves, alicate, trena e rolo de fita. Costas em y=0, base em z=0; l x a
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(l=1.5,a=.86,c='#c79a62'):
    cx(0,-.012,0,l,.024,a,pint(c,'X',gasto=.3,peca=0),.006)
    F=pint('#4a5a52','X');[cx(0,-.03,z,l+.05,.05,.045,F,.008) for z in(-.02,a-.02)];[cx(s*(l/2+.005),-.03,0,.045,.05,a,F,.008) for s in(-1,1)]
    fu=mat('#7a5232',0,.9)
    for i in range(int(l/.075)-1):
        for j in range(int(a/.075)-1):cil(0,0,0,.0055,.002,fu,8,M=T3((-l/2+.075*(i+1),-.0245,.075*(j+1)))@Rt(90,'X'))
    ACO=metal('#a9aebf',.28,.8);PR=metal('#4c5068',.4,.6);VM=mat('#d8402f',.04,.4);AM=mat('#f2a93b',.04,.4);MD=pint('#b9743f','Z',peca=.05);AZ=mat('#2f6f8f',.04,.4)
    def gancho(x,z):cil(0,0,0,.006,.05,PR,10,M=T3((x,-.02,z))@Rt(90,'X'))
    x=-l/2+.24      # serrote
    M=T3((x,-.04,a*.50))@Rt(-90,'Y')@Rt(90,'X');tri([(-.30,-.03),(.16,-.075),(.16,.06),(-.30,.03)],0,.006,ACO,0,M);tri([(.14,-.085),(.27,-.07),(.29,.05),(.24,.085),(.14,.075)],-.012,.018,MD,.008,M);gancho(x,a*.5+.12)
    for i,(h,q) in enumerate(((.40,0),(.34,1))):      # martelos
        u=x+.24+i*.16;cil(u,-.055,a*.86-h,.013,h,MD,14,.011);z=a*.86;cx(u,-.055,z-.03,.13,.036,.042,PR if q else ACO,.008);cil(0,0,0,.024,.03,ACO,16,M=T3((u-.065,-.055,z-.009))@Rt(-90,'Y'));gancho(u+.025,z-.05);gancho(u-.025,z-.05)
    for i in range(6):      # chaves de boca em escada
        h=.30-.030*i;u=x+.53+i*.062;z=a*.88;cx(u,-.036,z-h,.016,.008,h,ACO,.003)
        for zz,q in((z,.020),(z-h,.017)):cil(0,0,0,q,.010,ACO,18,M=T3((u,-.031,zz))@Rt(90,'X'));cil(0,0,0,q*.5,.011,fu,14,M=T3((u,-.0325,zz))@Rt(90,'X'))
        gancho(u,z)
    for i,q in enumerate((VM,AM,AZ,VM,AM)):      # chaves de fenda
        u=x+.54+i*.075;z=a*.40;cil(u,-.045,z-.02,.015,.10,q,14,.012);cil(u,-.045,z-.16,.005,.15,ACO,10)
    cx(x+.69,-.045,a*.36,.42,.05,.018,MD,.004)
    for s in(-1,1):fio([(x+.27+s*.03,-.04,a*.10),(x+.27+s*.04,-.04,a*.20),(x+.27+s*.004,-.04,a*.31),(x+.27-s*.016,-.04,a*.38)],.010,VM)      # alicate
    torno(0,0,0,[(.030,0),(.062,0),(.062,.035),(.030,.035),(.030,0)],AM,30,T3((l/2-.12,-.03,a*.24))@Rt(90,'X'));gancho(l/2-.12,a*.24+.025)
