# parse docx -> list of blocks: {'k':'h1|h2|h3|p|t', 't':text | rows}
import zipfile,re,sys
from lxml import etree
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
def load(p):
    z=zipfile.ZipFile(p); names=z.namelist()
    P=etree.XMLParser(huge_tree=True,resolve_entities=False,no_network=True)
    d=etree.fromstring(z.read('word/document.xml'),P)
    st={}
    if 'word/styles.xml' in names:
        s=etree.fromstring(z.read('word/styles.xml'),P)
        for x in s.iter(W+'style'):
            n=x.find(W+'name'); st[x.get(W+'styleId')]=n.get(W+'val') if n is not None else ''
    fn={}
    if 'word/footnotes.xml' in names:
        f=etree.fromstring(z.read('word/footnotes.xml'),P)
        for x in f.iter(W+'footnote'): fn[x.get(W+'id')]=ptext(x,None)
    return d.find(W+'body'),st,fn
MC='{http://schemas.openxmlformats.org/markup-compatibility/2006}'
def ptext(p,fn):
    out=[]
    def rec(e):
        t=e.tag
        if not isinstance(t,str): return
        if t in (W+'del',W+'moveFrom',W+'instrText',MC+'Fallback',W+'drawing',W+'pict',W+'object',W+'delText'):return
        if t==W+'t': out.append(e.text or '')
        elif t==W+'tab': 
            if e.getparent().tag==W+'r': out.append(' ')
        elif t in(W+'br',W+'cr'): out.append('\n')
        elif t==W+'noBreakHyphen': out.append('-')
        elif t==W+'sym': out.append('{SYM:%s:%s}'%(e.get(W+'font'),e.get(W+'char')))
        elif t==W+'footnoteReference' and fn is not None: out.append('{FN:%s}'%e.get(W+'id'))
        else:
            for c in e: rec(c)
            if t==W+'p' and fn is None: out.append('\n')
    rec(p); return ''.join(out)
def blocks(p):
    body,st,fn=load(p); B=[]
    def walk(el):
        for c in el:
            if c.tag==W+'p':
                t=ptext(c,fn); ps=c.find(W+'pPr/'+W+'pStyle'); sn=st.get(ps.get(W+'val'),'') if ps is not None else ''
                B.append(dict(k='p',s=sn,t=t))
            elif c.tag==W+'tbl':
                rows=[]
                for r in c.iter(W+'tr'):
                    rows.append(['\n'.join(ptext(q,fn) for q in cc.iter(W+'p') if not any(a.tag==W+'txbxContent' for a in q.iterancestors())).strip() for cc in r.findall(W+'tc')])
                B.append(dict(k='t',s='',rows=rows))
            elif c.tag==W+'sdt':
                x=c.find(W+'sdtContent')
                if x is not None: walk(x)
    walk(body); return B,fn
