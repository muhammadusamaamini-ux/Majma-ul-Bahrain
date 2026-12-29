'use strict';
const A=window.TafsirAndroid, W=window.tafsirPC;
const $=(s,r=document)=>r.querySelector(s), main=$('#main'), bar=$('#bar');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('mb.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('mb.'+k,JSON.stringify(v))}catch(e){}}};
const FA=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const I={back:'<path d="M15 5l-7 7 7 7"/>',find:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',gear:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',mark:'<path d="M6 4h12v16l-6-4.5L6 20z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',lines:'<path d="M12 4.5h8M4 10h16M8 15h12M13 20h7"/>',flag:'<path d="M5 21V4h12l-2.5 4L17 12H5"/>'};
const ic=(n,l,id,on)=>`<button class="ic${on?' on':''}" id="${id}" aria-label="${l}" title="${l}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg></button>`;

/* ---------- data (plain script files, so it works offline on the phone and the PC) ---------- */
let N,QR,IX; const DOC={};
let RBD=null,JLD=null; window.NAMES=d=>N=d; window.QURAN=d=>QR=d; window.IDX=d=>IX=d; window.T=d=>DOC[d.id]=d; window.RB=d=>RBD=d; window.JL=d=>JLD=d;
const load=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='data/'+f;s.onload=()=>{s.remove();ok()};s.onerror=()=>no(new Error(f));document.head.append(s)});
const doc=async id=>{if(!DOC[id])await load(id+'.js');return DOC[id]};
let byKey={}, intro={};
const sName=s=>N.s[s-1], valid=(s,a)=>s>=1&&s<=114&&a>=1&&a<=QR[s-1].length;
// the last ayah of a para is the one before the next para starts; a para can hold parts of several surahs
const paraEnd=p=>{if(p>=30)return[114,QR[113].length];const[s,a]=N.j[p];return a>1?[s,a-1]:[s-1,QR[s-2].length]};
const paraSpan=p=>{const[s,a]=N.j[p-1],[t,b]=paraEnd(p);return s===t?`${sName(s)[1]} ${s}:${a} to ${b}`:`${sName(s)[1]} ${s}:${a} to ${sName(t)[1]} ${t}:${b}`};

/* ---------- settings ---------- */
const set=Object.assign({theme:'auto',fs:1,fp:'word',fu:'word',fa:'word',rbv:'both',tr:'off'},store.get('set',{}));
if(set.font){if(set.font==='nastaliq')set.fp='nastaliq';delete set.font}
/* Fonts: Pashto (also used for Arabic and Persian that is not Quran), Urdu and Quran each have their own. Calibri, Jameel Noori Nastaleeq and Al Majeed cannot be shipped with
   the app (licences), so it uses the copy on this computer, or the font file the reader adds on this device. */
const ROLE={fp:{l:'Pashto & Arabic',w:'Calibri',loc:['Calibri'],re:/calibri/i,o:[['sans','Noto Sans'],['naskh','Naskh'],['nastaliq','Nastaliq']]},
  fu:{l:'Urdu',w:'Jameel Noori Nastaleeq',loc:['Jameel Noori Nastaleeq','Jameel Noori Nastaleeq Kasheeda'],re:/jameel|nastal|nastaʿl/i,o:[['nastaliq','Gulzar']]},
  fa:{l:'Quran',w:'Al Majeed Quranic Font',loc:['Al Majeed Quranic Font','Al Majeed Quranic Font Regular'],re:/majeed|majid|saleem|quran|qalam/i,o:[['naskh','Lateef']]}};
const FAM={sans:'Sans,Naskh,Quran,"Segoe UI",sans-serif',naskh:'Naskh,Quran,"Segoe UI",sans-serif',nastaliq:'Nastaliq,Naskh,Quran,sans-serif'}, have={};
const db=()=>new Promise((ok,no)=>{const q=indexedDB.open('majma',1);q.onupgradeneeded=()=>q.result.createObjectStore('fonts');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const dbDo=async(m,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('fonts',m),q=f(t.objectStore('fonts'));t.oncomplete=()=>{d.close();ok(q&&q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})};
async function useFont(k,buf){const f=new FontFace('My-'+k,buf);await f.load();[...document.fonts].filter(x=>x.family.replace(/"/g,'')==='My-'+k).forEach(x=>document.fonts.delete(x));document.fonts.add(f);have[k]='file'}
async function findFonts(){for(const k in ROLE){
  try{const x=await dbDo('readonly',s=>s.get(k));if(x){await useFont(k,x.buf);have[k+'n']=x.name;continue}}catch(e){}
  for(const n of ROLE[k].loc){try{const f=new FontFace('My-'+k,`local("${n}")`);await f.load();document.fonts.add(f);have[k]='pc';break}catch(e){}}
}applySet()}
function fontName(b){ // family name written inside a font file; null if it is not a font
  const d=new DataView(b);if(b.byteLength<100)return null;const t=d.getUint32(0);if(t!==0x00010000&&t!==0x4F54544F&&t!==0x74727565)return null;
  for(let i=0,n=d.getUint16(4);i<n;i++){const o=12+i*16;if(d.getUint32(o)===0x6E616D65){const p=d.getUint32(o+8),c=d.getUint16(p+2),so=p+d.getUint16(p+4);let best='';
    for(let j=0;j<c;j++){const r=p+6+j*12,id=d.getUint16(r+6);if(id!==1&&id!==4)continue;const l=d.getUint16(r+8),q=so+d.getUint16(r+10),w=d.getUint16(r)!==1;let x='';for(let z=0;z<l;z+=w?2:1)x+=String.fromCharCode(w?d.getUint16(q+z):d.getUint8(q+z));if(x.length>best.length)best=x}return best||'Font'}}
  return 'Font'}
let majeed=false;
const FMIN=.8,FMAX=2.5, uiScale=()=>Math.min(1.35,Math.max(1,1+(set.fs-1)*.45)); // menus and buttons grow too, but less
const mq=matchMedia('(prefers-color-scheme:dark)');
function applySet(){const h=document.documentElement;h.dataset.theme=set.theme==='auto'?(mq.matches?'dark':'light'):set.theme;const on=k=>set[k]==='word'&&have[k];
  h.style.setProperty('--ps',(on('fp')?'"My-fp",':'')+FAM[set.fp==='word'?'sans':set.fp]);h.style.setProperty('--lh',set.fp==='nastaliq'?2.5:on('fp')?1.85:2);h.style.setProperty('--pz',on('fp')?1.1:1);
  h.style.setProperty('--ur',(on('fu')?'"My-fu",':'')+FAM.nastaliq);h.style.setProperty('--uz',on('fu')?1.22:1);h.style.setProperty('--ulh',on('fu')?1.95:2.4);
  h.style.setProperty('--arf',(on('fa')?'"My-fa",':'')+'Quran,Naskh,serif');majeed=!!on('fa')&&/majeed|majid/i.test(have.fan||ROLE.fa.w);h.style.setProperty('--az',on('fa')?1.06:1);const u=uiScale();h.style.fontSize=16*u+'px';h.style.setProperty('--fs',set.fs/u);h.dataset.big=set.fs>=1.45;h.dataset.tr=set.tr;
  if(A&&A.setDark)try{A.setDark(h.dataset.theme==='dark')}catch(e){} store.set('set',set)}
mq.addEventListener&&mq.addEventListener('change',applySet);
const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2600)};
async function copy(t,msg){if(A&&A.copy){A.copy(t);return toast(msg||'Copied')}try{await navigator.clipboard.writeText(t)}catch(e){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();document.execCommand('copy');x.remove()}toast(msg||'Copied')}

/* ---------- text size: Aa button, pinch, Ctrl + and Ctrl - ---------- */
function size(v){
  v=Math.round(Math.min(FMAX,Math.max(FMIN,v))*20)/20; const was=set.fs;
  if(v!==was){ // keep the same line in front of the reader
    const e=[...main.querySelectorAll('.deep,.light,.body>*,.ay,.res')].find(x=>x.getBoundingClientRect().bottom>70), q=e&&e.getBoundingClientRect(), k=q?(70-q.top)/q.height:0, y=scrollY;
    set.fs=v;applySet();
    if(e&&y>0){const f=()=>{const z=e.getBoundingClientRect();scrollBy(0,z.top+k*z.height-70)};f();requestAnimationFrame(f)}
  }
  document.querySelectorAll('[data-pc]').forEach(x=>x.textContent=Math.round(set.fs*100)+'%');
  document.querySelectorAll('[data-sl]').forEach(x=>x.value=Math.round(set.fs*100));
  document.querySelectorAll('[data-z="-1"]').forEach(x=>x.disabled=set.fs<=FMIN); document.querySelectorAll('[data-z="1"]').forEach(x=>x.disabled=set.fs>=FMAX);
}
const sizer=()=>`<div class="sizer"><button data-z="-1" aria-label="Smaller text"><span style="font-size:20px">A</span><b>−</b></button><input type="range" data-sl min="${FMIN*100}" max="${FMAX*100}" step="5" aria-label="Text size"><button data-z="1" aria-label="Bigger text"><span style="font-size:32px">A</span><b>+</b></button></div><p class="pc"><span data-pc></span> <button data-z0>Normal size</button></p>`;
function wireSizer(root){root.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>size(set.fs+.1*b.dataset.z));root.querySelector('[data-sl]').oninput=e=>size(e.target.value/100);root.querySelector('[data-z0]').onclick=()=>size(1);size(set.fs)}
const aa=`<button class="ic aa" id="b-aa" aria-label="Text size" title="Text size">Aa</button>`;
function sizeSheet(){sheet(`<h2>Text size</h2>${sizer()}<p class="tip">You can also pinch the page with two fingers.</p><div class="acts"><button class="btn" id="zk">Done</button></div>`);$('#sheet').classList.add('clear');wireSizer($('#sheet'));$('#zk').onclick=closeSheet}
let p0=0,pf=1; const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
addEventListener('touchstart',e=>{if(e.touches.length===2){p0=dist(e.touches);pf=set.fs}},{passive:true});
addEventListener('touchmove',e=>{if(p0&&e.touches.length===2){if(e.cancelable)e.preventDefault();const v=pf*dist(e.touches)/p0;if(Math.abs(v-set.fs)>=.08){size(v);toast('Text size '+Math.round(set.fs*100)+'%')}}},{passive:false});
addEventListener('touchend',e=>{if(e.touches.length<2)p0=0},{passive:true});
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey))return;const z={'+':.1,'=':.1,'-':-.1}[e.key];if(z){e.preventDefault();size(set.fs+z)}else if(e.key==='0'){e.preventDefault();size(1)}});
addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();size(set.fs+(e.deltaY<0?.1:-.1))}},{passive:false});

/* ---------- routes ---------- */
const go=h=>{location.hash=h};
let depth=0;
window.goBack=()=>{if(!$('#sheet').hidden){closeSheet();return true}if(location.hash&&location.hash!=='#/'){if(depth>0){depth-=2;history.back()}else location.replace('#/');return true}return false};
addEventListener('hashchange',()=>{depth++;route()});
const scrolls={},spot={};let cur='';
// long lists: remember the ayah at the top, because the height of ayahs not drawn yet is only a guess
const topAy=()=>[...main.querySelectorAll('.ay')].find(x=>x.getBoundingClientRect().bottom>70);
const pin=(e,y)=>{let n=14;const f=()=>{if(!e.isConnected)return;const d=e.getBoundingClientRect().top-y;if(Math.abs(d)>.5)scrollBy(0,d);if(--n>0)requestAnimationFrame(f)};addEventListener('touchstart',()=>n=0,{once:true,passive:true});f()};
const toSpot=()=>{const p=spot[location.hash],e=p&&document.getElementById(p[0]);if(e)pin(e,p[1]);else scrollTo(0,scrolls[location.hash]||0)};
function route(){
  const h=location.hash||'#/', p=h.slice(2).split('?')[0].split('/').map(decodeURIComponent); closeSheet();
  if(cur){scrolls[cur]=scrollY;const e=scrollY>150&&/^#\/[sp]\//.test(cur)&&topAy();if(e)spot[cur]=[e.id,e.getBoundingClientRect().top];else delete spot[cur]} cur=h;
  const f={'':home,s:surah,p:paraPage,a:ayah,find:search,set:settings}[p[0]]||home;
  Promise.resolve(f(...p.slice(1))).catch(e=>{console.error(e);main.innerHTML='<p class="empty">This page could not be opened. Go back and try again.</p>'});
}
const head=(t,btns='',back=true,sub='')=>{bar.innerHTML=`<div>${back?ic('back','Back','b-back'):''}<h1>${esc(t)}${sub?`<small>${esc(sub)}</small>`:''}</h1>${btns}</div>`;const b=$('#b-back');if(b)b.onclick=()=>goBack();const z=$('#b-aa');if(z)z.onclick=sizeSheet};
const toTop=()=>scrollTo(0,0);
const rbCover=(D=RBD)=>{if(!D||!D.secs.length)return'';const by={};D.secs.forEach(x=>x.k.forEach(k=>{const[s,a]=k.split(':').map(Number);(by[s]=by[s]||[]).push(a)}));
  return Object.keys(by).map(Number).sort((a,b)=>a-b).map(s=>{const a=by[s].sort((x,y)=>x-y);return sName(s)[1]+(a.length===QR[s-1].length?'':' 1 to '+a[a.length-1])}).join(', ').replace(/, ([^,]*)$/,' and $1')};

/* ---------- text ---------- */
// the small pause signs sit at other places in the Al Majeed font
const MJ={'\u0617':'\ue01a','\u08d5':'\ue01b','\u08d7':'\ue01c','\u08de':'\ue01e','\u08df':'\ue01f','\u08d6':'\ue022'};
const qs=t=>majeed?t.replace(/(\S)([\u0615\u06d6-\u06db]+)(?=\s)/g,'$1 $2').replace(/[\u0617\u08d5\u08d7\u08de\u08df\u08d6]/g,c=>MJ[c]+'\u200f'):t;
const URW=/(?:^|[\s(،۔"])(?:ہے|ہیں|کے|کی|کا|میں|سے|کو|نے|اور|تھے|تھا|تھی|گیا|گئی|کیا|جو|اس|یہ|ان|ہو|نہیں)(?=$|[\s)،۔"])/g, PSW=/[ټډړږښګڼځڅېۍ]|(?:^|[\s(،۔"])(?:دے|دی|چہ|چه|پہ|په|او|د|دا|شو|نو|وی|ئی|باندے|سره|سرہ)(?=$|[\s)،۔"])/g;
const urdu=t=>{const u=(t.match(URW)||[]).length;return u>=2&&u/t.split(/\s+/).length>.08&&u>(t.match(PSW)||[]).length};
const arHead=t=>(t.match(/[\u064b-\u0652\u06e1]/g)||[]).length>4&&!/[ټډړږښګڼځڅېۍ]/.test(t)&&!/(?:^|\s)(?:د|پہ|په|چہ|چه|دی|دے|کښی)(?=\s|$)/.test(t);
const pc=t=>urdu(t)?'ps ur':'ps';
function rich(t,re){ // ayah quotes in Quran script, note numbers, search marks
  let h=esc(t); if(re)h=h.replace(re,m=>m?'<mark>'+m+'</mark>':m);
  return h.replace(/﴿[^﴾]*﴾/g,m=>'<span class="qq">'+qs(m)+'</span>').replace(/\[\[(\d+)\]\]/g,(m,n)=>`<sup class="fn">${n}</sup>`);
}
const ayText=(s,a)=>esc(qs(QR[s-1][a-1]))+` <span class="num">﴿${FA(a)}﴾</span>`;
const trOf=(s,a,src)=>{const l=IX.tr[s+':'+a];return l?(l.find(x=>x[0]===src)||l[0])[1]:null};
const strip=t=>t.replace(/\[\[\d+\]\]/g,'');
const trPlain=t=>t==null?'':strip(Array.isArray(t)?t.map(r=>r[1].replace(/۔$/,'')).join(' '):t);

/* ---------- home ---------- */
let homeTab=store.get('tab','s');
function home(){
  head('Majma ul Bahrain',aa+ic('gear','Settings','b-set'),false); $('#b-set').onclick=()=>go('#/set');
  const last=store.get('last');
  main.innerHTML=`<div class="title"><b>مجمع البحرین</b><span>Tafsir Saifi Ziyai, Pashto</span></div>
  <div class="find"><form id="ff"><input id="fq" type="search" enterkeyhint="search" autocomplete="off" aria-label="Search" placeholder="2:120, para 2 or a word"><button class="btn">Search</button></form></div>
  ${last?`<button class="cont" id="cont"><span><strong>Continue reading</strong><small>${sName(last[0])[1]}, ayah ${last[1]}</small></span><span class="ar" style="font-size:1.4rem">${sName(last[0])[0]}</span></button>`:''}
  <div class="tabs" role="tablist">${[['s','Surah'],['j','Para'],['b','Bookmarks']].map(([k,l])=>`<button role="tab" data-t="${k}" aria-selected="${homeTab===k}">${l}</button>`).join('')}</div><div id="list"></div>`;
  $('#ff').onsubmit=e=>{e.preventDefault();ask($('#fq').value)};
  if(last)$('#cont').onclick=()=>go(`#/a/${last[0]}/${last[1]}`);
  main.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{homeTab=b.dataset.t;store.set('tab',homeTab);main.querySelectorAll('[data-t]').forEach(x=>x.setAttribute('aria-selected',x===b));list()});
  list(); scrollTo(0,scrolls['#/']||0);
}
function cover(s){ // "Tafsir for ayahs 1 to 154"
  const a=Object.keys(byKey).filter(k=>k.startsWith(s+':')).map(k=>+k.split(':')[1]).sort((x,y)=>x-y); if(!a.length)return'';
  const r=[];a.forEach(x=>{const l=r[r.length-1];l&&x===l[1]+1?l[1]=x:r.push([x,x])});
  return 'Tafsir: '+(r.length===1&&r[0][1]===QR[s-1].length&&r[0][0]===1?'complete':'ayah '+r.map(x=>x[0]===x[1]?x[0]:x[0]+' to '+x[1]).join(' and '));
}
function list(){
  const L=$('#list');
  if(homeTab==='s')L.innerHTML=N.s.map((x,i)=>{const c=cover(i+1);return `<button class="row" data-h="#/s/${i+1}"><span class="n">${i+1}</span><span class="m">${x[1]}<small>${QR[i].length} ayahs</small>${c?`<small class="has">${c}</small>`:''}</span><span class="ar">${x[0]}</span></button>`}).join('');
  else if(homeTab==='j')L.innerHTML=N.j.map((x,i)=>`<button class="row" data-h="#/p/${i+1}"><span class="n">${i+1}</span><span class="m">Para ${i+1}<small>${paraSpan(i+1)}</small></span><span class="ar">${x[2]}</span></button>`).join('');
  else{const b=store.get('marks',[]);L.innerHTML=b.length?b.map(([s,a])=>`<button class="row" data-h="#/a/${s}/${a}"><span class="n">${s}:${a}</span><span class="m">${sName(s)[1]}</span><span class="ar" style="max-width:55%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(QR[s-1][a-1])}</span></button>`).join(''):'<p class="empty">Tap the bookmark sign on an ayah to keep it here.</p>'}
  L.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>go(b.dataset.h));
}

/* ---------- surah and para ---------- */
const introBtns=s=>(intro[s]||[]).map(x=>`<button class="set" data-i="${x.id}" data-su="${s}"><span class="ps">${esc(x.t)}</span><small>${esc(x.src)}</small></button>`).join('');
const basmala=s=>s!==1&&s!==9?`<p class="ar" style="text-align:center;font-size:1.6rem;margin:14px 0 0">${esc(QR[0][0])}</p>`:'';
const ayRow=(s,a)=>`<button class="ay" data-a="${a}" data-su="${s}" id="y${s}-${a}"><span class="k">${byKey[s+':'+a]?'Tafsir':''}</span><span class="ar">${ayText(s,a)}</span><span class="ps">${esc(trPlain(trOf(s,a)))}</span></button>`;
// the lists open with the ayahs only; the reader can show the translation under each ayah
const trBtn=()=>ic('lines','Show or hide the translation','b-tr');
const trBar=has=>`<div class="trbar"><span class="seg" role="group" aria-label="Translation">${[['off','Ayah only'],['on','With translation']].map(([k,l])=>`<button data-tr="${k}">${l}</button>`).join('')}</span>${has?'':'<small>The translation of these ayahs is not written yet.</small>'}</div>`;
const trMark=()=>{main.querySelectorAll('[data-tr]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tr===set.tr));const b=$('#b-tr');if(b)b.setAttribute('aria-pressed',set.tr==='on')};
function showTr(v){ // keeps the same ayah in front of the reader
  if(v===set.tr)return; const e=scrollY>150&&topAy(), y=e&&e.getBoundingClientRect().top;
  set.tr=v;applySet();trMark();
  if(e)pin(e,Math.max(y,64));
}
const wireTr=()=>{main.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>showTr(b.dataset.tr));$('#b-tr').onclick=()=>{const v=set.tr==='on'?'off':'on';showTr(v);toast(v==='off'?'Ayah only':$('.trbar small')?'The translation of these ayahs is not written yet.':'With translation')};trMark()};
const wireRows=()=>{wireTr();main.querySelectorAll('.ay').forEach(b=>b.onclick=()=>go(`#/a/${b.dataset.su}/${b.dataset.a}`));main.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>go(`#/a/${b.dataset.su}/0/${b.dataset.i}`))};
function paraPage(p){ // every ayah of the para, surah after surah
  p=+p; if(!(p>=1&&p<=30&&N.j[p-1]))return home();
  const [s0,a0]=N.j[p-1],[s1,a1]=paraEnd(p); let h='',has=false;
  head(`Para ${p}`,trBtn()+aa+ic('find','Search','b-find'),true,paraSpan(p)); $('#b-find').onclick=()=>go('#/find');
  for(let s=s0;s<=s1;s++){
    const f=s===s0?a0:1,t=s===s1?a1:QR[s-1].length;
    h+=`<h2 class="psu"><span>${s}. ${sName(s)[1]}<small>${f===1&&t===QR[s-1].length?`${t} ayahs, complete`:`Ayah ${f} to ${t}`}</small></span><span class="ar">${sName(s)[0]}</span></h2>`;
    if(f===1)h+=introBtns(s)+basmala(s);
    for(let a=f;a<=t;a++){h+=ayRow(s,a);has=has||!!trOf(s,a)}
  }
  main.innerHTML=trBar(has)+h+`<div class="nav"><button class="btn q" id="pv" ${p===1?'disabled':''}>Previous para</button><button class="btn" id="nx" ${p===30?'disabled':''}>Next para</button></div>`;
  wireRows();
  const to=q=>{delete scrolls[`#/p/${q}`];delete spot[`#/p/${q}`];location.replace(`#/p/${q}`);depth--}; $('#pv').onclick=()=>to(p-1);$('#nx').onclick=()=>to(p+1);
  toSpot();
}
function surah(s,at){
  s=+s; at=+at||0; if(!valid(s,1))return home();
  head(`${s}. ${sName(s)[1]}`,trBtn()+aa+ic('find','Search','b-find')); $('#b-find').onclick=()=>go('#/find');
  const n=QR[s-1].length;
  main.innerHTML=`<form class="jump" id="jf"><input class="box" id="jn" inputmode="numeric" aria-label="Ayah number" placeholder="Ayah 1 to ${n}"><button class="btn">Open ayah</button></form>${trBar(QR[s-1].some((t,i)=>trOf(s,i+1)))}
   ${introBtns(s)}${basmala(s)}${QR[s-1].map((t,i)=>ayRow(s,i+1)).join('')}`;
  wireRows();
  $('#jf').onsubmit=e=>{e.preventDefault();const a=num($('#jn').value);valid(s,a)?go(`#/a/${s}/${a}`):toast(`This surah has ayahs 1 to ${n}.`)};
  const y=scrolls[location.hash]; if(y!=null)toSpot(); else if(at>1){const e=$(`#y${s}-${at}`);e.scrollIntoView({block:'start'});scrollBy(0,-64);requestAnimationFrame(()=>{e.scrollIntoView({block:'start'});scrollBy(0,-64)})} else toTop();
}
const num=v=>parseInt(String(v).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D+/g,''),10)||0;

/* ---------- ayah + tafsir ---------- */
let here=null;
async function ayah(s,a,sec,blk){
  s=+s;a=+a; const isIntro=a===0; if(!isIntro&&!valid(s,a))return home();
  const me=location.hash; const secs=isIntro?(intro[s]||[]):(byKey[s+':'+a]||[]);
  let x=secs.find(z=>z.id===sec)||secs.find(z=>z.src===store.get('src'))||secs[0];
  const d=x?await doc(x.id):null; if(location.hash!==me)return;
  here=isIntro?null:[s,a]; if(!isIntro)store.set('last',[s,a]);
  const marks=store.get('marks',[]), on=marks.some(m=>m[0]===s&&m[1]===a);
  head(isIntro?`${sName(s)[1]}: introduction`:`${s}:${a}`,aa+(isIntro?ic('find','Search','b-find'):ic('copy','Copy ayah and translation','b-copy')+ic('mark',on?'Remove bookmark':'Bookmark','b-mark',on)+ic('find','Search','b-find')),true,isIntro?'':sName(s)[1]);
  $('#b-find').onclick=()=>go('#/find');
  const re=blk!=null&&lastQ?lastQ.hl:null, t=isIntro?null:trOf(s,a,x&&x.src), rows=Array.isArray(t);
  let h='';
  if(!isIntro){
    h=`<section class="deep"><p class="ar" lang="ar">${ayText(s,a)}</p></section><section class="light">${t?`<p class="${x&&x.ur?'ps ur':'ps'}" id="tr" lang="${x&&x.ur?'ur':'ps'}">${esc(trPlain(t))}</p>${x&&x.ur?'<p class="trby">ترجمہ: کنز الایمان</p>':''}${rows?`<table class="ph" id="ph" hidden>${t.map(r=>`<tr><td class="ar">${esc(qs(strip(r[0])))}</td><td class="ps">${esc(strip(r[1]))}</td></tr>`).join('')}</table><button class="more" id="ph-b">Show phrase by phrase</button>`:''}`:`<p class="none">${x?'The translation of this ayah is inside the tafsir below.':'No translation in this tafsir yet.'}</p>`}</section>`;
  }
  if(secs.length>1)h+=`<div class="src" role="tablist" aria-label="Choose the tafsir">${secs.map(z=>`<button role="tab" data-s="${z.id}" aria-selected="${z===x}">${esc(z.src)}</button>`).join('')}</div>`;
  if(d){
    const k=d.k.map(q=>+q.split(':')[1]);
    if(k.length>1&&!isIntro)h+=`<div class="grp">Ayahs ${k[0]} ${k.length>2?'to':'and'} ${k[k.length-1]} are explained together here. ${d.m&&d.m[s+':'+a]!=null?`<button id="mk">Go to ayah ${a}</button>`:''}</div>`;
    if(d.ai)h+=`<p class="ai">The Arabic is the original text of ${x.id.startsWith('jl')?'Tafsir al-Jalalayn':'Rooh ul Bayan'}. The Urdu under each paragraph is Claude's AI translation; no scholar has checked it yet.</p><div class="src rbv" role="group" aria-label="What to show">${[['both','عربی اور اردو'],['ur','صرف اردو'],['ar','صرف عربی']].map(([k,l])=>`<button data-v="${k}" aria-pressed="${set.rbv===k}">${l}</button>`).join('')}</div>`;
    h+=`<article class="body${d.ai?' rbv-'+set.rbv:''}" id="body" lang="${d.ai?'ur':'ps'}">${secs.length===1&&!isIntro?`<h3>${esc(d.src)}</h3>`:isIntro?`<h3>${esc(d.t)}</h3>`:''}${d.b.map((b,i)=>block(b,i,re,+blk===i)).join('')}${d.n?`<div class="notes">${d.n.map((n,i)=>`<p class="ps"><sup class="fn">${i+1}</sup> ${rich(n)}</p>`).join('')}</div>`:''}</article>`;
  }else h+=`<p class="empty">The tafsir of this ayah is not written yet. It now covers Al-Fatihah, Al-Baqarah 1 to 154 and Ayat al-Kursi (2:255). Rooh ul Bayan, with Urdu, covers ${rbCover()}.${rbCover(JLD)?` Jalalayn, with Urdu, covers ${rbCover(JLD)}.`:''}</p>`;
  if(!isIntro)h+=`<div class="nav"><button class="btn q" id="pv" ${a===1&&s===1?'disabled':''}>Previous ayah</button><button class="btn" id="nx" ${s===114&&a===6?'disabled':''}>Next ayah</button></div>${d?`<p style="text-align:center;margin-top:18px"><button class="btn q" id="flag">Report a mistake here</button></p>`:''}`;
  main.innerHTML=h;
  main.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{store.set('src',secs.find(z=>z.id===b.dataset.s).src);location.replace(`#/a/${s}/${a}/${b.dataset.s}`);depth--});
  main.querySelectorAll('.rbv [data-v]').forEach(b=>b.onclick=()=>{set.rbv=b.dataset.v;applySet();main.querySelectorAll('.rbv [data-v]').forEach(z=>z.setAttribute('aria-pressed',z===b));$('#body').className='body rbv-'+set.rbv});
  if($('#ph-b'))$('#ph-b').onclick=e=>{const p=$('#ph');p.hidden=!p.hidden;$('#tr').hidden=!p.hidden;e.target.textContent=p.hidden?'Show phrase by phrase':'Show as one sentence'};
  const goB=i=>{const e=$('#k'+i);if(!e)return;const f=()=>{e.scrollIntoView({block:'start'});scrollBy(0,-72)};f();requestAnimationFrame(f);setTimeout(f,120);e.classList.add('hit')};
  if($('#mk'))$('#mk').onclick=()=>goB(d.m[s+':'+a]);
  if(!isIntro){
    $('#pv').onclick=()=>step(-1);$('#nx').onclick=()=>step(1);
    $('#b-copy').onclick=()=>copy(`${QR[s-1][a-1]}\n\n${trPlain(t)}\n\n(${sName(s)[1]} ${s}:${a})`,'Ayah copied');
    $('#b-mark').onclick=()=>{let m=store.get('marks',[]);const i=m.findIndex(z=>z[0]===s&&z[1]===a);i<0?m.unshift([s,a]):m.splice(i,1);store.set('marks',m);toast(i<0?'Bookmarked':'Bookmark removed');const b=$('#b-mark');b.classList.toggle('on',i<0)};
    if($('#flag'))$('#flag').onclick=()=>report(s,a,d);
  }
  if(blk!=null)goB(blk); else scrollTo(0,scrolls[location.hash]||0);
}
function block(b,i,re,hit){
  const c=hit?' hit':'',r=hit?re:null;
  if(b[0]==='r')return `<div class="pair rb${b[3]?' verse':''}${c}" id="k${i}"><div class="a" lang="ar">${rich(qs(b[1]),r)}</div><div class="ps ur" lang="ur">${rich(b[2],r)}</div></div>`;
  if(b[0]==='t')return `<div class="pair${c}" id="k${i}">${b.slice(1).map(w=>`<div class="rw"><div class="${urdu(w[0]||'')?'ps ur':'a'}">${rich(qs(w[0]||''),r)}</div>${w.slice(1).filter(Boolean).map(y=>`<div class="${pc(y)}">${rich(y,r)}</div>`).join('')}</div>`).join('')}</div>`;
  if(b[0][0]==='h'){const n=Math.min(5,2+ +b[0][1]);return `<h${n} id="k${i}" class="${arHead(b[1])?'hq':urdu(b[1])?'ur':''}${c}">${rich(arHead(b[1])?qs(b[1]):b[1],r)}</h${n}>`}
  return `<p class="${b[0]==='a'?'a':pc(b[1])}${c}" id="k${i}">${rich(b[0]==='a'?qs(b[1]):b[1],r)}</p>`;
}
function step(d){if(!here)return;let[s,a]=here;a+=d;if(a<1){if(s===1)return;s--;a=QR[s-1].length}else if(a>QR[s-1].length){if(s===114)return;s++;a=1}
  delete scrolls[`#/a/${s}/${a}`];location.replace(`#/a/${s}/${a}`);depth--}
// swipe like turning a page of the Quran: left-to-right opens the next ayah
let tx=0,ty=0,tt=0;
addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;tt=e.touches.length===1?Date.now():0},{passive:true});
addEventListener('touchend',e=>{if(!tt||!location.hash.startsWith('#/a/')||!here||!$('#sheet').hidden||String(getSelection()))return;const x=e.changedTouches[0].clientX-tx,y=e.changedTouches[0].clientY-ty;if(Math.abs(x)>90&&Math.abs(x)>3*Math.abs(y)&&Date.now()-tt<600)step(x>0?1:-1)},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape')goBack();if(/INPUT|TEXTAREA/.test(e.target.tagName)||!location.hash.startsWith('#/a/'))return;if(e.key==='ArrowLeft')step(1);if(e.key==='ArrowRight')step(-1)});

/* ---------- search ---------- */
const latin=t=>t.toLowerCase().replace(/[^a-z]/g,'').replace(/^(al|an|as|ash|at|ad|adh|ar|az|aal)(?=[a-z]{3})/,'').replace(/ee/g,'i').replace(/(.)\1+/g,'$1').replace(/h$/,'');
const bare=t=>t.replace(/[\u064b-\u065f\u0670\u0640\s]/g,'').replace(/[أإآٱ]/g,'ا').replace(/[یىې]/g,'ي').replace(/ک/g,'ك').replace(/[ةۃہه]/g,'ه').replace(/^(سوره|سورت)/,'').replace(/^ال/,'');
function ask(v){ // goes straight to an ayah, surah or para when that is what was typed
  v=v.trim(); if(!v)return; const d=v.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
  let m=d.match(/^(\d{1,3})\s*[:\/.,\- ]\s*(\d{1,3})$/); if(m){if(valid(+m[1],+m[2]))return go(`#/a/${+m[1]}/${+m[2]}`);return toast(+m[1]>=1&&+m[1]<=114?`${sName(+m[1])[1]} has ${QR[m[1]-1].length} ayahs.`:'Surah numbers go from 1 to 114.')}
  m=d.match(/^(?:para|parah|juz|sipara|پاره|پارہ|سپاره|سپارہ|جزء)\s*(\d{1,2})$/i); if(m){const j=N.j[m[1]-1];return j?go(`#/p/${+m[1]}`):toast('Para numbers go from 1 to 30.')}
  m=d.match(/^(?:(?:surah|surat|sura|سورة|سورۃ|سورت)\s+)?(.*?)\s*(?:ayah|ayat|آیت|آية|:)?\s*(\d{1,3})?$/i);
  if(m){const nm=m[1].trim(),a=+m[2]||0;
    if(!nm&&a){return a<=114?go(`#/s/${a}`):toast('Surah numbers go from 1 to 114.')}
    if(nm){const l=latin(nm),b=bare(nm),i=N.s.findIndex(x=>(l&&latin(x[1])===l)||(b&&!l&&bare(x[0])===b)),i2=i<0&&l.length>3?N.s.findIndex(x=>latin(x[1]).startsWith(l)):i;
      if(i2>=0)return a?valid(i2+1,a)?go(`#/a/${i2+1}/${a}`):toast(`${sName(i2+1)[1]} has ${QR[i2].length} ayahs.`):go(`#/s/${i2+1}`)}
  }
  go('#/find/'+encodeURIComponent(v));
}
const C={'ا':'اأإآٱ','ي':'يیىئېۍےٮ','ك':'كکګگڪ','ه':'هہھۂۃةۀە','و':'وؤ','ګ':'ګگ'};
const CL={};Object.values(C).forEach(v=>[...v].forEach(c=>{if(!CL[c])CL[c]='['+v+']'}));
const M='[\\u0610-\\u061a\\u0640\\u064b-\\u065f\\u0670\\u06d6-\\u06ed\\u08d3-\\u08ff]*';
function rx(q){ // matches every spelling: ی/ي, ک/ك, ہ/ه, with or without zabar, zer, pesh
  return q.trim().replace(/[\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed]/g,'').split(/\s+/).map(w=>[...w].map((c,i)=>(CL[c]||c.replace(/[.*+?^${}()|[\]\\&<>"]/g,'\\$&'))+(i&&CL[c]===CL['ا']?'?':'')+M).join('')).join('[\\s\\u00a0]+');
}
let lastQ=null;
async function search(q){
  head('Search',aa);
  main.innerHTML=`<div class="find" style="margin-top:-12px"><form id="ff"><input id="fq" type="search" enterkeyhint="search" autocomplete="off" aria-label="Search" placeholder="2:120, para 2 or a word" value="${esc(q||'')}"><button class="btn">Search</button></form><p class="hint">Words can be Arabic, Pashto or Urdu, with or without zabar and zer.</p></div><div class="sr" id="sr"></div>`;
  $('#ff').onsubmit=e=>{e.preventDefault();ask($('#fq').value)}; const R=$('#sr');
  if(!q){$('#fq').focus();return}
  if(q.replace(/\s/g,'').length<2){R.innerHTML='<p class="empty">Type at least two letters.</p>';return}
  let src;try{src=rx(q);new RegExp(src)}catch(e){src=null} if(!src)return;
  const hl=new RegExp(src,'g'); lastQ={q,hl}; const me=location.hash;
  if(!lastQ.r||search.q!==q){
    R.innerHTML='<p class="empty">Searching the whole tafsir…</p>';
    await Promise.all(IX.secs.map(s=>doc(s.id))); if(location.hash!==me)return;
    const one=new RegExp(src), qa=[],tr=[],tf=[];
    QR.forEach((L,i)=>L.forEach((t,j)=>{if(one.test(t))qa.push([i+1,j+1,t])}));
    Object.entries(IX.tr).forEach(([k,l])=>{for(const x of l){const t=trPlain(x[1]);if(one.test(t)){tr.push([...k.split(':').map(Number),t]);break}}});
    IX.secs.forEach(s=>{const d=DOC[s.id];d.b.forEach((b,i)=>{const t=b[0]==='t'?b.slice(1).map(r=>r.join(' ')).join(' '):b[0]==='r'?b[1]+' '+b[2]:b[1];if(one.test(t))tf.push([s,i,strip(t)])})});
    search.q=q; search.r={qa,tr,tf,n:{qa:20,tr:10,tf:30}};
  }
  const {qa,tr,tf,n}=search.r;
  const snip=t=>{const m=t.match(new RegExp(src)),a=Math.max(0,m.index-70),b=Math.min(t.length,m.index+m[0].length+110);let s=a?t.indexOf(' ',a)+1:0;if(s>m.index)s=a;return (a?'… ':'')+rich(t.slice(s,b),hl)+(b<t.length?' …':'')};

  const more=(k,l)=>l.length>n[k]?`<p style="text-align:center"><button class="btn q" data-m="${k}">Show more (${l.length-n[k]} left)</button></p>`:'';
  const draw=()=>{R.innerHTML=!qa.length&&!tr.length&&!tf.length?`<p class="empty">No result for “${esc(q)}”. Try fewer letters or one word only.</p>`:
    (qa.length?`<h2>Ayahs (${qa.length})</h2>`+qa.slice(0,n.qa).map(x=>`<button class="res" data-h="#/a/${x[0]}/${x[1]}"><b>${sName(x[0])[1]} ${x[0]}:${x[1]}</b><span class="ar">${rich(x[2],hl)}</span></button>`).join('')+more('qa',qa):'')+
    (tr.length?`<h2>Translation (${tr.length})</h2>`+tr.slice(0,n.tr).map(x=>`<button class="res" data-h="#/a/${x[0]}/${x[1]}"><b>${sName(x[0])[1]} ${x[0]}:${x[1]}</b><span class="ps">${snip(x[2])}</span></button>`).join('')+more('tr',tr):'')+
    (tf.length?`<h2>Tafsir (${tf.length})</h2>`+tf.slice(0,n.tf).map(x=>{const s=x[0],k=s.k[0]?s.k[0].split(':'):[s.su,0];return `<button class="res" data-h="#/a/${k[0]}/${k[1]}/${s.id}/${x[1]}"><b>${s.k[0]?`${sName(+k[0])[1]} ${k[0]}:${s.k.map(z=>z.split(':')[1]).filter((z,i,l)=>!i||i===l.length-1).join('-')}`:sName(s.su)[1]+', introduction'} <span class="ps" style="display:inline;color:var(--soft)">${esc(s.src)}</span></b><span class="ps">${snip(x[2])}</span></button>`}).join('')+more('tf',tf):'');
    R.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>go(b.dataset.h)); R.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{n[b.dataset.m]+=40;draw()})};
  draw(); scrollTo(0,scrolls[me]||0);
}

/* ---------- mistakes you marked ---------- */
function closeSheet(){$('#sheet').hidden=true;$('#sheet').className='';$('#sheet').innerHTML=''}
function sheet(h){const s=$('#sheet');s.innerHTML=`<div role="dialog" aria-modal="true">${h}</div>`;s.hidden=false;s.onclick=e=>{if(e.target===s)closeSheet()}}
function report(s,a,d){
  sheet(`<h2>Mistake at ${sName(s)[1]} ${s}:${a}</h2><p style="margin:0">Write what is wrong, such as “this part belongs to ayah ${a+1}”. It is saved on this device. Copy the list from Settings and send it to Claude to fix.</p><textarea id="rp" aria-label="What is wrong"></textarea><div class="acts"><button class="btn q" id="rc">Cancel</button><button class="btn" id="rs">Save</button></div>`);
  $('#rp').focus();$('#rc').onclick=closeSheet;$('#rs').onclick=()=>{const t=$('#rp').value.trim();if(!t)return toast('Write what is wrong first.');const r=store.get('rep',[]);r.push({k:s+':'+a,src:d.src,t});store.set('rep',r);closeSheet();toast('Saved')};
}

/* ---------- settings ---------- */
const askRole=n=>new Promise(ok=>{sheet(`<h2>Use “${esc(n)}” for</h2><div class="acts" style="justify-content:flex-start;margin-top:12px">${Object.entries(ROLE).map(([k,x])=>`<button class="btn" data-r="${k}">${x.l}</button>`).join('')}<button class="btn q" data-r="">Cancel</button></div>`);$('#sheet').onclick=null;$('#sheet').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{closeSheet();ok(b.dataset.r)})});
async function settings(){
  head('Settings'); let v='this copy'; try{v=A?A.version():W?'build '+String(await W.version()).split('.').pop():v}catch(e){}
  const seg=(k,o)=>`<span class="seg">${o.map(([x,l])=>`<button data-k="${k}" data-v="${x}" aria-pressed="${String(set[k])===String(x)}">${l}</button>`).join('')}</span>`, r=store.get('rep',[]);
  main.innerHTML=`<div class="set" style="display:block"><span>Text size</span>${sizer()}</div>
  ${Object.entries(ROLE).map(([k,x])=>`<div class="set fo"><span>${x.l} font<small id="h-${k}"></small></span>${seg(k,[['word',k==='fp'?'Calibri':k==='fu'?'Jameel Noori':'Al Majeed'],...x.o])}</div>`).join('')}
  <div class="set" style="display:block"><p class="ps ur" style="margin:0">یہ اردو عبارت کا نمونہ ہے</p><button class="btn q" id="af" style="margin:10px 0 2px">Add my font files</button><input type="file" id="ff2" multiple hidden accept=".ttf,.otf,font/ttf,font/otf,application/x-font-ttf,application/octet-stream,*/*"><small>Pick calibri.ttf, Jameel Noori Nastaleeq.ttf and Al Majeed Quranic Font.ttf. You can pick them all together. They stay on this device only.</small></div>
  <div class="set fo"><span>Translation in the lists<small>Tapping an ayah opens its translation and tafsir</small></span>${seg('tr',[['off','Hide'],['on','Show']])}</div>
  <div class="set"><span>Colours</span>${seg('theme',[['auto','Auto'],['light','Light'],['dark','Dark']])}</div>
  <div class="set" style="display:block"><p class="ar" style="font-size:calc(1.6rem*var(--fs));line-height:2;margin:0">${esc(QR[0][1])}</p><p class="ps" style="font-size:calc(1.1rem*var(--fs));margin:0">${esc(trPlain(trOf(1,2,'جلد ۱')))}</p></div>
  <button class="set" id="up"><span>Check for updates<small>You have ${esc(v)}</small></span></button>
  <button class="set" id="rl"><span>Mistakes you reported (${r.length})<small>Copy the list to send it to Claude</small></span></button>
  <p class="about">التفسیر السیفی الضیائی المسمیٰ مجمع البحرین. The text is copied exactly from the typed volumes. It now covers Al-Fatihah, Al-Baqarah 1 to 154 and Ayat al-Kursi. Rooh ul Bayan (Arabic, Ismail Haqqi) is also added for ${rbCover()}, with Claude's Urdu translation, which no scholar has checked yet.${rbCover(JLD)?` Tafsir al-Jalalayn is added in the same way for ${rbCover(JLD)}.`:''} Everything works without internet; only the update check needs it.</p>`;
  wireSizer(main);
  const notes=()=>Object.keys(ROLE).forEach(k=>{$('#h-'+k).textContent=have[k]==='file'?'Added: '+(have[k+'n']||ROLE[k].w):have[k]==='pc'?'Found on this computer':'Using the built-in font. '+ROLE[k].w+' is not on this device'});notes();
  $('#af').onclick=()=>$('#ff2').click();
  $('#ff2').onchange=async e=>{const L=[...e.target.files];e.target.value='';let ok=[];for(const f of L){let b,n=null;try{b=await f.arrayBuffer();n=fontName(b)}catch(x){}
      if(!n){toast(`“${f.name}” is not a font file. Pick a .ttf or .otf file.`);continue}
      const all=n+' '+f.name; let k=Object.keys(ROLE).find(z=>ROLE[z].re.test(all)); if(!k)k=await askRole(n); if(!k)continue;
      try{await useFont(k,b.slice(0));have[k+'n']=n;set[k]='word';await dbDo('readwrite',s=>s.put({buf:b,name:n},k));ok.push(ROLE[k].l)}catch(x){toast(`“${f.name}” could not be added.`)}}
    if(ok.length){applySet();await settings();toast(ok.join(', ')+(ok.length>1?' fonts added':' font added'))}};
  main.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{set[b.dataset.k]=b.dataset.v;applySet();b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(b.dataset.v==='word'&&!have[b.dataset.k])toast(ROLE[b.dataset.k].w+' is not on this device, so the built-in font is used. To use it, tap “Add my font files”.')});
  $('#up').onclick=()=>A?A.checkUpdates():W?W.checkUpdates():toast('Updates work in the installed app.');
  $('#rl').onclick=()=>{if(!r.length)return toast('You have not reported any mistake yet.');sheet(`<h2>Mistakes you reported</h2>${r.map(x=>`<p><strong>${esc(x.k)}</strong> <span class="ps">${esc(x.src)}</span><br>${esc(x.t)}</p>`).join('')}<div class="acts"><button class="btn q" id="rx">Clear list</button><button class="btn" id="ry">Copy list</button></div>`);$('#ry').onclick=()=>copy(r.map(x=>`${x.k} (${x.src}): ${x.t}`).join('\n'),'List copied');$('#rx').onclick=()=>{store.set('rep',[]);closeSheet();settings()}};
  toTop();
}

applySet();
Promise.all([findFonts().catch(()=>{}),...['names.js','quran.js','index.js'].map(load),load('rb.js').catch(()=>{}),load('jl.js').catch(()=>{})]).then(()=>{
  if(RBD){IX.secs.push(...RBD.secs);Object.entries(RBD.tr).forEach(([k,l])=>(IX.tr[k]=IX.tr[k]||[]).push(...l))}
  if(JLD)IX.secs.push(...JLD.secs);
  IX.secs.forEach(s=>{if(s.k.length)s.k.forEach(k=>(byKey[k]=byKey[k]||[]).push(s));else(intro[s.su]=intro[s.su]||[]).push(s)});
  route();
}).catch(e=>{main.innerHTML='<p class="empty">The tafsir files are missing. Install the app again.</p>'});
