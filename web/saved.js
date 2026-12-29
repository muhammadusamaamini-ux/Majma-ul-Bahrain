'use strict';
/* Saved ayahs, saved parts of the tafsir, and collections. Loaded after app.js.
   mb.marks  [[surah, ayah], ...]           saved ayahs, newest first (the same list as before collections were added)
   mb.markc  {"2:153": [collection id]}     collections of the saved ayahs
   mb.cols   [{id, n}]                      collections
   mb.clips  [{id, k, sec, src, g, n, q, x, c, d}]  saved parts: k ayah, g first letter and n number of letters counted over
             the whole tafsir text of the section, q its first letters (to find it again if an update moves the text), x the text, c collections */
const getMarks=()=>store.get('marks',[]), getClips=()=>store.get('clips',[]), getCols=()=>store.get('cols',[]), getMc=()=>store.get('markc',{});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const isMarked=(s,a)=>getMarks().some(m=>m[0]===s&&m[1]===a);
const itemCols=it=>it.clip?(getClips().find(c=>c.id===it.clip)||{c:[]}).c:getMc()[it.s+':'+it.a]||[];
function setItemCols(it,l){if(it.clip){const c=getClips(),x=c.find(z=>z.id===it.clip);if(x)x.c=l;store.set('clips',c)}else{const m=getMc();if(l.length)m[it.s+':'+it.a]=l;else delete m[it.s+':'+it.a];store.set('markc',m)}}
function removeItem(it){if(it.clip){store.set('clips',getClips().filter(c=>c.id!==it.clip));document.querySelectorAll(`mark.cl[data-c="${it.clip}"]`).forEach(m=>m.replaceWith(...m.childNodes))}
  else{setItemCols(it,[]);store.set('marks',getMarks().filter(m=>!(m[0]===it.s&&m[1]===it.a)));const b=$('#b-mark');if(b&&here&&here[0]===it.s&&here[1]===it.a)b.classList.remove('on')}}
function addCol(n){n=n.trim().replace(/\s+/g,' ');if(!n)return null;const l=getCols(),o=l.find(c=>c.n.toLowerCase()===n.toLowerCase());if(o)return o.id;const id=uid();l.push({id,n});store.set('cols',l);return id}
const refName=k=>{const[s,a]=k.split(':');return `${sName(+s)[1]} ${+a?k:'introduction'}`};
let savedRefresh=null; // redraws the list behind the dialog

/* ---------- "Save to collection" ---------- */
function saveSheet(it){
  const clip=it.clip&&getClips().find(c=>c.id===it.clip);
  sheet(`<h2>Save to a collection</h2><p class="ref">${esc(clip?`${refName(clip.k)}, `:`${sName(it.s)[1]} ${it.s}:${it.a}`)}${clip?`<span class="ps">${esc(clip.src)}</span>`:''}</p>
  <div id="cl"></div><form class="newc" id="nc"><input class="box" id="nn" maxlength="60" autocomplete="off" dir="auto" aria-label="Name of a new collection" placeholder="New collection, such as Sabr"><button class="btn q">Add</button></form>
  <div class="acts sp"><button class="btn q" id="sr">Remove from saved</button><button class="btn" id="sd">Done</button></div>`);
  const draw=()=>{const on=itemCols(it),l=getCols();$('#cl').innerHTML=l.length?l.map(c=>`<label class="colr"><span dir="auto">${esc(c.n)}</span><input type="checkbox" data-c="${c.id}" ${on.includes(c.id)?'checked':''}></label>`).join(''):'<p class="tip2">It is saved. To keep it with others on the same subject, make a collection below.</p>';
    $('#cl').querySelectorAll('[data-c]').forEach(b=>b.onchange=()=>{const x=itemCols(it).filter(z=>z!==b.dataset.c);if(b.checked)x.push(b.dataset.c);setItemCols(it,x);if(savedRefresh)savedRefresh()})};
  draw();
  const add=()=>{const id=addCol($('#nn').value);if(!id)return false;const x=itemCols(it);if(!x.includes(id))setItemCols(it,[...x,id]);$('#nn').value='';draw();if(savedRefresh)savedRefresh();return true};
  $('#nc').onsubmit=e=>{e.preventDefault();if(!add())toast('Write a name for the collection.');else $('#nn').blur()};
  $('#sd').onclick=()=>{add();closeSheet()}; // a name that was typed but not added is kept too
  $('#sr').onclick=()=>{removeItem(it);closeSheet();toast('Removed from saved');if(savedRefresh)savedRefresh()};
}
function markAyah(s,a){
  if(!isMarked(s,a)){store.set('marks',[[s,a],...getMarks()]);$('#b-mark').classList.add('on')}
  saveSheet({s,a});
}

/* ---------- parts of a tafsir ---------- */
const LET=/\p{L}/u, SP=/\s/, letters=t=>t.replace(/[^\p{L}]/gu,'');
const JM=Object.fromEntries(Object.entries(MJ).map(([k,v])=>[v,k]));
const unqs=t=>majeed?t.replace(/[\ue01a-\ue022]\u200f?/g,c=>JM[c[0]]||c).replace(/ ([\u0615\u06d6-\u06db])/g,'$1'):t;
const blocks=()=>[...document.querySelectorAll('#body>[id^=k]')];
function texts(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),l=[];while(w.nextNode())l.push(w.currentNode);return l}
const unseen=n=>{const p=n.parentElement;return !!p.closest('sup.fn')||(set.rbv==='ur'&&!!p.closest('.rbv-ur .pair.rb .a'))||(set.rbv==='ar'&&!!p.closest('.rbv-ar .pair.rb .ur'))};
function readRange(r,whole){ // the chosen words (always whole words) as {g, n, q, x}
  let count=0,g=-1,end=0,x='',lastCell=null,lastB=null,all='';
  for(const b of blocks()){const hit=r.intersectsNode(b);
    for(const n of texts(b)){const t=n.data;
      if(hit&&!unseen(n)&&(whole||r.intersectsNode(n))){
        let i=!whole&&n===r.startContainer?r.startOffset:0,j=!whole&&n===r.endContainer?r.endOffset:t.length;
        while(i<j&&SP.test(t[i]))i++;while(j>i&&SP.test(t[j-1]))j--;
        if(i<j){while(i>0&&!SP.test(t[i-1]))i--;while(j<t.length&&!SP.test(t[j]))j++;
          const pre=letters(t.slice(0,i)).length,s=letters(t.slice(i,j));
          if(s||x){if(g<0)g=count+pre;end=count+pre+s.length;
            const cell=n.parentElement.closest('.a,.ps,p,h3,h4,h5')||b;
            x+=(x?b!==lastB?'\n\n':cell!==lastCell?'\n':'':'')+(SP.test(t[i-1]||'')?' ':'')+t.slice(i,j)+(SP.test(t[j]||'')?' ':'');lastCell=cell;lastB=b}
        }else if(x&&SP.test(t))x+=' ';
      }
      const s=letters(t);count+=s.length;all+=s;
    }}
  if(g<0||end<=g)return null;
  return {g,n:end-g,q:all.slice(g,Math.min(end,g+60)),x:unqs(x).replace(/ +/g,' ').replace(/ ?\n ?/g,'\n').trim()};
}
const clipIn=(c,x,secs)=>x.k.length?c.sec===x.id||(c.src===x.src&&x.k.includes(c.k)&&!secs.some(z=>z.id===c.sec)):c.sec===x.id;
function paint(c){ // colours the saved part; false when its text is no longer in this tafsir
  const T=[];for(const b of blocks())T.push(...texts(b)); const L=T.map(n=>letters(n.data)).join('');
  let g=c.g; if(L.substr(g,c.q.length)!==c.q){g=-1;for(let i=L.indexOf(c.q);i>=0;i=L.indexOf(c.q,i+1))if(g<0||Math.abs(i-c.g)<Math.abs(g-c.g))g=i;if(g<0)return false}
  const to=g+c.n; let p=0;
  for(const n of T){const t=n.data,len=letters(t).length;if(p+len>g&&p<to&&len){
      let i=0,k=p;while(i<t.length&&(k<g||!LET.test(t[i]))){if(LET.test(t[i]))k++;i++}
      let j=i;while(j<t.length&&k<to){if(LET.test(t[j]))k++;j++}
      while(i>0&&!SP.test(t[i-1])&&!LET.test(t[i-1]))i--;while(j<t.length&&!SP.test(t[j])&&!LET.test(t[j]))j++;
      if(i<j){const r=document.createRange();r.setStart(n,i);r.setEnd(n,j);const m=document.createElement('mark');m.className='cl';m.dataset.c=c.id;r.surroundContents(m)}
    }p+=len;if(p>=to)break}
  return true;
}
let page=null,picked=null,hideT=0; // page: the tafsir on the screen; picked: the words chosen by the reader
const pickBar=document.createElement('div');pickBar.id='pick';pickBar.hidden=true;
pickBar.innerHTML='<button class="btn" id="pk1">Save this part</button><button class="btn q" id="pk2">Save whole paragraph</button>';document.body.append(pickBar);
const hidePick=()=>{clearTimeout(hideT);pickBar.hidden=true;picked=null};
function savePart(whole){
  if(!picked||!page)return; const r=readRange(picked,whole); hidePick(); getSelection().removeAllRanges();
  if(!r)return toast('Choose some words of the tafsir first.');
  const l=getClips(),old=l.find(c=>c.sec===page.x.id&&c.g===r.g&&c.n===r.n); if(old)return saveSheet({clip:old.id});
  const c={id:uid(),k:page.k,sec:page.x.id,src:page.x.src,...r,c:[],d:Date.now()}; l.unshift(c); store.set('clips',l);
  const h=$('#phint');if(h)h.remove(); paint(c); saveSheet({clip:c.id});
}
pickBar.addEventListener('pointerdown',e=>e.preventDefault()); // keeps the chosen words chosen
$('#pk1').onclick=()=>savePart(false); $('#pk2').onclick=()=>savePart(true);
document.addEventListener('selectionchange',()=>{
  const s=getSelection(),b=$('#body');
  if(b&&page&&s.rangeCount&&!s.isCollapsed&&s.getRangeAt(0).intersectsNode(b)){clearTimeout(hideT);picked=s.getRangeAt(0).cloneRange();pickBar.hidden=false}
  else if(!pickBar.hidden){clearTimeout(hideT);hideT=setTimeout(hidePick,450)} // on the phone a tap on the button clears the choice first
});
const leavePage=()=>{hidePick();if($('#undo'))$('#toast').hidden=true;savedRefresh=null;page=null}; // called by route()
function wireParts(s,a,x,secs,clipId){ // called when a tafsir is on the screen
  page={x,k:s+':'+a}; let gone=false;
  for(const c of getClips())if(clipIn(c,x,secs)&&!paint(c)&&c.id===clipId)gone=true;
  $('#body').addEventListener('click',e=>{const m=e.target.closest('mark.cl');if(m&&getSelection().isCollapsed)saveSheet({clip:m.dataset.c})});
  if(!clipId)return false;
  const ms=[...document.querySelectorAll(`mark.cl[data-c="${clipId}"]`)];
  if(!ms.length){if(gone)toast('This part was changed in an update. Your saved copy is still in Saved.');return false}
  if(!ms.some(m=>m.getClientRects().length)){const b=$('.rbv [data-v=both]');if(b)b.click()} // it is in the language that is hidden now
  const m=ms.find(z=>z.getClientRects().length)||ms[0], f=()=>{if(m.isConnected){m.scrollIntoView({block:'start'});scrollBy(0,-90)}}; f();requestAnimationFrame(f);setTimeout(f,150);
  return true;
}

/* ---------- lists ---------- */
const colNames=ids=>getCols().filter(c=>ids.includes(c.id)).map(c=>`<i dir="auto">${esc(c.n)}</i>`).join('');
const many=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
function itemsHtml(col){
  const ms=getMarks().filter(([s,a])=>!col||(getMc()[s+':'+a]||[]).includes(col)), cs=getClips().filter(c=>!col||c.c.includes(col));
  const tags=ids=>{const h=colNames(ids.filter(i=>i!==col));return h?`<span class="tags">${h}</span>`:''};
  return (ms.length?`<h2 class="sh">Ayahs (${ms.length})</h2>`+ms.map(([s,a])=>`<div class="card"><button class="tx" data-h="#/a/${s}/${a}"><b>${sName(s)[1]} ${s}:${a}</b><span class="ar">${ayText(s,a)}</span></button><div class="ca">${tags(itemCols({s,a}))}<button data-e="${s}:${a}">Collections</button><button class="del" data-d="${s}:${a}">Delete</button></div></div>`).join(''):'')+
    (cs.length?`<h2 class="sh">Parts of the tafsir (${cs.length})</h2>`+cs.map(c=>`<div class="card"><button class="tx" data-h="#/a/${c.k.replace(':','/')}/${c.sec}/c${c.id}"><b>${refName(c.k)} <span class="ps">${esc(c.src)}</span></b><span class="cx">${c.x.split(/\n+/).map(t=>`<span class="${pc(t)}">${rich(qs(t))}</span>`).join('')}</span></button><div class="ca">${tags(c.c)}<button data-all hidden>Show all</button><button data-cp="${c.id}">Copy</button><button data-ec="${c.id}">Collections</button><button class="del" data-dc="${c.id}">Delete</button></div></div>`).join(''):'');
}
function deleteItem(it){ // from the lists: deleted at once, and Undo puts it back in the same place with its collections
  const key=it.clip?'clips':'marks',l=store.get(key,[]),i=l.findIndex(z=>it.clip?z.id===it.clip:z[0]===it.s&&z[1]===it.a); if(i<0)return;
  const old=l[i],cols=itemCols(it); removeItem(it); if(savedRefresh)savedRefresh();
  toast('Deleted'); const e=$('#toast'),b=document.createElement('button'); b.id='undo'; b.textContent='Undo'; e.append(b);
  clearTimeout(toast.t); toast.t=setTimeout(()=>e.hidden=true,6000);
  b.onclick=()=>{const n=store.get(key,[]);n.splice(i,0,old);store.set(key,n);if(!it.clip)setItemCols(it,cols);clearTimeout(toast.t);e.hidden=true;if(savedRefresh)savedRefresh()};
}
function wireItems(R){
  R.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{delete scrolls[b.dataset.h];go(b.dataset.h)});
  R.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const[s,a]=b.dataset.e.split(':').map(Number);saveSheet({s,a})});
  R.querySelectorAll('[data-ec]').forEach(b=>b.onclick=()=>saveSheet({clip:b.dataset.ec}));
  R.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const[s,a]=b.dataset.d.split(':').map(Number);deleteItem({s,a})});
  R.querySelectorAll('[data-dc]').forEach(b=>b.onclick=()=>deleteItem({clip:b.dataset.dc}));
  R.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>{const c=getClips().find(z=>z.id===b.dataset.cp);copy(`${c.x}\n\n(${c.src}, ${refName(c.k)})`)});
  R.querySelectorAll('[data-all]').forEach(b=>{const t=b.closest('.card').querySelector('.cx');b.hidden=t.scrollHeight<=t.clientHeight+4;b.onclick=()=>{b.textContent=t.classList.toggle('open')?'Show less':'Show all'}});
}
function savedList(L){ // the "Saved" tab of the first page
  const draw=()=>{if(!L.isConnected||homeTab!=='b')return;const cols=getCols(),mc=Object.values(getMc()),cl=getClips(),h=itemsHtml();
    L.innerHTML=`<h2 class="sh">Collections</h2>${cols.map(c=>{const a=mc.filter(x=>x.includes(c.id)).length,p=cl.filter(x=>x.c.includes(c.id)).length;return `<button class="row" data-h="#/c/${c.id}"><span class="fold"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5h6l2 2.5h10v10H3z"/></svg></span><span class="m"><span dir="auto">${esc(c.n)}</span><small>${[a&&many(a,'ayah'),p&&many(p,'tafsir part')].filter(Boolean).join(', ')||'Empty'}</small></span></button>`}).join('')}
    <button class="row newr" id="nw"><span class="fold">+</span><span class="m">New collection</span></button>
    ${h||'<p class="empty">Tap the bookmark sign on an ayah to save it. In a tafsir, press and hold on the words you like to save only that part.</p>'}`;
    wireItems(L);$('#nw').onclick=()=>nameSheet()};
  savedRefresh=draw;draw();
}
function nameSheet(c){
  sheet(`<h2>${c?'Rename collection':'New collection'}</h2><form id="nf"><input class="box" id="nm" maxlength="60" autocomplete="off" dir="auto" aria-label="Name" placeholder="Such as Sabr, Salat or Ilm e Ghaib" value="${esc(c?c.n:'')}"><div class="acts" style="margin-top:14px"><button type="button" class="btn q" id="nx0">Cancel</button><button class="btn">${c?'Save':'Make collection'}</button></div></form>`);
  $('#nm').focus();$('#nx0').onclick=closeSheet;
  $('#nf').onsubmit=e=>{e.preventDefault();const n=$('#nm').value.trim().replace(/\s+/g,' ');if(!n)return toast('Write a name for the collection.');
    const l=getCols();if(l.some(z=>z.n.toLowerCase()===n.toLowerCase()&&(!c||z.id!==c.id)))return toast('You already have a collection with this name.');
    if(c){l.find(z=>z.id===c.id).n=n;store.set('cols',l)}else addCol(n);closeSheet();if(savedRefresh)savedRefresh()};
}
function collection(id){
  const c=getCols().find(z=>z.id===id); if(!c){location.replace('#/');return}
  const draw=()=>{const c=getCols().find(z=>z.id===id);if(!c)return;head(c.n,aa,true,'Collection');
    main.innerHTML=(itemsHtml(id)||'<p class="empty">This collection is empty. Save an ayah or a part of a tafsir and choose this collection.</p>')+`<div class="nav"><button class="btn q" id="cr">Rename</button><button class="btn q" id="cd">Delete collection</button></div>`;
    wireItems(main);$('#cr').onclick=()=>nameSheet(c);
    $('#cd').onclick=()=>{sheet(`<h2>Delete “${esc(c.n)}”?</h2><p>Only the collection is deleted. What you saved in it stays in Saved.</p><div class="acts"><button class="btn q" id="d0">Cancel</button><button class="btn" id="d1">Delete</button></div>`);$('#d0').onclick=closeSheet;
      $('#d1').onclick=()=>{store.set('cols',getCols().filter(z=>z.id!==id));const m=getMc();for(const k in m){m[k]=m[k].filter(z=>z!==id);if(!m[k].length)delete m[k]}store.set('markc',m);store.set('clips',getClips().map(z=>({...z,c:z.c.filter(y=>y!==id)})));closeSheet();toast('Collection deleted');goBack()}}};
  draw();savedRefresh=()=>{const y=scrollY;draw();scrollTo(0,y)};scrollTo(0,scrolls[location.hash]||0);
}
