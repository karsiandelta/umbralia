from lib import *

# 14 · Fénix de Azafrán: ave de fuego con las alas abiertas, renaciendo de las brasas.
def fenix():
    s = S(.12, 41)
    s.look(12, ((.012, .004, .016), (.085, .018, .03)), (.11, .07, .09), sun=(-.45, .55, .7), sunc=(1.35, 1.1, .95), rim=(.6, -.5, -.35), rimc=(1.8, .7, .12), A=(.5, .1, .02), B=(.18, .02, .09), seed=12)
    s.cam(2.75, aper=70, fill=.8)
    s.off = (0, .05, 0)
    s.mat('red', (.35, .025, .005), (.6, .1, .005), tex=3, scale=15, bump=.012)
    s.mat('orange', (.75, .2, .006), (.95, .4, .02), tex=3, scale=15, bump=.01)
    s.mat('gold', (1.0, .58, .06), (.8, .3, .01), emis=.75, tex=4, scale=12)
    s.mat('fire', (1.0, .45, .02), (1.0, .8, .2), emis=1.8, tex=4, scale=9)
    s.mat('quill', (1.0, .7, .15), emis=.8)
    s.mat('beak', (.75, .45, .08), spec=1.2, gloss=60, tex=4, scale=20, bump=.004)
    s.mat('ash', (.03, .022, .022), (.12, .1, .095), tex=4, scale=9, bump=.06)
    s.mat('ember', (1.0, .25, .01), (1, .6, .06), emis=2.4, tex=4, scale=14)
    s.eyemats((1.0, .75, .15), 1.2)
    s.group(True)
    s.ell('ash', (0, -.22, -.1), (1.0, .36, .65), k=.1)
    for i in range(46):
        x, z = s.rnd.gauss(0, .48), s.rnd.gauss(0, .3)
        s.ell('ash', (x, .08 - x*x*.14, z), (s.rnd.uniform(.05, .14), s.rnd.uniform(.02, .06), s.rnd.uniform(.04, .1)), s.rnd.random()*6, s.rnd.random() - .5, k=.02)
    for i in range(34):
        s.ball('ember', (s.rnd.gauss(0, .42), s.rnd.uniform(.04, .14), s.rnd.gauss(.15, .3)), s.rnd.uniform(.012, .034), k=.01)
    # cola: tres cintas largas
    for i, (dx, l) in enumerate(((-.55, 1.0), (.5, 1.05), (.02, 1.2), (-.24, .9), (.27, .92))):
        s.group(fur=.022, freq=22, flow=(dx*.4, -1, 0))
        pts = [(dx*.12, 1.12, -.12), (dx*.45, .72, -.2), (dx*1.05, .42, -.14), (dx*1.5, .42 + .1*(i % 2), .1), (dx*1.65, .66 + .1*(i % 2), .2)]
        s.chain('red' if i > 2 else 'orange', pts, [.075, .07, .048, .03, .012], k=.03, n=6)
        e = pts[-1]
        s.oell('fire', e, (.075, .13, .02), (dx*.2 + .01, 1, .3), (0, 0, 1), k=.02)
    s.group(fur=.018, freq=34)
    s.ell('orange', (0, 1.42, -.02), (.23, .37, .22), 0, .3, 0, k=.1)
    s.ell('gold', (0, 1.44, .13), (.14, .25, .09), 0, .25, 0, k=.09)
    s.chain('orange', [(0, 1.62, .03), (0, 1.86, .12), (0, 2.04, .12), (0, 2.13, .18)], [.155, .08, .065, .08], k=.07)
    for r_, (y, z) in enumerate(((1.68, .1), (1.52, .14))):
        for i in range(8):
            a = -1.1 + i*2.2/7
            p = (sin(a)*(.1 + .06*r_), y, z + cos(a)*.1)
            s.feather('gold' if r_ == 0 else 'orange', p, add(p, (sin(a)*.1, -.24, .03)), .035, (sin(a), .2, cos(a)))
    s.group()
    H = (0, 2.17, .2)
    s.ell('red', H, (.098, .09, .12), k=.02)
    s.chain('beak', [add(H, (0, .0, .09)), add(H, (0, -.015, .2)), add(H, (0, -.075, .245)), add(H, (0, -.12, .23))], [.045, .03, .019, .002], k=.012)
    s.chain('beak', [add(H, (0, -.045, .09)), add(H, (0, -.07, .17))], [.022, .006], k=.008)
    for d in (-1, 1):
        s.eye(add(H, (d*.07, .02, .075)), .026, (d*.65, 0, .7))
        s.chain('gold', [add(H, (d*.03, .06, .09)), add(H, (d*.1, .06, 0)), add(H, (d*.15, .1, -.14))], [.018, .024, .002], k=.01)
    for i in range(5):
        a = (i - 2)*.26
        s.chain('fire', [add(H, (a*.1, .07, -.02)), add(H, (a*.45, .27 - abs(a)*.08, -.08)), add(H, (a*.8, .42 - abs(a)*.2, -.2)), add(H, (a*1.15, .4 - abs(a)*.24, -.32))], [.022, .02, .012, .002], k=.008)
    for d in (-1, 1):
        s.group()
        sh = (d*.17, 1.62, -.06); el = (d*.6, 1.98, -.2); wr = (d*.98, 2.28, -.24); tp = (d*1.56, 2.6, -.34)
        s.birdwing('red', 'orange', sh, el, wr, tp, side=d, n=(0, 0, 1), prim=12, sec=11, L=.72, m3='red')
        s.group()
        for i in range(11):
            t = i/10
            a = lerp(wr, tp, t*.9) if i % 2 else lerp(el, wr, t)
            dv = nz((d*(.2 + t), -1 + .9*t, 0))
            p = add(a, mul(dv, .62 + .25*sin(t*pi)))
            s.cone('fire', p, add(p, mul(dv, .2), (0, .04, 0)), .022, .001, k=.01)
            s.feather('gold', add(a, (0, 0, .07)), add(a, mul(dv, .3), (0, 0, .07)), .032, (0, 0, 1))
    s.group()
    for d in (-1, 1):
        s.chain('beak', [(d*.09, 1.1, .05), (d*.12, .86, .14), (d*.13, .72, .22)], [.045, .025, .022], k=.01)
        for j in (-1, 0, 1): s.claw('beak', (d*.13, .72, .22), (j*.6, -.5, 1), .14, .018)
    s.glow((0, .15, .3), (.7, .16, .0), .6); s.glow((0, 1.45, .35), (.22, .07, .0), .42)
    s.motes((1.6, .6, .06), 120, (.004, .016))
    return s

# 15 · Basilisco de Vidrio: serpiente coronada de cristal verde, enroscada en una gruta.
def basilisco():
    s = S(-.42, 11)
    s.look(2, ((.002, .01, .012), (.008, .04, .038)), (.05, .1, .1), sun=(-.65, .6, .4), sunc=(1.0, 1.35, 1.15), rim=(.65, .35, -.65), rimc=(.35, 1.25, .95), fog=((.01, .07, .06), .08), A=(.015, .075, .068), B=(.06, .42, .3), seed=2)
    s.cam(2.15, aper=80, fill=.7)
    s.mat('glass', (.06, .3, .2), (.015, .13, .13), spec=1.4, gloss=70, tex=6, scale=14, bump=.012)
    s.mat('belly', (.34, .44, .24), (.14, .27, .17), spec=.9, gloss=60, tex=6, scale=9, bump=.012)
    s.mat('crest', (.12, .45, .32), (.04, .2, .19), spec=1.8, gloss=90, tex=6, scale=7, bump=.004)
    s.mat('bone', (.75, .7, .52), spec=.9, gloss=50, tex=4, scale=30)
    s.mat('mouth', (.05, .015, .02), spec=.2, tex=5)
    s.mat('tongue', (.42, .015, .04), spec=.6, gloss=40, tex=5)
    s.mat('rock', (.018, .03, .032), (.08, .11, .105), spec=.25, gloss=20, tex=4, scale=5, bump=.07)
    s.mat('gem', (.12, .55, .45), (.3, .8, .65), spec=1.6, gloss=100, emis=.5, tex=4, scale=8)
    s.eyemats((1.0, .62, .03), 1.0)
    s.ground((.018, .032, .034), (.075, .1, .095), 'rock')
    s.group(True)
    for i in range(55):
        x, z = s.rnd.uniform(-2.2, 2.2), s.rnd.uniform(-1.9, 1.1)
        if abs(x) < .9 and abs(z) < .8: continue
        s.ell('rock', (x, -.05, z), (s.rnd.uniform(.08, .3), s.rnd.uniform(.05, .18), s.rnd.uniform(.08, .3)), s.rnd.random()*6, s.rnd.random()*.4, k=.06)
    for x, z, h in [(-1.25, -.9, .95), (-1.05, -.7, .55), (1.2, -1.3, 1.35), (1.42, -1.05, .7), (1.0, .55, .32), (-1.3, .45, .26)]:
        s.cone('gem', (x, -.05, z), (x*1.09, h, z - .05), .11 if h > .5 else .06, .004, k=.01)
    s.group()
    coil = []
    for i in range(44):
        t = i/43; a = -2.2 + t*4.55*pi; R = .82 - .33*t
        coil.append((R*sin(a), .1 + .36*max(0, t - .18)*1.35, R*cos(a)*.78 - .05))
    rs = [.035 + .165*min(1, i/20) for i in range(44)]
    s.chain('glass', coil, rs, k=.025, n=3)
    neck = [coil[-1], (.2, .6, -.22), (-.14, .93, -.2), (-.08, 1.3, .02), (.08, 1.55, .14), (.03, 1.72, .3)]
    s.chain('glass', neck, [rs[-1], .2, .165, .135, .12, .11], k=.1, n=8)
    s.chain('belly', [(p[0], p[1] - .015, p[2] + d) for p, d in zip(neck[1:], [.1, .09, .075, .065, .05])], [.12, .11, .095, .085, .065], k=.05, n=8)
    H = (.02, 1.76, .33)
    s.group()
    s.ell('glass', H, (.15, .11, .16), k=.08)
    s.chain('glass', [add(H, (0, -.1, -.08)), add(H, (0, -.02, .02))], [.1, .1], k=.08)
    s.chain('glass', [add(H, (0, .012, .05)), add(H, (0, -.012, .22)), add(H, (0, -.035, .36))], [.115, .073, .045], k=.05)
    s.chain('belly', [add(H, (0, -.082, 0)), add(H, (0, -.135, .16)), add(H, (0, -.175, .3))], [.072, .046, .025], k=.02)
    s.ell('mouth', add(H, (0, -.088, .2)), (.052, .016, .12), 0, .22, 0, k=.008)
    for d in (-1, 1):
        s.chain('glass', [add(H, (d*.04, .075, .19)), add(H, (d*.12, .09, .07)), add(H, (d*.155, .07, -.06))], [.025, .045, .028], k=.03)
        s.eye(add(H, (d*.13, .03, .1)), .034, (d*.75, 0, .65), slit=True)
        s.ball('mouth', add(H, (d*.028, .0, .395)), .008, k=.003)
        s.chain('bone', [add(H, (d*.04, -.06, .3)), add(H, (d*.047, -.125, .33)), add(H, (d*.04, -.17, .31))], [.017, .011, .001], k=.004, n=4)
        for j, (L, sp) in enumerate(((.36, .14), (.27, .2), (.19, .24))):
            b = add(H, (d*(.07 + .025*j), .085 - .035*j, -.03 - .035*j))
            s.chain('crest', [b, add(H, (d*sp, .19 - .05*j + L*.35, -.11 - .04*j)), add(H, (d*(sp + .07), .16 - .09*j + L, -.24 - .05*j))], [.038, .022, .002], k=.012, n=5)
    s.group()
    s.chain('tongue', [add(H, (0, -.105, .2)), add(H, (0, -.14, .4)), add(H, (0, -.2, .52))], [.011, .008, .006], k=.004, n=5)
    for d in (-1, 1): s.chain('tongue', [add(H, (0, -.2, .52)), add(H, (.035*d, -.215, .6))], [.006, .001], k=.003, n=3)
    s.group()
    for i in range(1, len(neck) - 1):
        for j in range(3):
            p = lerp(neck[i], neck[i+1], j/3); r = .2 - .018*i
            s.cone('crest', (p[0], p[1], p[2] - r*.6), (p[0], p[1] + .1, p[2] - r - .14), .035, .002, k=.02)
    s.glow((-1.25, 1.0, -.85), (.05, .35, .26), .22); s.glow((1.2, 1.4, -1.25), (.05, .35, .26), .28)
    s.motes((.3, .9, .65), 45)
    return s

# 16 · Unicornio de Tormenta: caballo gris encabritado bajo los relámpagos.
def unicornio():
    s = S(.95, 43)
    s.look(9, ((.01, .012, .028), (.085, .095, .15)), (.09, .11, .17), sun=(-.35, .55, .75), sunc=(1.4, 1.45, 1.7), rim=(-.7, .5, -.5), rimc=(1.2, 1.35, 2.2), fog=((.07, .08, .13), .045), A=(.012, .012, .02), B=(.65, .72, 1.3), seed=3)
    s.cam(2.75, aper=70, fill=.77)
    s.mat('coat', (.38, .4, .46), (.2, .22, .28), spec=.3, gloss=20, tex=1, scale=60, bump=.005)
    s.mat('dapple', (.14, .15, .2), (.3, .32, .38), tex=1, scale=60, bump=.005)
    s.mat('muzzle', (.1, .085, .1), spec=.3, gloss=25, tex=5, scale=18, bump=.008)
    s.mat('hoof', (.035, .03, .032), spec=1.0, gloss=50, tex=4, scale=15, bump=.008)
    s.mat('mane', (.6, .66, .82), (.14, .17, .38), spec=.7, gloss=35, tex=1, scale=45, bump=.01)
    s.mat('horn', (.75, .72, .65), (.5, .48, .5), spec=1.6, gloss=70, tex=4, scale=25, bump=.006)
    s.mat('bolt', (.7, .8, 1.0), emis=2.4)
    s.mat('rock', (.028, .03, .04), (.1, .1, .13), spec=.45, gloss=40, tex=4, scale=5, bump=.08)
    s.eyemats((.35, .55, 1.0), .7)
    s.group(True)
    s.ell('rock', (-.1, -.3, -.2), (1.0, .46, .62), k=.1)
    for i in range(22):
        x, z = s.rnd.uniform(-1.4, 1.4), s.rnd.uniform(-.8, .7)
        s.cone('rock', (x, -.5, z), (x*1.1, s.rnd.uniform(-.15, .12), z*1.1), s.rnd.uniform(.12, .3), .02, k=.05)
    s.group(fur=.008, freq=55, flow=(0, -.5, -.8))
    s.ell('coat', (0, 1.2, -.3), (.27, .31, .38), 0, -.6, 0, k=.1)
    s.chain('coat', [(0, 1.18, -.3), (0, 1.38, -.04), (0, 1.55, .15)], [.27, .25, .27], k=.13)
    s.chain('coat', [(0, 1.52, .15), (0, 1.86, .36), (0, 2.14, .44), (0, 2.27, .5)], [.23, .15, .105, .1], k=.1)
    for d in (-1, 1):
        s.ell('coat', (d*.17, 1.14, -.4), (.16, .28, .24), 0, -.35, 0, k=.08)
        # patas traseras apoyadas
        dz = .0 if d > 0 else -.2
        s.chain('coat', [(d*.19, 1.05, -.42), (d*.22, .72, -.28 + dz), (d*.22, .42, -.56 + dz), (d*.23, .13, -.46 + dz)], [.14, .088, .05, .044], k=.04)
        s.ball('coat', (d*.22, .42, -.56 + dz), .062, k=.03)
        s.cone('hoof', (d*.23, .13, -.45 + dz), (d*.235, .03, -.42 + dz), .056, .085, k=.008)
        # patas delanteras encabritadas
        k_ = (d*.2, 1.33 + .14*(d > 0), .66 + .04*d); f = (d*.21, 1.0 + .16*(d > 0), .72 + .1*d)
        s.chain('coat', [(d*.19, 1.5, .24), k_, f], [.11, .058, .044], k=.04)
        s.ball('coat', k_, .07, k=.03)
        s.cone('hoof', f, add(f, (0, -.11, .03)), .05, .08, k=.008)
    s.group(fur=.004, freq=80, flow=(0, -.6, .8))
    H = (0, 2.3, .55)
    s.ell('coat', H, (.11, .125, .14), k=.04)
    s.chain('coat', [add(H, (0, .0, .02)), add(H, (0, -.13, .17)), add(H, (0, -.27, .28))], [.11, .072, .056], k=.04)
    s.chain('muzzle', [add(H, (0, -.27, .28)), add(H, (0, -.33, .32))], [.062, .052], k=.025)
    s.group()
    for d in (-1, 1):
        s.ball('hoof', add(H, (d*.04, -.31, .36)), .017, k=.006)
        s.chain('muzzle', [add(H, (d*.055, -.345, .28)), add(H, (0, -.355, .36))], [.009, .007], k=.004)
        s.eye(add(H, (d*.092, -.02, .08)), .028, (d*.9, 0, .45), lid='coat')
        a, b = add(H, (d*.065, .09, -.04)), add(H, (d*.11, .27, -.09))
        s.chain('coat', [a, lerp(a, b, .5), b], [.042, .032, .003], k=.02)
    base = add(H, (0, .09, .07)); tip = add(H, (0, .52, .32))
    s.cone('horn', base, tip, .034, .002, k=.006)
    for i in range(42):
        t = i/42; a = t*pi*11; p = lerp(base, tip, t); r = .034*(1 - t) + .004
        t2 = t + .016; a2 = t2*pi*11; p2 = lerp(base, tip, t2); r2 = .034*(1 - t2) + .004
        s.cone('horn', add(p, (cos(a)*r, 0, sin(a)*r)), add(p2, (cos(a2)*r2, 0, sin(a2)*r2)), .009*(1 - t) + .002, .009*(1 - t2) + .002, k=.004)
    s.group(fur=.022, freq=34, flow=(0, -.3, -1))
    s.locks('mane', lambda t: bez((0, 2.45, .5), (0, 2.3, .22), (0, 1.66, -.04), t), 34, .03, .52, r=.028, wave=.07, fwd=-.55, seed=4)
    s.chain('mane', [(0, 2.44, .58), (.07, 2.36, .7), (.13, 2.2, .7)], [.035, .03, .003], k=.02)
    s.group(fur=.03, freq=30, flow=(-.2, -.6, -1))
    for i in range(14):
        ox = s.rnd.uniform(-.1, .1); oy = s.rnd.uniform(-.12, .12)
        s.chain('mane', [(0, 1.36, -.66), (ox, 1.5 + oy, -.95), (ox*2.2, 1.12 + oy*2, -1.14), (ox*3, .56 + oy*3, -1.08)], [.05, .065, .045, .002], k=.03)
    s.group()
    for d in (-1, 1):
        pts = [(d*.55, 2.9, -.4), (d*.68, 2.42, -.2), (d*.52, 2.1, -.1), (d*.72, 1.66, .0), (d*.64, 1.4, .05)]
        for i, (a, b) in enumerate(zip(pts, pts[1:])):
            if d < 0 or i > 0: s.cone('bolt', a, b, .008*(1 - i*.18), .006*(1 - i*.2), k=0)
    s.glow((0, 2.82, .87), (.55, .65, 1.2), .1)
    for i in range(10):
        s.glow((s.rnd.uniform(-.3, .3), s.rnd.uniform(.0, .12), s.rnd.uniform(-.6, .3)), (.3, .4, .9), .05)
    s.motes((.6, .7, 1.1), 40)
    return s

# 17 · Kraken de Arena: cabeza colosal que emerge de las dunas entre tentáculos.
def kraken():
    s = S(.18, 47)
    s.look(8, ((.08, .12, .24), (.66, .36, .16)), (.13, .11, .11), sun=(-.75, .45, .4), sunc=(2.3, 1.6, .9), rim=(.6, .35, -.7), rimc=(1.3, .7, .35), fog=((.6, .34, .17), .05), A=(.22, .1, .045), B=(.6, .34, .17), seed=6)
    s.cam(2.35, aper=80, fill=.72)
    s.mat('skin', (.26, .1, .045), (.45, .24, .1), spec=.45, gloss=30, tex=2, scale=12, bump=.014)
    s.mat('under', (.62, .42, .24), (.45, .27, .15), spec=.35, gloss=30, tex=5, scale=14, bump=.012)
    s.mat('sucker', (.75, .52, .36), spec=.6, gloss=40, tex=4, scale=30, bump=.004)
    s.mat('spot', (.1, .028, .018), spec=.35, tex=5, scale=18, bump=.01)
    s.mat('sand', (.48, .27, .11), (.62, .4, .18), tex=4, scale=9, bump=.025)
    s.mat('bone', (.6, .5, .34), tex=4, scale=20, bump=.015)
    s.eyemats((.95, .6, .02), .7)
    s.ground((.45, .25, .1), (.62, .4, .18), 'sand')
    s.group(True)
    for i in range(20):
        a = i*pi/10
        s.ell('sand', (cos(a)*.72, .0, sin(a)*.52 - .15), (.26, s.rnd.uniform(.08, .17), .22), a, 0, 0, k=.14)
    s.group()
    s.ell('skin', (0, 1.62, -.38), (.55, .68, .55), 0, -.38, 0, k=.14)
    s.ell('skin', (0, .9, -.14), (.46, .5, .42), k=.22)
    for d in (-1, 1):
        s.ell('skin', (d*.3, 1.04, .14), (.21, .2, .2), k=.1)
        e = (d*.36, 1.06, .3)
        s.ball('pupil', e, .12, k=.001)
        dv = nz((d*.45, .0, 1))
        s.oell('iris', add(e, mul(dv, .07)), (.1, .082, .07), (0, 1, 0), dv, k=.001)
        s.oell('pupil', add(e, mul(dv, .14)), (.07, .018, .012), (0, 1, 0), dv, k=.001)
        s.ball('glint', add(e, mul(dv, .155), (-.02, .035, 0)), .014, k=0)
        s.chain('skin', [add(e, (-d*.14, .06, .06)), add(e, (0, .13, .1)), add(e, (d*.16, .07, .02))], [.05, .075, .045], k=.05)
        s.chain('spot', [add(e, (-d*.13, -.09, .07)), add(e, (0, -.125, .11)), add(e, (d*.13, -.09, .04))], [.022, .034, .022], k=.03)
    s.group()
    for i in range(70):
        a = s.rnd.uniform(-2.4, 2.4); h = s.rnd.uniform(-.35, .95)
        c = cos(h*.9)
        p = (sin(a)*.54*c, 1.62 + h*.64, -.38 + cos(a)*.54*c - h*.26)
        s.ball('spot', p, s.rnd.uniform(.012, .038), k=.03)
    def tentacle(pts, r0, side):
        s.group()
        path = s.chain('skin', pts, [r0*(1 - i/(len(pts) - 1)*.9) for i in range(len(pts))], k=.035, n=7)
        for i in range(2, len(path) - 1, 2):
            p, r = path[i]
            u = nz(sub(path[i+1][0], p)); n = nz(sub(side, mul(u, dot(side, u))))
            s.oell('sucker', add(p, mul(n, r*.93)), (r*.42, r*.2, r*.42), n, u, k=.006)
            s.ball('spot', add(p, mul(n, r*1.12)), r*.14, k=.002)
    tentacle([(-.35, .75, .0), (-.95, .5, .25), (-1.2, .9, .3), (-1.1, 1.5, .25), (-.85, 1.72, .3), (-.72, 1.55, .36)], .2, (1, .2, .7))
    tentacle([(.35, .75, .0), (.9, .35, .3), (1.25, .65, .25), (1.3, 1.2, .1), (1.02, 1.42, .2), (.92, 1.2, .28)], .2, (-1, .2, .7))
    tentacle([(-.25, .7, .2), (-.5, .14, .65), (-.95, .1, .85), (-1.25, .28, .75), (-1.2, .5, .72)], .17, (.2, 1, .3))
    tentacle([(.2, .7, .25), (.3, .2, .7), (.65, .08, .95), (.98, .1, .72), (.92, .36, .66)], .16, (-.2, 1, .4))
    tentacle([(.0, .72, .32), (-.04, .34, .66), (.14, .1, .98), (-.12, .07, 1.08), (-.3, .2, .98)], .13, (0, .5, 1))
    tentacle([(-.5, .6, -.5), (-1.3, .2, -.9), (-1.7, .9, -1.0), (-1.5, 1.35, -.95)], .16, (1, 0, .6))
    tentacle([(.5, .6, -.5), (1.35, .15, -1.1), (1.55, 1.0, -1.25), (1.2, 1.25, -1.2)], .15, (-1, 0, .6))
    s.group(True)
    s.chain('bone', [(1.2, .06, .9), (1.45, .08, .75)], [.04, .03], k=.02); s.ball('bone', (1.18, .08, .92), .06, k=.02); s.ball('bone', (1.47, .09, .73), .05, k=.02)
    for i in range(5):
        s.chain('bone', [(-1.35 + i*.14, -.02, .55 - i*.03), (-1.34 + i*.14, .24 - i*.02, .5), (-1.28 + i*.14, .3 - i*.025, .36)], [.022, .016, .004], k=.01)
    s.motes((.9, .55, .25), 60, (.004, .011), ((-1.7, 1.7), (0, 1.4), (-1.2, 1.2)))
    return s

# 18 · Dragón de las Siete Lunas: dragón antiguo de alas abiertas bajo siete lunas.
def dragon():
    s = S(-.45, 3)
    s.look(3, ((.003, .004, .014), (.05, .038, .09)), (.075, .075, .12), sun=(-.65, .45, .55), sunc=(1.55, 1.35, 1.35), rim=(.55, .5, -.65), rimc=(.55, .55, 1.35), fog=((.04, .03, .07), .045), A=(.012, .009, .025), B=(.06, .045, .1), seed=10)
    yaw, s.yaw = s.yaw, 0.0  # las lunas van de frente a la cámara
    for i, a in enumerate((-58, -39, -19, 1, 21, 40, 57)):
        r = math.radians(a)
        s.glow((sin(r)*1.75, 2.35 + cos(r)*1.5, -4.5), (1.0, .86, .62) if i == 3 else (.72, .68, .82), .2 if i == 3 else .12 + .012*(3 - abs(i - 3)), 1)
    s.yaw = yaw
    s.cam(2.78, aper=65, fill=.73)
    s.off = (0, .06, 0)
    s.mat('scale', (.035, .03, .055), (.12, .062, .11), spec=.7, gloss=30, tex=2, scale=18, bump=.018)
    s.mat('belly', (.3, .19, .11), (.15, .085, .06), spec=.35, gloss=25, tex=2, scale=11, bump=.014)
    s.mat('memb', (.16, .03, .06), (.045, .012, .03), spec=.3, gloss=20, tex=5, scale=9, bump=.018)
    s.mat('bone', (.075, .045, .07), (.05, .03, .055), spec=.4, gloss=30, tex=2, scale=24, bump=.012)
    s.mat('horn', (.32, .25, .17), (.1, .075, .055), spec=.7, gloss=35, tex=4, scale=22, bump=.012)
    s.mat('teeth', (.72, .66, .5), spec=.6, gloss=40)
    s.mat('mouth', (.14, .012, .022), spec=.4, gloss=30, tex=5)
    s.mat('rock', (.022, .022, .032), (.085, .072, .09), spec=.12, gloss=15, tex=4, scale=4.5, bump=.09)
    s.eyemats((1.0, .45, .015), 1.5)
    s.group(True)
    s.ell('rock', (0, -.42, -.1), (1.2, .64, .8), k=.15)
    for i in range(34):
        x, z = s.rnd.uniform(-1.4, 1.4), s.rnd.uniform(-.65, .65)
        y = s.rnd.uniform(-.75, -.3); h = s.rnd.uniform(.2, .58)
        s.cone('rock', (x, y, z), (x*1.14 + s.rnd.uniform(-.1, .1), min(y + h, -.0), z*1.14), s.rnd.uniform(.11, .24), .012, k=.04)
    s.group()
    s.chain('scale', [(0, .62, -.45), (0, .86, -.06), (0, 1.08, .22)], [.3, .4, .3], k=.14)
    s.chain('belly', [(0, .6, -.08), (0, .82, .22), (0, 1.1, .42)], [.2, .24, .16], k=.09)
    s.chain('scale', [(0, 1.08, .22), (0, 1.46, .4), (0, 1.84, .3), (0, 2.1, .28), (0, 2.22, .45)], [.27, .18, .135, .115, .115], k=.09, n=10)
    s.chain('belly', [(0, 1.12, .45), (0, 1.47, .54), (0, 1.82, .41), (0, 2.06, .38), (0, 2.13, .5)], [.14, .11, .08, .07, .06], k=.045, n=10)
    for p, r in [((0, 1.3, .2), .2), ((0, 1.5, .22), .17), ((0, 1.68, .19), .15), ((0, 1.85, .16), .135), ((0, 2.0, .15), .125), ((0, 2.14, .16), .12), ((0, 1.16, -.02), .3), ((0, 1.06, -.2), .3), ((0, .94, -.38), .28), ((0, .82, -.54), .25)]:
        s.cone('horn', (0, p[1], p[2] - r*.35), (0, p[1] + .13, p[2] - r*.35 - .24), .044, .002, k=.015)
    H = (0, 2.26, .52)
    s.group()
    s.ell('scale', H, (.15, .13, .17), k=.06)
    s.chain('scale', [add(H, (0, -.06, -.1)), H], [.11, .11], k=.08)
    s.chain('scale', [add(H, (0, .025, .07)), add(H, (0, .008, .27)), add(H, (0, -.008, .46))], [.115, .074, .062], k=.035)
    s.chain('scale', [add(H, (0, -.1, .0)), add(H, (0, -.215, .19)), add(H, (0, -.27, .37))], [.09, .055, .036], k=.02)
    s.ell('mouth', add(H, (0, -.105, .19)), (.062, .045, .2), 0, .36, 0, k=.012)
    s.chain('mouth', [add(H, (0, -.165, .12)), add(H, (0, -.215, .32))], [.032, .018], k=.008)
    for d in (-1, 1):
        s.chain('scale', [add(H, (d*.045, .09, .2)), add(H, (d*.115, .095, .06)), add(H, (d*.15, .09, -.08))], [.024, .048, .03], k=.025)
        s.eye(add(H, (d*.128, .035, .095)), .036, (d*.75, -.05, .65), slit=True)
        s.ell('scale', add(H, (d*.042, .042, .47)), (.033, .028, .04), k=.02); s.ball('mouth', add(H, (d*.052, .055, .505)), .01, k=.003)
    s.group()
    for d in (-1, 1):
        for j in range(7):
            z = .19 + j*.04; L = .075 if j in (5, 6) else .04
            s.cone('teeth', add(H, (d*(.062 - .003*j), -.048 - .003*j, z)), add(H, (d*(.064 - .003*j), -.048 - .003*j - L, z + .008)), .011, .001, k=.002)
            if j < 6: s.cone('teeth', add(H, (d*.042, -.19 - .012*j, z)), add(H, (d*.046, -.145 - .012*j, z + .006)), .009, .001, k=.002)
        s.chain('horn', [add(H, (d*.08, .09, -.05)), add(H, (d*.17, .24, -.24)), add(H, (d*.21, .3, -.48)), add(H, (d*.19, .42, -.62))], [.052, .035, .02, .002], k=.015)
        s.chain('horn', [add(H, (d*.12, .02, -.07)), add(H, (d*.23, .06, -.23)), add(H, (d*.3, .14, -.34))], [.035, .02, .002], k=.012)
        for j in range(3): s.cone('horn', add(H, (d*.07, -.13 - .02*j, .02 + j*.05)), add(H, (d*.14, -.2 - .03*j, -.06 + j*.04)), .022, .001, k=.01)
    s.group()
    for d in (-1, 1):
        s.chain('scale', [(d*.24, .98, .24), (d*.45, .64, .3), (d*.36, .32, .5)], [.17, .095, .062], k=.07)
        s.ell('scale', (d*.3, .6, -.35), (.2, .3, .3), 0, .5, 0, k=.1)
        s.chain('scale', [(d*.38, .46, -.22), (d*.55, .32, -.05), (d*.5, .22, .1)], [.13, .085, .062], k=.06)
        for bx, by, bz in ((.36, .3, .52), (.5, .21, .12)):
            for t in (-.085, 0, .085):
                s.chain('scale', [(d*bx, by, bz), (d*(bx + t), by - .07, bz + .14)], [.05, .032], k=.02, n=3)
                s.chain('horn', [(d*(bx + t), by - .07, bz + .14), (d*(bx + t*1.1), by - .1, bz + .22), (d*(bx + t*1.1), by - .2, bz + .23)], [.03, .017, .001], k=.004, n=4)
    s.chain('scale', [(0, .62, -.45), (.25, .36, -.8), (.78, .22, -.55), (1.02, .14, .02), (.8, .06, .55), (.35, .0, .82), (-.1, .06, .9)], [.3, .19, .13, .1, .075, .048, .022], k=.07, n=10)
    s.tri('horn', (-.1, .06, .9), (-.28, .2, .95), (-.34, .04, .92), .012, k=.02); s.tri('horn', (-.1, .06, .9), (-.34, .04, .92), (-.27, -.08, .86), .012, k=.02)
    for d in (-1, 1):
        s.group()
        s.batwing('bone', 'memb', (d*.2, 1.12, -.12), (d*.72, 1.84, -.55), (d*1.06, 2.36, -.55), [(d*1.74, 2.72, -.72), (d*1.9, 2.02, -.62), (d*1.72, 1.36, -.55), (d*1.2, .96, -.45)], (d*.3, .72, -.4), sag=.14, scallop=.3, br=(.12, .075, .05), thumb='horn')
    s.motes((.8, .5, 1.2), 55)
    return s

# 19 · Reina del Umbral: figura coronada y velada ante el portal que guarda.
def reina():
    s = S(.14, 53)
    s.look(6, ((.004, .003, .01), (.02, .014, .045)), (.065, .06, .1), sun=(-.55, .55, .65), sunc=(1.4, 1.2, 1.25), rim=(.5, .4, -.75), rimc=(.25, 1.5, 1.25), fog=((.02, .05, .06), .03), A=(.022, .017, .032), B=(.006, .016, .02), seed=9)
    s.cam(2.75, lift=-.02, aper=60, fill=.93)
    s.skinmats((.5, .34, .29), (.36, .22, .22), lip=(.26, .05, .065)); s.eyemats((.25, .95, .8), 1.0)
    s.mat('gown', (.028, .012, .075), (.085, .035, .17), spec=.55, gloss=30, tex=1, scale=16, bump=.016)
    s.mat('velvet', (.1, .004, .04), (.045, .002, .025), spec=.4, gloss=20, tex=1, scale=30, bump=.012)
    s.mat('gold', (.55, .36, .09), (.34, .2, .04), spec=1.8, gloss=55, tex=4, scale=35, bump=.005)
    s.mat('hair', (.012, .008, .012), (.04, .025, .04), spec=.22, gloss=30, tex=1, scale=90, bump=.02)
    s.mat('veil', (.06, .03, .12), (.02, .01, .05), spec=.4, tex=1, scale=40, bump=.01)
    s.mat('portal', (.15, .9, .72), (.55, 1.0, .9), emis=1.3, tex=4, scale=7)
    s.mat('stone', (.04, .036, .048), (.1, .085, .11), tex=4, scale=6, bump=.07)
    s.ground((.015, .012, .022), (.06, .045, .07), 'stone', spec=.5)
    s.group(True)
    for i in range(25):
        a = pi*i/24
        x, y = -cos(a)*1.12, 1.5 + sin(a)*1.12
        s.box('stone', (x, y, -.85), (.13, .085, .16), .03, roll=pi/2 - a, k=.012)
    for d in (-1, 1):
        for i in range(9):
            s.box('stone', (d*1.12, .08 + i*.17, -.85), (.14, .075, .16), .025, k=.012)
    s.group(True)
    pts = [(-.99, .0, -.95)] + [(-cos(pi*i/20)*.99, 1.5 + sin(pi*i/20)*.99, -.95) for i in range(21)] + [(.99, .0, -.95)]
    for a, b in zip(pts, pts[1:]): s.cone('portal', a, b, .022, .022, k=.01)
    for i in range(3): s.box('stone', (0, -.02 + i*.05, .1 - i*.22), (1.05 - i*.16, .03, .5 - i*.08), .02)
    s.off = (0, .1, 0)
    s.group(fur=.014, freq=12, flow=(0, 1, 0))
    s.chain('gown', [(0, 1.55, 0), (0, 1.28, .01), (0, 1.0, .0), (0, .5, -.02), (0, .05, -.04)], [.15, .11, .2, .32, .46], k=.06)
    for i in range(20):
        a = i*2*pi/20
        s.chain('gown', [(cos(a)*.11, 1.12, sin(a)*.09), (cos(a)*.27, .66, sin(a)*.22), (cos(a)*.48, .06, sin(a)*.38), (cos(a)*.66, -.03, sin(a)*.5)], [.05, .075, .085, .02], k=.035, n=5)
    s.group(fur=.012, freq=14, flow=(0, 1, 0))
    for i in range(11):
        x = -.55 + i*.11
        s.chain('velvet', [(x*.55, 1.68, -.12), (x*.95, 1.1, -.26), (x*1.4, .45, -.36), (x*1.75, .02, -.42)], [.065, .09, .1, .05], k=.08)
    s.group()
    for i in range(9):
        a = -1.25 + i*2.5/8
        s.chain('velvet', [(sin(a)*.12, 1.62, -.08), (sin(a)*.34, 1.88 + cos(a)*.14, -.18), (sin(a)*.52, 2.08 + cos(a)*.24, -.24)], [.05, .048, .008], k=.04)
        s.chain('gold', [(sin(a)*.34, 1.9 + cos(a)*.14, -.14), (sin(a)*.53, 2.1 + cos(a)*.245, -.22)], [.01, .004], k=.004)
    s.group()
    s.chain('gown', [(0, 1.25, .02), (0, 1.45, .03), (0, 1.56, .0)], [.11, .16, .12], k=.07)
    s.chain('skin', [(0, 1.6, .02), (0, 1.8, .03)], [.052, .047], k=.03)
    s.chain('gold', [(-.17, 1.6, .08), (0, 1.5, .175), (.17, 1.6, .08)], [.012, .018, .012], k=.004)
    s.chain('gold', [(0, 1.5, .18), (0, 1.3, .14), (0, 1.1, .12), (0, .7, .26), (0, .2, .4)], [.014, .012, .02, .014, .01], k=.004)
    s.ell('gold', (0, 1.11, .1), (.14, .028, .1), k=.008)
    s.ball('gold', (0, 1.5, .2), .026, k=.001)
    for d in (-1, 1):
        s.chain('gold', [(d*.06, 1.09, .13), (d*.17, .7, .25), (d*.27, .3, .34), (d*.34, .05, .42)], [.008, .01, .011, .004], k=.003, n=8)
        s.chain('gold', [(d*.09, 1.52, .13), (d*.03, 1.34, .15), (0, 1.16, .13)], [.007, .008, .006], k=.003, n=6)
        for j in range(9):
            y_ = .98 - .1*j; x_ = .1 + .024*j
            s.chain('gold', [(d*x_*.35, y_, .2 + .022*j), (d*x_*.75, y_ + .05, .2 + .02*j), (d*x_*.9, y_ + .01, .19 + .02*j)], [.005, .007, .003], k=.002, n=5)
    for i in range(36):
        a = i*2*pi/36
        s.ball('gold', (cos(a)*.6, .0, sin(a)*.47), .022, k=.006)
    s.group()
    for d in (-1, 1):
        s.chain('gown', [(d*.17, 1.6, .0), (d*.3, 1.36, .02), (d*.3, 1.2, .14)], [.07, .05, .055], k=.03)
        s.chain('gown', [(d*.3, 1.2, .14), (d*.27, .86, .24), (d*.3, .66, .22)], [.055, .085, .012], k=.05)
        s.chain('skin', [(d*.3, 1.2, .14), (d*.14, 1.28, .28)], [.038, .024], k=.015)
        s.hand('skin', (d*.14, 1.28, .28), (-d*.8, .25, .45), .023, spread=.3, curl=.2, L=3.8)
        s.chain('gold', [(d*.27, 1.21, .165), (d*.24, 1.23, .19)], [.045, .045], k=.002)
    s.group()
    s.ball('portal', (0, 1.33, .38), .065, k=.001)
    s.glow((0, 1.33, .4), (.1, .9, .7), .15)
    s.group()
    H = (0, 1.99, .05)
    s.head(H, .132, 'skin', 'lip', nose=.6, brow=.6, ears=0, female=True)
    s.group(fur=.003, freq=60, flow=(0, -1, 0))
    s.ell('hair', (0, 2.06, -.01), (.15, .125, .15), k=.03)
    for d in (-1, 1):
        s.chain('hair', [(d*.008, 2.13, .12), (d*.115, 2.08, .13), (d*.16, 1.94, .09), (d*.17, 1.72, .08), (d*.21, 1.46, .13)], [.016, .034, .034, .03, .004], k=.02)
    s.locks('hair', lambda t: (-.13*cos(t*pi), 2.08, -.04 - .09*sin(t*pi)), 30, .11, .72, r=.03, wave=.03, fwd=-.08, seed=8, blend=1.8)
    s.group()
    for i in range(9):
        a = -1.35 + i*2.7/8; L = .3 - .05*abs(i - 4) + (.05 if i % 2 == 0 else -.05)
        b = (sin(a)*.14, 2.12 + cos(a)*.035, .11*cos(a)); t = (sin(a)*.23, 2.14 + L, .08*cos(a))
        s.cone('gold', b, t, .019, .002, k=.006)
        s.ball('portal', lerp(b, t, .3), .012, k=.001)
    for i in range(14):
        a = -1.5 + i*3.0/14; a2 = -1.5 + (i + 1)*3.0/14
        s.cone('gold', (sin(a)*.145, 2.11 + cos(a)*.035, .12*cos(a)), (sin(a2)*.145, 2.11 + cos(a2)*.035, .12*cos(a2)), .017, .017, k=.004)
    s.glow((0, 1.3, -1.05), (.04, .34, .28), .85)
    s.portrait((0, 1.72, .1), 1.75)
    s.motes((.3, 1.0, .85), 80)
    return s

M = {14: fenix, 15: basilisco, 16: unicornio, 17: kraken, 18: dragon, 19: reina}
