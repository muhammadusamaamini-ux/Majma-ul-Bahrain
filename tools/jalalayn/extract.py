"""Tafsir al-Jalalayn (al-Mahalli and al-Suyuti): Arabic text, one paragraph per entry [ayah, "p", text].
usage: python3 extract.py <folder content/aljalalain of github.com/qortoba/tafsirs (MIT)>
Writes NNN-arabic.json for all 114 surahs beside this file. Already run once (2026-12-29); no need to run it again:
the index of each paragraph is the key of its Urdu, so a second run must give exactly the same paragraphs.
Never change the Arabic words."""
from bs4 import BeautifulSoup, NavigableString
import re, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))

def chunks(t, mx=140):
    out, cur = [], ''
    for p in re.split(r'(?<=[\.!؟\?])\s+', t):
        if cur and len((cur + ' ' + p).split()) > mx:
            out.append(cur); cur = p
        else:
            cur = (cur + ' ' + p).strip()
    return out + ([cur] if cur else [])

def blocks(t):
    """every <p> and every run of text outside <p>, in document order"""
    out, loose = [], []
    def flush():
        out.append(''.join(loose)); loose.clear()
    def walk(n):
        for c in n.children:
            if isinstance(c, NavigableString): loose.append(str(c))
            elif c.name == 'p': flush(); out.append(c.get_text())
            else: walk(c)
    walk(t); flush()
    return out

def clean(t):
    t = re.sub(r'[\ue000-\uf8ff]', '', t)  # icon-font marks of the source site, not text
    return re.sub(r'[\s\u00a0]+', ' ', t).strip()

if __name__ == '__main__':
    tot = 0
    for n in range(1, 115):
        s = BeautifulSoup(open(f'{sys.argv[1]}/aljalalain_{n:03d}.xml', encoding='utf8').read(), 'html.parser')
        out, src = [], 0
        for v in s.select('div.verse-tafsir'):
            t = v.select_one('div.tafsir')
            src += len(''.join(clean(t.get_text()).split()))
            for b in blocks(t):
                out += [[v['data-verse'], 'p', c] for c in chunks(clean(b))]
        got = sum(len(''.join(x[2].split())) for x in out)
        assert got == src, (n, got, src)  # not one letter lost
        json.dump(out, open(f'{HERE}/{n:03d}-arabic.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
        tot += sum(len(x[2].split()) for x in out)
    print(tot, 'words')
