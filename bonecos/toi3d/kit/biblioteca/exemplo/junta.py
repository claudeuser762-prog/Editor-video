import os,sys;os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'../base')
from junta import *
b=A('f_cena.png');e=b.copy();e.putalpha(A('m_cena.png').split()[3])      # e = objetos que passam na frente
for n in('turista','agente'):b=op(b,tom(A(f'c_{n}.png'),(.97,.95,.97)))
b=contato(op(b,e),[(735,785,95,9,120),(735,857,75,9,60)]);op(b,A('c_stick.png')).convert('RGB').save('exemplo.png')
