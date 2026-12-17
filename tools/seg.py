import sys,json,glob,re,difflib; sys.path.insert(0,'/home/claude/w')
from px import *
U='/mnt/user-data/uploads/تفسیر شریف/'
Q={v['verse_key']:v['text_indopak'] for v in json.load(open(glob.glob('/tmp/claude-tool-results/*/*r4kw2r*.json')[0]))['verses']}
def norm(s):
    s=re.sub(r'\{[A-Z]+:[^}]*\}','',s)
    s=re.sub('ـٔ','',s)
    s=re.sub(r'[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u08d0-\u08ff\u200b-\u200f]','',s)
    s=re.sub('[اإأآٱٲٳءٔٴ]','',s); s=re.sub('[یىئېۍےيٸٮے]','ي',s); s=re.sub('[کګڪگ]','ك',s); s=re.sub('[ہھۂۃةهۀە]','ه',s); s=s.replace('ؤ','و')
    s=re.sub(r'[^\u0621-\u064a ]',' ',s); return re.sub(r'\s+',' ',s).strip()
N12=U+'New folder/Jild 12/';N13=U+'New folder/Jild 13/';N14=U+'New folder/Jild 14/'
VOL=[('02',[U+'06 جلد 02/جلد 02.docx'],1,13),
('03',[U+'07 جلد 03/جلد 03.docx'],13,34),
('04',[U+'08 جلد 04/جلد 04.docx'],34,56),
('05',[U+'09 جلد 05/جلد 05.docx'],57,84),
('06',[U+'10 جلد 06/جلد 06.docx'],85,105),
('11',[U+'15 جلد 11/جلد 11.docx'],106,119),
('12',[N12+'جلد 12 - صفحہ 1 تا 100 (1).docx',N12+'جلد 12 - نوټ بک صفحہ 100 تا 149.docx',N12+'جلد 12 - صفحہ 150 تا 199.docx',N12+'جلد 12 - صفحہ 200 تا 249.docx',N12+'جلد 12 - صفحہ 251 تا 280.docx'],120,141),
('13',[N13+'جلد 13 - صفحہ 1 تا 50.docx',N13+'جلد 13 - صفحہ 51 تا 100.docx',N13+'جلد 13 - صفحہ 100 تا 150.docx',N13+'جلد 13 - صفحہ 151 تا 200.docx',N13+'جلد 12 - نوټ بک صفحہ 201 تا 250.docx',N13+'صفحہ 251 تا 292.docx'],142,148),
('14',[N14+'جلد 14 - صفحہ %s.docx'%x for x in('1 تا 50','51 تا 100','101 تا 150','151 تا 200','201 تا 219')],149,157),
('D',[U+'New folder/البقرۃآیت14تاآیت28.docx'],14,28)]
def txt(b): return b['t'] if b['k']=='p' else (' '.join(b['rows'][0]) if len(b['rows'])==2 and len(b['rows'][0])>2 else ' '.join(r[0] for r in b['rows'] if r))
def grams(w,n=2): return {' '.join(w[i:i+n]) for i in range(len(w)-n+1)} or {' '.join(w)}
def getvol(v):
    B=[]
    for f in v[1]:
        b,fn=blocks(f)
        for x in b:
            x['f']=f[len(U):]; x['fn']={k:t.strip() for k,t in fn.items() if t.strip()}
        B+=b
    return [b for b in B if not b['s'].lower().startswith('toc')]
def find(B,lo,hi):
    T=[norm(txt(b)) for b in B]
    C={a:norm(Q['2:%d'%a]) for a in range(lo,hi+1)}
    S={}
    for a,q in C.items():
        w=q.split(); g=grams(w); p=q[:22]
        for i,t in enumerate(T):
            if not t: continue
            st=0
            for k in (0,1,2):  # allow a few stray words before
                cut=' '.join(t.split()[k:])[:len(p)]
                if len(cut)>=min(len(p),7): st=max(st,difflib.SequenceMatcher(None,p[:len(cut)],cut,autojunk=False).ratio()-.04*k)
            if st<.78: continue
            c1=len(g&grams(t.split()))/len(g)
            win=' '.join(T[i:i+8]).split(); c8=len(g&grams(win))/len(g)
            h=B[i]['s'].lower()
            sc=2*st+3*c1+1.5*c8+(1.5 if h=='heading 1' else 0)
            if c8<.3: sc-=2
            S.setdefault(i,{})[a]=(sc,c1,c8,st)
    # DP: ayahs increasing with position; same block may start several ayahs (added later)
    best={}; order=sorted(S)
    items=[(i,a,S[i][a][0]) for i in order for a in S[i]]
    f=[0]*len(items); pr=[-1]*len(items)
    for x,(i,a,s) in enumerate(items):
        f[x]=s
        for y in range(x):
            j,b,_=items[y]
            if j<i and b<a and f[y]+s>f[x]+1e-9: f[x]=f[y]+s; pr[x]=y
    if not items: return {},T,S
    x=max(range(len(items)),key=lambda k:f[k]); R={}
    while x>=0: R[items[x][1]]=items[x][0]; x=pr[x]
    return R,T,S
if __name__=='__main__':
    for v in VOL:
        B=getvol(v); R,T,S=find(B,v[2],v[3])
        print('=====',v[0],len(B),'found',len(R),'missing',[a for a in range(v[2],v[3]+1) if a not in R])
        for a in sorted(R):
            i=R[a]; m=S[i][a]; print('  %d @%d %s c1=%.2f c8=%.2f st=%.2f | %s'%(a,i,B[i]['s'][:9] or B[i]['k'],m[1],m[2],m[3],txt(B[i])[:60].replace('\n',' ')))
