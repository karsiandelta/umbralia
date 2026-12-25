from lib import *

# 36 · Señor del Musgo: rey anciano del bosque, erguido bajo un arco de raíces (evolución del duende).
def senor():
    s = S(.22, 137)
    s.look(0, ((.012, .03, .026), (.14, .25, .16)), (.085, .115, .095), sun=(-.6, .55, .55), sunc=(1.85, 1.65, 1.2), rim=(.6, .45, -.65), rimc=(.6, 1.3, .6), fog=((.09, .17, .1), .045), A=(.006, .014, .008), B=(.2, .33, .18), seed=44)
    s.cam(2.95, aper=65, fill=.8)
    s.skinmats((.2, .2, .11), (.1, .12, .06), lip=(.15, .09, .06)); s.eyemats((.95, .6, .05), .9)
    s.mat('cloak', (.018, .05, .018), (.07, .11, .025), tex=4, scale=20, bump=.035)
    s.mat('moss', (.055, .12, .018), (.24, .28, .05), tex=1, scale=38, bump=.016)
    s.mat('root', (.1, .058, .028), (.04, .024, .012), tex=1, scale=24, bump=.03, flow=(0, 1, 0))
    s.mat('hair', (.42, .43, .34), (.2, .24, .16), spec=.2, tex=1, scale=65, bump=.01)
    s.mat('gold', (.5, .34, .08), spec=1.6, gloss=50, tex=4, scale=30, bump=.01)
    s.mat('orb', (.35, 1.0, .35), emis=1.8, tex=4, scale=14)
    s.mat('cap', (.3, .03, .016), (.14, .012, .01), spec=.5, gloss=35, tex=4, scale=8, bump=.015)
    s.mat('stem', (.5, .42, .28), tex=1, scale=30, bump=.01)
    s.ground((.02, .035, .01), (.07, .085, .028), 'soil'); s.grass((.012, .045, .006), (.14, .22, .035), n=170, hole=.6)
    s.group(True)
    for d in (-1, 1):
        s.chain('root', [(d*1.35, -.1, -.9), (d*1.12, .9, -1.0), (d*1.18, 1.9, -1.0), (d*.82, 2.65, -1.0), (d*.2, 2.98, -1.0), (-d*.15, 2.95, -1.0)], [.22, .15, .12, .09, .055, .03], k=.05, n=8)
        for y in (.9, 1.7, 2.4):
            s.chain('root', [(d*1.14, y, -1.0), (d*1.45, y + .28, -1.0), (d*1.5, y + .62, -1.0)], [.06, .03, .006], k=.02)
        for i in range(5):
            s.chain('root', [(d*1.3, .12, -.85), (d*(1.3 - .14*i), .03, -.55 + .1*i), (d*(1.05 - .12*i), -.02, -.2 + .12*i)], [.09, .045, .008], k=.03)
    s.group(fur=.04, freq=22, flow=(0, -1, -.2))
    s.chain('cloak', [(0, 1.78, -.02), (0, 1.3, -.05), (0, .75, -.06), (0, .1, -.04)], [.24, .27, .36, .48], k=.16)
    for d in (-1, 1):
        s.chain('cloak', [(d*.22, 1.82, -.05), (d*.46, 1.55, .0), (d*.56, 1.3, .2)], [.17, .12, .08], k=.08)
        s.chain('cloak', [(d*.3, 1.8, -.18), (d*.6, 1.0, -.32), (d*.82, .04, -.36)], [.12, .2, .24], k=.14)
    s.group(fur=.035, freq=30)
    for i in range(70):
        a = s.rnd.uniform(-1.9, 1.9); y = s.rnd.uniform(1.72, 1.95)
        s.ball('moss', (sin(a)*.42, y - abs(sin(a))*.18, cos(a)*.22 - .06 - (abs(a) > 1.3)*.12), s.rnd.uniform(.06, .11), k=.045)
    s.group()
    s.chain('root', [(-.28, 1.22, .24), (0, 1.14, .34), (.28, 1.22, .24)], [.035, .045, .035], k=.02)
    for i in range(7):
        x = -.24 + i*.08
        s.chain('root', [(x, 1.15, .32), (x*1.5, .7, .36), (x*2.2, .2, .42), (x*2.6, .0, .55)], [.028, .034, .03, .012], k=.025, n=6)
    for y in (1.34, 1.5): s.ball('gold', (0, y, .26), .035, k=.004)
    s.ell('gold', (0, 1.18, .37), (.08, .075, .035), k=.006); s.ball('orb', (0, 1.18, .41), .03, k=.001)
    s.group()
    s.chain('root', [(.66, -.03, .42), (.6, .8, .4), (.63, 1.6, .36), (.55, 2.2, .34)], [.04, .045, .04, .045], k=.03, n=7)
    for k_, p in enumerate(((.7, 2.5, .34), (.4, 2.46, .34), (.57, 2.56, .22))):
        s.chain('root', [(.55, 2.18, .34), lerp((.55, 2.18, .34), p, .55), p], [.04, .028, .008], k=.02, n=5)
    s.ball('orb', (.55, 2.37, .36), .085, k=.001); s.glow((.55, 2.37, .42), (.15, .65, .12), .22)
    s.group()
    for d in (-1, 1):
        s.chain('cloak', [(d*.56, 1.32, .18), (d*.6, 1.22, .34)], [.08, .07], k=.04)
    s.hand('skin', (.6, 1.22, .34), (.1, .1, 1), .055, spread=.35, curl=1.0, L=3.0)
    s.hand('skin', (-.6, 1.22, .34), (-.25, .05, 1), .055, spread=1.0, curl=.1, L=3.4)
    s.glow((-.63, 1.42, .6), (.2, .7, .15), .1); s.ball('orb', (-.63, 1.42, .6), .028, k=0)
    s.group()
    H = (0, 2.18, .12)
    s.head(H, .19, 'skin', 'lip', nose=1.45, chin=1.0, brow=2.0, earpoint=1.3, age=1.4, browm='hair')
    s.group(fur=.014, freq=60, flow=(0, -1, 0))
    for d in (-1, 1):
        s.chain('hair', [(d*.02, 2.085, .32), (d*.12, 2.07, .33), (d*.22, 1.9, .28), (d*.26, 1.62, .28)], [.028, .038, .026, .003], k=.02)
        s.chain('hair', [(d*.05, 2.25, .31), (d*.14, 2.28, .3), (d*.25, 2.27, .2)], [.016, .022, .003], k=.01)
    s.chain('hair', [(0, 1.99, .25), (0, 1.82, .3), (0, 1.55, .34), (.02, 1.25, .42)], [.1, .11, .07, .004], k=.08)
    s.locks('hair', lambda t: (-.14 + .28*t, 2.01, .24 + .06*sin(t*pi)), 18, .12, .62, r=.022, wave=.035, fwd=.08, blend=1.4)
    s.locks('hair', lambda t: (-.19*cos(t*pi), 2.3, -.05 - .1*sin(t*pi)), 18, .14, .62, r=.028, wave=.04, fwd=-.1, seed=9, blend=1.6)
    s.group()
    for i in range(9):
        a = -1.25 + i*2.5/8; L = .25 - .05*abs(i - 4) + (.09 if i % 2 == 0 else 0)
        b = (sin(a)*.19, 2.33 + cos(a)*.05, .15*cos(a) + .06); t = (sin(a)*.36, 2.38 + L + cos(a)*.08, .07*cos(a))
        s.chain('root', [b, add(lerp(b, t, .5), (sin(a)*.03, .03, 0)), t], [.028, .018, .004], k=.012, n=5)
        if i % 2 == 0:
            s.chain('root', [lerp(b, t, .6), add(lerp(b, t, .8), (.07 if a >= 0 else -.07, .03, 0))], [.012, .002], k=.006)
    for i in range(16):
        a = -1.4 + i*2.8/15; a2 = -1.4 + (i + 1)*2.8/15
        if i < 15: s.cone('gold', (sin(a)*.19, 2.33 + cos(a)*.05, .15*cos(a) + .06), (sin(a2)*.19, 2.33 + cos(a2)*.05, .15*cos(a2) + .06), .022, .022, k=.004)
    s.ball('orb', (0, 2.4, .23), .028, k=.001)
    s.group(True)
    for x, z, r in [(-.95, .35, .14), (-1.18, .05, .1), (1.02, .2, .12), (-.72, .62, .07), (.4, -.0, .06)]:
        s.mushroom('cap', 'stem', (x, 0, z), r*1.9, r)
    s.motes((.55, 1.0, .35), 80)
    return s

# 37 · Sapo Faro: sapo colosal con un faro en el lomo, en un arrecife de tormenta (evolución de la rana).
def sapofaro():
    s = S(-.42, 139)
    s.look(4, ((.006, .01, .028), (.06, .09, .15)), (.08, .1, .15), sun=(-.55, .6, .55), sunc=(1.25, 1.35, 1.6), rim=(.65, .45, -.55), rimc=(1.7, 1.2, .55), fog=((.04, .06, .1), .04), A=(.008, .014, .03), B=(.3, .42, .62), seed=51)
    s.cam(2.95, aper=65, fill=.8)
    s.mat('skin', (.055, .085, .05), (.14, .12, .055), spec=.6, gloss=45, tex=2, scale=11, bump=.02)
    s.mat('wart', (.2, .2, .08), (.1, .13, .05), spec=.7, gloss=50, tex=5, scale=24, bump=.012)
    s.mat('belly', (.42, .34, .18), (.28, .22, .12), spec=.5, gloss=40, tex=2, scale=18, bump=.008)
    s.mat('sac', (1.0, .6, .12), (.9, .4, .05), emis=.8, tex=4, scale=7)
    s.mat('white', (.55, .52, .46), (.4, .38, .34), tex=4, scale=14, bump=.02)
    s.mat('red', (.3, .02, .015), (.2, .015, .01), spec=.3, tex=4, scale=14, bump=.02)
    s.mat('iron', (.025, .025, .03), spec=1.2, gloss=45, tex=4, scale=20)
    s.mat('lamp', (1.0, .85, .4), emis=2.6)
    s.mat('rock', (.035, .04, .052), (.1, .11, .13), spec=.5, gloss=50, tex=4, scale=6, bump=.08)
    s.eyemats((1.0, .55, .03), .6)
    s.ground((.008, .025, .045), (.02, .06, .09), 'water')
    s.group(True)
    for i in range(40):
        a = s.rnd.uniform(0, 6.28); r = s.rnd.uniform(0, 1.05)
        s.ell('rock', (cos(a)*r, .02, sin(a)*r*.7), (s.rnd.uniform(.14, .34), s.rnd.uniform(.08, .2), s.rnd.uniform(.14, .3)), s.rnd.random()*6, s.rnd.random()*.3, k=.03)
    s.group()
    s.ell('skin', (0, .72, -.14), (.7, .52, .66), 0, -.22, 0, k=.14)
    s.ell('belly', (0, .6, .24), (.55, .4, .42), k=.12)
    s.chain('skin', [(0, .88, .1), (0, 1.02, .38), (0, .98, .62)], [.46, .34, .18], k=.18)
    s.ell('skin', (0, .96, .5), (.55, .2, .3), k=.14)
    s.chain('wart', [(-.5, .9, .6), (-.28, .83, .76), (0, .815, .81), (.28, .83, .76), (.5, .9, .6)], [.018, .028, .032, .028, .018], k=.02)
    s.ell('sac', (0, .63, .62), (.3, .17, .16), k=.03)
    for d in (-1, 1):
        s.ell('skin', (d*.31, 1.22, .42), (.19, .17, .18), k=.08)
        e = (d*.36, 1.27, .53); dv = nz((d*.45, .08, .88))
        s.ball('iris', e, .105, k=.001)
        s.oell('pupil', add(e, mul(dv, .097)), (.075, .024, .02), (0, 1, 0), dv, k=.001)
        s.ball('glint', add(e, mul(dv, .112), (d*-.02, .038, 0)), .015, k=0)
        s.chain('skin', [(d*.2, 1.33, .62), (d*.38, 1.4, .58), (d*.52, 1.26, .46)], [.032, .058, .028], k=.03)
        s.ball('pupil', (d*.075, 1.08, .8), .014, k=.003)
        s.chain('skin', [(d*.46, .76, .22), (d*.8, .48, .42), (d*.66, .2, .72)], [.19, .12, .08], k=.07)
        for a in (-.7, -.15, .4, .95):
            t = (d*(.66 + sin(a)*.32), .17, .72 + cos(a)*.26)
            s.chain('skin', [(d*.66, .2, .72), t], [.052, .03], k=.015, n=4); s.ball('wart', t, .046, k=.01)
        s.chain('skin', [(d*.45, .58, -.45), (d*1.02, .7, -.2), (d*.82, .24, -.1), (d*1.05, .14, .2)], [.3, .16, .1, .06], k=.07)
    s.group()
    for i in range(170):
        a, b = s.rnd.uniform(-pi, pi), s.rnd.uniform(.15, 1.45)
        p = (sin(a)*sin(b)*.7, .72 + cos(b)*.52, -.14 + cos(a)*sin(b)*.66)
        if p[2] > .25 and p[1] < 1.0: continue
        s.ball('wart', p, s.rnd.uniform(.016, .046), k=.018)
    # el faro
    s.group(True) if False else s.group()
    base = (-.05, 1.12, -.34)
    for i in range(6):
        y0 = 1.12 + i*.17; r0 = .22 - i*.016
        s.cone('red' if i % 2 else 'white', (base[0], y0 + .02, base[2]), (base[0], y0 + .17, base[2]), r0, r0 - .016, k=.0)
    s.group()
    top = 2.17
    s.ell('iron', (base[0], top, base[2]), (.2, .03, .2), k=.004)
    for i in range(8):
        a = i*pi/4 + .2
        s.cone('iron', (base[0] + cos(a)*.17, top, base[2] + sin(a)*.17), (base[0] + cos(a)*.17, top + .09, base[2] + sin(a)*.17), .008, .008, k=.0)
        s.cone('iron', (base[0] + cos(a)*.11, top, base[2] + sin(a)*.11), (base[0] + cos(a)*.11, top + .24, base[2] + sin(a)*.11), .012, .012, k=.0)
    s.ell('lamp', (base[0], top + .13, base[2]), (.075, .1, .075), k=.001)
    s.cone('red', (base[0], top + .27, base[2]), (base[0], top + .46, base[2]), .17, .012, k=.004)
    s.ball('iron', (base[0], top + .5, base[2]), .03, k=.004)
    for d in (-1, 1): s.ell('lamp', (base[0] + d*.02, 1.55 - d*.12, base[2] + .2), (.028, .045, .02), k=0)
    s.glow((base[0], top + .13, base[2] + .15), (1.0, .72, .25), .34)
    for d in (-1, 1):
        for i in range(1, 16):
            s.glow((base[0] + d*i*.12, top + .13 + i*.012, base[2]), (.14*(1 - i/18), .1*(1 - i/18), .035*(1 - i/18)), .04 + i*.014)
    s.glow((0, .63, .82), (.5, .24, .03), .2)
    s.motes((.6, .75, 1.0), 110, (.003, .012))
    return s

# 38 · Abuela Seta: anciana hongo de sombrero enorme, con anteojos, chal y farolillo (evolución de la seta).
def abuela():
    s = S(.2, 149)
    s.look(10, ((.012, .009, .026), (.09, .05, .075)), (.095, .075, .095), sun=(-.55, .5, .65), sunc=(1.75, 1.4, 1.1), rim=(.65, .45, -.55), rimc=(.6, .6, 1.5), A=(.01, .008, .014), B=(1.0, .65, .25), seed=55)
    s.cam(2.55, aper=80, fill=.76)
    s.mat('cap', (.14, .03, .09), (.3, .07, .1), spec=.45, gloss=35, tex=4, scale=5, bump=.02)
    s.mat('spot', (.7, .6, .42), (.5, .4, .28), tex=4, scale=20, bump=.02)
    s.mat('gill', (.55, .42, .26), (.3, .2, .12), tex=1, scale=30, bump=.01)
    s.mat('stem', (.46, .36, .24), (.26, .19, .11), tex=1, scale=26, bump=.018, flow=(0, 1, 0))
    s.mat('shawl', (.04, .1, .16), (.09, .22, .26), tex=1, scale=34, bump=.035, flow=(1, -.4, 0))
    s.mat('skirt', (.2, .045, .025), (.12, .025, .016), tex=1, scale=26, bump=.02, flow=(0, 1, 0))
    s.mat('brass', (.6, .42, .12), spec=1.8, gloss=60, tex=4, scale=30)
    s.mat('hair', (.6, .58, .55), (.38, .36, .36), spec=.2, tex=1, scale=60, bump=.01)
    s.mat('wicker', (.2, .11, .035), (.09, .048, .016), tex=2, scale=22, bump=.03)
    s.mat('lamp', (1.0, .65, .2), emis=2.2)
    s.mat('iron', (.025, .022, .022), spec=1.0, gloss=35, tex=4, scale=20)
    s.mat('wrinkle', (.14, .085, .05), tex=5)
    s.mat('rosy', (.5, .2, .14), tex=5, scale=20)
    s.eyemats((.3, .16, .04))
    s.mat('sclera', (.45, .4, .36), spec=.7, gloss=140); s.mat('lash', (.014, .007, .006))
    s.ground((.018, .016, .012), (.06, .05, .03), 'moss'); s.grass((.012, .035, .018), (.07, .12, .06), n=110)
    s.group(fur=.02, freq=20, flow=(0, 1, 0))
    s.chain('skirt', [(0, .95, 0), (0, .55, 0), (0, .1, 0)], [.24, .38, .5], k=.12)
    for i in range(18):
        a = i*2*pi/18
        s.chain('skirt', [(cos(a)*.18, .95, sin(a)*.17), (cos(a)*.42, .45, sin(a)*.4), (cos(a)*.55, .04, sin(a)*.5)], [.04, .065, .075], k=.03)
    s.group()
    for i in range(30):
        a = i*2*pi/30
        s.ball('spot', (cos(a)*.57, .1, sin(a)*.52), .022, k=.004)
    s.group(fur=.008, freq=30, flow=(0, 1, 0))
    s.chain('stem', [(0, .9, 0), (0, 1.2, .02), (0, 1.52, .04), (0, 1.72, .02)], [.2, .23, .25, .22], k=.1)
    s.group(fur=.026, freq=36, flow=(1, -.4, 0))
    for d in (-1, 1):
        s.chain('shawl', [(0, 1.36, -.24), (d*.27, 1.33, -.05), (d*.2, 1.17, .2), (-d*.04, .98, .24)], [.07, .11, .075, .035], k=.05, n=6)
        s.chain('shawl', [(d*.22, 1.3, 0), (d*.48, 1.05, .1), (d*.46, .9, .32)], [.1, .065, .05], k=.04)
    s.group()
    for d in (-1, 1):
        for i in range(9):
            s.ball('shawl', (-d*.04 + d*.02*i, .93 - (i % 2)*.05, .25 - .004*i), .014, k=.008)
    s.ball('brass', (0, 1.13, .3), .045, k=.003)
    s.group()
    s.hand('stem', (.46, .9, .32), (-.3, -.1, 1), .045, spread=.3, curl=.7, L=3.0)
    s.hand('stem', (-.46, .9, .32), (.1, -.2, 1), .045, spread=.3, curl=.8, L=3.0)
    # farolillo y cesta
    s.group()
    s.chain('iron', [(.47, .88, .48), (.52, .78, .52)], [.008, .008], k=.002)
    s.cone('iron', (.52, .77, .52), (.52, .72, .52), .02, .09, k=.004); s.box('lamp', (.52, .61, .52), (.055, .085, .055), .012)
    for x, z in ((-1, -1), (-1, 1), (1, -1), (1, 1)): s.cone('iron', (.52 + x*.062, .71, .52 + z*.062), (.52 + x*.062, .52, .52 + z*.062), .008, .008, k=0)
    s.box('iron', (.52, .51, .52), (.078, .012, .078), .004)
    s.glow((.52, .61, .64), (.8, .42, .07), .3)
    s.ell('wicker', (-.5, .66, .45), (.19, .13, .15), k=.01)
    s.chain('wicker', [(-.66, .72, .45), (-.6, .92, .47), (-.47, .93, .47), (-.34, .72, .45)], [.02, .022, .022, .02], k=.008)
    for i, (x, z) in enumerate(((-.58, .45), (-.47, .5), (-.4, .42))):
        s.mushroom('cap', 'stem', (x, .74, z), .08 + .02*(i == 1), .055)
    # cara
    s.group()
    for d in (-1, 1):
        s.ball('wrinkle', (d*.09, 1.52, .262), .034, k=.004)
        s.humaneye((d*.09, 1.52, .268), .032, (0, -.04, 1))
        s.chain('stem', [(d*.045, 1.535, .29), (d*.09, 1.556, .305), (d*.135, 1.53, .28)], [.012, .016, .01], k=.008)
        s.chain('hair', [(d*.03, 1.6, .28), (d*.09, 1.625, .29), (d*.16, 1.585, .24)], [.012, .02, .004], k=.01)
        s.ball('rosy', (d*.135, 1.445, .232), .036, k=.035)
        s.chain('wrinkle', [(d*.035, 1.45, .294), (d*.08, 1.405, .281), (d*.095, 1.355, .262)], [.003, .006, .002], k=.003)
        for i in range(14):
            a = i*2*pi/14; b = (i + 1)*2*pi/14
            s.cone('brass', (d*.092 + cos(a)*.058, 1.5 + sin(a)*.042, .322), (d*.092 + cos(b)*.058, 1.5 + sin(b)*.042, .322), .007, .007, k=.002)
        s.chain('brass', [(d*.15, 1.505, .32), (d*.23, 1.53, .15)], [.006, .006], k=.002)
    s.chain('brass', [(-.035, 1.515, .325), (0, 1.53, .33), (.035, 1.515, .325)], [.006, .006, .006], k=.002)
    s.chain('stem', [(0, 1.5, .27), (0, 1.445, .31), (0, 1.41, .325)], [.026, .03, .042], k=.025)
    s.chain('wrinkle', [(-.065, 1.335, .262), (0, 1.318, .278), (.065, 1.335, .262)], [.006, .012, .006], k=.003)
    s.group(fur=.012, freq=55, flow=(0, -1, 0))
    for d in (-1, 1):
        s.locks('hair', lambda t, d=d: (d*(.14 + .09*t), 1.72 - .03*t, .16 - .26*t), 8, .06, .5, r=.026, wave=.04, seed=3 + d, blend=1.3)
    s.group()
    C = (-.02, 2.02, -.04)
    s.ell('cap', C, (.92, .4, .86), 0, -.2, .07, k=.06)
    s.ell('cap', add(C, (-.08, .26, -.04)), (.46, .3, .44), 0, -.2, .07, k=.22)
    s.ell('gill', add(C, (.0, -.17, .02)), (.8, .1, .74), 0, -.2, .07, k=.02)
    s.group()
    for i in range(46):
        a = i*2*pi/46
        s.ball('gill', (C[0] + cos(a)*.84, 1.87 - cos(a)*.06 + sin(a)*.16, C[2] + sin(a)*.79), .028, k=.008)
    s.group()
    for i in range(36):
        a = s.rnd.uniform(0, 2*pi); r = sqrt(s.rnd.random())*.74
        p = (C[0] - .03 + cos(a)*r, 2.43 - r*r*.52 - cos(a)*r*.07 + sin(a)*r*.18, C[2] + sin(a)*r)
        s.ell('spot', p, (s.rnd.uniform(.028, .072), .024, s.rnd.uniform(.028, .065)), a, .1, 0, k=.02)
    s.group(True)
    for x, z, h, r in [(-.92, .42, .3, .16), (.98, .2, .2, .12), (-1.12, -.2, .5, .22), (.85, .62, .1, .075)]:
        s.mushroom('cap', 'stem', (x, 0, z), h, r)
    s.motes((1.0, .7, .35), 55)
    return s

# 39 · Zorro Volcán: zorro de obsidiana con tres colas de fuego sobre un risco (evolución del zorro).
def volcan():
    s = S(-.55, 151)
    s.look(3, ((.02, .004, .006), (.3, .055, .012)), (.11, .065, .06), sun=(-.55, .6, .6), sunc=(1.55, 1.15, .95), rim=(.65, .45, -.55), rimc=(2.4, .75, .12), fog=((.15, .03, .012), .05), A=(.018, .006, .008), B=(.7, .18, .03), seed=63)
    s.cam(2.85, aper=70, fill=.8)
    s.mat('fur', (.035, .018, .016), (.12, .042, .022), spec=.35, gloss=20, tex=1, scale=42, bump=.012)
    s.mat('red', (.75, .12, .008), (.4, .04, .004), tex=1, scale=42, bump=.012, emis=.3)
    s.mat('chest', (1.0, .36, .02), (.7, .14, .008), emis=.55, tex=1, scale=38, bump=.012)
    s.mat('flame', (1.0, .32, .008), (1.0, .72, .09), emis=2.1, tex=4, scale=9)
    s.mat('nose', (.018, .012, .012), spec=1.2, gloss=55, tex=5, scale=35)
    s.mat('rock', (.02, .013, .013), (.08, .045, .038), spec=.4, gloss=30, tex=4, scale=6, bump=.09)
    s.eyemats((1.0, .75, .05), 1.8)
    s.group(True)
    s.ell('rock', (0, -.35, -.1), (.95, .48, .65), k=.12)
    for i in range(30):
        x, z = s.rnd.uniform(-1.3, 1.3), s.rnd.uniform(-.7, .65)
        s.cone('rock', (x, -.65, z), (x*1.1, s.rnd.uniform(-.25, .02), z*1.1), s.rnd.uniform(.12, .28), .015, k=.035)
    for i in range(26):
        a = s.rnd.uniform(0, 6.28)
        s.ball('flame', (cos(a)*s.rnd.uniform(.5, .95), s.rnd.uniform(-.28, .02), sin(a)*.55), s.rnd.uniform(.012, .034), k=.004)
    # tres colas
    tails = [[(-.05, .85, -.5), (-.55, 1.05, -.8), (-1.02, 1.55, -.75), (-1.15, 2.1, -.55), (-.88, 2.45, -.4)],
             [(0, .9, -.52), (.12, 1.45, -.92), (.05, 2.1, -.95), (-.2, 2.55, -.78), (.02, 2.86, -.62)],
             [(.08, .85, -.5), (.66, .98, -.78), (1.1, 1.42, -.72), (1.28, 1.98, -.52), (1.06, 2.34, -.34)]]
    for i, pts in enumerate(tails):
        s.group(fur=.028, freq=34, flow=(0, 1, -.2))
        sm = s.chain('red', pts[:4], [.08, .19, .23, .17], k=.06, n=7)
        s.chain('chest', pts[2:], [.16, .12, .02], k=.06, n=7)
        s.tufts('red', sm[2::2], 7, .17, .028, out=1.05, droop=-.4, seed=8 + i)
        s.group()
        e = pts[4]; d_ = nz(sub(e, pts[3]))
        for j in range(9):
            a = add(e, (s.rnd.uniform(-.09, .09), s.rnd.uniform(-.09, .09), s.rnd.uniform(-.06, .06)))
            m = add(a, mul(d_, .16), (s.rnd.uniform(-.08, .08), .1, 0))
            s.chain('flame', [a, m, add(m, mul(d_, .1), (s.rnd.uniform(-.1, .1), .14, 0))], [.055, .03, .002], k=.02)
        s.glow(e, (.75, .2, .01), .25)
    s.group(fur=.026, freq=46, flow=(0, -.5, -1))
    s.ell('fur', (0, .82, -.22), (.29, .32, .42), 0, -.35, 0, k=.12)
    s.chain('fur', [(0, .84, -.2), (0, 1.1, .08), (0, 1.35, .22)], [.3, .26, .17], k=.14)
    for d in (-1, 1):
        s.ell('fur', (d*.2, .68, -.34), (.14, .28, .25), 0, .25, 0, k=.07)
        s.chain('fur', [(d*.24, .55, -.3), (d*.24, .36, -.52), (d*.24, .1, -.36)], [.11, .062, .05], k=.04)
        s.chain('fur', [(d*.16, 1.0, .18), (d*.17, .55, .3), (d*.17, .14, .34)], [.12, .064, .048], k=.05)
        for z in (.38, -.32):
            x = d*(.17 if z > 0 else .24)
            s.ell('red', (x, .11, z), (.075, .055, .1), k=.02)
            for t in (-1, 0, 1): s.claw('nose', (x + t*.038, .09, z + .085), (t*.2, -.3, 1), .07, .012)
    s.group(fur=.045, freq=30, flow=(0, -1, .2))
    s.chain('chest', [(0, 1.4, .34), (0, 1.14, .34), (0, .88, .2)], [.1, .17, .06], k=.07)
    s.tufts('chest', [((0, 1.4, .3), .12), ((0, 1.12, .32), .17), ((0, .86, .24), .07)], 14, .15, .03, out=1.1, droop=.5)
    H = (0, 1.66, .36)
    s.group(fur=.014, freq=65, flow=(0, 0, -1))
    s.ell('fur', H, (.215, .19, .19), k=.07)
    s.chain('fur', [add(H, (0, -.02, .06)), add(H, (0, -.075, .26)), add(H, (0, -.09, .4))], [.13, .068, .035], k=.05)
    s.chain('red', [add(H, (0, -.1, .1)), add(H, (0, -.14, .25)), add(H, (0, -.13, .36))], [.085, .048, .022], k=.02)
    for d in (-1, 1):
        a, b, c = add(H, (d*.04, .12, -.01)), add(H, (d*.21, .05, -.05)), add(H, (d*.28, .5, -.07))
        s.tri('fur', a, b, c, .024, k=.035)
        s.tri('chest', add(H, (d*.09, .14, .012)), add(H, (d*.175, .1, -.01)), add(H, (d*.245, .39, -.035)), .008, k=.004)
        for j in range(3):
            p = add(H, (d*.19, -.04 - .045*j, -.02))
            s.cone('red', p, add(p, (d*(.18 - .02*j), -.02 - .02*j, -.07)), .045, .002, k=.025)
    s.group()
    s.ell('nose', add(H, (0, -.08, .43)), (.036, .028, .028), k=.006)
    s.chain('nose', [add(H, (-.075, -.145, .27)), add(H, (0, -.135, .385)), add(H, (.075, -.145, .27))], [.004, .007, .004], k=.004)
    for d in (-1, 1):
        s.eye(add(H, (d*.11, .03, .16)), .036, (d*.45, 0, 1), slit=True, lid='fur')
        s.chain('flame', [add(H, (d*.07, .075, .185)), add(H, (d*.17, .12, .13)), add(H, (d*.27, .21, .0))], [.008, .012, .002], k=.004)
    s.chain('flame', [add(H, (0, .1, .165)), add(H, (0, .2, .1)), add(H, (0, .24, .04))], [.012, .022, .002], k=.006)
    s.glow((0, 1.1, .5), (.35, .09, .005), .3)
    s.motes((1.6, .55, .06), 140, (.003, .014))
    return s

# 40 · Puercoespino Jardín: gran puercoespín con un jardín en flor sobre el lomo (evolución del erizo).
def jardin():
    s = S(-.62, 157)
    s.look(5, ((.14, .24, .5), (.7, .55, .45)), (.14, .14, .17), sun=(-.65, .55, .5), sunc=(2.1, 1.75, 1.25), rim=(.6, .35, -.7), rimc=(1.3, .85, .7), fog=((.45, .36, .3), .035), A=(.025, .07, .02), B=(.42, .4, .36), seed=71)
    s.cam(2.2, lift=.12, aper=85, fill=.68)
    s.mat('quill', (.045, .028, .018), (.14, .09, .05), spec=.7, gloss=35, tex=1, scale=40)
    s.mat('tip', (.7, .62, .46), spec=.6, gloss=35, tex=4, scale=20)
    s.mat('fur', (.16, .095, .045), (.08, .045, .022), tex=1, scale=48, bump=.01)
    s.mat('skin', (.26, .15, .1), spec=.35, gloss=25, tex=5, scale=20, bump=.008)
    s.mat('nose', (.02, .012, .012), spec=1.2, gloss=60, tex=5, scale=40, bump=.012)
    s.mat('moss', (.055, .14, .02), (.2, .28, .05), tex=1, scale=40, bump=.015)
    s.mat('leaf', (.04, .17, .015), (.2, .34, .04), spec=.4, gloss=30, tex=5, scale=18)
    s.mat('pink', (.8, .22, .32), (.85, .45, .5), tex=5, scale=18)
    s.mat('white', (.82, .78, .7), tex=5, scale=18)
    s.mat('blue', (.12, .18, .7), (.3, .35, .8), tex=5, scale=18)
    s.mat('yellow', (.95, .65, .03), tex=4, scale=20, emis=.15)
    s.mat('bark', (.1, .06, .03), (.05, .03, .016), tex=1, scale=24, bump=.02, flow=(0, 1, 0))
    s.mat('claw', (.09, .065, .045), spec=.8, gloss=40)
    s.eyemats((.07, .035, .015))
    s.ground((.035, .065, .012), (.14, .17, .04), 'soil'); s.grass((.025, .085, .008), (.24, .33, .06), n=190, h=(.06, .2), hole=.7)
    s.group(fur=.026, freq=34, flow=(0, -.4, -1))
    s.ell('fur', (0, .6, -.12), (.56, .48, .68), k=.14)
    s.ell('fur', (0, .58, .34), (.33, .31, .3), k=.16)
    H = (0, .6, .62)
    s.group(fur=.009, freq=70, flow=(0, 0, -1))
    s.ell('fur', H, (.23, .22, .2), k=.08)
    s.chain('skin', [add(H, (0, -.04, .08)), add(H, (0, -.085, .23)), add(H, (0, -.09, .33))], [.15, .095, .07], k=.06)
    s.group()
    s.ell('nose', add(H, (0, -.07, .385)), (.068, .055, .048), k=.008)
    s.chain('nose', [add(H, (-.075, -.17, .25)), add(H, (0, -.175, .33)), add(H, (.075, -.17, .25))], [.005, .008, .005], k=.005)
    for d in (-1, 1):
        s.eye(add(H, (d*.14, .06, .14)), .034, (d*.6, .05, .8), lid='skin')
        s.chain('skin', [add(H, (d*.14, .14, -.02)), add(H, (d*.24, .25, -.05)), add(H, (d*.26, .27, -.08))], [.07, .065, .035], k=.03)
        for z in (.3, -.45):
            s.chain('skin', [(d*.32, .3, z), (d*.36, .09, z + .09)], [.12, .075], k=.05)
            for j in (-1, 0, 1):
                t = (d*.36 + j*.055, .04, z + .2)
                s.chain('skin', [(d*.36, .09, z + .09), t], [.042, .024], k=.012, n=2); s.claw('claw', t, (j*.2, -.2, 1), .085, .015)
        for j in range(4):
            s.chain('tip', [add(H, (d*.06, -.09 - .015*j, .3)), add(H, (d*(.3 + .02*j), -.08 - .05*j, .3 - .05*j))], [.0025, .0006], k=0, n=1)
    for gx in (-1, 0, 1):
        for gz in (0, 1):
            s.group()
            for i in range(230):
                th = s.rnd.uniform(.02, 1.55); ph = s.rnd.uniform(-pi, pi)
                n = (sin(th)*sin(ph), cos(th), sin(th)*cos(ph))
                p = (n[0]*.54, .6 + n[1]*.46, -.12 + n[2]*.66)
                if (1 if p[0] > .18 else -1 if p[0] < -.18 else 0) != gx or (1 if p[2] > -.12 else 0) != gz: continue
                if p[2] > .34 and p[1] < .92: continue
                dv = nz(add(n, (0, .05, -.75)))
                e = add(p, mul(dv, s.rnd.uniform(.24, .46)))
                s.cone('quill', p, e, .016, .005, k=.006); s.cone('tip', lerp(p, e, .78), add(e, mul(dv, .05)), .008, .001, k=.003)
    s.group(fur=.022, freq=36)
    s.ell('moss', (0, 1.04, -.14), (.37, .12, .44), k=.06)
    for i in range(30):
        s.ball('moss', (s.rnd.gauss(0, .19), 1.07 + s.rnd.uniform(-.03, .06), s.rnd.gauss(-.14, .2)), s.rnd.uniform(.05, .1), k=.05)
    def flower(p, m, r, tilt):
        for i in range(6):
            a = i*pi/3
            s.oell(m, add(p, (cos(a)*r, -.008, sin(a)*r)), (r*.55, r*.85, r*.14), (cos(a), .25, sin(a)), (0, 1, 0), k=.006)
        s.ball('yellow', add(p, (0, .012, 0)), r*.42, k=.004)
    s.group()
    s.chain('bark', [(.02, 1.05, -.26), (-.03, 1.4, -.3), (.05, 1.7, -.34), (.02, 1.9, -.32)], [.085, .055, .035, .02], k=.03, n=6)
    ends = [(-.4, 1.82, -.34), (.42, 1.76, -.38), (-.16, 2.12, -.34), (.24, 2.1, -.28), (.0, 1.96, -.12)]
    for e in ends:
        s.chain('bark', [(.0, 1.6, -.32), lerp((0, 1.6, -.32), e, .55), e], [.035, .022, .008], k=.015)
    for gi, e in enumerate(ends):
        s.group()
        for j in range(20):
            p = add(e, (s.rnd.gauss(0, .1), s.rnd.gauss(.0, .075), s.rnd.gauss(0, .09)))
            s.oell('leaf', p, (.038, .066, .007), (s.rnd.uniform(-1, 1), s.rnd.uniform(-.4, 1), s.rnd.uniform(-.5, .5)), (s.rnd.uniform(-.4, .4), .5, 1), k=0)
        for j in range(5):
            p = add(e, (s.rnd.gauss(0, .1), s.rnd.gauss(.03, .07), .09 + s.rnd.gauss(0, .04)))
            for q in range(5):
                a = q*2*pi/5
                s.ball('pink', add(p, (cos(a)*.032, sin(a)*.032, 0)), .024, k=.004)
            s.ball('yellow', add(p, (0, 0, .018)), .015, k=0)
    s.group()
    for i in range(20):
        x, z = s.rnd.uniform(-.36, .36), s.rnd.uniform(-.5, .24)
        y = 1.14 + .12*s.rnd.random() - abs(x)*.14
        s.chain('leaf', [(x, y - .14, z), (x, y, z)], [.008, .006], k=.004)
        flower((x, y + .02, z), ('white', 'blue', 'yellow', 'pink')[i % 4], .046, 0)
    for gi in (-1, 1):
        s.group(True)
        for i in range(12):
            x = gi*s.rnd.uniform(.7, 1.6); z = s.rnd.uniform(-1.2, .9); y = s.rnd.uniform(.1, .24)
            s.chain('leaf', [(x, 0, z), (x, y, z)], [.008, .006], k=.004)
            flower((x, y, z), ('white', 'blue', 'pink')[i % 3], .05, 0)
    s.motes((1.0, .85, .5), 50)
    return s

# 41 · Jabalí Roble: jabalí inmenso de colmillos curvos con un roble en el lomo (evolución del cerdito).
def jabali():
    s = S(-.62, 163)
    s.look(0, ((.05, .035, .03), (.42, .2, .06)), (.11, .09, .08), sun=(-.65, .55, .52), sunc=(2.1, 1.55, .95), rim=(.6, .4, -.65), rimc=(1.8, .9, .3), fog=((.26, .13, .05), .045), A=(.022, .012, .006), B=(.4, .22, .08), seed=77)
    s.cam(2.75, aper=70, fill=.79)
    s.mat('fur', (.075, .042, .024), (.19, .11, .055), spec=.2, tex=1, scale=40, bump=.018)
    s.mat('mane', (.035, .02, .012), (.1, .06, .03), tex=1, scale=40, bump=.016)
    s.mat('snout', (.2, .1, .085), spec=.6, gloss=30, tex=5, scale=22, bump=.018)
    s.mat('dark', (.025, .012, .01), tex=5)
    s.mat('tusk', (.75, .66, .46), (.5, .4, .24), spec=1.0, gloss=60, tex=4, scale=24, bump=.006)
    s.mat('hoof', (.045, .03, .02), spec=1.0, gloss=45, tex=4, scale=20)
    s.mat('bark', (.1, .062, .03), (.04, .025, .013), tex=1, scale=20, bump=.04, flow=(0, 1, 0))
    s.mat('leaf', (.1, .14, .012), (.45, .26, .015), spec=.35, gloss=25, tex=5, scale=18)
    s.mat('leaf2', (.55, .24, .01), spec=.35, gloss=25, tex=5, scale=18)
    s.mat('nut', (.35, .17, .03), spec=.9, gloss=45, tex=4, scale=30)
    s.mat('moss', (.06, .12, .018), (.2, .25, .045), tex=1, scale=40, bump=.015)
    s.eyemats((.85, .3, .02), .7)
    s.ground((.05, .028, .01), (.15, .09, .028), 'soil'); s.grass((.05, .055, .008), (.3, .2, .035), n=120, hole=.8)
    s.group(fur=.032, freq=36, flow=(0, -.4, -1))
    s.ell('fur', (0, .88, -.22), (.46, .46, .66), k=.16)
    s.ell('fur', (0, 1.04, .22), (.48, .5, .42), k=.2)
    for d in (-1, 1):
        for z, sh in ((.3, .9), (-.62, .75)):
            s.chain('fur', [(d*.3, sh, z), (d*.34, .42, z + .06), (d*.34, .13, z + .1)], [.21, .1, .082], k=.07)
    s.group()
    for d in (-1, 1):
        for z in (.4, -.52):
            for t in (-1, 1): s.cone('hoof', (d*.34 + t*.04, .12, z + .02), (d*.34 + t*.055, .025, z + .08), .05, .055, k=.006)
    H = (0, .98, .68)
    s.group(fur=.016, freq=55, flow=(0, 0, -1))
    s.ell('fur', H, (.29, .27, .26), k=.1)
    s.chain('fur', [add(H, (0, -.02, .1)), add(H, (0, -.13, .34)), add(H, (0, -.18, .48))], [.2, .135, .12], k=.07)
    s.group()
    nose = add(H, (0, -.18, .55))
    s.ell('snout', nose, (.145, .125, .07), 0, .25, 0, k=.008)
    for d in (-1, 1):
        s.ell('dark', add(nose, (d*.058, .0, .06)), (.03, .048, .024), 0, 0, d*.3, k=.006)
        s.chain('tusk', [add(H, (d*.11, -.26, .34)), add(H, (d*.23, -.29, .48)), add(H, (d*.29, -.15, .55)), add(H, (d*.27, .03, .52))], [.052, .042, .026, .003], k=.008, n=7)
        s.chain('tusk', [add(H, (d*.09, -.23, .43)), add(H, (d*.14, -.2, .53)), add(H, (d*.15, -.11, .55))], [.025, .017, .002], k=.006)
        s.eye(add(H, (d*.17, .05, .2)), .033, (d*.65, 0, .75), lid='fur')
        s.chain('mane', [add(H, (d*.08, .1, .24)), add(H, (d*.18, .13, .21)), add(H, (d*.27, .08, .12))], [.032, .05, .02], k=.03)
        a, b, c = add(H, (d*.1, .2, -.06)), add(H, (d*.27, .1, -.1)), add(H, (d*.47, .42, -.12))
        s.tri('fur', a, b, c, .028, k=.035); s.tri('snout', lerp(a, c, .25), lerp(b, c, .3), lerp(a, c, .82), .01, k=.006)
        s.chain('dark', [add(H, (d*.06, -.29, .46)), add(H, (d*.15, -.26, .34)), add(H, (d*.2, -.19, .22))], [.012, .012, .008], k=.008)
    s.group(fur=.04, freq=30, flow=(0, 1, -.6))
    for i in range(64):
        t = i/63; z = .72 - t*1.42
        y = 1.22 + .34*sin(min(1, t*1.7)*pi*.55) - .5*max(0, t - .45)
        x = s.rnd.uniform(-.09, .09)
        s.cone('mane', (x, y, z), (x*2.2, y + s.rnd.uniform(.1, .24)*(1 - t*.4), z - .14), .045, .003, k=.025)
    s.chain('mane', [(0, .98, -.86), (.08, .8, -1.0), (.05, .56, -.98)], [.045, .025, .03], k=.02)
    s.group(fur=.024, freq=34)
    for i in range(34):
        s.ball('moss', (s.rnd.gauss(0, .18), 1.36 + s.rnd.uniform(-.05, .05), s.rnd.gauss(-.3, .2)), s.rnd.uniform(.05, .11), k=.05)
    s.group()
    s.chain('bark', [(0, 1.28, -.32), (-.02, 1.66, -.38), (.04, 1.98, -.36), (0, 2.22, -.34)], [.17, .11, .085, .05], k=.06, n=6)
    for i in range(7):
        a = i*2*pi/7
        s.chain('bark', [(0, 1.5, -.35), (cos(a)*.22, 1.34, -.32 + sin(a)*.28), (cos(a)*.42, 1.14 - .05*(i % 2), -.3 + sin(a)*.45)], [.08, .045, .012], k=.035)
    ends = [(-.72, 2.12, -.34), (-.42, 2.46, -.45), (.02, 2.62, -.34), (.46, 2.44, -.3), (.76, 2.06, -.36), (-.18, 2.22, -.12), (.3, 2.14, -.15)]
    for e in ends:
        s.chain('bark', [(.02, 1.92, -.36), add(lerp((0, 1.92, -.36), e, .55), (0, .08, 0)), e], [.07, .04, .012], k=.025, n=5)
    for gi in range(3):
        s.group()
        for k_, e in enumerate(ends):
            for j in range(44):
                p = add(e, (s.rnd.gauss(0, .11), s.rnd.gauss(.02, .085), s.rnd.gauss(0, .1)))
                if (0 if p[0] < -.25 else 1 if p[0] < .25 else 2) != gi: continue
                s.oell('leaf' if (k_ + j) % 6 else 'leaf2', p, (.038, .07, .007), (s.rnd.uniform(-1, 1), s.rnd.uniform(-.4, 1), s.rnd.uniform(-.5, .5)), (s.rnd.uniform(-.5, .5), s.rnd.uniform(-.2, .8), 1), k=0)
    s.group()
    for e in ends:
        p = add(e, (s.rnd.uniform(-.08, .08), -.12, .12))
        s.chain('bark', [add(p, (0, .09, 0)), p], [.006, .006], k=.002)
        s.ell('nut', add(p, (0, -.035, 0)), (.033, .045, .033), k=.004); s.ell('bark', add(p, (0, .008, 0)), (.042, .024, .042), k=.004)
    s.group(True)
    for x, z, h, r in [(-1.55, -1.5, 3.0, .22), (1.7, -2.0, 3.2, .25)]:
        s.trunk('bark', x, z, h, r, 2)
    s.motes((1.3, .75, .2), 70)
    return s

M = {36: senor, 37: sapofaro, 38: abuela, 39: volcan, 40: jardin, 41: jabali}
