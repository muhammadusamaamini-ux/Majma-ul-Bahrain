"""Writes web/data/rb.js (sections + ayah translations) and web/data/rbS_A.js (one file per ayah).

Inputs in this folder, one pair per surah:
  NNN-arabic.json  made by extract.py from github.com/qortoba/tafsirs (MIT): [[ayah, "p"|"v", arabic], ...]
  NNN-urdu.json    Claude's Urdu translation: {"index": urdu} for every index of NNN-arabic.json
  ayah-urdu.json   kept empty {}: the user wants no ayah translation (no Kanzul Iman or other) in this tab
Never change the Arabic words. An ayah appears in the app only when all its paragraphs have Urdu.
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
    by, todo = {}, set()
    for i, (k, ty, t) in enumerate(ar):
        u = ur.get(str(i), '').strip()
        if not u:
            todo.add(k)
        by.setdefault(k, []).append(['r', t, u, 1 if ty == 'v' else 0])
    done = [k for k in by if k not in todo]
    print(f'{n}: translated {len(done)} of {len(by)} ayah parts; next: {next((k for k in by if k in todo), "none")}')
    for k in done:  # an ayah is shown only when every paragraph of it has its Urdu
        b = by[k]
        s, a = k.split(':')
        a1, a2 = (a.split('-') + [a])[:2]
        ks = [f'{s}:{x}' for x in range(int(a1), int(a2) + 1)]
        sid = f'rb{s}_{a1}'
        doc = {'id': sid, 'src': SRC, 'k': ks, 'ai': 1, 'b': b}
        with open(os.path.join(OUT, sid + '.js'), 'w', encoding='utf8') as f:
            f.write('T(' + json.dumps(doc, ensure_ascii=False, separators=(',', ':')) + ')\n')
        secs.append({'id': sid, 'src': SRC, 'k': ks, 'ur': 1, 'w': sum(len(x[1].split()) for x in b)})
        for q in ks:
            if q in ayah_ur:
                tr[q] = [[SRC, ayah_ur[q]]]
with open(os.path.join(OUT, 'rb.js'), 'w', encoding='utf8') as f:
    f.write('RB(' + json.dumps({'secs': secs, 'tr': tr}, ensure_ascii=False, separators=(',', ':')) + ')\n')
print(len(secs), 'ayahs of Rooh ul Bayan written')
