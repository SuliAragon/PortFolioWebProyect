"""Blender 4.5: blender -b -t 6 -P tools/minuto.py"""
import bpy as b, os, bmesh, sys
from math import sin,cos,pi
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=10
s.cycles.max_bounces=4
s.cycles.use_denoising=True
s.render.resolution_x=s.render.resolution_y=1200
s.render.resolution_percentage=100
s.render.film_transparent=True
s.render.image_settings.file_format='WEBP'
s.render.image_settings.color_mode='RGBA'
s.render.image_settings.quality=94
s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Studio')
s.world.color=(.16,.16,.17)
def mat(name,color,metal=0,rough=.4,grain=0):
 m=b.data.materials.new(name);m.use_nodes=True
 n=m.node_tree.nodes;l=m.node_tree.links.new
 p=n.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*color,1)
 p.inputs['Metallic'].default_value=metal
 p.inputs['Roughness'].default_value=rough
 if grain:
  tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=grain
  l(n.new('ShaderNodeTexCoord').outputs['Object'],tex.inputs['Vector'])
  bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.45;bump.inputs['Distance'].default_value=.018
  l(tex.outputs[0],bump.inputs['Height']);l(bump.outputs[0],p.inputs['Normal'])
 return m
steel=mat('Acero',(.72,.74,.76),1,.16)
satin=mat('Satinado',(.51,.52,.53),1,.31)
ink=mat('Junta',(.028,.025,.02),.6,.24)
dial=mat('Opalina',(.78,.76,.71),.18,.52,120)
leather=mat('Piel',(.22,.063,.018),0,.46,28)
thread=mat('Lino',(.65,.39,.2),0,.72)
def finish(o,m,d=0):
 o.data.materials.append(m)
 if d:
  mod=o.modifiers.new('Bisel','BEVEL');mod.width=d;mod.segments=6
  o.modifiers.new('Normales','WEIGHTED_NORMAL')
 return o
def box(pos,size,m,d=0):
 b.ops.mesh.primitive_cube_add(size=1,location=pos)
 o=b.context.object
 for v in o.data.vertices:
  v.co=Vector([a*k for a,k in zip(v.co,size)])
 return finish(o,m,d)
def wheel(x,r,w,m,d=.01):
 b.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=w,location=(x,0,.49),rotation=(0,pi/2,0))
 return finish(b.context.object,m,d)
def point(o,target):
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
for x,y,z,power,w,h in [(-4,3,6,620,3,7),(4,-2,4,270,1,6),(-1,-5,2,170,4,.65),(2,5,1,320,5,1)]:
 b.ops.object.light_add(type='AREA',location=(x,y,z))
 a=b.context.object;a.data.energy=power;a.data.shape='RECTANGLE';a.data.size=w;a.data.size_y=h;point(a,(0,0,0))
b.ops.object.camera_add(location=(0,0,14))
cam=s.camera=b.context.object;cam.data.type='ORTHO';cam.data.ortho_scale=6.4
def ring(profile,material):
 vertices=[];faces=[]
 for inset,z in profile:
  for i in range(4):
   for j in range(49):
    a=pi/2*(i+j/48)
    vertices.append(((X-R)*[1,-1,-1,1][i]+(R-inset)*cos(a),(Y-R)*[1,1,-1,-1][i]+(R-inset)*sin(a),z))
 for k in range(len(profile)-1):
  for j in range(196):
   a=k*196+j;c=k*196+(j+1)%196
   faces.append((a,c,c+196,a+196))
 mesh=b.data.meshes.new('Caja');mesh.from_pydata(vertices,[],faces);mesh.validate()
 bm=bmesh.new();bm.from_mesh(mesh)
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00001)
 bm.to_mesh(mesh);bm.free();mesh.update()
 o=b.data.objects.new('Carrura',mesh);s.collection.objects.link(o);finish(o,material)
 for p in mesh.polygons:p.use_smooth=True
def links(sign):
 # Stagger the brushed outer links and the polished centre row.
 for j in range(13):
  y=Y+.15+j*.405
  for side in (-1,1):
   box((side*.606,sign*y,.29),(.575,.391,.295),leather,.047)
  box((0,sign*(y+.17),.295),(.617,.389,.325),thread,.049)
 box((0,sign*(Y-.035),.292),(.61,.3,.3),thread,.033)

def sport(sign):
 # Soft moulded band with raised transverse ribs and reinforced shoulders.
 box((0,sign*(Y+2.55),.265),(1.775,5,.302),leather,.102)
 box((0,sign*(Y+.16),.32),(1.78,.42,.244),leather,.082)
 for j in range(22):
  box((0,sign*(Y+.49+j*.204),.405),(1.4,.118,.089),thread,.041)

def export_model(model,kind):

 # Positions in cm, split normals and indexed triangles.
 import struct
 from mathutils import Matrix
 # Add cross sections so the leather follows the same arc as the thread.
 for obj in s.objects:
  if obj.type=='MESH' and obj.active_material==leather and abs(obj.location.y)>Y+1:
   bm=bmesh.new();bm.from_mesh(obj.data)
   edges=[e for e in bm.edges if e.calc_length()>4]
   bmesh.ops.subdivide_edges(bm,edges=edges,cuts=61,use_grid_fill=True)
   bm.to_mesh(obj.data);bm.free();obj.data.update()
 for o in s.objects:
  if o.type=='MESH' and o.modifiers:
   o.modifiers[0].segments=3 if o.active_material!=thread else 1
 b.context.view_layer.update()
 graph=b.context.evaluated_depsgraph_get()
 path='correa%d'%kind if kind else 'caja%d'%model
 batches=(leather,thread) if kind else (steel,satin,ink,leather,thread)
 with open('public/relojes/'+path+'.bin','wb') as out:
  for material in batches:
   verts={};indices=[]
   for obj in s.objects:
    if obj.type!='MESH' or obj.active_material!=material:continue
    ev=obj.evaluated_get(graph);mesh=ev.data;mesh.calc_loop_triangles()
    normals=mesh.corner_normals
    for tri in mesh.loop_triangles:
     for v,l in zip(tri.vertices,tri.loops):
      p=ev.matrix_world@mesh.vertices[v].co
      n=ev.matrix_world.to_3x3()@normals[l].vector
      # Wrap leather around the wrist past the spring bars.
      if material in (leather,thread) and abs(p.y)>Y+.31:
       sign=1 if p.y>0 else -1
       length=abs(p.y)-Y-.31
       a=min(pi/2,length/1.36)
       radius=1.36+p.z-.275
       p.y=sign*(Y+.31+radius*sin(a))
       p.z=.275-1.36+radius*cos(a)-max(0,length-1.36*pi/2)
       n=Matrix.Rotation(-sign*a,3,'X')@n
      key=tuple(round(q*4000) for q in p)+tuple(round(q*32767) for q in n)
      indices.append(verts.setdefault(key,len(verts)))
   out.write(struct.pack('<II',len(verts),len(indices)))
   for key in verts:out.write(struct.pack('<6h',*key))
   out.write(struct.pack('<%dH'%len(indices),*indices))

kind=int(sys.argv[sys.argv.index('--band')+1]) if '--band' in sys.argv else 0
if kind:
 for m,rough in [(leather,.31),(thread,.17)]:
  shader=m.node_tree.nodes['Principled BSDF']
  shader.inputs['Metallic'].default_value=1 if kind==1 else 0
  shader.inputs['Roughness'].default_value=rough if kind==1 else .58
  for link in list(shader.inputs['Normal'].links):m.node_tree.links.remove(link)

for model,(X,Y,R) in enumerate([(1.9,1.9,1.9),(1.72,1.72,.49),(1.47,2.01,.36)]):

 for o in list(s.objects):
  if o.type=='MESH':b.data.objects.remove(o,do_unlink=True)
 ring([(.14,.08),(.03,.16),(0,.22),(0,.48),(.03,.52),(.08,.54)],satin)
 ring([(.025,.51),(.025,.555),(.08,.57)],ink)
 ring([(.03,.55),(.012,.59),(.013,.62),(.04,.65),(.11,.7),(.13,.705),(.16,.7),(.205,.64),(.21,.56)],steel)
 ring([(.202,.615),(.212,.605),(.223,.565)],ink)

 ring([(.21,.58),(R-.001,.58)],dial)
 box((0,0,.57),(2*(X-R)+.01,2*(Y-R)+.01,.019),dial)
 for sign in (-1,1):
  box((0,sign*(Y-.08),.285),(1.78,.65,.215),leather,.04)
  for side in (-1,1):
   box((side*1.013,sign*(Y-.08),.34),(.23,1,.43),steel,.075)
   box((side*1.013,sign*(Y-.07),.548),(.127,.85,.025),satin,.012)
  if kind:
   (links if kind==1 else sport)(sign)
   continue
  box((0,sign*(Y+2.55),.275),(1.8,5,.34),leather,.135)
  box((0,sign*(Y+.213),.399),(1.79,.25,.085),leather,.04)
  for side in (-1,1):
   for j in range(31):
    box((side*.758,sign*(Y+.405+j*.143),.447),(.024,.103,.015),thread,.007)
 wheel(X,.195,.16,steel);wheel(X+.095,.158,.09,ink)
 fixed_parts=set(s.objects)
 width=[.245,.24,.34][model]
 mid=X+.12+width/2
 wheel(mid,.224,width,satin,.032)
 if model==1:box((mid,0,.49),(.247,.45,.45),steel,.052)
 for i in range(44):
  a=i*2*pi/44
  radius=.225 if model!=1 else .221/max(abs(sin(a)),abs(cos(a)))
  o=box((mid,radius*cos(a),.49+radius*sin(a)),(width-.043,.026,.023),steel,.009)
  o.rotation_euler.x=a
 wheel(mid+width/2,.181,.045,steel)
 wheel(mid+width/2+.023,.122,.025,ink)
 wheel(mid+width/2+.035,.092,.012,satin,.004)
 if '--finishes' in sys.argv:
  # Reuse the metal layer across strap variants. The cap has its own macro mask.
  s.cycles.samples=6
  s.render.resolution_y=1200
  cam.location=(X+7,-3,3.8);point(cam,(X+.11,0,.48));cam.data.ortho_scale=1.38
  def layer(name):
   s.render.filepath=os.path.abspath('public/relojes/'+name+'.webp')
   b.ops.render.render(write_still=True)
  objects=[o for o in s.objects if o.type=='MESH']
  for o in objects:o.visible_camera=o not in fixed_parts
  layer('cap%d'%model)
  for close in (True,False):
   if not close:
    s.render.resolution_y=2400
    cam.location=(0,0,14);cam.rotation_euler=(0,0,0);cam.data.ortho_scale=12.8
   for o in objects:o.visible_camera=close or o.active_material in (steel,satin,ink)
   for finish_id,rgb in enumerate([(.94,.59,.16),(.93,.46,.32),(.048,.05,.058)],1):
    for metal,factor in [(steel,1),(satin,.76)]:
     metal.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*(v*factor for v in rgb),1)
    layer(('detalle' if close else 'metal')+str(model)+str(finish_id))
  continue
 if '--visor' in sys.argv:
  if not kind or model==0:export_model(model,kind)
  continue
 if not kind and '--extra' not in sys.argv:
  # Macro de la corona desde el lateral.
  s.render.resolution_y=1200
  target=(X+.11,0,.48)
  cam.location=(X+7,-3,3.8);point(cam,target);cam.data.ortho_scale=1.38
  s.render.filepath=os.path.abspath('public/relojes/corona%s.webp'%model)
  b.ops.render.render(write_still=True)
 s.render.resolution_y=2400
 cam.location=(0,0,14);cam.rotation_euler=(0,0,0);cam.data.ortho_scale=12.8
 colors=[(.21,.062,.019),(.013,.012,.014),(.021,.071,.047),(.45,.47,.49)]
 accents=[(.57,.32,.14),(.09,.08,.07),(.17,.24,.16),(.72,.74,.76)]
 if kind==1:
  colors=[(.63,.285,.12),(.085,.085,.095),(.075,.24,.17),(.67,.69,.72)]
 if kind:accents=colors
 for band,color in enumerate(colors):
  if '--extra' in sys.argv and band<3:continue
  leather.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*color,1)
  thread.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*accents[band],1)
  name=('%s%s'%(model,band)) if not kind else ('%s-%s%s'%(kind,model,band))
  s.render.filepath=os.path.abspath('public/relojes/'+name+'.webp')
  b.ops.render.render(write_still=True)
