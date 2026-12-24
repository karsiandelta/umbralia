#!/usr/bin/env python3
# Genera las ilustraciones. Uso: python3 make.py 0,6,18 [--preview]  |  python3 make.py all
import sys, os, subprocess, importlib, glob, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from PIL import Image
TMP = os.environ.get('UMB_TMP', '/tmp/umbralia-render'); os.makedirs(TMP, exist_ok=True)
RT = os.path.join(TMP, 'rt')
if not os.path.exists(RT) or os.path.getmtime(RT) < max(os.path.getmtime(os.path.join(HERE, f)) for f in ('rt.cpp', 'bg.h')):
    subprocess.check_call(['g++', '-O3', '-march=native', '-ffast-math', '-fopenmp', '-o', RT, os.path.join(HERE, 'rt.cpp')])
M = {}
for f in sorted(glob.glob(os.path.join(HERE, 'creatures_*.py'))):
    M.update(importlib.import_module(os.path.basename(f)[:-3]).M)
ART = os.path.join(HERE, '..', 'art')

def render(i, preview):
    W, H = (320, 400) if preview else (600, 750)
    s = M[i](); scn = f'{TMP}/{i}.scn'; open(scn, 'w').write('\n'.join(s.L) + '\n')
    t = time.time()
    subprocess.check_call([RT, scn, f'{TMP}/{i}.ppm', f'{TMP}/{i}.pam', str(W), str(H)])
    im = Image.open(f'{TMP}/{i}.ppm'); im.save(f'{TMP}/{i}.png')
    raw = open(f'{TMP}/{i}.pam', 'rb').read(); raw = raw[raw.index(b'ENDHDR\n') + 7:]
    cut = Image.frombytes('RGBA', (W, H), raw); cut.save(f'{TMP}/{i}c.png')
    if not preview:
        os.makedirs(ART, exist_ok=True)
        im.save(f'{ART}/{i}.webp', quality=84, method=6)
        box = cut.getchannel('A').point(lambda a: 255 if a > 12 else 0).getbbox()
        c = cut.crop(box); side = int(max(c.size) * 1.04)
        sq = Image.new('RGBA', (side, side)); sq.paste(c, ((side - c.width) // 2, side - c.height - (side - max(c.size)) // 2))
        sq.resize((320, 320), Image.LANCZOS).save(f'{ART}/s{i}.webp', quality=86, method=6)
    print(i, f'{time.time() - t:.0f}s', len(s.L), flush=True)

if __name__ == '__main__':
    ids = sorted(M) if sys.argv[1] == 'all' else [int(x) for x in sys.argv[1].split(',')]
    pre = '--preview' in sys.argv
    for i in ids: render(i, pre)
    if pre:
        n = min(5, len(ids)); rows = (len(ids) + n - 1) // n
        sheet = Image.new('RGB', (320 * n, 400 * rows), (40, 40, 40))
        for k, i in enumerate(ids): sheet.paste(Image.open(f'{TMP}/{i}.png'), (320 * (k % n), 400 * (k // n)))
        sheet.save(f'{TMP}/sheet.png')
