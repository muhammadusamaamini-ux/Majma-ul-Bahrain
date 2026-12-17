import sys,os,json; sys.path.insert(0,'/home/claude/w')
from seg import *
OUT='/home/claude/app/web/data/'; os.makedirs(OUT,exist_ok=True)
V={v[0]:v for v in VOL}
PUA={'\ue01a':'\u0617','\ue01b':'\u08d5','\ue01c':'\u08d7','\ue01e':'\u08de','\ue01f':'\u08df','\ue022':'\u08d6','\ue003':'\u0656','\ue004':'\u0657','\ue021':'\u0665'}
def signs(t):
    t=re.sub('[\u200b\ufeff]','',t)
    t=re.sub(r'[\s\u00a0\u2002\u2003]+(?=[\ue01a-\ue01f\ue022])','',t)
    return ''.join(PUA.get(c,c) for c in t)
def clean(t):
    t=signs(t).replace('\u00a0',' ').replace('\u200e','').replace('\u200f','').replace('\u0600 ','\u0600').replace('\u0603 ','\u0603')
    return re.sub(r' *\n *','\n',re.sub(r'[ \t]+',' ',t)).strip()
PS=re.compile('[ټډړږښګڼځڅېۍپچگ]|(?:^| )(?:دے|دی|چہ|چه|او|پہ|په|د|نہ|نه|سرہ|سره|باندے|باندی|کښی|کښ|شو|نو|ہے|کے|کی|میں|اور|سے|کو)(?= |$)')
def arabic(t):
    w=t.split()
    if not w: return False
    n=len(PS.findall(t))
    if len(w)<6:
        if n or re.search('وائی|فرمائ|لیک|فائد|ربط|ستا|نکت|سوال|جواب|شریف$|مبارک',t): return False
        return len(re.findall('[\u064b-\u0652\u06e1]',t))>=2 or '﴿' in t or sum(x.lstrip('(وبفل').startswith('ال') for x in w)*2>=len(w)
    return n/len(w)<.06
def conv(b,notes):
    """source block -> app block; nothing is added or removed except empty cells"""
    def fn(t):
        def r(m):
            n=b['fn'].get(m.group(1));  
            if not n: return ''
            notes.append(clean(n)); return '[[%d]]'%len(notes)
        return re.sub(r'\{FN:([^}]*)\}',r,t)
    if b['k']=='p':
        t=clean(fn(b['t']))
        if not t: return None
        s=b['s'].lower()
        if s.startswith('heading') or s=='subtitle': return ['h%s'%(s[-1] if s[-1].isdigit() else '3'),t]
        return ['a' if arabic(t) else 'p',t]
    R=[[clean(fn(c)) for c in r] for r in b['rows']]; R=[r for r in R if any(r)]
    if not R: return None
    if len(R)==2 and len(R[0])>2 and len(R[0])==len(R[1]) and arabic(' '.join(R[0])): R=[[R[0][i],R[1][i]] for i in range(len(R[0])) if R[0][i] or R[1][i]]
    if all(len([c for c in r if c])==1 for r in R):
        ts=[next(c for c in r if c) for r in R]; t='\n'.join(ts); return ['a' if arabic(t) else 'p',t]
    return ['t']+R
QN={k:norm(t) for k,t in Q.items()}
def plain(x): return x[1] if x[0]!='t' else ' '.join(r[0] for r in x[1:])
def cover(a,t):
    g=grams(QN[a].split()); return len(g&grams(norm(t).split()))/len(g)
def within(a,t):  # share of t that is ayah text
    g=grams(norm(t).split()); return len(g&grams(QN[a].split()))/max(1,len(g))
REPORT=[]
NS={k:t.replace(' ','') for k,t in QN.items()}
def cin(k,t):
    """share of phrase t (letters only) found in ayah k"""
    p=re.sub('[ ]','',norm(t)); 
    if not p: return 0
    if p in NS[k]: return 1
    return sum(m.size for m in difflib.SequenceMatcher(None,p,NS[k],autojunk=False).get_matching_blocks() if m.size>=3)/len(p)
def ccov(k,t):
    p=re.sub('[ ]','',norm(t))
    return sum(m.size for m in difflib.SequenceMatcher(None,NS[k],p,autojunk=False).get_matching_blocks() if m.size>=2)/len(NS[k])
def section(src,keys,bl,marks={},given={},notr=False):
    """bl: list of (index, source block). Pulls out the translation that follows the quoted ayah; everything else stays in the tafsir."""
    notes=[]; X=[]
    for i,b in bl:
        c=conv(b,notes)
        if c: X.append((i,c))
    D=dict(X); tr={}; used=set(); head=min(len(X),10+4*len(keys))
    for k,ix in given.items():
        d=D[ix[-1]]
        if d[0]=='t': tr[k]=' '.join(r[1] for r in d[1:])
        else: tr[k]=d[1]; used|=set(ix)
    todo=[k for k in keys if k not in tr] if not notr else []
    # 1) phrase tables: Arabic phrase | Pashto
    if todo:
        rows=[]; ids=[]
        for n,(i,c) in enumerate(X):
            if n>head and not rows: break
            if c[0]=='t' and all(len(r)>1 and r[0] and r[1] for r in c[1:]) and sum(max(cin(k,r[0]) for k in todo)>=.6 for r in c[1:])>=(.7 if n<3 else 1)*(len(c)-1): rows+=c[1:]; ids.append(i); continue
            if rows and not(c[0]!='t' and len(c[1])<4): break
        if rows:
            cur=0; R={k:[] for k in todo}; pos=0
            for r in rows:
                sc=[cin(k,r[0]) for k in todo]; best=max(range(cur,len(todo)),key=lambda j:(sc[j],-j))
                if sc[best]>sc[cur]+.12: cur=best
                # a repeated opening word belongs to the next ayah once this one is finished
                elif cur+1<len(todo) and sc[cur+1]>=sc[cur]-.01 and ccov(todo[cur],' '.join(x[0] for x in R[todo[cur]]))>.9: cur+=1
                R[todo[cur]].append(r[:2])
            ok=[k for k in todo if R[k] and ccov(k,' '.join(x[0] for x in R[k]))>=.5]
            if sum(len(R[k]) for k in ok)==len(rows):
                for k in ok: tr[k]=R[k]
                used|=set(ids)
    for k in todo:
        if k in tr: continue
        for n in range(min(head,len(X)-1)):
            c=X[n][1]; d=X[n+1][1]
            if c[0] in('a','p','h1','h3') and cover(k,c[1])>=.4 and within(k,c[1])>=.35 and d[0]=='p' and not d[1].rstrip().endswith((':','：')):
                tr[k]=d[1]; used|={X[n][0],X[n+1][0]}; break
        else:
            rows=[]; ids=[]
            for n in range(len(X)-1):
                c=X[n][1]; d=X[n+1][1]
                if X[n][0] in ids: continue
                if c[0][0] in 'ha' and cin(k,c[1])>=.75 and d[0]=='p' and len(d[1].split())<=4*len(c[1].split())+14:
                    rows.append([c[1],d[1]]); ids+= [X[n][0],X[n+1][0]]
                elif rows and not c[0]=='h1':
                    if ccov(k,' '.join(r[0] for r in rows))>=.6: break
                    rows=[]; ids=[]
                elif n>60: break
            if rows and ccov(k,' '.join(r[0] for r in rows))>=.6: tr[k]=rows; used|=set(ids)
    body=[]; mk={}; mi={v:k for k,v in marks.items()}
    for i,c in X:
        for m in sorted(mi):
            if m<=i and mi[m] not in mk: mk[mi[m]]=len(body)
        if i in used: continue
        if c[0]=='h1' and len(norm(c[1]).replace(' ',''))>2 and any(cover(k,c[1])>.5 for k in keys) and sum(within(k,c[1]) for k in keys)>.7: continue
        body.append(c)
    s=dict(src=src,k=keys,b=body)
    if mk: s['m']=mk
    if notes: s['n']=notes
    REPORT.append((src,keys,len(X),len(body),{k:tr.get(k) for k in keys},mk))
    return s,tr
SECS=[];TR={}
def add(src,keys,bl,marks={},given={},notr=False):
    s,tr=section(src,keys,bl,marks,given,notr); SECS.append(s)
    for k,t in tr.items(): TR.setdefault(k,[]).append([src,t])
# ---- Surah Baqarah, volumes 2-14 ----
S2={'02':[(2,[2]),(79,[3]),(439,[4,5],{5:490}),(533,[6,7],{7:602}),(661,[8,9],{9:1083}),(1184,[10,11,12],{11:1228,12:1242})],
'03':[(3,[13]),(83,[14,15],{15:107}),(142,[16]),(174,[17,18],{18:210}),(232,[19,20],{20:303}),(405,[21,22],{22:454}),(513,[23,24],{24:567}),(612,[25]),(683,[26,27],{27:737}),(765,[28]),(794,[29]),(1060,[30]),(1140,[31]),(1171,[32]),(1210,[33]),(1253,[34])],
'04':[(0,[34]),(300,[35]),(403,[36]),(466,[37]),(640,[38]),(672,[39]),(709,[40]),(736,[41]),(796,[42]),(818,[43]),(837,[44]),(882,[45]),(911,[46]),(926,[47]),(938,[48]),(981,[49]),(1040,[50]),(1112,[51,52]),(1224,[53]),(1263,[54]),(1343,[55,56])],
'05':[(0,[57]),(69,[58]),(129,[59]),(160,[60]),(273,[61]),(440,[62]),(519,[63,64]),(582,[65,66]),(796,[67,68,69,70,71],{68:829,69:863,70:905}),(1010,[72,73],{73:1025}),(1060,[74]),(1110,[75]),(1219,[76,77]),(1311,[78,79]),(1408,[80]),(1447,[81]),(1486,[82]),(1521,[83]),(1709,[84])],
'06':[(0,[85]),(103,[86]),(167,[87,88]),(287,[89]),(460,[90]),(523,[91]),(566,[92]),(597,[93]),(664,[94,95]),(713,[96]),(762,[97,98]),(858,[99,100,101]),(971,[102]),(1384,[103]),(1426,[104]),(1472,[105])],
'11':[(22,[106]),(405,[107]),(434,[108]),(463,[109]),(535,[110]),(572,[111,112]),(716,[113]),(834,[114,115],{115:963}),(1038,[116,117],{117:1093}),(1146,[118]),(1219,[119])],
'12':[(20,[120]),(103,[121]),(132,[122,123]),(155,[124]),(286,[125]),(404,[126]),(474,[127,128,129],{128:550,129:644}),(819,[130]),(888,[131]),(923,[132]),(973,[133]),(1072,[134]),(1102,[135]),(1130,[136]),(1204,[137]),(1241,[138]),(1266,[139]),(1321,[140]),(1370,[141])],
'13':[(8,[142]),(74,[143]),(411,[144]),(610,[145]),(765,[146]),(894,[147]),(960,[148])],
'14':[(6,[149]),(57,[150]),(170,[151]),(328,[152]),(516,[153]),(554,[154])],
'D':[(2,[14]),(75,[15]),(106,[16]),(136,[17]),(203,[18]),(221,[19]),(332,[20]),(419,[21])]}
GIVEN={('02',79):{'2:3':[79,80]},('02',533):{'2:6':[533,534],'2:7':[535,536]},('02',661):{'2:8':[670],'2:9':[671,672]},('02',1184):{'2:10':[1184,1185],'2:11':[1186,1187],'2:12':[1188,1189]},('04',796):{'2:42':[796,797]},('04',818):{'2:43':[818,819]},('05',1010):{'2:72':[1011,1012],'2:73':[1013]}}
BL={n:getvol(V[n]) for n in S2}
def blk(f): 
    b,fn=blocks(U+f)
    for x in b: x['fn']={k:t.strip() for k,t in fn.items() if t.strip()}
    return b
def rng(B,a,b): return [(i,B[i]) for i in range(a,b)]
def at(B,text,start=0):
    for i in range(start,len(B)):
        if not B[i]['s'].lower().startswith('toc') and norm(txt(B[i])).startswith(norm(text)): return i
    raise Exception(text)
J1=blk('05 جلد 01/جلد 01.docx')
h=[161,174,276,289,302,538,544,579,618,len(J1)]
add('جلد ۱',['0:1'],rng(J1,57,161)) if 0 else None
def intro(name,src,bl):
    s,_=section(src,[],bl); s['t']=name; SECS.append(s)
intro('د سورة الفاتحة پیژندنه','جلد ۱',rng(J1,57,161))
for n in range(7): add('جلد ۱',['1:%d'%(n+1)],rng(J1,h[n],h[n+1]),{},{'1:6':[539]} if n==5 else {},n==3)
N=blk('08 جلد 04/جلد 04 New.docx')
intro('د سورة الفاتحة پیژندنه','تفسیر فاتحہ مفصل',rng(N,3,544))
F=blk('04 تفسیر فاتحہ/تفسیر فاتحہ - formatted.docx')
f0=next(i for i,b in enumerate(F) if b['k']=='p' and b['s']=='heading 3')
X='تفسیر فاتحہ مفصل'
add(X,['1:2'],rng(N,544,1618),notr=True); add(X,['1:3'],rng(N,1618,1753),notr=True); add(X,['1:4'],rng(N,1753,len(N))+[(i+10000,b) for i,b in rng(F,f0,39)],notr=True)
add(X,['1:5'],rng(F,39,557)); add(X,['1:6'],rng(F,557,697)); add(X,['1:7'],rng(F,697,len(F)))
M=blk('03 تفسیر بسم اللہ/تفسیر بسم اللہ.docx'); add('تفسیر بسم اللہ',['1:1'],rng(M,0,len(M)),notr=True)
intro('د سورة البقرة پیژندنه','جلد ۱',rng(J1,579,618))
# 2:1 runs from the end of volume 1 into the first lines of volume 2
add('جلد ۱ او ۲',['2:1'],rng(J1,618,len(J1))+[(i+10000,b) for i,b in rng(BL['02'],0,2)])
FA=str.maketrans('0123456789','۰۱۲۳۴۵۶۷۸۹')
for n,L in S2.items():
    B=BL[n]; src='دویمه تشریح' if n=='D' else 'جلد '+str(int(n)).translate(FA)
    for j,e in enumerate(L):
        end=L[j+1][0] if j+1<len(L) else len(B)
        mk={'2:%d'%a:i for a,i in (e[2] if len(e)>2 else {}).items()}
        if len(e[1])>1 and not mk:   # find where the discussion of each later ayah starts
            lo=e[0]+2*len(e[1])
            for a in e[1][1:]:
                p=QN['2:%d'%a][:16]
                for i in range(lo,end):
                    t=norm(txt(B[i]))
                    if t.startswith(p) : mk['2:%d'%a]=i; lo=i+1; break
        if n=='04' and e[1]==[34]:  # volume 4 opens in the middle of 2:34
            pass
        add(src,['2:%d'%a for a in e[1]],rng(B,e[0],end),mk,GIVEN.get((n,e[0]),{}),n=='D')
K=blk('20 Other writings/تفسیر آیۃ الکرسی شریف.docx'); add('تفسیر آیة الکرسی',['2:255'],rng(K,4,len(K)))
if __name__=='__main__':
    ids={}
    for n,s in enumerate(SECS):
        s['id']='s%03d'%n
        with open(OUT+s['id']+'.js','w') as f: f.write('T(%s)'%json.dumps(s,ensure_ascii=False,separators=(',',':')))
        for k in s['k']: ids.setdefault(k,[]).append(s['id'])
    meta=[dict(id=s['id'],src=s['src'],k=s['k'],**({'t':s['t'],'su':1 if 'فاتح' in norm(s['t']).replace('ي','ی') or 'الفاتحة' in s['t'] else 2} if 't' in s else {}),w=sum(len(plain(b).split()) for b in s['b'])) for s in SECS]
    with open(OUT+'index.js','w') as f: f.write('IDX(%s)'%json.dumps(dict(secs=meta,tr=TR),ensure_ascii=False,separators=(',',':')))
    q=[[] for _ in range(114)]
    for k,t in Q.items(): q[int(k.split(':')[0])-1].append(re.sub(r'\s+(?=[\u0615\u0617\u06d6-\u06db\u08d5-\u08df])','',clean(t)))
    with open(OUT+'quran.js','w') as f: f.write('QURAN(%s)'%json.dumps(q,ensure_ascii=False,separators=(',',':')))
    for src,keys,a,b,tr,mk in REPORT:
        if not keys: print(src,'INTRO',b); continue
        for k in keys:
            t=tr[k]; print(src,k,'blocks',a,b,'mark',mk.get(k),'| TR',('ROWS%d '%len(t)+' / '.join(r[0][:14]+'='+r[1][:22] for r in t[:3]+t[-1:]) if isinstance(t,list) else t[:110] if t else '----NONE'))

    # ---- nothing may be lost: every source paragraph / cell must be in the app ----
    have=' '.join(json.dumps(x['b'],ensure_ascii=False) for x in SECS)+json.dumps(TR,ensure_ascii=False)+json.dumps([x.get('n') for x in SECS],ensure_ascii=False)
    H=re.sub(r'\\[n"]|[\s"\\]','',have); lost=[]; tot=0
    def chk(nm,bl):
        global tot
        for i,b in bl:
            for t in ([b['t']] if b['k']=='p' else [c for r in b['rows'] for c in r]):
                for part in re.split(r'\{FN:[^}]*\}',t):
                    c=re.sub(r'[\s"\\]','',clean(part))
                    if c: tot+=1; 
                    if c and c not in H: lost.append((nm,i,b['s'],part.strip()[:90]))
    for n in S2: chk(n,enumerate(BL[n]))
    chk('J1',rng(J1,57,len(J1))); chk('N',enumerate(N)); chk('F',rng(F,f0,len(F))); chk('M',enumerate(M)); chk('K',enumerate(K))
    print('CHECK',tot,'lost',len(lost))
    for x in lost: print('  ',x)
