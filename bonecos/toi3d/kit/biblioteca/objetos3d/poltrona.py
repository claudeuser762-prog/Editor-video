# Poltrona estofada de um lugar; frente em -y; assento a .44 m; devolve os dois bracos (passam na frente de quem senta)
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","base"))
from lib3d import *
def criar(c='#8a4f9e',almofada='#a566b8',pe='#4a2c3a'):
    C=mat(c,.10,.95,1.6);A=mat(almofada,.09,.95,1.6);P=mat(pe,.1,.5)
    cx(0,.05,.12,1.02,.86,.22,C,.06);cx(0,.0,.32,.72,.78,.15,A,.06);cx(0,.42,.2,.98,.26,1.12,C,.12);cx(0,.28,.5,.70,.14,.66,A,.07)
    for s in(-1,1):
        cx(s*.47,-.02,.12,.22,.92,.52,C,.09,nome='braco');[cil(s*.42,y,0,.035,.13,P,12,.025) for y in(-.34,.4)]
        for i in range(5):bola(s*.47,-.485,.2+i*.09,.014,mat('#ffc233',.05,.3),.6,s=2)
    for x in(-.2,0,.2):bola(x,.2,.92,.018,C,.7,s=2)
