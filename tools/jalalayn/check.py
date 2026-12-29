"""Checks every ﴿ ﴾ quote in the Urdu against the Arabic: same quotes, same order.
A quote that differs only in vowel marks is set to the exact Arabic one; anything else is printed as an ERROR to fix by hand."""
import glob, json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
bare = lambda t: re.sub(r'[\u064b-\u065f\u0670\u06d6-\u06ed\u0640\s]', '', t)
bad = 0
for fu in sorted(glob.glob(os.path.join(HERE, '[0-9][0-9][0-9]-urdu.json'))):
    n = os.path.basename(fu)[:3]
    ar = json.load(open(os.path.join(HERE, n + '-arabic.json'), encoding='utf8')); ur = json.load(open(fu, encoding='utf8'))
    for i, u in ur.items():
        a = re.findall('﴿.*?﴾', ar[int(i)][2]); q = re.findall('﴿.*?﴾', u)
        if [bare(x) for x in a] != [bare(x) for x in q]:
            bad += 1; print(f'ERROR {n} index {i} ({ar[int(i)][0]}): Arabic has {len(a)} quotes, Urdu {len(q)}, or a quote differs'); continue
        it = iter(a); ur[i] = re.sub('﴿.*?﴾', lambda m: next(it), u)
    json.dump(ur, open(fu, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print('quotes checked,', bad, 'errors')
