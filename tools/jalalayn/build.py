"""Writes web/data/jl.js (sections) and web/data/jlS_A.js (one file per ayah) for the tab "جلالین".

  NNN-arabic.json  made by extract.py: [[ayah, "p", arabic], ...]. Never change the Arabic words or the order.
  NNN-urdu.json    Claude's Urdu translation: {"index": urdu}. A missing file means the surah is not started.
An ayah appears in the app only when all its paragraphs have Urdu.
"""
import glob, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'web', 'data')
SRC = 'جلالین'

secs, total, done_words, nxt = [], 0, 0, None
for fa in sorted(glob.glob(os.path.join(HERE, '[0-9][0-9][0-9]-arabic.json'))):
    n = os.path.basename(fa)[:3]
    ar = json.load(open(fa, encoding='utf8'))
    fu = os.path.join(HERE, n + '-urdu.json')
    ur = json.load(open(fu, encoding='utf8')) if os.path.exists(fu) else {}
    assert all(k.isdigit() and int(k) < len(ar) for k in ur), f'{n}-urdu.json has a wrong index'
    by, todo = {}, set()
    for i, (k, ty, t) in enumerate(ar):
        u = ur.get(str(i), '').strip()
        w = len(t.split()); total += w
        if u: done_words += w
        else:
            todo.add(k)
            nxt = nxt or f'{k} ({n}-arabic.json index {i})'
        by.setdefault(k, []).append(['r', t, u, 0])
    done = [k for k in by if k not in todo]
    if ur: print(f'{n}: translated {len(done)} of {len(by)} ayah parts')
    for k in done:
        s, a = k.split(':')
        a1, a2 = (a.split('-') + [a])[:2]
        ks = [f'{s}:{x}' for x in range(int(a1), int(a2) + 1)]
        sid = f'jl{s}_{a1}'
        with open(os.path.join(OUT, sid + '.js'), 'w', encoding='utf8') as f:
            f.write('T(' + json.dumps({'id': sid, 'src': SRC, 'k': ks, 'ai': 1, 'b': by[k]}, ensure_ascii=False, separators=(',', ':')) + ')\n')
        secs.append({'id': sid, 'src': SRC, 'k': ks, 'ur': 1, 'w': sum(len(x[1].split()) for x in by[k])})
with open(os.path.join(OUT, 'jl.js'), 'w', encoding='utf8') as f:
    f.write('JL(' + json.dumps({'secs': secs}, ensure_ascii=False, separators=(',', ':')) + ')\n')
print(f'{done_words:,} of {total:,} Arabic words done; next: {nxt or "none, the whole book is done"}')
