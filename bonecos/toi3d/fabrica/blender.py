"""Roda um roteiro do Blender pelo pacote bpy, com os mesmos argumentos do programa."""
import os,runpy,sys
a=sys.argv[1:];p=a[a.index('-P')+1];sys.argv=['blender',*a]
import bpy
bpy.ops.wm.read_factory_settings()
sys.path.insert(0,os.path.dirname(os.path.abspath(p)))
runpy.run_path(os.path.abspath(p),run_name='__main__')
