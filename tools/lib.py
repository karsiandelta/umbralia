# Piezas para modelar las criaturas de Umbralia. Cada modelo crea una escena S que rt.cpp renderiza.
import math, random
from math import sin, cos, pi, sqrt

def add(*v): return tuple(map(sum, zip(*v)))
def sub(a, b): return tuple(x - y for x, y in zip(a, b))
def mul(a, s): return tuple(x * s for x in a)
def dot(a, b): return sum(x * y for x, y in zip(a, b))
def ln(a): return sqrt(dot(a, a))
def nz(a): l = ln(a) or 1; return mul(a, 1 / l)
def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def lerp(a, b, t): return tuple(x + (y - x) * t for x, y in zip(a, b))
def X(s, p): return (p[0]*s, p[1], p[2])
def bez(a, b, c, t): return lerp(lerp(a, b, t), lerp(b, c, t), t)
def arc(a, b, c, n): return [bez(a, b, c, i/n) for i in range(n+1)]

class S:
    def __init__(s, yaw=0.0, seed=1):
        s.L = []; s.M = {}; s.yaw = yaw; s.rnd = random.Random(seed); s.sc = 1.0; s.off = (0, 0, 0)
    # --- base ---
    def rot(s, p):
        c, n = cos(s.yaw), sin(s.yaw); x, y, z = p; return (x*c + z*n, y, -x*n + z*c)
    def P(s, p): return s.rot(add(mul(p, s.sc), s.off))
    def line(s, *a):
        s.L.append(' '.join(v if isinstance(v, str) else str(round(float(v), 4)) for v in a))
    def mat(s, name, c, c2=None, spec=.05, gloss=12, emis=0, tex=0, scale=10, bump=0.0, flow=(0, -1, 0)):
        s.M[name] = len(s.M); s.line('mat', *c, *(c2 or c), spec, gloss, emis, tex, scale, bump, *s.rot(flow))
    def group(s, scenery=False, fur=0, freq=30, flow=(0, -1, 0)):
        s.line('group', 1 if scenery else 0, fur*s.sc, freq/s.sc, *s.rot(flow))
    def cone(s, m, a, b, r1, r2, k=.04): s.line('0', s.M[m], k*s.sc, *s.P(a), *s.P(b), r1*s.sc, r2*s.sc)
    def ball(s, m, a, r, k=.04): s.cone(m, a, a, r, r, k)
    def ell(s, m, c, r, yaw=0, pitch=0, roll=0, k=.05): s.line('1', s.M[m], k*s.sc, *s.P(c), *mul(r, s.sc), yaw + s.yaw, pitch, roll)
    def oell(s, m, c, r, u, n=(0, 0, 1), k=.02): s.line('4', s.M[m], k*s.sc, *s.P(c), *mul(r, s.sc), *s.rot(nz(u)), *s.rot(nz(n)))
    def tri(s, m, a, b, c, th, k=.02): s.line('2', s.M[m], k*s.sc, *s.P(a), *s.P(b), *s.P(c), th*s.sc)
    def box(s, m, c, h, rad=.02, yaw=0, pitch=0, roll=0, k=.01): s.line('3', s.M[m], k*s.sc, *s.P(c), *mul(h, s.sc), rad*s.sc, yaw + s.yaw, pitch, roll)
    def chain(s, m, pts, rs, k=.05, n=6):
        if not isinstance(rs, (list, tuple)): rs = [rs]*len(pts)
        P = [pts[0]] + list(pts) + [pts[-1]]; out = []
        for i in range(1, len(P) - 2):
            for j in range(n):
                t = j/n; t2 = t*t; t3 = t2*t
                q = tuple(.5*(2*P[i][d] + (-P[i-1][d]+P[i+1][d])*t + (2*P[i-1][d]-5*P[i][d]+4*P[i+1][d]-P[i+2][d])*t2 + (-P[i-1][d]+3*P[i][d]-3*P[i+1][d]+P[i+2][d])*t3) for d in range(3))
                out.append((q, max(.001, rs[i-1] + (rs[i]-rs[i-1])*t)))
        out.append((pts[-1], rs[-1]))
        for (a, r1), (b, r2) in zip(out, out[1:]): s.cone(m, a, b, r1, r2, k)
        return out
    def sym(s, f):
        for d in (1, -1): f(d, lambda p, d=d: X(d, p))
    # --- luz, cámara y fondo ---
    def look(s, bg, sky, amb, sun=(-.55, .6, .55), sunc=(1.6, 1.4, 1.2), rim=(.7, .4, -.6), rimc=(.6, .7, 1.0), fog=None, A=(.02, .02, .03), B=(.2, .2, .25), seed=1):
        s.line('sun', *sun, *sunc); s.line('rim', *rim, *rimc)
        s.line('sky', *sky[0], *sky[1], *amb)
        s.line('fog', *(fog[0] if fog else sky[1]), fog[1] if fog else .06)
        s.line('bg', bg, *A, *B, seed)
    def cam(s, h, lift=0.0, fov=26, fill=.67, aper=80, dx=0.0):
        F = h/fill; d = F/2/math.tan(math.radians(fov/2)); cy = h + .11*F - F/2
        s.line('cam', dx, cy + lift*d, d, dx, cy, 0, fov); s.line('dof', d - .15, aper); s.dist = d
    def portrait(s, p, h, fov=24):
        """Plano de medio cuerpo: centra p y abarca h unidades de alto."""
        q = s.P(p); h *= s.sc; d = h/2/math.tan(math.radians(fov/2))
        s.L = [l for l in s.L if l.split()[0] not in ('cam', 'dof')]
        s.line('cam', 0, q[1] + d*.04, q[2] + d, q[0], q[1], q[2], fov); s.line('dof', d - .1, 55)
    def glow(s, p, c, r, disc=0): s.line('glow', *s.P(p), *c, r*s.sc, disc)
    def motes(s, c, n=45, r=(.004, .012), box=((-1.6, 1.6), (0, 2.8), (-1.5, .8))):
        for i in range(n):
            p = tuple(s.rnd.uniform(*b) for b in box); s.line('glow', *p, *c, s.rnd.uniform(*r), 0)
    # --- escenario ---
    def ground(s, c1, c2, kind='rock', y=0.0, spec=.04):
        tex, sc, bump = {'rock': (4, 5, .07), 'soil': (4, 7, .05), 'moss': (1, 26, .02), 'sand': (4, 3, .03), 'snow': (4, 4, .025), 'water': (4, 3, .05), 'wood': (5, 6, .02), 'stone': (2, 2.2, .02)}[kind]
        s.mat('_g', c1, c2, spec=(.9 if kind == 'water' else spec), gloss=(90 if kind == 'water' else 14), tex=tex, scale=sc, bump=bump, flow=(1, .1, 0))
        o, sc_, yaw = s.off, s.sc, s.yaw; s.off, s.sc, s.yaw = (0, 0, 0), 1, 0
        s.group(True); s.box('_g', (0, y - .55, -1.2), (9, .5, 5), .05)
        s.off, s.sc, s.yaw = o, sc_, yaw
    def pebbles(s, m='_g', n=50, x=2.0, z=(-1.6, 1.0), size=(.03, .12), y=0.0, hole=0.0):
        s.group(True)
        for i in range(n):
            px, pz = s.rnd.uniform(-x, x), s.rnd.uniform(*z)
            if abs(px) < hole and abs(pz) < hole: continue
            r = s.rnd.uniform(*size)
            s.ell(m, (px, y - r*.2, pz), (r*s.rnd.uniform(.9, 1.6), r*.6, r*s.rnd.uniform(.8, 1.3)), s.rnd.random()*6, s.rnd.random()*.4, k=.02)
    def grass(s, c1=(.03, .08, .02), c2=(.12, .2, .05), n=130, x=1.8, z=(-1.5, .9), h=(.08, .24), y=0.0, hole=.45):
        s.mat('_gr', c1, c2, tex=4, scale=9)
        for gx in range(4):
            s.group(True)
            x0 = -x + gx*x/2
            for i in range(n//10):
                px, pz = s.rnd.uniform(x0, x0 + x/2), s.rnd.uniform(*z)
                if abs(px) < hole and -hole < pz < hole: continue
                H = s.rnd.uniform(*h)*.8
                for j in range(5):
                    lean = s.rnd.uniform(-.7, .7)*H; bz = s.rnd.uniform(-.5, .5)*H
                    mid = (px + lean*.35, y + H*.75, pz + bz*.35)
                    s.cone('_gr', (px, y - .02, pz), mid, .009, .006, k=0); s.cone('_gr', mid, (px + lean, y + H*s.rnd.uniform(.75, 1.1), pz + bz), .006, .001, k=0)
    def trunk(s, m, x, z, h, r, branches=3):
        s.group(True)
        s.chain(m, [(x, -.15, z), (x + .05, h*.5, z), (x - .04, h, z)], [r*1.4, r, r*.6], k=.06)
        for j in range(branches):
            y = h*(.35 + .2*j); d = s.rnd.choice([-1, 1])
            s.chain(m, [(x, y, z), (x + d*.3, y + .2, z), (x + d*.48, y + .5, z)], [r*.45, r*.22, .006], k=.02, n=4)
    def mushroom(s, cap, stem, p, h, r, k=.02):
        s.chain(stem, [p, add(p, (.02, h*.6, 0)), add(p, (0, h, 0))], [r*.34, r*.24, r*.22], k=k, n=3)
        s.ell(cap, add(p, (0, h, 0)), (r, r*.5, r), k=.01)
    # --- anatomía ---
    def eye(s, p, r, look=(0, 0, 1), iris='iris', lid=None, slit=False, side=0):
        d = nz(look); u = nz(cross(d, (0, 1, 0))); v = cross(u, d)
        s.ball('pupil', p, r*1.0, k=.002)
        s.oell(iris, add(p, mul(d, r*.62)), (r*.82, r*.82, r*.5), v, d, k=.001)
        s.oell('pupil', add(p, mul(d, r*1.03)), (r*(.16 if slit else .36), r*(.66 if slit else .36), r*.16), v, d, k=.001)
        s.ball('glint', add(p, mul(d, r*1.12), mul(v, r*.3), mul(u, -r*.25)), r*.11, k=0)
        if lid:
            s.chain(lid, [add(p, mul(u, -r*1.25), mul(d, r*.3)), add(p, mul(v, r*1.0), mul(d, r*.85)), add(p, mul(u, r*1.25), mul(d, r*.3))], [r*.25, r*.42, r*.25], k=r*.5, n=5)
            s.chain(lid, [add(p, mul(u, -r*1.2), mul(d, r*.3)), add(p, mul(v, -r*.98), mul(d, r*.7)), add(p, mul(u, r*1.2), mul(d, r*.3))], [r*.18, r*.26, r*.18], k=r*.4, n=5)
    def humaneye(s, p, r, look, iris='iris'):
        d = nz(look); u = nz(cross(d, (0, 1, 0))); v = cross(u, d)
        s.ball('sclera', p, r, k=.001)
        s.oell(iris, add(p, mul(d, r*.82)), (r*.55, r*.55, r*.24), v, d, k=.001)
        s.oell('pupil', add(p, mul(d, r*1.03)), (r*.24, r*.24, r*.08), v, d, k=.001)
        s.ball('glint', add(p, mul(d, r*1.13), mul(v, r*.2), mul(u, -r*.2)), r*.085, k=0)
    def eyemats(s, iris=(.3, .16, .04), glow=0.0):
        s.mat('pupil', (.004, .003, .003), spec=1.6, gloss=200)
        s.mat('iris', iris, spec=1.4, gloss=200, emis=glow)
        s.mat('glint', (1, .97, .92), emis=1.6)
    def claw(s, m, a, d, L, r):
        d = nz(d); p1 = add(a, mul(d, L*.55)); p2 = add(a, mul(d, L*.8), (0, -L*.45, 0))
        s.chain(m, [a, p1, p2], [r, r*.6, .001], k=.004, n=3)
    def hand(s, m, wrist, fwd, r, spread=.5, curl=.3, nail=None, L=3.2):
        f = nz(fwd); u = nz(cross(f, (0, 1, 0)) if abs(f[1]) < .95 else (1, 0, 0))
        palm = add(wrist, mul(f, r*1.3)); s.chain(m, [wrist, palm], [r, r*1.15], k=r*.6, n=2)
        for i in (-1.5, -.5, .5, 1.5):
            a = add(palm, mul(u, i*r*.55)); b = add(a, mul(f, r*L*.55), mul(u, i*r*spread*.5)); c = add(b, mul(f, r*L*.4), (0, -r*L*curl, 0), mul(u, i*r*spread*.3))
            s.chain(m, [a, b, c], [r*.4, r*.31, r*.2], k=r*.25, n=3)
            if nail: s.claw(nail, c, f, r*1.4, r*.18)
        t = add(wrist, mul(u, r*1.1), mul(f, r*.6)); s.chain(m, [wrist, t, add(t, mul(f, r*L*.45), mul(u, r*.6))], [r*.55, r*.38, r*.24], k=r*.3, n=3)
    def head(s, c, r, skin, lip=None, nose=1.0, chin=1.0, brow=1.0, ears=1.0, earpoint=0.0, iris='iris', female=False, age=0.0, browm='browm'):
        """Cabeza humana que mira a +z. r = medio ancho del cráneo."""
        P = lambda x, y, z: add(c, (x*r, y*r, z*r))
        s.ell(skin, P(0, .14, -.1), (r*.98, r*1.08, r*1.06), k=r*.25)
        s.ell(skin, P(0, -.12, .1), (r*.8, r*1.02, r*.8), k=r*.22)
        jw = .34 if female else .48
        for d in (-1, 1):
            s.chain(skin, [P(d*.68, -.3, .1), P(d*jw, -.76, .42), P(d*.08, -.93*chin, .6)], [r*.17, r*.13, r*.12], k=r*.26, n=5)
            s.ball(skin, P(d*.46, -.2, .66), r*.16, k=r*.3)
        s.ball(skin, P(0, -.89*chin, .63), r*(.13 if female else .18), k=r*.2)
        s.ell(skin, P(0, -.6, .55), (r*.44, r*.38, r*.36), k=r*.34)
        for d in (-1, 1):
            s.oell('sclera', P(d*.34, -.01, .895), (r*.165, r*.078, r*.07), (1, d*.1, -d*.28), (d*.28, 0, 1), k=r*.004)
            s.oell(iris, P(d*.325, -.008, .955), (r*.072, r*.072, r*.03), (1, 0, 0), (0, 0, 1), k=r*.004)
            s.oell('pupil', P(d*.325, -.008, .98), (r*.033, r*.033, r*.012), (1, 0, 0), (0, 0, 1), k=r*.002)
            s.ball('glint', P(d*.325 - .028, .022, .995), r*.013, k=0)
            # párpados y pestañas
            s.chain(skin, [P(d*.15, .035, .93), P(d*.33, .13, .965), P(d*.52, .07, .88)], [r*.035, r*.052, r*.03], k=r*.035, n=6)
            s.chain('lash', [P(d*.17, .0, .955), P(d*.25, .06, .992), P(d*.37, .068, .997), P(d*.46, .043, .965), P(d*.535, .035, .905)], [r*.007, r*.015, r*.018, r*.017, r*.003], k=r*.008, n=5)
            s.chain(skin, [P(d*.16, -.045, .93), P(d*.33, -.098, .955), P(d*.5, -.035, .89)], [r*.016, r*.026, r*.012], k=r*.03, n=6)
            # cejas
            bh = .27 if female else .22
            s.chain(browm, [P(d*.13, bh - .03, .965), P(d*.31, bh + .035, .958), P(d*.47, bh + .03, .908), P(d*.6, bh - .05, .815)], [r*.02*brow, r*.024*brow, r*.018*brow, r*.003], k=r*.012, n=5)
            if ears:
                s.ell(skin, P(d*.98, -.1, -.08), (r*.09, r*.25*ears, r*.15), 0, 0, 0, k=r*.08)
                if earpoint:
                    s.chain(skin, [P(d*.96, -.07, -.08), P(d*(1.25 + earpoint*.35), .15 + earpoint*.2, -.3), P(d*(1.42 + earpoint), .52 + earpoint*.4, -.55)], [r*.17, r*.1, .004], k=r*.1, n=5)
        s.chain(skin, [P(0, .12, .92), P(0, -.16, .97), P(0, -.34, 1.02 + .08*nose)], [r*.045, r*.052, r*.07*nose], k=r*.11, n=5)
        for d in (-1, 1):
            s.ball(skin, P(d*.085*nose, -.385, .955 + .04*nose), r*.052*nose, k=r*.05)
            s.ball('socket', P(d*.052*nose, -.425, .975 + .04*nose), r*.018, k=r*.008)
        lm = lip or skin
        s.chain(lm, [P(-.225, -.62, .865), P(-.1, -.588, .935), P(-.038, -.575, .955), P(0, -.59, .952), P(.038, -.575, .955), P(.1, -.588, .935), P(.225, -.62, .865)], [r*.008, r*.028, r*.033, r*.028, r*.033, r*.028, r*.008], k=r*.028, n=4)
        s.chain(lm, [P(-.19, -.635, .875), P(-.08, -.675, .928), P(0, -.682, .935), P(.08, -.675, .928), P(.19, -.635, .875)], [r*.008, r*.038, r*.045, r*.038, r*.008], k=r*.028, n=4)
        s.chain('mouthline', [P(-.21, -.622, .875), P(-.1, -.628, .955), P(0, -.632, .972), P(.1, -.628, .955), P(.21, -.622, .875)], [r*.004, r*.009, r*.01, r*.009, r*.004], k=r*.006, n=4)
        if age:
            for d in (-1, 1):
                s.chain(skin, [P(d*.17, -.38, .95), P(d*.33, -.56, .9), P(d*.36, -.77, .76)], [r*.04*age, r*.032*age, r*.012], k=r*.05, n=4)
                s.chain(skin, [P(d*.16, -.17, .94), P(d*.33, -.2, .93), P(d*.5, -.13, .87)], [r*.012, r*.022*age, r*.012], k=r*.03, n=4)
    def skinmats(s, skin=(.42, .24, .17), skin2=None, lip=(.3, .09, .08)):
        s.mat('skin', skin, skin2 or mul(skin, .8), spec=.18, gloss=18, tex=5, scale=14, bump=.004)
        s.mat('lip', lip, mul(lip, .7), spec=.25, gloss=30)
        s.mat('socket', mul(skin, .22), spec=0, tex=5)
        s.mat('sclera', (.42, .37, .34), spec=.7, gloss=140)
        s.mat('lash', (.014, .007, .006), spec=.1)
        s.mat('browm', mul(skin, .16), spec=.05)
        s.mat('mouthline', mul(lip, .3), spec=.05)
    def locks(s, m, root, n, spread, fall, r=.018, wave=.05, fwd=0.0, seed=3, blend=.7):
        rnd = random.Random(seed)
        for i in range(n):
            t = i/max(1, n-1)
            a = add(root(t), (rnd.uniform(-.02, .02), rnd.uniform(-.02, .02), rnd.uniform(-.02, .02)))
            out = nz(sub(a, root(.5))) if ln(sub(a, root(.5))) > .01 else (0, 0, 1)
            L = fall*rnd.uniform(.75, 1.1)
            b = add(a, mul(out, spread*.55), (rnd.uniform(-wave, wave), -L*.3, rnd.uniform(-wave, wave) + fwd*.3))
            c = add(a, mul(out, spread*.7), (rnd.uniform(-wave, wave), -L*.68, rnd.uniform(-wave, wave) + fwd*.7))
            d = add(a, mul(out, spread), (rnd.uniform(-wave, wave)*1.6, -L, rnd.uniform(-wave, wave) + fwd))
            s.chain(m, [a, b, c, d], [r, r*1.05, r*.75, .002], k=r*blend, n=6)
    # --- plumas, alas y pelo ---
    def feather(s, m, a, b, w, n=(0, 0, 1), th=.012):
        d = sub(b, a); L = ln(d)
        if L < .001: return
        s.oell(m, lerp(a, b, .52), (w, L*.56, th), d, n, k=.006)
        s.cone('quill', add(a, mul(nz(n), th*.8)), add(lerp(a, b, .86), mul(nz(n), th*.8)), th*.5, .0015, k=.004)
    def birdwing(s, m, m2, sh, elbow, wrist, tip, side=1, n=(0, 0, 1), prim=9, sec=10, L=.6, m3=None):
        """Ala de ave: hueso, cobertoras, secundarias y primarias abiertas en abanico."""
        s.chain(m, [sh, elbow, wrist, tip], [.1, .07, .045, .015], k=.04, n=4)
        down = (0, -1, 0); out = nz(sub(tip, sh))
        for i in range(sec):
            t = i/(sec-1); a = lerp(sh, elbow, t*2) if t < .5 else lerp(elbow, wrist, t*2-1)
            d = nz(add(down, mul(out, .15 + .35*t)))
            s.feather(m2, a, add(a, mul(d, L*(.72 + .18*t))), .065, n)
            s.feather(m3 or m, add(a, mul(nz(n), .035)), add(a, mul(d, L*.38), mul(nz(n), .03)), .055, n)
        for i in range(prim):
            t = i/(prim-1); a = lerp(wrist, tip, t*.9)
            d = nz(add(mul(down, 1 - t), mul(out, .2 + t*1.2), (0, .12*t, 0)))
            s.feather(m2, add(a, mul(nz(n), -.012*(i % 2))), add(a, mul(d, L*(.95 + .5*sin(t*pi*.75)))), .055, n)
            if i % 2 == 0: s.feather(m, add(a, mul(nz(n), .03)), add(a, mul(d, L*.45), mul(nz(n), .025)), .05, n)
    def batwing(s, bone, memb, sh, elbow, wrist, tips, inner, sag=.09, scallop=.2, br=(.1, .065, .045), thumb=None):
        """Ala de membrana: dedos curvos y paños abombados con el borde festoneado."""
        s.chain(bone, [sh, elbow, wrist], list(br), k=.04, n=5)
        nrm = nz(cross(sub(tips[0], wrist), sub(tips[-1], wrist)))
        if nrm[2] < 0: nrm = mul(nrm, -1)
        fingers = []
        for t in tips:
            mid = add(lerp(wrist, t, .5), mul(nrm, sag*.7), (0, .06, 0))
            f = arc(wrist, mid, t, 6); fingers.append(f)
            s.chain(bone, f[::2], [br[2]*.8, br[2]*.55, br[2]*.34, .006], k=.012, n=4)
        def sheet(fa, fb, root):
            NU, NV = 5, 6; G = []
            for j in range(NV+1):
                t = j/NV; A = fa(t); B = fb(t); row = []
                for i in range(NU+1):
                    u = i/NU; p = lerp(A, B, u)
                    p = lerp(p, root, scallop*sin(pi*u)*t*t)
                    bill = sag*sin(pi*u)*sin(pi*min(1, t*.9))
                    row.append(add(p, mul(nrm, -bill)))
                G.append(row)
            for j in range(NV):
                for i in range(NU):
                    a, b, c, d = G[j][i], G[j][i+1], G[j+1][i+1], G[j+1][i]
                    if j: s.tri(memb, a, b, c, .006, k=.004)
                    else: pass
                    s.tri(memb, a, c, d, .006, k=.004)
        F = lambda f: (lambda t: f[min(5, int(t*6))] if t >= 1 else lerp(f[int(t*6)], f[int(t*6)+1], t*6 - int(t*6)) ) 
        def path(f): return lambda t: f[6] if t >= 1 else lerp(f[int(t*6)], f[int(t*6)+1], t*6 - int(t*6))
        for a, b in zip(fingers, fingers[1:]): sheet(path(a), path(b), wrist)
        last = path(fingers[-1])
        sheet(last, lambda t: bez(elbow, lerp(elbow, inner, .6), inner, t) if True else inner, lerp(wrist, elbow, .7))
        s.tri(memb, wrist, elbow, fingers[-1][3], .006); s.tri(memb, sh, elbow, inner, .006); s.tri(memb, wrist, elbow, sh, .006)
        if thumb: s.claw(thumb, wrist, (0, 1, .3), .22, .03)
    def tufts(s, m, path, num, L, rad, out=1.3, droop=.2, seed=8):
        rnd = random.Random(seed)
        for (a, ra), (b, rb) in zip(path, path[1:]):
            d = nz(sub(b, a))
            u = nz(cross(d, (0, 1, 0)) if abs(d[1]) < .95 else (1, 0, 0)); v = cross(d, u)
            for i in range(num):
                t = (i + rnd.random())/num; c = lerp(a, b, t); r = ra + (rb - ra)*t; th = rnd.uniform(0, 2*pi)
                n = add(mul(u, cos(th)), mul(v, sin(th)))
                p0 = add(c, mul(n, r*.8)); p1 = add(c, mul(n, r*out), mul(d, L), (0, -L*droop, 0))
                s.cone(m, p0, p1, rad, .0015, k=rad*.7)
