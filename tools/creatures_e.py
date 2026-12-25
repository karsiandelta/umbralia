from lib import *

# 28 · Libro Mordedor: grimorio abierto como una boca, con colmillos y lengua de cinta.
def libro():
    s = S(-.5, 97)
    s.look(7, ((.014, .008, .006), (.06, .032, .02)), (.09, .07, .065), sun=(-.55, .65, .55), sunc=(1.8, 1.45, 1.15), rim=(.7, .4, -.55), rimc=(.45, .7, 1.4), A=(.05, .028, .018), B=(.5, .25, .08), seed=15)
    s.cam(1.9, aper=80, fill=.66)
    s.mat('leather', (.15, .018, .016), (.055, .007, .007), spec=.45, gloss=28, tex=5, scale=13, bump=.022)
    s.mat('page', (.58, .48, .3), (.4, .3, .17), tex=1, scale=60, bump=.01, flow=(1, 0, 0))
    s.mat('brass', (.55, .36, .09), (.3, .18, .04), spec=1.8, gloss=50, tex=4, scale=26, bump=.01)
    s.mat('fang', (.7, .62, .46), spec=.8, gloss=55, tex=4, scale=30)
    s.mat('gum', (.14, .012, .02), spec=.5, gloss=35, tex=5)
    s.mat('ribbon', (.42, .02, .03), spec=.6, gloss=40, tex=5, scale=30, bump=.006)
    s.mat('wood', (.09, .042, .016), (.04, .018, .007), spec=.35, gloss=30, tex=1, scale=14, bump=.012, flow=(1, 0, 0))
    s.mat('gem', (.2, .9, .6), emis=1.0, spec=1.5, gloss=90, tex=4, scale=12)
    s.mat('paper', (.55, .46, .3), tex=4, scale=12, bump=.008)
    s.mat('wax', (.62, .5, .3), spec=.4, tex=4, scale=20)
    s.mat('flame', (1.0, .6, .15), emis=2.4)
    s.eyemats((1.0, .6, .03), 1.2)
    s.group(True); s.box('wood', (0, -.55, -.5), (3, .5, 1.7), .03)
    s.group(True)
    for x, z, cols in ((-1.25, -.8, 4), (1.3, -.95, 6)):
        y = 0
        for i in range(cols):
            h = .07 + .03*((i*7) % 3)/3; y += h
            s.box('page', (x + .03*(i % 2), y, z), (.31, h*.8, .23), .01, yaw=.2*(i % 3) - .2, k=.004)
            for dy in (-h*.9, h*.9): s.box('leather', (x + .03*(i % 2), y + dy, z), (.34, .014, .25), .008, yaw=.2*(i % 3) - .2, k=.004)
            y += h
    # mandíbulas: dos tapas abiertas en V, bisagra atrás
    hinge = (0, .72, -.5)
    for sgn, ang in ((1, .5), (-1, -.28)):
        s.group()
        c = (0, hinge[1] + sin(ang)*.55, hinge[2] + cos(ang)*.55)
        up = (0, cos(ang), -sin(ang))
        off = mul(up, sgn*.11)
        s.box('leather', add(c, off), (.62, .045, .58), .03, pitch=-ang, k=.01) if False else None
        def plate(m, centre, hx, hy, hz, r=.02):
            fw = (0, sin(ang), cos(ang))
            for i in range(9):
                x = -hx + 2*hx*i/8
                s.chain(m, [add(centre, (x, 0, 0), mul(fw, -hz)), add(centre, (x, 0, 0), mul(fw, hz))], [hy, hy], k=hx/6, n=2)
        plate('leather', add(c, off), .56, .065, .55)
        s.group()
        plate('page', add(c, mul(up, sgn*.01)), .5, .055, .5)
        s.group()
        fw = (0, sin(ang), cos(ang))
        for i in range(10):
            x = -.48 + i*.107
            L = .2 if i in (1, 8) else .11 + .02*(i % 2)
            b = add(c, (x, 0, 0), mul(fw, .53), mul(up, -sgn*.03))
            s.cone('fang', b, add(b, mul(up, -sgn*L), mul(fw, .02)), .036, .002, k=.006)
        for d in (-1, 1):
            for j in range(3):
                b = add(c, (d*.49, 0, 0), mul(fw, .36 - j*.17), mul(up, -sgn*.03))
                s.cone('fang', b, add(b, mul(up, -sgn*.1)), .027, .002, k=.006)
            p = add(c, off, mul(up, sgn*.06), mul(fw, .46), (d*.47, 0, 0))
            s.cone('brass', p, add(p, mul(up, sgn*.03)), .07, .035, k=.008)
        if sgn > 0:
            for d in (-1, 1):
                p = add(c, off, mul(up, .085), mul(fw, .2), (d*.23, 0, 0))
                s.group()
                s.ball('leather', p, .1, k=.02)
                s.eye(add(p, (0, .025, .06)), .068, (d*.15, .15, 1), slit=True)
                s.chain('leather', [add(p, (-d*.1, .07, .11)), add(p, (d*.02, .13, .1)), add(p, (d*.13, .14, .04))], [.03, .045, .025], k=.02)
    s.group()
    s.chain('leather', [(-.56, .72, -.5), (0, .72, -.55), (.56, .72, -.5)], [.17, .18, .17], k=.02)
    for x in (-.35, 0, .35): s.box('brass', (x, .72, -.66), (.03, .2, .07), .02)
    s.group()
    s.ell('gum', (0, .72, -.3), (.42, .14, .2), k=.04)
    s.chain('ribbon', [(0, .72, -.3), (0, .57, .14), (.04, .47, .55), (.1, .3, .74), (.16, .05, .84), (.34, .025, .98)], [.075, .068, .058, .048, .042, .03], k=.02, n=7)
    s.group()
    for d in (-1, 1):
        s.chain('brass', [(d*.4, .32, .14), (d*.55, .14, .24), (d*.54, .04, .34)], [.06, .045, .04], k=.02)
        for j in (-1, 0, 1): s.claw('brass', (d*.54, .04, .34), (j*.5, -.1, 1), .12, .022)
        s.chain('brass', [(d*.46, .32, -.45), (d*.62, .14, -.4), (d*.62, .03, -.3)], [.06, .045, .04], k=.02)
    s.group()
    s.ball('gem', (0, 1.25, -.2), .05, k=.001)
    s.group(True)
    s.cone('wax', (-.95, 0, .35), (-.95, .34, .35), .065, .06, k=.01); s.cone('flame', (-.95, .4, .35), (-.95, .5, .35), .028, .002, k=.01)
    s.glow((-.95, .44, .38), (.8, .4, .08), .2)
    s.group(True)
    for i in range(9):
        p = (s.rnd.uniform(-1.3, 1.3), s.rnd.uniform(1.6, 2.5), s.rnd.uniform(-.7, .2))
        s.box('paper', p, (.075, .1, .003), .002, yaw=s.rnd.uniform(-.9, .9), pitch=s.rnd.uniform(-.7, .7), roll=s.rnd.uniform(-1.2, 1.2), k=0)
    s.motes((1.0, .7, .3), 40)
    return s

# 29 · Ciervo de Abedul: ciervo de corteza blanca cuya cornamenta son ramas con hojas.
def ciervo():
    s = S(-.65, 101)
    s.look(0, ((.05, .065, .055), (.26, .3, .2)), (.1, .12, .11), sun=(-.6, .55, .5), sunc=(1.9, 1.65, 1.2), rimc=(1.2, 1.0, .55), fog=((.2, .25, .17), .06), A=(.014, .024, .014), B=(.28, .32, .2), seed=31)
    s.cam(2.75, aper=75, fill=.77)
    s.mat('coat', (.5, .46, .38), (.3, .24, .17), spec=.15, tex=1, scale=55, bump=.007)
    s.mat('bark', (.66, .63, .54), (.5, .47, .4), spec=.25, tex=5, scale=14, bump=.012)
    s.mat('knot', (.03, .022, .018), tex=4, scale=20, bump=.015)
    s.mat('leaf', (.14, .28, .025), (.45, .4, .04), spec=.3, gloss=25, tex=5, scale=20)
    s.mat('leaf2', (.5, .3, .02), spec=.3, tex=5, scale=20)
    s.mat('nose', (.035, .022, .018), spec=1.0, gloss=50, tex=5, scale=35, bump=.012)
    s.mat('hoof', (.05, .032, .022), spec=1.0, gloss=45, tex=4, scale=20)
    s.mat('inner', (.34, .2, .15), tex=5, scale=20)
    s.eyemats((.09, .05, .02))
    s.ground((.035, .055, .015), (.14, .13, .04), 'soil'); s.grass((.02, .065, .008), (.24, .27, .05), n=190, h=(.08, .26))
    s.group(fur=.01, freq=55, flow=(0, -.4, -1))
    s.ell('coat', (0, .98, -.28), (.24, .26, .4), 0, -.05, 0, k=.12)
    s.chain('coat', [(0, .98, -.28), (0, 1.02, .08), (0, 1.1, .24)], [.24, .23, .24], k=.14)
    s.chain('coat', [(0, 1.14, .24), (0, 1.45, .44), (0, 1.73, .52)], [.19, .11, .095], k=.11)
    for d in (-1, 1):
        s.ell('coat', (d*.15, .98, -.45), (.11, .23, .2), 0, -.35, 0, k=.07)
        fz = .06 if d > 0 else -.02
        s.chain('coat', [(d*.16, 1.02, .24), (d*.17, .6, .3 + fz), (d*.17, .12, .28 + fz*2)], [.11, .045, .033], k=.04)
        s.ball('coat', (d*.17, .6, .3 + fz), .055, k=.03)
        s.chain('coat', [(d*.18, .9, -.48), (d*.19, .6, -.66 + fz), (d*.19, .38, -.6 + fz), (d*.19, .12, -.56 + fz)], [.1, .048, .037, .033], k=.04)
        s.cone('hoof', (d*.17, .12, .285 + fz*2), (d*.17, .03, .31 + fz*2), .037, .055, k=.008)
        s.cone('hoof', (d*.19, .12, -.555 + fz), (d*.19, .03, -.53 + fz), .037, .055, k=.008)
    s.chain('coat', [(0, 1.08, -.64), (0, 1.03, -.8)], [.06, .02], k=.04)
    s.group()
    for i in range(34):
        a = s.rnd.uniform(-1.9, 1.9); z = s.rnd.uniform(-.55, .2)
        p = (sin(a)*.238, .99 + cos(a)*.252, z)
        s.oell('bark' if i % 3 else 'knot', p, (.075, .03, .02) if i % 3 else (.035, .01, .02), (0, 0, 1), (sin(a), cos(a), 0), k=.012)
    H = (0, 1.83, .58)
    s.group(fur=.005, freq=70, flow=(0, 0, -1))
    s.ell('coat', H, (.11, .115, .13), k=.04)
    s.chain('coat', [add(H, (0, -.01, .04)), add(H, (0, -.09, .18)), add(H, (0, -.15, .27))], [.092, .058, .042], k=.04)
    for d in (-1, 1):
        a, b = add(H, (d*.08, .05, -.05)), add(H, (d*.3, .14, -.11))
        s.oell('coat', lerp(a, b, .55), (.065, .15, .022), sub(b, a), (0, 0, 1), k=.02)
        s.oell('inner', add(lerp(a, b, .58), (0, 0, .018)), (.035, .105, .01), sub(b, a), (0, 0, 1), k=.004)
    s.group()
    s.ell('nose', add(H, (0, -.142, .3)), (.047, .038, .035), k=.008)
    s.chain('knot', [add(H, (-.04, -.19, .25)), add(H, (0, -.195, .3)), add(H, (.04, -.19, .25))], [.004, .006, .004], k=.004)
    for d in (-1, 1):
        s.eye(add(H, (d*.085, .0, .09)), .029, (d*.85, 0, .5), lid='coat')
    s.group()
    def branch(a, b, r1, r2): s.chain('bark', [a, add(lerp(a, b, .5), (s.rnd.uniform(-.04, .04), .04, s.rnd.uniform(-.04, .04))), b], [r1, (r1 + r2)/2, r2], k=.012, n=5)
    ends = []
    for d in (-1, 1):
        base = add(H, (d*.055, .09, -.02))
        p1 = add(H, (d*.2, .36, -.08)); p2 = add(H, (d*.43, .56, -.12)); p3 = add(H, (d*.58, .82, -.1))
        branch(base, p1, .045, .034); branch(p1, p2, .034, .025); branch(p2, p3, .025, .007)
        for a, off in ((p1, (d*.02, .26, .12)), (p1, (d*.22, .06, .05)), (p2, (-d*.1, .3, -.06)), (p2, (d*.24, .1, .06)), (lerp(p2, p3, .5), (-d*.06, .2, .1))):
            e = add(a, off); branch(a, e, .02, .006); ends.append(e)
        ends += [p3]
    s.group()
    for i, e in enumerate(ends):
        for j in range(20):
            p = add(e, (s.rnd.gauss(0, .075), s.rnd.gauss(.02, .06), s.rnd.gauss(0, .06)))
            s.oell('leaf' if (i + j) % 5 else 'leaf2', p, (.016, .032, .004), (s.rnd.uniform(-1, 1), s.rnd.uniform(-.2, 1), s.rnd.uniform(-.5, .5)), (s.rnd.uniform(-.5, .5), s.rnd.uniform(-.3, .6), 1), k=0)
    for x, z, h, r in [(-1.45, -1.5, 3.4, .11), (1.35, -1.1, 3.4, .09), (-.85, -2.4, 3.6, .1)]:
        s.group(True)
        s.chain('bark', [(x, -.1, z), (x + .04, h*.5, z), (x - .03, h, z)], [r*1.2, r, r*.8], k=.02)
        for i in range(16):
            y = s.rnd.uniform(.1, h*.9)
            s.oell('knot', (x + s.rnd.uniform(-r*.4, r*.4), y, z + r*.95), (r*.8, s.rnd.uniform(.014, .04), .016), (1, 0, 0), (0, 0, 1), k=0)
    s.motes((1.0, .9, .45), 60)
    return s

# 30 · Cangrejo Yunque: cangrejo de hierro con un yunque por caparazón y una pinza enorme.
def cangrejo():
    s = S(.3, 103)
    s.look(4, ((.035, .03, .07), (.45, .17, .07)), (.09, .085, .11), sun=(-.7, .45, .45), sunc=(1.9, 1.35, .95), rim=(.55, .3, -.75), rimc=(1.8, .75, .25), fog=((.2, .09, .07), .04), A=(.025, .03, .055), B=(.9, .35, .08), seed=18)
    s.cam(1.75, lift=.14, aper=90, fill=.58)
    s.mat('shell', (.3, .055, .015), (.14, .03, .012), spec=.7, gloss=35, tex=4, scale=10, bump=.02)
    s.mat('under', (.5, .24, .09), (.3, .12, .05), spec=.6, gloss=35, tex=4, scale=16, bump=.012)
    s.mat('iron', (.075, .075, .085), (.04, .035, .035), spec=1.4, gloss=40, tex=4, scale=8, bump=.022)
    s.mat('rust', (.16, .06, .02), spec=.5, gloss=20, tex=4, scale=16, bump=.02)
    s.mat('hot', (1.0, .3, .02), (1.0, .65, .08), emis=1.9, tex=4, scale=16)
    s.mat('wet', (.1, .055, .035), (.2, .12, .07), spec=.8, gloss=60, tex=4, scale=6, bump=.04)
    s.mat('weed', (.02, .09, .04), spec=.5, tex=5)
    s.eyemats((1.0, .45, .03), 1.2)
    s.ground((.13, .075, .04), (.3, .18, .09), 'sand'); s.pebbles('wet', 45, hole=.9, size=(.04, .13))
    s.group()
    s.ell('shell', (0, .52, 0), (.58, .28, .44), k=.06)
    s.ell('under', (0, .4, .1), (.45, .2, .34), k=.05)
    for i in range(9):
        a = -1.4 + i*.35
        s.cone('shell', (sin(a)*.52, .58, cos(a)*.3), (sin(a)*.68, .62, cos(a)*.37), .06, .004, k=.04)
    s.group()
    s.box('iron', (0, .83, -.04), (.22, .08, .17), .025, k=.02)
    s.box('iron', (0, .98, -.04), (.13, .1, .12), .03, k=.06)
    s.box('iron', (.02, 1.14, -.04), (.42, .09, .2), .015, k=.02)
    s.chain('iron', [(-.38, 1.14, -.04), (-.62, 1.16, -.04), (-.86, 1.19, -.04)], [.095, .055, .008], k=.01)
    s.box('iron', (.46, 1.17, -.04), (.08, .06, .18), .008)
    for x in (-.18, .2): s.ball('rust', (x, .84, .14), .025, k=.002)
    s.group()
    s.box('hot', (.08, 1.265, -.02), (.19, .03, .06), .012, yaw=.25)
    s.glow((.08, 1.33, 0), (.6, .2, .02), .2)
    s.group()
    for d in (-1, 1):
        s.chain('shell', [(d*.11, .66, .34), (d*.14, .83, .47)], [.03, .028], k=.01)
        s.eye((d*.145, .86, .49), .046, (d*.2, .1, 1))
        for j, (a, b, c) in enumerate(((.5, .84, 1.02), (.55, .9, 1.04), (.45, .74, .86))):
            z = .14 - j*.2
            s.group()
            s.chain('shell', [(d*.42, .44, z), (d*.76, .56 - j*.03, z - j*.06), (d*c, .22, z - j*.1), (d*(c + .04), .02, z - j*.12)], [.085, .068, .045, .006], k=.012, n=3)
            s.ball('under', (d*.76, .56 - j*.03, z - j*.06), .078, k=.01)
        s.group()
    def pincer(d, sc, m1):
        s.group()
        el = (d*.72, .48, .38); wr = (d*(.66 + .12*sc), .56 + .1*sc, .66)
        s.chain('shell', [(d*.4, .46, .26), el, wr], [.1, .1, .09*sc], k=.03)
        s.ball('under', el, .12, k=.02)
        c = add(wr, (-d*.03, .12*sc, .08))
        s.ell(m1, c, (.19*sc, .235*sc, .13*sc), 0, 0, -d*.35, k=.05)
        s.chain(m1, [add(c, (d*.1*sc, .12*sc, 0)), add(c, (d*.14*sc, .36*sc, .03)), add(c, (-d*.01*sc, .5*sc, .05))], [.11*sc, .065*sc, .004], k=.03)
        s.chain('under', [add(c, (-d*.14*sc, .06*sc, .01)), add(c, (-d*.24*sc, .27*sc, .04)), add(c, (-d*.13*sc, .42*sc, .06))], [.08*sc, .045*sc, .003], k=.02)
        for i in range(4):
            t = .2 + i*.2
            p = lerp(add(c, (d*.06*sc, .18*sc, .03)), add(c, (-d*.0, .46*sc, .05)), t)
            s.cone('under', p, add(p, (-d*.075*sc, 0, 0)), .025*sc, .002, k=.008)
    pincer(1, 1.45, 'shell'); pincer(-1, .85, 'shell')
    s.group()
    for i in range(24):
        a = s.rnd.uniform(-pi, pi); b = s.rnd.uniform(.2, 1.1)
        p = (sin(a)*sin(b)*.58, .52 + cos(b)*.285, cos(a)*sin(b)*.44)
        s.ball('rust', p, s.rnd.uniform(.015, .035), k=.012)
    s.group(True)
    for x, z in [(-1.3, -.8), (1.4, -1.2), (1.1, .5)]:
        for i in range(4): s.chain('weed', [(x + i*.04, 0, z), (x + i*.09 - .1, .18, z), (x + i*.06, .3 + .07*i, z)], [.018, .014, .003], k=.006)
    s.motes((1.2, .5, .1), 40)
    return s

# 31 · Ent Retoño: brote de árbol que da sus primeros pasos, con copa de hojas.
def ent():
    s = S(.28, 107)
    s.look(0, ((.02, .045, .03), (.18, .3, .14)), (.095, .12, .09), sun=(-.55, .6, .55), sunc=(2.0, 1.7, 1.15), rimc=(.8, 1.2, .5), fog=((.12, .2, .09), .05), A=(.012, .024, .01), B=(.2, .34, .14), seed=26)
    s.cam(2.35, aper=85, fill=.7)
    s.mat('bark', (.12, .068, .028), (.045, .025, .012), spec=.15, tex=1, scale=18, bump=.035, flow=(0, 1, 0))
    s.mat('wood', (.3, .19, .08), (.18, .1, .04), spec=.3, gloss=25, tex=1, scale=30, bump=.01, flow=(0, 1, 0))
    s.mat('moss', (.06, .14, .02), (.24, .28, .05), tex=1, scale=40, bump=.015)
    s.mat('leaf', (.07, .24, .02), (.3, .4, .04), spec=.45, gloss=30, tex=5, scale=18)
    s.mat('leaf2', (.3, .45, .05), spec=.45, gloss=30, tex=5, scale=18)
    s.mat('hollow', (.012, .006, .003))
    s.mat('rock', (.09, .1, .08), (.04, .075, .025), tex=4, scale=8, bump=.06)
    s.eyemats((.7, .95, .1), 1.6)
    s.ground((.03, .042, .012), (.1, .11, .03), 'soil'); s.grass((.02, .07, .008), (.2, .3, .05), n=200, h=(.07, .22))
    s.group(fur=.012, freq=28, flow=(0, 1, 0))
    s.chain('bark', [(0, .56, 0), (.02, .92, .02), (0, 1.28, .03), (0, 1.62, .0)], [.2, .19, .25, .2], k=.12)
    for i in range(8):
        a = i*2*pi/8 + .3
        s.chain('bark', [(cos(a)*.15, .5, sin(a)*.14), (cos(a)*.17, 1.0, sin(a)*.17), (cos(a)*.21, 1.4, sin(a)*.19), (cos(a)*.12, 1.68, sin(a)*.11)], [.045, .05, .05, .02], k=.05, n=5)
    for d in (-1, 1):
        base = (d*.13, .58, 0)
        knee = (d*.27, .34, .1 if d > 0 else -.06)
        foot = (d*.3, .09, .2 if d > 0 else -.1)
        s.chain('bark', [base, knee, foot], [.14, .09, .08], k=.07)
        for j in range(4):
            a = -.9 + j*.6 + d*.2
            tip = add(foot, (sin(a)*.3, -.08, cos(a)*.28))
            s.chain('bark', [foot, add(lerp(foot, tip, .5), (0, .05, 0)), tip], [.06, .033, .005], k=.025, n=4)
        sh = (d*.2, 1.34, 0); el = (d*.52, 1.15, .14); wr = (d*.66, .92, .34) if d < 0 else (d*.68, 1.42, .28)
        s.chain('bark', [sh, el, wr], [.08, .055, .038], k=.05)
        for j in (-1.2, -.3, .6, 1.3):
            dv = nz((d*.4 + .25*j, -.6 if d < 0 else .7, .7))
            s.chain('bark', [wr, add(wr, mul(dv, .11), (0, .01, 0)), add(wr, mul(dv, .2), (j*.03, -.02, .03))], [.026, .017, .004], k=.012, n=3)
    s.group()
    for d in (-1, 1):
        s.ell('hollow', (d*.095, 1.33, .22), (.07, .05, .045), 0, 0, d*.3, k=.004)
        s.ball('iris', (d*.095, 1.325, .255), .03, k=.001)
        s.ball('pupil', (d*.095, 1.325, .283), .01, k=.001)
        s.chain('bark', [(d*.02, 1.37, .27), (d*.1, 1.43, .275), (d*.2, 1.44, .2)], [.022, .034, .012], k=.015)
    s.chain('bark', [(0, 1.31, .25), (0, 1.2, .31), (0, 1.13, .3)], [.022, .038, .028], k=.02)
    s.chain('hollow', [(-.09, 1.04, .22), (0, 1.02, .24), (.09, 1.05, .22)], [.008, .018, .008], k=.006)
    s.group()
    for i in range(30):
        a = s.rnd.uniform(-2.8, 2.8); y = s.rnd.uniform(.72, 1.12)
        s.ball('moss', (sin(a)*.19, y, cos(a)*.18), s.rnd.uniform(.025, .05), k=.025)
    s.group()
    ends = []
    for x, y, z in ((-.5, 2.08, -.05), (-.24, 2.34, -.06), (.08, 2.44, -.02), (.38, 2.22, -.05), (.56, 1.94, .0), (-.02, 2.1, .12)):
        s.chain('bark', [(x*.15, 1.66, z*.3), (x*.55, (y + 1.66)/2 + .06, z*.7), (x, y, z)], [.075, .045, .016], k=.035)
        ends.append((x, y, z))
    for gi in range(2):
        s.group()
        for i, e in enumerate(ends):
            for j in range(34):
                p = add(e, (s.rnd.gauss(0, .1), s.rnd.gauss(.02, .085), s.rnd.gauss(0, .1)))
                if (p[0] > 0) != (gi == 1): continue
                s.oell('leaf' if (i + j) % 4 else 'leaf2', p, (.045, .08, .008), (s.rnd.uniform(-1, 1), s.rnd.uniform(-.4, 1), s.rnd.uniform(-.5, .5)), (s.rnd.uniform(-.5, .5), s.rnd.uniform(-.2, .8), 1), k=0)
    s.group(True)
    for x, z, r in [(-.95, .25, .2), (1.05, -.45, .3), (-1.3, -1.0, .4)]:
        s.ell('rock', (x, r*.35, z), (r, r*.6, r*.8), 0, 0, .2, k=.05)
    s.motes((.8, 1.0, .35), 70)
    return s

# 32 · Polilla Lunar: polilla de alas verde pálido ante la luna llena.
def polilla():
    s = S(.12, 109)
    s.look(3, ((.003, .006, .018), (.03, .055, .1)), (.09, .11, .16), sun=(-.45, .6, .65), sunc=(1.25, 1.4, 1.45), rim=(.5, .5, -.7), rimc=(.9, 1.2, 1.6), A=(.006, .01, .022), B=(.03, .06, .1), seed=29)
    s.glow((0, 2.0, -5.0), (.9, .92, .75), 1.25, 1) if False else None
    s.cam(2.6, aper=80, fill=.72)
    s.mat('wing', (.3, .55, .34), (.55, .68, .36), spec=.3, gloss=20, emis=.06, tex=1, scale=30, bump=.008, flow=(1, .3, 0))
    s.mat('edge', (.3, .09, .17), (.45, .2, .22), spec=.3, tex=1, scale=40, bump=.006)
    s.mat('vein', (.5, .52, .3), spec=.3)
    s.mat('spot', (.85, .6, .18), emis=.45, tex=4, scale=20)
    s.mat('dark', (.035, .02, .045), spec=.4)
    s.mat('fuzz', (.66, .64, .56), (.44, .4, .36), tex=1, scale=50, bump=.01)
    s.mat('bark', (.045, .03, .022), (.13, .09, .055), tex=4, scale=14, bump=.045)
    s.mat('petal', (.55, .6, .75), emis=.25, tex=5)
    s.eyemats((.08, .15, .13), .2)
    s.glow((.0, 1.75, -3.8), (.34, .37, .3), 1.05)
    s.group(True)
    s.chain('bark', [(-1.8, .1, -.4), (-.7, .42, -.2), (0, .55, -.1), (.8, .47, -.25), (1.7, .66, -.5)], [.14, .12, .1, .08, .03], k=.04, n=8)
    s.chain('bark', [(.6, .48, -.22), (1.0, .2, -.1), (1.2, -.02, .0)], [.06, .035, .01], k=.02)
    s.off = (0, .05, 0)
    def fan(d, outline, root, m, z):
        pts = []
        for i in range(len(outline)):
            a, b = outline[i], outline[(i + 1) % len(outline)]
            pts.append((d*a[0], a[1], z + a[2]))
        for a, b in zip(pts, pts[1:]):
            s.tri(m, (d*root[0], root[1], z), a, b, .011, k=.01)
    fore = [(.1, 1.55, 0), (.4, 2.02, -.02), (.9, 2.34, -.04), (1.45, 2.42, -.08), (1.55, 2.2, -.08), (1.28, 1.86, -.06), (.9, 1.62, -.04), (.5, 1.48, -.02), (.14, 1.38, 0)]
    hind = [(.12, 1.38, 0), (.62, 1.36, -.03), (1.02, 1.14, -.05), (.98, .84, -.05), (.72, .72, -.03), (.68, .42, -.02), (.8, .16, -.04), (.56, .24, -.02), (.42, .62, -.02), (.16, .94, 0), (.08, 1.24, 0)]
    for d in (-1, 1):
        s.group(fur=.006, freq=60, flow=(d, .3, 0))
        fan(d, hind, (.07, 1.3, 0), 'wing', -.1)
        s.group(fur=.006, freq=60, flow=(d, .3, 0))
        fan(d, fore, (.08, 1.45, 0), 'wing', -.04)
        s.group()
        s.chain('edge', [(d*x, y, z - .025) for x, y, z in fore[:5]], [.03, .042, .042, .035, .018], k=.012, n=5)
        for t in (fore[3], fore[4], fore[5], fore[6]):
            s.chain('vein', [(d*.08, 1.45, -.02), (d*lerp((.08, 1.45, 0), t, .55)[0], lerp((.08, 1.45, 0), t, .55)[1] + .04, -.03), (d*t[0]*.96, t[1], t[2] - .02)], [.012, .008, .002], k=.002, n=5)
        for t in (hind[2], hind[3], hind[6], hind[8]):
            s.chain('vein', [(d*.07, 1.3, -.08), (d*t[0]*.95, t[1] + .02, t[2] - .08)], [.01, .002], k=.002)
        for c, r in (((d*.8, 1.96, .0), .12), ((d*.62, 1.02, -.07), .1)):
            s.group()
            s.ell('edge', c, (r, r*1.05, .022), k=.004)
            s.ell('spot', add(c, (0, 0, .015)), (r*.68, r*.72, .022), k=.004)
            s.ell('dark', add(c, (d*.015, -.005, .032)), (r*.3, r*.34, .018), k=.002)
    s.group(fur=.026, freq=42, flow=(0, -1, 0))
    s.ell('fuzz', (0, 1.42, .06), (.155, .21, .15), k=.06)
    s.chain('fuzz', [(0, 1.3, .06), (0, 1.0, .1), (0, .74, .06)], [.12, .11, .03], k=.05)
    s.group(fur=.02, freq=60)
    H = (0, 1.7, .12)
    s.ell('fuzz', H, (.13, .115, .115), k=.03)
    s.group()
    for i in range(5):
        y = 1.2 - i*.09
        s.chain('edge', [(-.09 + i*.01, y, .15), (0, y - .015, .2 - i*.005), (.09 - i*.01, y, .15)], [.006, .009, .006], k=.005)
    for d in (-1, 1):
        s.ball('pupil', add(H, (d*.085, .005, .07)), .062, k=.002)
        s.ball('glint', add(H, (d*.072, .035, .128)), .011, k=0)
        path = [add(H, (d*.04, .08, .03)), add(H, (d*.17, .34, .04)), add(H, (d*.37, .5, .02)), add(H, (d*.56, .52, -.02))]
        sm = s.chain('vein', path, [.014, .01, .007, .003], k=.004, n=7)
        for i, (p, r) in enumerate(sm[2:-1]):
            u = nz(sub(sm[i+3][0], p)); side = nz(cross(u, (0, 0, 1)))
            for t in (-1, 1):
                s.cone('spot', p, add(p, mul(side, t*.085*(1 - i/len(sm)*.7)), mul(u, .05)), .007, .002, k=.002)
        for j, (x, y) in enumerate(((.26, 1.25), (.32, .8), (.2, .62))):
            s.chain('dark', [(d*.09, 1.34 - j*.13, .12), (d*x, y + .1, .2), (d*(x - .03), .56 - j*.02, .02)], [.022, .015, .008], k=.006)
    s.group(True)
    for x, y, z in [(-1.2, .42, -.1), (-.95, .55, -.15), (1.3, .7, -.4)]:
        for i in range(5):
            a = i*2*pi/5
            s.oell('petal', (x + cos(a)*.07, y + sin(a)*.07, z), (.04, .065, .01), (cos(a), sin(a), 0), (0, 0, 1), k=.008)
        s.ball('spot', (x, y, z + .02), .022, k=0)
    s.motes((.7, 1.0, .8), 90, (.003, .012))
    return s

# 33 · Salamandra de Fragua: salamandra negra con grietas de brasa sobre carbones.
def salamandra():
    s = S(-.62, 113)
    s.look(6, ((.008, .003, .002), (.055, .018, .008)), (.075, .045, .04), sun=(-.5, .65, .55), sunc=(1.2, .9, .75), rim=(.7, .35, -.6), rimc=(2.2, .7, .12), A=(.03, .012, .008), B=(.75, .24, .03), seed=34)
    s.cam(1.75, lift=.2, aper=90, fill=.54, dx=.02)
    s.mat('skin', (.02, .016, .016), (.07, .04, .03), spec=.8, gloss=40, tex=2, scale=20, bump=.016)
    s.mat('belly', (.65, .15, .015), (.35, .06, .01), spec=.5, gloss=30, emis=.25, tex=2, scale=24, bump=.008)
    s.mat('lava', (1.0, .26, .008), (1.0, .7, .08), emis=2.2, tex=4, scale=14)
    s.mat('coal', (.018, .013, .012), (.07, .05, .042), spec=.5, gloss=30, tex=4, scale=9, bump=.06)
    s.mat('brick', (.075, .03, .02), (.035, .017, .013), tex=4, scale=9, bump=.04)
    s.eyemats((1.0, .7, .05), 1.4)
    s.ground((.018, .012, .01), (.07, .045, .035), 'rock')
    s.group(True)
    for i in range(80):
        x, z = s.rnd.uniform(-1.6, 1.6), s.rnd.uniform(-1.1, .9)
        s.ell('coal', (x, .03, z), (s.rnd.uniform(.05, .14), s.rnd.uniform(.035, .1), s.rnd.uniform(.05, .12)), s.rnd.random()*6, s.rnd.random() - .5, k=.008)
    s.group(True)
    for i in range(45):
        s.ball('lava', (s.rnd.uniform(-1.4, 1.4), s.rnd.uniform(.0, .08), s.rnd.uniform(-1.0, .8)), s.rnd.uniform(.012, .03), k=.004)
    s.group(True)
    for i in range(14):
        a = pi*i/13
        s.box('brick', (-cos(a)*1.05, .55 + sin(a)*1.05, -1.3), (.15, .11, .14), .025, roll=pi/2 - a, k=.008)
    for d in (-1, 1):
        for i in range(4): s.box('brick', (d*1.05, .08 + i*.14, -1.3), (.15, .065, .14), .02, k=.008)
    s.glow((0, .7, -1.3), (.5, .14, .015), .75)
    spine = [(0, .66, .56), (0, .4, .3), (-.08, .34, -.05), (.06, .31, -.38), (.34, .24, -.6), (.66, .24, -.52), (.82, .4, -.24), (.74, .66, -.1), (.58, .72, -.08)]
    rad = [.13, .19, .21, .17, .12, .085, .062, .04, .012]
    s.group()
    sm = s.chain('skin', spine, rad, k=.08, n=8)
    s.chain('belly', [(x, y - r*.55, z + r*.2) for (x, y, z), r in zip(spine[:5], rad[:5])], [r*.62 for r in rad[:5]], k=.03, n=8)
    H = (0, .79, .68)
    s.group()
    s.ell('skin', H, (.21, .13, .2), 0, -.15, 0, k=.06)
    s.ell('skin', add(H, (0, -.03, .13)), (.15, .085, .13), 0, -.1, 0, k=.07)
    s.ell('belly', add(H, (0, -.092, .06)), (.15, .055, .17), 0, -.1, 0, k=.03)
    s.chain('lava', [add(H, (-.175, -.035, .08)), add(H, (-.1, -.055, .2)), add(H, (0, -.052, .255)), add(H, (.1, -.055, .2)), add(H, (.175, -.035, .08))], [.006, .011, .012, .011, .006], k=.008)
    for d in (-1, 1):
        s.ball('skin', add(H, (d*.13, .085, .04)), .082, k=.05)
        s.eye(add(H, (d*.14, .1, .085)), .05, (d*.65, .15, .75), slit=True)
        s.chain('skin', [add(H, (d*.08, .14, .11)), add(H, (d*.17, .17, .08)), add(H, (d*.21, .11, .02))], [.02, .032, .018], k=.015)
        s.ball('lava', add(H, (d*.045, .03, .253)), .012, k=.003)
    for d in (-1, 1):
        for z, fw in ((.26, .28), (-.34, .08)):
            s.group()
            a = (d*.1, .36, z); el = (d*.42, .38, z + fw*.2); w = (d*.52, .09, z + fw)
            s.chain('skin', [a, el, w], [.1, .068, .048], k=.05)
            for j in (-1.5, -.5, .5, 1.5):
                t = (w[0] + d*.1 + j*.02, .05, w[2] + j*.085 + .05)
                s.chain('skin', [w, lerp(w, t, .6), t], [.036, .024, .02], k=.012, n=3)
                s.ball('lava', (t[0], .052, t[2] + .012), .016, k=.004)
    s.group()
    for i, (p, r) in enumerate(sm):
        if i % 3 or r < .04 or i > len(sm) - 8: continue
        for d in (-1, 1):
            a = d*s.rnd.uniform(.35, .9)
            q = (p[0] + sin(a)*r*.93, p[1] + cos(a)*r*.93, p[2])
            s.oell('lava', q, (r*.2, r*.34, .012), (0, 0, 1), (sin(a), cos(a), 0), k=.012)
    for i in range(1, len(sm) - 4, 2):
        p, r = sm[i]
        s.cone('lava', (p[0], p[1] + r*.75, p[2]), (p[0], p[1] + r + .09 + r*.35, p[2] - .06), r*.22, .002, k=.012)
    s.glow((0, .7, .95), (.35, .09, .008), .25)
    s.motes((1.4, .5, .06), 110, (.003, .012))
    return s

# 34 · Serpiente Cometa: serpiente celeste que cruza el cielo dejando una estela.
def cometa():
    s = S(-.3, 127)
    s.look(12, ((.002, .002, .01), (.012, .012, .045)), (.08, .08, .15), sun=(-.55, .55, .65), sunc=(1.4, 1.35, 1.5), rim=(.65, .45, -.6), rimc=(.5, 1.0, 2.0), A=(.015, .05, .14), B=(.11, .02, .12), seed=37)
    s.cam(2.7, aper=75, fill=.76)
    s.mat('scale', (.025, .06, .22), (.04, .2, .42), spec=1.4, gloss=55, tex=2, scale=20, bump=.014)
    s.mat('belly', (.5, .6, .72), (.3, .42, .6), spec=.9, gloss=45, tex=2, scale=14, bump=.01)
    s.mat('mane', (.3, .8, 1.0), (.75, .95, 1.0), emis=1.15, tex=1, scale=30)
    s.mat('gold', (.8, .55, .16), spec=1.8, gloss=60, emis=.2, tex=4, scale=20, bump=.006)
    s.mat('star', (1.0, .92, .7), emis=2.0)
    s.mat('mouth', (.1, .015, .06), spec=.4)
    s.mat('tooth', (.8, .8, .85), spec=1.0)
    s.mat('cloud', (.08, .08, .16), (.15, .13, .24), tex=4, scale=5, bump=.05)
    s.eyemats((1.0, .75, .15), 1.6)
    s.group(True)
    for i in range(46):
        x = s.rnd.uniform(-2.0, 2.0); z = s.rnd.uniform(-1.4, .5)
        s.ell('cloud', (x, -.22 + s.rnd.uniform(-.08, .1), z), (s.rnd.uniform(.16, .38), s.rnd.uniform(.1, .2), s.rnd.uniform(.15, .3)), k=.12)
    pts = [(.0, 2.0, .42), (-.14, 1.8, .14), (-.62, 1.66, -.1), (-.66, 1.18, -.12), (-.14, .94, .08), (.52, .98, .04), (.82, .66, -.16), (.5, .36, -.14), (-.1, .42, .0), (-.6, .26, .14), (-.98, .46, .02)]
    rad = [.11, .14, .165, .175, .175, .16, .135, .11, .085, .055, .02]
    s.group()
    sm = s.chain('scale', pts, rad, k=.04, n=9)
    s.chain('belly', [(x, y - r*.42, z + r*.7) for (x, y, z), r in zip(pts, rad)], [r*.52 for r in rad], k=.02, n=9)
    s.group()
    for i in range(2, len(sm) - 3, 3):
        p, r = sm[i]
        u = nz(sub(sm[i+1][0], p)); up = nz(cross(u, (0, 0, 1)))
        if up[1] < 0: up = mul(up, -1)
        b = add(p, mul(up, r*.8))
        s.cone('mane', b, add(b, mul(up, r*.95), mul(u, r*.9)), r*.22, .002, k=.012)
        if i % 9 == 2: s.ball('star', add(p, (0, 0, r*.97)), r*.11, k=.002)
    H = (.04, 2.12, .5)
    s.group()
    s.ell('scale', H, (.15, .135, .17), k=.05)
    s.chain('scale', [add(H, (0, .0, .08)), add(H, (0, -.03, .24)), add(H, (0, -.05, .36))], [.11, .072, .05], k=.04)
    s.chain('belly', [add(H, (0, -.09, .0)), add(H, (0, -.15, .17)), add(H, (0, -.18, .3))], [.08, .048, .028], k=.02)
    s.ell('mouth', add(H, (0, -.098, .2)), (.05, .028, .13), 0, .25, 0, k=.008)
    for d in (-1, 1):
        s.chain('scale', [add(H, (d*.05, .085, .2)), add(H, (d*.12, .1, .07)), add(H, (d*.16, .09, -.05))], [.026, .046, .028], k=.02)
        s.eye(add(H, (d*.125, .035, .11)), .038, (d*.7, 0, .7), slit=True)
        s.cone('tooth', add(H, (d*.038, -.07, .31)), add(H, (d*.042, -.135, .32)), .013, .001, k=.003)
        s.chain('gold', [add(H, (d*.08, .11, .02)), add(H, (d*.17, .3, -.1)), add(H, (d*.25, .34, -.32)), add(H, (d*.24, .5, -.46))], [.035, .026, .016, .002], k=.01)
        s.chain('mane', [add(H, (d*.06, -.03, .34)), add(H, (d*.3, -.05, .38)), add(H, (d*.45, -.27, .2)), add(H, (d*.66, -.22, .05))], [.012, .01, .006, .001], k=.004, n=7)
    s.group(fur=.02, freq=36, flow=(-1, -.3, -.5))
    for i in range(34):
        a = -2.3 + i*4.6/33
        b = add(H, (sin(a)*.12, cos(a)*.1, -.07))
        L = s.rnd.uniform(.28, .5)
        s.chain('mane', [b, add(b, (sin(a)*L*.5 - .1, cos(a)*L*.4, -L*.55)), add(b, (sin(a)*L*.55 - .34, cos(a)*L*.35 - .08, -L*.9))], [.026, .02, .002], k=.012)
    end = pts[-1]
    for i in range(22):
        a = s.rnd.uniform(-.7, .9); L = s.rnd.uniform(.3, .75)
        s.chain('mane', [end, add(end, (-L*.45, L*.45*sin(a) + .1, s.rnd.uniform(-.15, .1))), add(end, (-L*.7, L*sin(a) + .3, s.rnd.uniform(-.2, .1)))], [.022, .016, .001], k=.008, n=4)
    s.glow(end, (.25, .7, 1.0), .28); s.glow(H, (.05, .12, .3), .4)
    for i in range(70):
        t = s.rnd.random()
        p = add(end, (-s.rnd.uniform(0, .8), s.rnd.uniform(-.1, 1.2)*t, s.rnd.uniform(-.3, .2)))
        s.glow(p, (.45, .8, 1.0), s.rnd.uniform(.004, .016))
    s.motes((.8, .85, 1.0), 90, (.002, .01), ((-1.8, 1.8), (0, 3.0), (-1.5, .8)))
    return s

# 35 · Oso Constelación: oso inmenso de pelaje nocturno surcado de estrellas.
def oso():
    s = S(-.45, 131)
    s.look(12, ((.002, .004, .012), (.014, .028, .06)), (.07, .09, .15), sun=(-.6, .55, .55), sunc=(1.1, 1.2, 1.5), rim=(.65, .5, -.55), rimc=(.55, 1.1, 2.2), A=(.012, .07, .09), B=(.07, .03, .13), seed=43)
    s.cam(2.2, aper=80, fill=.7)
    s.mat('fur', (.012, .018, .048), (.035, .055, .13), spec=.3, gloss=18, tex=1, scale=40, bump=.012)
    s.mat('muzzle', (.08, .1, .2), (.14, .17, .3), spec=.2, tex=1, scale=55, bump=.008)
    s.mat('nose', (.012, .012, .02), spec=1.3, gloss=60, tex=5, scale=35, bump=.01)
    s.mat('star', (.75, .9, 1.0), emis=2.2)
    s.mat('line', (.25, .55, .9), emis=1.0)
    s.mat('claw', (.55, .65, .85), spec=1.2, gloss=60, emis=.15)
    s.mat('snow', (.28, .36, .55), (.4, .48, .68), tex=4, scale=16, bump=.02)
    s.mat('pine', (.008, .022, .03), (.015, .04, .05), tex=1, scale=20, bump=.02)
    s.eyemats((.3, .8, 1.0), 1.4)
    s.ground((.1, .14, .25), (.2, .27, .42), 'snow')
    s.group(True)
    for x, z, h in [(-1.7, -1.7, 1.4), (-1.3, -2.2, 1.9), (1.65, -2.0, 1.7), (2.0, -1.3, 1.0)]:
        for i in range(6):
            y = .1 + i*h/6
            s.cone('pine', (x, y, z), (x, y + h/4, z), h*.22*(1 - i/8), .01, k=.02)
    s.group(fur=.032, freq=34, flow=(0, -1, -.3))
    s.ell('fur', (0, .86, -.14), (.55, .56, .6), 0, -.55, 0, k=.14)
    s.ell('fur', (0, 1.26, .06), (.46, .46, .42), k=.22)
    s.ell('fur', (0, 1.55, -.14), (.3, .25, .28), k=.22)
    for d in (-1, 1):
        s.ell('fur', (d*.43, .42, -.18), (.27, .36, .42), 0, .2, 0, k=.1)
        s.ell('fur', (d*.5, .12, .22), (.18, .13, .27), k=.08)
        s.chain('fur', [(d*.32, 1.3, .08), (d*.38, .76, .36), (d*.34, .2, .5)], [.21, .14, .12], k=.1)
        s.ell('fur', (d*.34, .1, .57), (.16, .11, .19), k=.05)
    H = (0, 1.72, .36)
    s.group(fur=.016, freq=55, flow=(0, 0, -1))
    s.ell('fur', H, (.27, .245, .25), k=.09)
    for d in (-1, 1):
        s.ball('fur', add(H, (d*.2, .21, -.04)), .098, k=.04)
        s.ell('fur', add(H, (d*.12, -.07, .09)), (.13, .11, .11), k=.09)
    s.group(fur=.004, freq=90, flow=(0, 0, -1))
    s.chain('muzzle', [add(H, (0, -.04, .12)), add(H, (0, -.085, .28)), add(H, (0, -.095, .34))], [.14, .093, .075], k=.05)
    s.ell('muzzle', add(H, (0, -.155, .22)), (.085, .05, .11), k=.03)
    s.group()
    s.ell('nose', add(H, (0, -.06, .41)), (.062, .045, .042), k=.008)
    s.chain('nose', [add(H, (-.072, -.172, .32)), add(H, (0, -.148, .385)), add(H, (.072, -.172, .32))], [.008, .01, .008], k=.006)
    s.chain('nose', [add(H, (0, -.09, .42)), add(H, (0, -.145, .395))], [.008, .008], k=.004)
    for d in (-1, 1):
        s.eye(add(H, (d*.11, .045, .22)), .03, (d*.3, 0, 1), lid='fur')
        s.chain('fur', [add(H, (d*.05, .085, .25)), add(H, (d*.12, .115, .25)), add(H, (d*.19, .09, .19))], [.02, .036, .018], k=.02)
        for t in (-1.5, -.5, .5, 1.5):
            s.claw('claw', (d*.34 + t*.062, .07, .74 - abs(t)*.02), (t*.15, -.1, 1), .11, .022)
    s.group()
    stars = [[(-.2, 1.47, .43), (-.3, 1.2, .47), (-.12, 1.06, .5), (.14, 1.14, .5), (.26, 1.36, .45), (.12, 1.52, .42)],
             [(-.53, 1.1, .3), (-.52, .82, .46), (-.45, .52, .58)], [(.5, 1.12, .3), (.55, .84, .45), (.47, .5, .58)]]
    stars[0] = [(x, y, z + .02) for x, y, z in stars[0]]
    for seq in stars:
        for p in seq:
            s.glow(add(p, (0, 0, .07)), (.65, .9, 1.3), s.rnd.uniform(.02, .038))
        for a, b in zip(seq, seq[1:]):
            for i in range(1, 12): s.glow(add(lerp(a, b, i/12), (0, 0, .07)), (.2, .45, .85), .007)
    for i in range(46):
        a = s.rnd.uniform(-2.2, 2.2); y = s.rnd.uniform(.3, 1.6)
        s.glow((sin(a)*.62, y, cos(a)*.5), (.55, .8, 1.2), s.rnd.uniform(.004, .012))
    s.motes((.65, .85, 1.0), 100, (.002, .011), ((-1.8, 1.8), (0, 3.0), (-1.5, .9)))
    return s

M = {28: libro, 29: ciervo, 30: cangrejo, 31: ent, 32: polilla, 33: salamandra, 34: cometa, 35: oso}
