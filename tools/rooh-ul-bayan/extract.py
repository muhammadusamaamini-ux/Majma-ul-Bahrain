"""Rooh ul Bayan (Ismail Haqqi Bursevi, d. 1725): Arabic text, one paragraph per entry [ayah, p|v, text].
The source marks honorifics as empty images; hon() writes the formula (تعالى / ﷺ / عليه السلام / رضي الله عنه)
from the words before it. Check each new surah's output for a wrong one.
All text of div.tafsir is taken in document order: after a line of poetry the source often leaves the prose outside <p>."""
from bs4 import BeautifulSoup, NavigableString
import re,json,sys
# usage: python3 extract.py <roohalbayan_NNN.xml from github.com/qortoba/tafsirs (MIT)> <NNN-arabic.json>
SRC,OUT=sys.argv[1],sys.argv[2]
s=BeautifulSoup(open(SRC,encoding='utf8').read(),'html.parser')
for h in s.select('.honorific'): h.replace_with('⟦H⟧')
for b in s.find_all('br'): b.replace_with('\n')
T,S,A='تعالى','ﷺ','عليه السلام'
def hon(t):
    def f(m):
        pre=t[max(0,m.start()-25):m.start()].strip(); post=t[m.end():m.end()+3].lstrip()
        w=pre.split()[-1] if pre.split() else ''
        if re.search(r'(رحمه الله|رضى الله)$',pre): return ' '
        if re.search(r'(نبينا|نبيه|حبيبه|للنبى|النبى|النبي|رسول الله|الرسول|المصطفى|محمد)$',pre): return ' '+S+' '
        if w in('آدم','جبريل','ميكائيل','اسرافيل','الخليل','يوسف','موسى','عيسى','داود','ابراهيم','نوح','سليمان','يعقوب','اسحاق','اسماعيل','هارون','زكريا','يحيى','يونس','لوط','هود','صالح','شعيب','ادريس','شيث','الخضر','الياس','ايوب','مريم','عزرائيل','آدم'): return ' '+A+' '
        if w=='عمر' or re.search(r'حذيفة رضى الله عنه انه$',pre): return ' رضي الله عنه ' if w=='عمر' else ' '+S+' '
        if re.search(r'(الله|لله|الحق|ربه|ذاته|كماله|خطا به)$',pre): return ' '+T+' '
        if post.startswith('﴿') or post.startswith('فى') or post.startswith('في'): return ' '+T+' '
        if post.startswith('"'): return ' '+S+' '
        return ' '+T+' '
    return re.sub(r'\s*⟦H⟧\s*',f,t)
def chunks(t,mx=140):
    parts=re.split(r'(?<=[\.!؟\?])\s+',t); out=[];cur=''
    for p in parts:
        if cur and len((cur+' '+p).split())>mx: out.append(cur);cur=p
        else: cur=(cur+' '+p).strip()
    if cur: out.append(cur)
    return out
def blocks(t):
    """(poem?, text) for every <p> and for every run of text outside <p>, in document order"""
    out=[];loose=[]
    def flush():
        if ''.join(loose).strip(): out.append((False,''.join(loose)))
        loose.clear()
    def walk(n):
        for c in n.children:
            if isinstance(c,NavigableString): loose.append(str(c))
            elif c.name=='p': flush(); out.append(('text-center' in (c.get('class') or []),c.get_text()))
            else: walk(c)
    walk(t); flush()
    return out
out=[];src_words=0
for v in s.select('div.verse-tafsir'):
    k=v['data-verse']; t=v.select_one('div.tafsir')
    src_words+=len(re.sub(r'[\ue000-\uf8ff]','',t.get_text()).replace('⟦H⟧',' ').split())
    for poem,txt in blocks(t):
        for line in txt.split('\n'):
            line=line.replace('BR>','')  # broken <BR> tags in the source, not text
            line=re.sub(r'[\ue000-\uf8ff]','',line)  # icon-font ayah markers of the source site, not text
            line=re.sub(r'[\s\u00a0]+',' ',line).strip()
            if not line: continue
            line=re.sub(r'\s*رحمه الله\s*',' رحمه الله ',line)
            line=hon(line); line=re.sub(r' +',' ',line).replace(' .','.').strip()
            line=line.replace('واول ما جرى به القلم في اللوح المحفوظ واول ما نزل على آدم '+A+' وحكمة تأخرها ','')
            line=line.replace('ما روى انه تعالى قال','ما روى انه ﷺ قال').replace('رسول الله الله تعالى','رسول الله ﷺ')
            if poem: out.append([k,'v',line])
            else:
                for c in chunks(line): out.append([k,'p',c])
json.dump(out,open(OUT,'w'),ensure_ascii=False,indent=0)
print(len(out),'paragraphs',sum(len(x[2].split()) for x in out),'words; source has',src_words,'(honorifics not counted)')
