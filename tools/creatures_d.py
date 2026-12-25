from lib import *

# 20 · Medusa Farol: medusa de luz que flota sobre una calle dormida.
def medusa():
    s = S(.2, 59)
    s.look(1, ((.008, .007, .03), (.07, .035, .12)), (.07, .06, .12), sun=(-.5, .65, .55), sunc=(.9, .8, 1.2), rim=(.6, .45, -.65), rimc=(1.5, .4, .9), fog=((.05, .03, .09), .05), A=(1.0, .5, .2), B=(.2, .1, .3), seed=14)
    s.cam(2.55, aper=80, fill=.72)
    s.mat('bell', (.95, .3, .55), (.55, .2, .7), spec=1.6, gloss=80, tex=6, scale=8, bump=.008)
    s.mat('core', (1.0, .55, .25), (1.0, .8, .45), emis=1.9, tex=4, scale=10)
    s.mat('rimm', (1.0, .45, .75), emis=1.0, tex=4, scale=20)
    s.mat('arm', (.75, .22, .5), (.45, .12, .45), spec=1.2, gloss=60, tex=6, scale=11, bump=.012)
    s.mat('thread', (.75, .5, 1.0), emis=.8, tex=4, scale=30)
    s.mat('cobble', (.035, .032, .05), (.11, .09, .13), spec=.7, gloss=45, tex=2, scale=5, bump=.04)
    s.mat('iron', (.02, .018, .024), spec=.9, gloss=35, tex=4, scale=20, bump=.01)
    s.mat('lamp', (1.0, .6, .2), emis=1.4)
    s.group(True); s.box('cobble', (0, -.55, -1.2), (9, .5, 5), .05)
    s.group(True)
    s.chain('iron', [(-1.25, -.1, -.9), (-1.25, 1.2, -.9), (-1.25, 2.0, -.9)], [.055, .035, .03], k=.01)
    s.chain('iron', [(-1.25, 2.0, -.9), (-1.12, 2.22, -.9), (-.92, 2.15, -.9)], [.028, .022, .018], k=.01)
    s.box('lamp', (-.92, 1.96, -.9), (.075, .1, .075), .02); s.cone('iron', (-.92, 2.1, -.9), (-.92, 2.19, -.9), .14, .02, k=.01)
    s.box('iron', (-.92, 1.83, -.9), (.09, .015, .09), .006)
    s.glow((-.92, 1.96, -.8), (.55, .28, .06), .24)
    C = (.02, 1.85, 0)
    s.group()
    s.ell('bell', C, (.62, .42, .6), 0, -.1, .06, k=.02)
    s.ell('bell', add(C, (0, .17, 0)), (.42, .34, .4), k=.14)
    s.group()
    s.ell('core', add(C, (0, -.02, .42)), (.13, .17, .1), k=.08)
    for d in (-1, 1): s.ell('core', add(C, (d*.2, -.04, .37)), (.06, .12, .06), 0, 0, d*.5, k=.07)
    s.group()
    for i in range(14):
        a = i*2*pi/14
        s.chain('core', [add(C, (cos(a)*.12, .42, sin(a)*.12)), add(C, (cos(a)*.42, .26, sin(a)*.41)), add(C, (cos(a)*.62, -.02, sin(a)*.6))], [.006, .012, .008], k=.006, n=5)
    for i in range(34):
        a = i*2*pi/34
        p = add(C, (cos(a)*.6, -.14 + .03*cos(a*11), sin(a)*.58))
        s.ball('bell', p, .08, k=.06); s.ball('rimm', add(p, (cos(a)*.04, -.07, sin(a)*.04)), .024, k=.01)
    for i in range(4):
        s.group(fur=.022, freq=20, flow=(0, 1, 0))
        a = i*pi/2 + .6
        pts = [add(C, (cos(a)*.12, -.18, sin(a)*.12)), add(C, (cos(a)*.22, -.55, sin(a)*.2)), add(C, (cos(a + .7)*.2, -.92, sin(a + .7)*.18)), add(C, (cos(a + 1.6)*.26, -1.24, sin(a + 1.6)*.22)), add(C, (cos(a + 2.1)*.2 + .12, -1.55, sin(a + 2.1)*.2))]
        s.chain('arm', pts, [.085, .07, .052, .03, .005], k=.03, n=7)
    for i in range(16):
        s.group()
        a = i*2*pi/16 + .1; ph = s.rnd.uniform(0, 6.28); L = s.rnd.uniform(1.25, 1.75)
        pts = [add(C, (cos(a)*(.56 + .1*t*t) + sin(t*9 + ph)*.07*t + .22*t*t, -.16 - L*t, sin(a)*.54 + cos(t*8 + ph)*.06*t)) for t in (0, .2, .4, .6, .8, 1)]
        s.chain('thread', pts, [.011, .01, .008, .007, .005, .002], k=0, n=5)
    s.glow(add(C, (0, -.1, .5)), (.5, .16, .12), .45)
    s.motes((1.0, .45, .7), 70)
    return s

# 21 · Erizo Cardo: erizo de púas largas rematadas en flores de cardo.
def erizo():
    s = S(-.75, 61)
    s.look(5, ((.11, .17, .34), (.6, .45, .34)), (.13, .12, .14), sun=(-.65, .55, .5), sunc=(2.0, 1.65, 1.15), rimc=(1.2, .8, .55), fog=((.4, .3, .22), .04), A=(.02, .065, .016), B=(.36, .34, .28), seed=16)
    s.cam(1.5, lift=.16, aper=110, fill=.58)
    s.mat('spine', (.05, .03, .018), (.15, .095, .05), spec=.6, gloss=35, tex=1, scale=40, bump=.006)
    s.mat('tip', (.62, .52, .36), spec=.6, gloss=35, tex=4, scale=20)
    s.mat('fur', (.4, .26, .13), (.2, .12, .055), tex=1, scale=50, bump=.008)
    s.mat('skin', (.28, .15, .1), spec=.35, gloss=25, tex=5, scale=20, bump=.008)
    s.mat('nose', (.02, .012, .012), spec=1.2, gloss=60, tex=5, scale=40, bump=.012)
    s.mat('petal', (.45, .07, .48), (.7, .2, .55), tex=1, scale=40, bump=.006)
    s.mat('calyx', (.06, .13, .03), (.12, .2, .05), tex=2, scale=30, bump=.012)
    s.mat('claw', (.1, .07, .05), spec=.8, gloss=40)
    s.eyemats((.06, .03, .015))
    s.ground((.035, .055, .012), (.11, .12, .032), 'soil'); s.grass((.02, .06, .008), (.16, .22, .05), n=200, h=(.08, .24), hole=.6)
    s.group(fur=.022, freq=34, flow=(0, -.4, -1))
    s.ell('fur', (0, .44, -.1), (.47, .39, .56), k=.14)
    s.ell('fur', (0, .42, .3), (.28, .26, .26), k=.14)
    s.group(fur=.008, freq=75, flow=(0, 0, -1))
    s.chain('fur', [(0, .44, .42), (0, .39, .64), (0, .355, .8)], [.19, .09, .045], k=.07)
    s.group()
    s.ell('nose', (0, .362, .842), (.05, .043, .038), k=.01)
    s.chain('nose', [(-.07, .31, .69), (0, .3, .77), (.07, .31, .69)], [.005, .008, .005], k=.006)
    for d in (-1, 1):
        s.eye((d*.13, .485, .595), .031, (d*.7, .1, .75), lid='skin')
        s.chain('skin', [(d*.17, .58, .41), (d*.25, .68, .37), (d*.27, .7, .34)], [.062, .058, .032], k=.03)
        for z in (.3, -.36):
            s.chain('skin', [(d*.26, .22, z), (d*.3, .07, z + .08)], [.085, .052], k=.04)
            for j in (-1, 0, 1):
                t = (d*.3 + j*.042, .032, z + .17)
                s.chain('skin', [(d*.3, .07, z + .08), t], [.032, .018], k=.01, n=2); s.claw('claw', t, (j*.2, -.2, 1), .06, .01)
        for j in range(4):
            s.chain('tip', [(d*.04, .355 - .012*j, .76), (d*(.2 + .02*j), .36 - .04*j, .78 - .05*j)], [.0022, .0006], k=0, n=1)
    for gx in (-1, 0, 1):
        for gz in (0, 1):
            s.group()
            for i in range(300):
                th = s.rnd.uniform(.02, 1.5); ph = s.rnd.uniform(-pi, pi)
                n = (sin(th)*sin(ph), cos(th), sin(th)*cos(ph))
                p = (n[0]*.45, .44 + n[1]*.37, -.1 + n[2]*.54)
                if (1 if p[0] > .15 else -1 if p[0] < -.15 else 0) != gx or (1 if p[2] > -.1 else 0) != gz: continue
                if p[2] > .27 and p[1] < .66: continue
                dv = nz(add(n, (0, .1, -.55)))
                e = add(p, mul(dv, s.rnd.uniform(.2, .34)))
                s.cone('spine', p, e, .014, .004, k=.006); s.cone('tip', lerp(p, e, .82), add(e, mul(dv, .03)), .007, .001, k=.004)
    for x, y, z, sc in ((-.2, .96, -.12, 1.0), (.2, .9, -.34, .85), (.02, .85, -.6, .75), (.3, .84, .06, .65), (-.34, .77, -.45, .7)):
        s.group()
        s.chain('calyx', [(x*.8, y - .22, z), (x, y - .07, z)], [.014, .016], k=.01)
        s.ell('calyx', (x, y, z), (.07*sc, .078*sc, .07*sc), k=.01)
        for i in range(34):
            a = s.rnd.uniform(0, 6.28); b = s.rnd.uniform(0, .75)
            dv = (sin(b)*cos(a), cos(b), sin(b)*sin(a))
            s.cone('petal', (x, y + .05*sc, z), add((x, y + .05*sc, z), mul(dv, s.rnd.uniform(.11, .17)*sc)), .011*sc, .005*sc, k=.006)
    s.group(True)
    for x, z, h in [(-1.0, -.6, .7), (1.05, -.9, .95), (.95, .2, .4), (-1.3, -1.4, 1.2)]:
        s.chain('calyx', [(x, 0, z), (x + .05, h*.6, z), (x, h, z)], [.018, .013, .01], k=.01)
        s.ell('calyx', (x, h, z), (.055, .06, .055), k=.01)
        for i in range(16):
            a = s.rnd.uniform(0, 6.28); b = s.rnd.uniform(0, .8)
            s.cone('petal', (x, h + .04, z), (x + sin(b)*cos(a)*.11, h + .04 + cos(b)*.11, z + sin(b)*sin(a)*.11), .01, .005, k=.006)
    s.motes((1.0, .8, .4), 25)
    return s

# 22 · Topo Minero: topo con casco y candil, rodeado de gemas en una galería.
def topo():
    s = S(-.4, 67)
    s.look(2, ((.01, .006, .004), (.03, .018, .012)), (.085, .065, .06), sun=(-.5, .55, .65), sunc=(1.8, 1.45, 1.05), rim=(.7, .4, -.6), rimc=(.4, .65, 1.4), A=(.09, .052, .03), B=(.2, .11, .28), seed=5)
    s.cam(1.85, aper=90, fill=.68)
    s.mat('fur', (.045, .034, .045), (.11, .085, .095), spec=.25, gloss=15, tex=1, scale=55, bump=.008)
    s.mat('snout', (.55, .2, .2), (.4, .13, .15), spec=.5, gloss=30, tex=5, scale=25, bump=.012)
    s.mat('paw', (.5, .24, .19), (.33, .14, .11), spec=.35, gloss=25, tex=5, scale=18, bump=.012)
    s.mat('claw', (.6, .5, .38), spec=.9, gloss=50, tex=4, scale=30)
    s.mat('helm', (.45, .25, .04), (.2, .11, .02), spec=1.4, gloss=35, tex=4, scale=11, bump=.014)
    s.mat('lens', (1.0, .9, .55), emis=2.0)
    s.mat('leather', (.09, .045, .02), spec=.25, tex=5, scale=16, bump=.012)
    s.mat('wood', (.14, .08, .035), (.06, .032, .014), tex=1, scale=20, bump=.02, flow=(0, 1, 0))
    s.mat('iron', (.12, .12, .13), spec=1.4, gloss=40, tex=4, scale=16, bump=.008)
    s.mat('gem1', (.08, .3, .8), (.2, .6, 1.0), spec=2.2, gloss=130, emis=.45, tex=4, scale=12)
    s.mat('gem2', (.8, .06, .2), (1.0, .2, .35), spec=2.2, gloss=130, emis=.42, tex=4, scale=12)
    s.eyemats((.04, .02, .02))
    s.ground((.045, .028, .018), (.14, .09, .05), 'rock'); s.pebbles('_g', 60, hole=.6, size=(.04, .14))
    s.group(True)
    for x in (-1.35, 1.35):
        s.box('wood', (x, 1.3, -1.1), (.1, 1.4, .1), .025)
    s.box('wood', (0, 2.66, -1.1), (1.6, .1, .12), .025)
    s.group(fur=.03, freq=46, flow=(0, -1, 0))
    s.ell('fur', (0, .66, -.08), (.45, .57, .4), 0, .12, 0, k=.14)
    s.ell('fur', (0, 1.14, .08), (.3, .29, .29), k=.2)
    s.group(fur=.008, freq=75, flow=(0, 0, -1))
    s.chain('fur', [(0, 1.14, .2), (0, 1.07, .43), (0, 1.03, .6)], [.2, .11, .062], k=.08)
    s.group()
    s.ell('snout', (0, 1.035, .655), (.072, .062, .055), k=.01)
    for i in range(12):
        a = i*pi/6
        s.cone('snout', (cos(a)*.05, 1.035 + sin(a)*.043, .68), (cos(a)*.088, 1.035 + sin(a)*.076, .71), .014, .004, k=.008)
    for d in (-1, 1):
        s.ball('leather', (d*.03, 1.035, .715), .014, k=.003)
        s.eye((d*.13, 1.2, .355), .024, (d*.5, .05, 1), lid='fur')
        s.cone('claw', (d*.035, .965, .57), (d*.037, .9, .56), .016, .006, k=.004)
        for j in range(4): s.chain('claw', [(d*.06, 1.02 - .012*j, .59), (d*(.3 + .02*j), 1.05 - .06*j, .54)], [.0022, .0006], k=0, n=1)
    # patas excavadoras
    for d in (-1, 1):
        s.group()
        s.chain('fur', [(d*.34, .9, .02), (d*.52, .66, .2)], [.15, .09], k=.07)
        s.ell('paw', (d*.53, .6, .3), (.14, .165, .07), 0, -.2, d*.3, k=.04)
        for j in range(5):
            a = (j - 2)*.34 + d*.5
            b = (d*.53 + sin(a)*.12, .6 + cos(a)*.14, .32)
            t = (d*.53 + sin(a)*.21, .6 + cos(a)*.25, .37)
            s.chain('paw', [(d*.53, .6, .31), b], [.052, .036], k=.02, n=2)
            s.chain('claw', [b, t, add(t, (sin(a)*.035, cos(a)*.02, .07))], [.027, .015, .002], k=.006, n=3)
        s.chain('paw', [(d*.23, .2, .14), (d*.3, .06, .3)], [.09, .065], k=.04)
        for j in (-1, 0, 1): s.claw('claw', (d*.3 + j*.055, .05, .34), (j*.2, -.1, 1), .1, .016)
    s.group()
    s.ell('helm', (0, 1.42, .06), (.29, .17, .3), 0, -.08, 0, k=.01)
    s.ell('helm', (0, 1.37, .09), (.37, .035, .38), 0, -.08, 0, k=.02)
    s.chain('leather', [(0, 1.4, .36), (0, 1.595, .06), (0, 1.43, -.24)], [.02, .022, .02], k=.006)
    s.cone('iron', (0, 1.46, .32), (0, 1.47, .42), .085, .1, k=.006); s.ball('lens', (0, 1.47, .42), .072, k=.001)
    s.chain('leather', [(-.27, 1.36, .14), (-.24, 1.0, .25), (-.06, .92, .42)], .012, k=.006)
    s.group()
    s.chain('leather', [(-.36, .92, .18), (0, .62, .36), (.33, .4, .22)], .034, k=.012)
    s.ell('leather', (.34, .34, .3), (.14, .15, .1), k=.03)
    s.ell('helm', (.34, .4, .39), (.035, .025, .02), k=.004)
    s.group()
    s.cone('wood', (-.72, .03, .5), (-.6, 1.12, .12), .032, .03, k=.008)
    s.chain('iron', [(-.97, .94, .16), (-.62, 1.16, .11), (-.28, 1.02, .08)], [.006, .06, .006], k=.012, n=8)
    def gems(p, m, sc):
        for i in range(6):
            a = i*1.05 + p[0]; dv = nz((cos(a)*.55, 1.0, sin(a)*.55)) if i else (0, 1, 0)
            L = sc*(.34 if i == 0 else s.rnd.uniform(.14, .26))
            s.cone(m, p, add(p, mul(dv, L)), sc*.065, sc*.05, k=.005)
            s.cone(m, add(p, mul(dv, L)), add(p, mul(dv, L + sc*.1)), sc*.05, .002, k=.004)
    s.group(True)
    gems((.82, .02, .3), 'gem1', 1.0); gems((-1.05, .02, -.15), 'gem2', .85); gems((1.15, .5, -1.0), 'gem2', 1.3); gems((-.85, .9, -1.2), 'gem1', 1.0)
    s.glow((.82, .3, .42), (.04, .14, .5), .2); s.glow((-1.05, .25, 0), (.4, .02, .08), .18)
    s.glow((0, 1.47, .53), (.55, .42, .16), .12)
    s.motes((.8, .6, .35), 40)
    return s

# 23 · Cerdito Bellota: lechón rayado de bosque, con una bellota y caperuzas de hoja.
def cerdito():
    s = S(-.55, 71)
    s.look(0, ((.08, .09, .08), (.45, .28, .11)), (.12, .1, .08), sun=(-.6, .6, .5), sunc=(2.0, 1.55, 1.0), rimc=(1.4, .8, .35), fog=((.3, .18, .07), .05), A=(.02, .012, .005), B=(.36, .22, .08), seed=20)
    s.cam(1.5, lift=.13, aper=105, fill=.56)
    s.mat('skin', (.55, .25, .18), (.4, .17, .12), spec=.3, gloss=22, tex=5, scale=22, bump=.007)
    s.mat('fuzz', (.5, .28, .17), (.34, .17, .09), tex=1, scale=55, bump=.008)
    s.mat('stripe', (.075, .03, .012), (.12, .055, .025), tex=1, scale=55, bump=.008)
    s.mat('snout', (.62, .24, .22), spec=.55, gloss=30, tex=5, scale=28, bump=.012)
    s.mat('dark', (.06, .022, .018), tex=5)
    s.mat('hoof', (.07, .045, .03), spec=1.0, gloss=45, tex=4, scale=20)
    s.mat('nut', (.3, .13, .025), (.18, .075, .012), spec=.9, gloss=45, tex=1, scale=30, bump=.004, flow=(0, 1, 0))
    s.mat('capn', (.13, .08, .03), (.07, .04, .015), tex=2, scale=34, bump=.016)
    s.mat('leafa', (.4, .14, .015), (.5, .28, .02), spec=.15, tex=5, scale=16, bump=.01)
    s.mat('leafb', (.26, .04, .008), (.36, .1, .01), spec=.15, tex=5, scale=16, bump=.01)
    s.mat('bark', (.035, .022, .014), (.11, .07, .04), tex=4, scale=12, bump=.045)
    s.eyemats((.07, .035, .015))
    s.ground((.05, .028, .012), (.14, .085, .03), 'soil')
    s.group(fur=.018, freq=42, flow=(0, -.3, -1))
    s.ell('fuzz', (0, .55, -.2), (.37, .34, .5), k=.12)
    s.ell('fuzz', (0, .66, .24), (.28, .27, .27), k=.14)
    for d in (-1, 1):
        for x, y in ((.12, .87), (.265, .775), (.355, .62)):
            s.chain('stripe', [(d*x*.85, y, .12), (d*x, y + .02, -.22), (d*x*.85, y - .05, -.6)], [.03, .048, .02], k=.006)
    s.group(fur=.007, freq=80, flow=(0, 0, -1))
    s.ell('fuzz', (0, .74, .45), (.23, .22, .22), k=.05)
    s.chain('skin', [(0, .72, .55), (0, .655, .7), (0, .63, .77)], [.15, .108, .1], k=.06)
    s.group()
    s.ell('snout', (0, .628, .822), (.15, .125, .056), k=.008)
    for d in (-1, 1):
        s.ell('dark', (d*.06, .63, .875), (.03, .046, .022), 0, 0, d*.25, k=.004)
        s.eye((d*.12, .795, .635), .03, (d*.45, .05, 1), lid='skin')
        a, b, c = (d*.08, .93, .46), (d*.22, .87, .42), (d*.37, .86, .7)
        s.tri('fuzz', a, b, c, .024, k=.03); s.tri('skin', lerp(a, c, .3), lerp(b, c, .3), lerp(a, c, .92), .02, k=.012)
        s.chain('dark', [(d*.05, .555, .78), (d*.1, .575, .73), (d*.125, .61, .68)], [.008, .009, .006], k=.006)
        for z in (.26, -.44):
            s.chain('skin', [(d*.22, .38, z), (d*.23, .2, z + .03), (d*.23, .08, z + .05)], [.11, .065, .052], k=.05)
            for t in (-1, 1): s.cone('hoof', (d*.23 + t*.028, .075, z + .07), (d*.23 + t*.035, .015, z + .11), .032, .036, k=.006)
    s.group()
    s.chain('skin', [(0, .64, -.67), (.05, .72, -.78), (-.02, .8, -.74), (.02, .76, -.67), (.08, .72, -.73), (.1, .76, -.8)], [.038, .028, .024, .02, .016, .006], k=.012)
    def acorn(p, sc, tilt):
        s.group()
        s.ell('nut', p, (.1*sc, .13*sc, .1*sc), 0, 0, tilt, k=.01)
        up = (-sin(tilt), cos(tilt), 0)
        s.ell('capn', add(p, mul(up, .085*sc)), (.115*sc, .07*sc, .115*sc), 0, 0, tilt, k=.008)
        s.chain('capn', [add(p, mul(up, .14*sc)), add(p, mul(up, .21*sc), (.02*sc, 0, 0))], [.018*sc, .012*sc], k=.006)
    acorn((-.34, .12, .98), 1.0, 1.25); acorn((.5, .1, .7), .8, -1.4); acorn((-.72, .09, .2), .7, .9); acorn((.02, 1.05, .28), .62, .25)
    for gx in range(3):
        s.group(True)
        for i in range(32):
            x = -1.7 + gx*1.13 + s.rnd.uniform(0, 1.13); z = s.rnd.uniform(-1.6, 1.2)
            dv = (s.rnd.uniform(-1, 1), s.rnd.uniform(.02, .3), s.rnd.uniform(-1, 1))
            s.oell(s.rnd.choice(['leafa', 'leafb']), (x, .025, z), (.055, .1, .008), dv, (s.rnd.uniform(-.3, .3), 1, s.rnd.uniform(-.3, .3)), k=0)
    for x, z, h, r in [(-1.3, -1.2, 2.6, .2), (1.45, -1.8, 2.8, .25)]:
        s.trunk('bark', x, z, h, r, 1)
    s.motes((1.1, .75, .25), 40)
    return s

# 24 · Ajolote Soñador: ajolote rosado bajo el agua, con las branquias abiertas como plumas.
def ajolote():
    s = S(-.5, 73)
    s.look(2, ((.004, .03, .06), (.02, .12, .17)), (.09, .15, .19), sun=(-.35, .85, .4), sunc=(1.4, 1.6, 1.65), rim=(.6, .45, -.65), rimc=(.45, 1.2, 1.4), fog=((.015, .1, .15), .08), A=(.012, .06, .09), B=(.05, .2, .2), seed=17)
    s.cam(1.75, lift=.12, aper=100, fill=.62)
    s.mat('skin', (.72, .32, .36), (.55, .18, .27), spec=.9, gloss=45, tex=5, scale=18, bump=.007)
    s.mat('belly', (.78, .52, .46), (.66, .36, .36), spec=.8, gloss=40, tex=5, scale=22, bump=.006)
    s.mat('gill', (.55, .04, .14), (.75, .1, .2), spec=.9, gloss=40, tex=4, scale=20, bump=.008)
    s.mat('fin', (.7, .26, .4), (.5, .13, .3), spec=1.0, gloss=50, tex=1, scale=18, bump=.02)
    s.mat('spot', (.35, .08, .13), spec=.5, tex=5, scale=20)
    s.mat('bubble', (.6, .9, 1.0), spec=2.5, gloss=160, tex=6, scale=3)
    s.mat('weed', (.015, .09, .04), (.06, .2, .07), spec=.3, tex=1, scale=14, bump=.014, flow=(0, 1, 0))
    s.mat('rock', (.04, .055, .06), (.14, .16, .15), tex=4, scale=6, bump=.06)
    s.eyemats((.55, .28, .04), .3)
    s.ground((.07, .09, .08), (.18, .19, .14), 'sand'); s.pebbles('rock', 70, size=(.05, .16))
    s.group()
    s.chain('skin', [(0, .46, .22), (.02, .47, -.14), (.14, .48, -.5), (.46, .52, -.72), (.84, .66, -.68)], [.23, .24, .17, .085, .018], k=.12, n=8)
    s.ell('belly', (.02, .4, -.05), (.19, .17, .32), k=.1)
    s.chain('fin', [(0, .72, .02), (.06, .73, -.28), (.22, .67, -.56), (.52, .66, -.72), (.86, .7, -.68)], [.012, .03, .05, .045, .01], k=.07, n=6)
    for a, b in (((.14, .48, -.5), (.46, .52, -.72)), ((.46, .52, -.72), (.95, .7, -.66))):
        d = sub(b, a)
        s.oell('fin', lerp(a, b, .5), (.11, ln(d)*.62, .012), d, (.45, 0, .9), k=.04)
    s.group()
    H = (0, .66, .46)
    s.ell('skin', H, (.33, .215, .25), k=.1)
    s.ell('skin', add(H, (0, -.02, .1)), (.28, .16, .19), k=.1)
    s.ell('belly', add(H, (0, -.11, .06)), (.27, .11, .2), k=.08)
    s.chain('spot', [add(H, (-.21, -.045, .2)), add(H, (-.1, -.075, .285)), add(H, (0, -.082, .3)), add(H, (.1, -.075, .285)), add(H, (.21, -.045, .2))], [.006, .011, .012, .011, .006], k=.008)
    for d in (-1, 1):
        s.eye(add(H, (d*.19, .065, .19)), .04, (d*.6, .1, .8), lid='skin')
        s.ball('spot', add(H, (d*.06, .0, .292)), .012, k=.004)
    for d in (-1, 1):
        for j, (tx, ty, tz) in enumerate(((.62, .44, -.12), (.74, .15, -.06), (.64, -.14, -.02))):
            s.group()
            b = add(H, (d*.25, .08 - .09*j, -.08))
            m = add(H, (d*(.25 + tx*.55), .08 - .09*j + ty*.55, -.12 + tz*.4))
            e = add(H, (d*(.2 + tx*.82), .06 - .09*j + ty, -.2 + tz))
            path = s.chain('skin', [b, m, e], [.05, .03, .006], k=.015, n=8)
            for i, (p, r) in enumerate(path[2:], 2):
                for t in (-1, 1):
                    u = nz(sub(e, b)); side = nz(cross(u, (0, 0, 1)))
                    q = add(p, mul(side, t*(.13 - .004*i)), mul(u, .045), (0, 0, s.rnd.uniform(-.035, .035)))
                    s.chain('gill', [p, lerp(p, q, .55), q], [.014, .01, .004], k=.008, n=2)
    for d in (-1, 1):
        for z, fw in ((.2, .2), (-.3, -.08)):
            s.group()
            a = (d*.17, .4, z); e = (d*.42, .24, z + .08); w = (d*.5, .1, z + fw)
            s.chain('skin', [a, e, w], [.075, .045, .036], k=.04)
            for j in (-1.5, -.5, .5, 1.5):
                t = add(w, (d*(.09 - abs(j)*.012) + j*.012, -.07, j*.065 + .02))
                s.chain('skin', [w, add(lerp(w, t, .55), (0, .025, 0)), t], [.022, .014, .012], k=.008, n=3)
                s.ball('belly', t, .018, k=.006)
    s.group()
    for i in range(40):
        a = s.rnd.uniform(-1.6, 1.6); z = s.rnd.uniform(-.45, .15)
        s.ball('spot', (sin(a)*.232, .47 + cos(a)*.232, z), s.rnd.uniform(.006, .015), k=.015)
    for gx in (-1, 1):
        s.group(True)
        for i in range(8):
            x = gx*s.rnd.uniform(.85, 1.7); z = s.rnd.uniform(-1.6, -.4); h = s.rnd.uniform(.7, 2.0)
            s.chain('weed', [(x, 0, z), (x + .1, h*.33, z), (x - .08, h*.66, z), (x + .06, h, z)], [.035, .03, .022, .004], k=.02)
    for i in range(26):
        s.group(True)
        p = (s.rnd.uniform(-1.2, 1.2), s.rnd.uniform(.9, 2.4), s.rnd.uniform(-1.0, .5)); s.ball('bubble', p, s.rnd.uniform(.012, .055), k=0)
    s.motes((.6, .9, 1.0), 80, (.003, .009))
    return s

# 25 · Gato Campanero: gato negro bajo la lluvia, con un cascabel de bronce.
def gato():
    s = S(-.38, 79)
    s.look(9, ((.012, .016, .04), (.075, .085, .15)), (.085, .1, .16), sun=(-.6, .5, .6), sunc=(1.4, 1.45, 1.75), rim=(.75, .45, -.5), rimc=(1.3, 1.6, 2.4), fog=((.05, .065, .12), .05), A=(.008, .009, .018), B=(.5, .58, 1.0), seed=21)
    s.cam(2.0, aper=85, fill=.67)
    s.mat('fur', (.012, .011, .016), (.04, .035, .046), spec=.3, gloss=18, tex=1, scale=55, bump=.008)
    s.mat('inner', (.14, .055, .065), spec=.25, tex=5, scale=22, bump=.006)
    s.mat('nose', (.09, .035, .045), spec=.9, gloss=50, tex=5, scale=40, bump=.01)
    s.mat('whisk', (.55, .58, .68), spec=.6, gloss=30, emis=.18)
    s.mat('collar', (.22, .012, .016), spec=.5, gloss=30, tex=5, scale=22, bump=.008)
    s.mat('brass', (.62, .4, .07), (.36, .22, .03), spec=2.0, gloss=55, tex=4, scale=30, bump=.003)
    s.mat('tile', (.055, .03, .032), (.13, .06, .05), spec=1.0, gloss=60, tex=4, scale=8, bump=.025)
    s.mat('brick', (.07, .035, .03), (.035, .02, .022), spec=.3, tex=4, scale=9, bump=.04)
    s.eyemats((.75, .62, .02), .9)
    # tejado mojado
    for r_ in range(8):
        s.group(True)
        for i in range(17):
            x = -1.9 + i*.24 + (r_ % 2)*.12
            s.ell('tile', (x, -.07 - r_*.012, .9 - r_*.24), (.125, .062, .2), 0, .22, 0, k=.004)
    s.group(True)
    for i in range(9):
        for j in range(2): s.box('brick', (-1.35 + j*.27 + (i % 2)*.07 - .06, .06 + i*.13, -1.15), (.12, .055, .17), .012)
    s.box('tile', (-1.22, 1.27, -1.15), (.34, .05, .25), .015)
    s.group(fur=.022, freq=52, flow=(0, -1, -.35))
    s.ell('fur', (0, .52, -.18), (.3, .33, .34), 0, -.4, 0, k=.12)
    s.chain('fur', [(0, .55, -.18), (0, .88, .03), (0, 1.13, .13), (0, 1.3, .18)], [.29, .22, .14, .12], k=.14)
    for d in (-1, 1):
        s.ell('fur', (d*.22, .33, -.2), (.15, .27, .27), 0, .3, 0, k=.06)
        s.chain('fur', [(d*.11, .86, .18), (d*.11, .48, .27), (d*.11, .1, .3)], [.1, .065, .055], k=.06)
        s.ell('fur', (d*.11, .065, .35), (.075, .058, .1), k=.03)
        s.ell('fur', (d*.31, .065, .05), (.08, .058, .17), k=.03)
        for t in (-.035, 0, .035): s.ball('fur', (d*.11 + t, .045, .425), .028, k=.012)
    H = (0, 1.49, .22)
    s.group(fur=.012, freq=70, flow=(0, -.2, -1))
    s.ell('fur', H, (.23, .2, .2), k=.08)
    for d in (-1, 1):
        s.ell('fur', add(H, (d*.11, -.065, .08)), (.115, .09, .1), k=.07)
        s.ball('fur', add(H, (d*.045, -.075, .185)), .055, k=.025)
        a, b, c = add(H, (d*.04, .12, .0)), add(H, (d*.21, .06, -.04)), add(H, (d*.22, .39, -.02))
        s.tri('fur', a, b, c, .022, k=.035)
        s.tri('inner', add(H, (d*.085, .14, .013)), add(H, (d*.177, .1, -.01)), add(H, (d*.196, .31, .0)), .008, k=.004)
    s.group()
    s.ell('nose', add(H, (0, -.038, .232)), (.03, .022, .02), k=.006)
    s.chain('nose', [add(H, (-.05, -.108, .2)), add(H, (0, -.085, .235)), add(H, (.05, -.108, .2))], [.004, .007, .004], k=.004)
    for d in (-1, 1):
        e = add(H, (d*.094, .025, .183))
        s.oell('inner', add(e, (0, 0, -.012)), (.058, .045, .025), (d*.35, 1, 0), (d*.3, 0, 1), k=.004) if False else None
        s.eye(e, .044, (d*.28, 0, 1), slit=True, lid='fur')
        for j in range(4):
            s.chain('whisk', [add(H, (d*.07, -.07 - .012*j, .21)), add(H, (d*.27, -.05 - .045*j, .19)), add(H, (d*(.43 - .02*j), -.1 - .08*j, .11))], [.0028, .0018, .0006], k=0, n=3)
        for j in range(3):
            s.chain('whisk', [add(H, (d*(.07 + .03*j), .09, .17)), add(H, (d*(.13 + .05*j), .2, .2))], [.002, .0005], k=0, n=1)
    s.group(fur=.035, freq=38, flow=(-1, .2, 0))
    s.chain('fur', [(.05, .28, -.48), (.46, .14, -.3), (.58, .1, .14), (.42, .09, .44), (.14, .09, .55), (-.12, .13, .55), (-.26, .26, .55)], [.09, .105, .1, .09, .078, .06, .02], k=.06, n=7)
    s.group()
    for i in range(30):
        a = i*2*pi/30; b = (i + 1)*2*pi/30
        s.cone('collar', (cos(a)*.155, 1.265 - sin(a)*.04, .17 + sin(a)*.15), (cos(b)*.155, 1.265 - sin(b)*.04, .17 + sin(b)*.15), .024, .024, k=.008)
    s.group()
    s.ball('brass', (0, 1.135, .375), .08, k=.006)
    s.cone('brass', (0, 1.2, .37), (0, 1.23, .34), .022, .016, k=.006)
    s.box('collar', (0, 1.125, .452), (.066, .007, .012), .003); s.ball('collar', (0, 1.095, .447), .015, k=.002)
    s.glow((0, 1.135, .47), (.22, .13, .02), .09)
    s.motes((.6, .72, 1.2), 120, (.002, .007))
    return s

# 26 · Tetera Errante: tetera de porcelana con patas de latón que humea junto a la chimenea.
def tetera():
    s = S(.35, 83)
    s.look(6, ((.02, .011, .007), (.1, .052, .028)), (.11, .085, .07), sun=(-.55, .6, .6), sunc=(1.75, 1.45, 1.1), rim=(.75, .3, -.55), rimc=(1.5, .7, .25), A=(.075, .045, .03), B=(.85, .4, .1), seed=13)
    s.cam(1.9, aper=95, fill=.6)
    s.mat('porc', (.62, .6, .55), (.56, .52, .46), spec=2.0, gloss=110, tex=4, scale=9, bump=.0015)
    s.mat('blue', (.015, .045, .22), (.03, .09, .34), spec=1.8, gloss=100, tex=4, scale=20)
    s.mat('gold', (.55, .36, .09), spec=2.2, gloss=65, tex=4, scale=30, bump=.003)
    s.mat('brass', (.4, .24, .05), (.22, .13, .025), spec=1.6, gloss=45, tex=4, scale=22, bump=.01)
    s.mat('eyew', (1.0, .7, .25), emis=1.5)
    s.mat('steam', (.75, .72, .7), emis=.55, tex=4, scale=6)
    s.mat('wood', (.11, .052, .018), (.05, .022, .008), spec=.45, gloss=35, tex=1, scale=14, bump=.012, flow=(1, 0, 0))
    s.mat('cloth', (.22, .03, .025), (.13, .015, .015), tex=1, scale=40, bump=.008, flow=(1, 0, 0))
    s.group(True); s.box('wood', (0, -.55, -.5), (3, .5, 1.7), .03)
    for i in range(7): s.box('wood', (0, -.048, -1.6 + i*.45), (3, .004, .006), .001)
    s.group(True); s.box('cloth', (0, .008, .2), (.95, .008, .75), .004, yaw=.25)
    s.group()
    C = (0, .84, 0)
    s.ell('porc', C, (.52, .47, .52), k=.02)
    s.ell('porc', (0, .66, 0), (.44, .27, .44), k=.14)
    s.group()
    def ring(y, r, th, m):
        for i in range(48):
            a = i*2*pi/48; b = (i + 1)*2*pi/48
            s.cone(m, (cos(a)*r, y, sin(a)*r), (cos(b)*r, y, sin(b)*r), th, th, k=.004)
    ring(1.245, .28, .026, 'gold'); ring(.99, .506, .013, 'blue'); ring(.66, .482, .013, 'blue'); ring(.43, .3, .035, 'gold')
    s.ell('porc', (0, 1.27, 0), (.27, .09, .27), k=.01)
    s.ell('porc', (0, 1.35, 0), (.16, .08, .16), k=.05)
    s.ball('gold', (0, 1.47, 0), .065, k=.012)
    for i in range(14):
        a = i*2*pi/14
        cx, cz = cos(a), sin(a)
        for j in range(6):
            b = j*pi/3; p = (cx*.522 - cz*cos(b)*.052, .825 + sin(b)*.052, cz*.522 + cx*cos(b)*.052)
            s.ball('blue', p, .019, k=.008)
        s.ball('gold', (cx*.524, .825, cz*.524), .022, k=.003)
    s.group()
    s.chain('porc', [(.42, .74, .08), (.7, .83, .12), (.76, 1.08, .15), (.95, 1.22, .18)], [.14, .085, .06, .042], k=.04, n=8)
    s.ball('gold', (.955, 1.225, .182), .048, k=.008)
    s.chain('porc', [(-.45, 1.06, 0), (-.78, 1.09, -.02), (-.83, .78, -.02), (-.6, .6, 0), (-.42, .64, 0)], [.062, .052, .048, .05, .06], k=.03, n=8)
    for p in ((-.77, 1.09, -.02), (-.6, .6, 0)): s.ell('gold', p, (.07, .07, .068), k=.004)
    # ojos de luz tras dos mirillas
    s.group()
    for d in (-1, 1):
        a = d*.3 - .16
        p = (sin(a)*.505, .93, cos(a)*.505)
        s.ball('gold', p, .06, k=.004); s.ball('eyew', add(p, (sin(a)*.042, 0, cos(a)*.042)), .032, k=.001)
    for x, z in ((-.28, .26), (.3, .22), (-.24, -.3), (.28, -.28)):
        s.group()
        fx = x*1.75
        s.chain('brass', [(x, .48, z), (fx*1.05, .42, z*1.35), (fx, .2, z*1.25), (fx*1.02, .07, z*1.5)], [.075, .055, .034, .036], k=.012, n=5)
        s.ball('gold', (fx*1.05, .42, z*1.35), .052, k=.006)
        for j in (-1, 0, 1):
            s.chain('brass', [(fx*1.02, .07, z*1.5), (fx*1.02 + j*.08, .06, z*1.5 + .08), (fx*1.02 + j*.1, .02, z*1.5 + .12)], [.028, .02, .008], k=.006, n=3)
    for i in range(3):
        s.group(fur=.035, freq=13, flow=(0, 1, 0))
        ph = i*2.1
        s.chain('steam', [(.97, 1.27, .19), (1.02 + sin(ph)*.1, 1.52 + .1*i, .18), (.82 + sin(ph + 2)*.18, 1.76 + .14*i, .12), (.98 + sin(ph + 4)*.2, 2.02 + .12*i, .08)], [.018, .035, .045 - .008*i, .004], k=.04, n=8)
    s.group(True)
    s.ell('porc', (-1.02, .13, .2), (.19, .14, .19), k=.01); s.chain('gold', [(-1.2, .25, .2), (-1.02, .27, .39), (-.84, .25, .2), (-1.02, .27, .01), (-1.2, .25, .2)], .012, k=.004, n=6)
    s.ell('porc', (-1.02, .03, .2), (.29, .02, .29), k=.02)
    s.motes((1.2, .65, .2), 35)
    return s

# 27 · Cuervo Monedero: cuervo de plumaje tornasolado sobre un cofre de monedas.
def cuervo():
    s = S(-.95, 89)
    s.look(1, ((.01, .012, .03), (.09, .075, .13)), (.09, .09, .14), sun=(-.55, .6, .58), sunc=(1.6, 1.5, 1.55), rim=(.7, .45, -.55), rimc=(.75, .7, 1.8), fog=((.08, .065, .11), .06), A=(1.0, .62, .22), B=(.14, .11, .2), seed=24)
    s.cam(2.0, aper=90, fill=.66)
    s.mat('black', (.012, .011, .022), (.035, .035, .08), spec=1.3, gloss=38, tex=3, scale=17, bump=.012)
    s.mat('black2', (.008, .012, .026), (.02, .055, .075), spec=1.6, gloss=45, tex=3, scale=13, bump=.012)
    s.mat('quill', (.09, .09, .15), spec=.8, gloss=40)
    s.mat('beak', (.028, .025, .026), spec=1.6, gloss=55, tex=4, scale=14, bump=.006)
    s.mat('leg', (.05, .042, .04), spec=.7, gloss=35, tex=2, scale=30, bump=.014)
    s.mat('gold', (.62, .4, .07), (.42, .25, .03), spec=2.2, gloss=55, tex=4, scale=26, bump=.008)
    s.mat('wood', (.11, .05, .018), (.05, .022, .008), tex=1, scale=18, bump=.02, flow=(1, 0, 0))
    s.mat('iron', (.07, .065, .065), spec=1.2, gloss=35, tex=4, scale=18, bump=.01)
    s.mat('stone', (.06, .058, .07), (.14, .13, .15), tex=4, scale=7, bump=.05)
    s.eyemats((.45, .55, .9), .5)
    s.ground((.03, .028, .038), (.09, .08, .1), 'stone')
    s.group(True)
    s.box('wood', (0, .24, -.04), (.56, .24, .36), .02)
    for x in (-.4, .4):
        s.box('iron', (x, .25, -.04), (.035, .26, .375), .008)
    s.box('iron', (0, .46, -.04), (.58, .025, .38), .008); s.box('gold', (0, .34, .33), (.075, .085, .02), .01)
    for gx in (-1, 1):
        s.group(True)
        for i in range(70):
            x = gx*abs(s.rnd.gauss(0, .28)); z = s.rnd.gauss(-.04, .17)
            if abs(x) > .53 or abs(z + .04) > .34: continue
            s.ell('gold', (x, .5 + max(0, .11 - abs(x)*.14) + s.rnd.uniform(-.015, .025), z), (.066, .011, .066), 0, s.rnd.uniform(-.45, .45), s.rnd.uniform(-.45, .45), k=0)
    s.group(True)
    for i in range(36):
        s.ell('gold', (s.rnd.uniform(-1.25, 1.25), .012, s.rnd.uniform(.4, 1.05)), (.066, .012, .066), 0, s.rnd.uniform(-.1, .1), k=0)
    s.group(fur=.012, freq=45, flow=(0, -.5, -1))
    s.ell('black', (0, 1.08, -.06), (.25, .27, .42), 0, -.5, 0, k=.1)
    s.ell('black', (0, 1.25, .17), (.19, .22, .21), k=.14)
    s.chain('black', [(0, 1.3, .2), (0, 1.5, .31), (0, 1.62, .38)], [.17, .12, .11], k=.1)
    for i in range(12):
        a = -1.2 + i*2.4/11
        p = (sin(a)*.13, 1.39, .25 + cos(a)*.1)
        s.feather('black2', p, add(p, (sin(a)*.09, -.24, cos(a)*.08)), .03, (sin(a), .2, cos(a)))
    for d in (-1, 1):
        s.group()
        for r_, (n, y, z, L, w) in enumerate(((5, 1.36, .14, .2, .05), (6, 1.27, .06, .32, .055), (7, 1.17, -.06, .5, .05))):
            for i in range(n):
                t = i/(n - 1)
                p = (d*(.23 + .02*(1 - abs(t - .5))), y - .2*t - .02*r_, z - .28*t)
                s.feather('black2' if (r_ + i) % 2 else 'black', p, add(p, (d*(.035 - .055*t), -L*.55 + .03*i, -L*.78)), w, (d, .25, 0), th=.014)
        for i in range(5):
            p = (d*(.2 - .025*i), .98 - .02*i, -.34)
            s.feather('black2', p, (d*(.1 - .03*i), .66 - .03*i, -.94 - .05*i), .045, (d, .45, 0), th=.012)
    s.group()
    for i in range(-3, 4):
        s.feather('black', (i*.025, .92, -.36), (i*.09, .58 + abs(i)*.012, -.98 + abs(i)*.035), .052, (0, 1, -.2))
    H = (0, 1.66, .41)
    s.group(fur=.008, freq=70, flow=(0, 0, -1))
    s.ell('black', H, (.125, .12, .15), k=.05)
    s.group()
    s.chain('beak', [add(H, (0, .005, .11)), add(H, (0, .0, .25)), add(H, (0, -.035, .36)), add(H, (0, -.085, .4))], [.066, .045, .024, .003], k=.018)
    s.chain('beak', [add(H, (0, -.05, .11)), add(H, (0, -.066, .24)), add(H, (0, -.072, .32))], [.038, .023, .007], k=.01)
    for i in range(7):
        a = -1 + i/3
        s.chain('black', [add(H, (a*.04, .065, .09)), add(H, (a*.05, .05, .21))], [.012, .002], k=.008, n=2)
    for d in (-1, 1):
        s.eye(add(H, (d*.092, .03, .08)), .027, (d*.85, 0, .5), lid='black')
    # moneda en el pico
    s.group()
    c = add(H, (0, -.06, .385))
    for i in range(20):
        a = i*pi/10; b = (i + 1)*pi/10
        s.cone('gold', add(c, (cos(a)*.072, sin(a)*.072, 0)), add(c, (cos(b)*.072, sin(a + pi/10)*.072, 0)), .012, .012, k=.004)
    s.ell('gold', c, (.07, .07, .014), k=.004)
    s.group()
    for d in (-1, 1):
        s.chain('black', [(d*.11, .96, -.02), (d*.13, .8, .05)], [.085, .045], k=.04)
        s.chain('leg', [(d*.13, .8, .05), (d*.135, .62, .1)], [.032, .028], k=.008)
        for j in (-1, 0, 1):
            t = (d*.135 + j*.09, .57, .22 - abs(j)*.03)
            s.chain('leg', [(d*.135, .62, .1), (d*.135 + j*.05, .61, .18), t], [.026, .022, .018], k=.008, n=3); s.claw('beak', t, (j*.4, -.3, 1), .08, .018)
        s.claw('beak', (d*.135, .62, .08), (0, -.2, -1), .09, .018)
    s.glow((-.4, .62, .3), (.3, .18, .03), .14)
    s.motes((1.0, .7, .3), 35)
    return s

M = {20: medusa, 21: erizo, 22: topo, 23: cerdito, 24: ajolote, 25: gato, 26: tetera, 27: cuervo}
