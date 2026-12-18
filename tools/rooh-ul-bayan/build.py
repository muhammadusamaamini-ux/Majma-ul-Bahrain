"""Writes web/data/rb.js (sections + ayah translations) and web/data/rbS_A.js (one file per ayah).

Inputs in this folder, one pair per surah:
  NNN-arabic.json  made by extract.py from github.com/qortoba/tafsirs (MIT): [[ayah, "p"|"v", arabic], ...]
  NNN-urdu.json    Claude's Urdu translation: {"index": urdu} for every index of NNN-arabic.json
  ayah-urdu.json   Urdu translation of the ayahs themselves (Kanzul Iman): {"S:A": text}
Never change the Arabic words. Every Arabic paragraph must have its Urdu, or the build stops.
"""
import glob, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'web', 'data')
SRC = 'روح البیان'

ayah_ur = json.load(open(os.path.join(HERE, 'ayah-urdu.json'), encoding='utf8'))
secs, tr = [], {}
for fa in sorted(glob.glob(os.path.join(HERE, '[0-9][0-9][0-9]-arabic.json'))):
    n = os.path.basename(fa)[:3]
    ar = json.load(open(fa, encoding='utf8'))
    ur = json.load(open(os.path.join(HERE, n + '-urdu.json'), encoding='utf8'))
    lost = [i for i in range(len(ar)) if not str(i) in ur or not ur[str(i)].strip()]
    if lost:
        sys.exit(f'{n}: no Urdu for paragraphs {lost}')
    by = {}
    for i, (k, ty, t) in enumerate(ar):
        by.setdefault(k, []).append(['r', t, ur[str(i)], 1 if ty == 'v' else 0])
    for k, b in by.items():
        s, a = k.split(':')
        sid = f'rb{s}_{a}'
        doc = {'id': sid, 'src': SRC, 'k': [k], 'ai': 1, 'b': b}
        with open(os.path.join(OUT, sid + '.js'), 'w', encoding='utf8') as f:
            f.write('T(' + json.dumps(doc, ensure_ascii=False, separators=(',', ':')) + ')\n')
        secs.append({'id': sid, 'src': SRC, 'k': [k], 'ur': 1, 'w': sum(len(x[1].split()) for x in b)})
        if k in ayah_ur:
            tr[k] = [[SRC, ayah_ur[k]]]
with open(os.path.join(OUT, 'rb.js'), 'w', encoding='utf8') as f:
    f.write('RB(' + json.dumps({'secs': secs, 'tr': tr}, ensure_ascii=False, separators=(',', ':')) + ')\n')
print(len(secs), 'ayahs of Rooh ul Bayan written')
