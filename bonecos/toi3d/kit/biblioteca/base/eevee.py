# RENDER NO EEVEE (motor padrao). Chamar liga(S) no lugar da configuracao do Cycles.
import bpy
def poe(o,**k):                          # so grava o que existir nesta versao do Blender
    for n,v in k.items():
        try:setattr(o,n,v)
        except Exception as x:print('eevee: sem',n,x)
def liga(S,am=24,esc=100,w=1920,h=1080,sombra_px=1.):
    S.render.engine='BLENDER_EEVEE';e=S.eevee
    poe(e,taa_render_samples=am,use_shadows=True,shadow_ray_count=2,shadow_step_count=6,shadow_resolution_scale=1.,use_raytracing=True,ray_tracing_method='SCREEN',use_fast_gi=True,fast_gi_method='GLOBAL_ILLUMINATION',fast_gi_distance=0,fast_gi_ray_count=2,fast_gi_step_count=8,fast_gi_quality=.25,fast_gi_resolution='2',use_bokeh_jittered=False,bokeh_max_size=40)
    r=e.ray_tracing_options;poe(r,resolution_scale='2',trace_max_roughness=.35,use_denoise=True)      # so o mar e o vidro usam raio; o resto usa a GI rapida
    r=S.render;r.resolution_x,r.resolution_y,r.resolution_percentage=w,h,esc;S.view_settings.view_transform='Standard';r.film_transparent=False
    r.image_settings.file_format='JPEG';r.image_settings.color_mode='RGB';r.image_settings.quality=95
def sol(o,px=.004):poe(o.data,use_shadow=True,use_shadow_jitter=True,shadow_maximum_resolution=px,shadow_filter_radius=1.)
