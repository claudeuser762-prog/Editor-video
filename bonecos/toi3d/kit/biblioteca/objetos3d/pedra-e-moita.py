# Pedra ou moita baixa: tipo = pedra ou moita
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(tipo='moita'):
    if tipo=='pedra':bola(0,0,.02,random.uniform(.2,.35),mat(random.choice(['#b5694a','#c98a5e','#a35a4a']),.14),.7,s=2);return
    for q in range(6):bola(random.uniform(-.25,.25),random.uniform(-.2,.2),.1,random.uniform(.09,.18),mat(random.choice(['#8f9a4a','#a8a85a','#6f8a4a']),.14),.9,s=2)
