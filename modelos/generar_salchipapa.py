import math, random
random.seed(7)
R=1.3
def hz(r): r=min(r,1.32); return 0.80+0.26*(1-(r/1.32)**2)
def pt(rmax, a0=0, w=2*math.pi):
    r=rmax*math.sqrt(random.random()); a=a0+w*random.random()
    return r*math.cos(a), r*math.sin(a), r
f=lambda v: f"{v:.3f}"
def tri(t): return "("+", ".join(f(x) for x in t)+")"
def inst(name, proto, n, rmax, dz, scale, rot, a0=0, w=2*math.pi, jitter=0):
    at=[];sc=[];ro=[]
    for i in range(n):
        x,y,r=pt(rmax,a0,w)
        at.append((x,y,hz(r)+dz+jitter*random.random()))
        sc.append(scale() if callable(scale) else scale)
        ro.append(rot())
    return f'{name} = inst({proto}, at=[{", ".join(map(tri,at))}], scale=[{", ".join(map(tri,sc))}], rot=[{", ".join(map(tri,ro))}], name="{name}")\n'
rz=lambda: (0,0,random.random()*180)
tilt=lambda: (random.random()*30-15, random.random()*30-15, random.random()*180)
out=open('/tmp/sc/picada3.sculta','w')
out.write('''smooth(50)
# Recipiente desechable transparente
bowl = revolve([(0,0),(1.15,0),(1.42,0.78),(1.47,0.80),(1.47,0.83),(1.40,0.82),(1.12,0.04),(0,0.04)], segs=72)
  | mat("container", color=(0.95, 0.97, 1.0), alpha=0.28, roughness=0.08, double_sided=true)
# Base de papas: sube hacia el centro, como una montaña
base = revolve([(0,0.05),(1.11,0.05),(1.36,0.66),(1.3,0.78)] + [(1.3*(1 - t/10), 0.80 + 0.26*(1 - pow(1 - t/10, 2)) - 0.04) for t in range(1, 11)], segs=64)
  | mat("fries_base", color=(1,1,1), roughness=0.8)
  | vcolor(low=(0.90,0.66,0.28), high=(0.98,0.80,0.38), axis=z)
# Capa base por zonas, sin huecos: carne desmechada, guacamole, pollo y queso
_blob_beef = icosphere(1, subdiv=1) | mat("carne_desmechada", color=(0.42, 0.23, 0.10), roughness=0.9)
_blob_guac = icosphere(1, subdiv=2) | mat("guacamole", color=(0.80, 0.80, 0.22), roughness=0.55)
_blob_chicken = icosphere(1, subdiv=1) | mat("pollo", color=(0.93, 0.84, 0.68), roughness=0.85)
_blob_cheese = icosphere(1, subdiv=1) | mat("queso", color=(1.0, 0.93, 0.70), roughness=0.6)
_rib = box(0.22, 0.15, 0.11) | bevel(all, 0.035, segs=2) | mat("costilla", color=(0.36, 0.13, 0.06), roughness=0.4)
_pork = box(0.13, 0.11, 0.09) | bevel(all, 0.025, segs=2) | mat("cerdo", color=(0.80, 0.30, 0.26), roughness=0.5)
_platano = cyl(1, 1, segs=20) | mat("platano", color=(0.92, 0.58, 0.16), roughness=0.45)
_corn = sphere(1, segs=8, rings=6) | mat("maicitos", color=(1.0, 0.84, 0.10), roughness=0.35)
_egg = sphere(1, segs=20, rings=12) | mat("huevo_codorniz", color=(0.98, 0.96, 0.90), roughness=0.3)
_shred = box(0.09, 0.016, 0.016) | mat("queso_rallado", color=(1.0, 0.98, 0.90), roughness=0.7)
''')
q=math.pi/2
out.write(inst('beef','_blob_beef',130,R,0.0,lambda:(0.16+0.06*random.random(),0.12+0.05*random.random(),0.07),rz,0,q*1.1))
out.write(inst('guac','_blob_guac',110,R,0.0,(0.2,0.17,0.09),rz,q,q*1.1))
out.write(inst('chicken','_blob_chicken',120,R,0.0,(0.16,0.11,0.075),rz,2*q,q*1.1))
out.write(inst('cheese','_blob_cheese',110,R,0.0,(0.17,0.14,0.07),rz,3*q,q*1.1))
out.write('# Encima, repartido por toda la superficie\n')
out.write(inst('ribs','_rib',30,0.75,0.14,(1.2,1.2,1.2),tilt))
out.write(inst('pork','_pork',40,1.2,0.06,(1,1,1),tilt))
out.write(inst('platano','_platano',14,1.15,0.07,(0.13,0.09,0.035),lambda:(random.random()*20,0,random.random()*180)))
def ring_pt(rmin, rmax):
    a=random.random()*2*math.pi; r=math.sqrt(rmin**2+(rmax**2-rmin**2)*random.random()); return r*math.cos(a), r*math.sin(a), r
_pt=pt
pt=lambda rmax,a0=0,w=2*math.pi: ring_pt(0.6, rmax)
out.write(inst('corn','_corn',240,R,0.07,(0.04,0.036,0.032),rz,jitter=0.03))
pt=_pt
out.write(inst('shred','_shred',70,1.25,0.09,(0.8,1.6,1.4),rz))
eggs=[(1.0*math.cos(2*math.pi*i/7+0.3),1.0*math.sin(2*math.pi*i/7+0.3),hz(1.0)+0.08) for i in range(7)]
out.write(f'eggs = inst(_egg, at=[{", ".join(map(tri,eggs))}], scale=[{", ".join(["(0.130, 0.100, 0.100)"]*7)}], rot=[{", ".join(tri((0,0,i*50)) for i in range(7))}], name="eggs")\n')
out.write('# Salsa BBQ en zigzag sobre la montaña\n')
for j,o in enumerate([-0.42,0.0,0.42]):
    pts=[]
    for k in range(51):
        x=-1.05+k*0.042; y=o+0.16*math.sin(k*0.42)
        pts.append((x,y,hz(math.hypot(x,y))+(0.24 if math.hypot(x,y)<0.75 else 0.15)))
    out.write(f'bbq{j+1} = tube([{", ".join(map(tri,pts))}], r=0.026) | mat("bbq", color=(0.20, 0.07, 0.03), roughness=0.15)\n')
out.close()
