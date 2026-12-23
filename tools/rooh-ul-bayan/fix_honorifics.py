"""Corrects honorifics that hon() in extract.py guessed wrong. The book's own words are never touched.
usage: python3 fix_honorifics.py NNN   (after extract.py; safe to run twice)
honorifics-fix.json: {surah: [[index, phrase as extract.py wrote it, phrase with the right honorific], ...]}
The two phrases may differ only in the honorific."""
import json,re,sys,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
H=re.compile('تعالى|ﷺ|سبحانه|عليهم السلام|عليهما السلام|عليها السلام|عليه السلام|(?:رضي|رضى) الله (?:تعالى )?(?:عنهما|عنهم|عنها|عنه)|رحمه الله|رحمهم الله|رحمها الله|رحمهما الله|قدس سره')
bare=lambda t:' '.join(H.sub(' ',t).split())
def loose(old,new):
    """the blank sometimes stood for a part of the formula: [blank]ما = رضي الله عنهما, عليه [blank] = عليه السلام"""
    if 'عنهما' in new: old=old.replace('تعالى ما','تعالى')
    return old.replace('عليه تعالى','عليه السلام') if 'عليه السلام' in new else old
def check(l): return [x for x in l if bare(loose(x[1],x[2]))!=bare(x[2]) or x[1]==x[2]]
def apply(a,l):
    n=0
    for i,old,new in l:
        t=a[int(i)][2]
        if t.count(old)==1: a[int(i)][2]=t.replace(old,new); n+=1
        elif new not in t: raise SystemExit(f'not found once: {i} {old}')
    return n
if __name__=='__main__':
    s=int(sys.argv[1]); l=json.load(open(D+'honorifics-fix.json')).get(str(s),[])
    bad=check(l)
    if bad: raise SystemExit(f'more than the honorific differs: {bad}')
    f=f'{D}{s:03}-arabic.json'; a=json.load(open(f)); n=apply(a,l)
    json.dump(a,open(f,'w'),ensure_ascii=False,indent=0); print(s,n,'honorifics corrected')
