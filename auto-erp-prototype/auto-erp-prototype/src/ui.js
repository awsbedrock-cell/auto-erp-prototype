let listSearchTimer;
// ===== shell, router, generic entity engine =====
const LS={};
function navHtml(){const cur=location.hash.slice(1)||'h-home';const a=(href,txt,ic='',extra='')=>`<a href="#${href}" class="${cur===href?'on':''}">${ic?ico(ic):''}<span style="flex:1">${txt}</span>${extra}</a>`;
  const mod=m=>{const hs=Object.values(HEROES).filter(x=>x.m===m);const ts=ORDER.filter(k=>TABLES[k].m===m);const open=hs.some(x=>'h-'+x.key===cur)||ts.some(k=>'t-'+k===cur);let h=`<details ${open?'open':''}><summary>${ico(m)}${MODS[m]}</summary>`;
    if(hs.length&&m!=='ADM')h+=hs.map(x=>a('h-'+x.key,x.title)).join('')+'<div class="sep"></div>';h+=ts.map(k=>a('t-'+k,esc(TABLES[k].title))).join('');return h+'</details>'};
  const gov=`<details ${cur.match(/^h-(coverage|rules|rbac|gaps|upload|print|docs|kpi|walker)$/)?'open':''}><summary>${ico('GOV')}Governance &amp; Reports</summary>${a('h-kpi','KPI cockpit')}${a('h-walker','Scenario walker')}${a('h-coverage','BPML coverage')}${a('h-rules','Business rules')}${a('h-rbac','Roles and access')}${a('h-gaps','RICEFW gaps')}${a('h-upload','Data upload')}${a('h-print','Print forms')}${a('h-docs','Document log')}</details>`;
  const h=a('h-home','Dashboard','HOME')+['SD','MM','PP','QM','PM','FI','CO','PS','CRM'].map(mod).join('')+a('h-approvals','Approvals','APR',`<span class="chip c-bad" id="apcount">0</span>`)+gov+mod('ADM');
  return`<div class="sbox brand"><div class="lg">${esc(STATE.company[0]||'A')}</div><div><b id="coname">${esc(STATE.company)}</b></div></div><div class="sbox navs">${h}</div><div class="sbox user" id="ucard" title="Change client name"><div class="av">${esc(STATE.role.split(' ').map(w=>w[0]).join('').slice(0,2))}</div><div style="min-width:0;flex:1"><b style="font-size:13px">${esc(STATE.role)}</b><br><span class="small mute">${STATE.plant==='ALL'?'All plants':STATE.plant}</span></div><span class="mute">⋮</span></div>`}
function shell(){
  $('#plant').onchange=e=>{STATE.plant=e.target.value;route()};$('#role').onchange=e=>{STATE.role=e.target.value;$('#side').innerHTML=navHtml();toast('Role switched to <b>'+esc(STATE.role)+'</b> – buttons now follow BPML RBAC','warn');route()};
  $('#hlp').onclick=glossary;$('#menu').onclick=()=>$('#side').classList.toggle('open');
  const setClient=()=>{modal(`<h2>Client name</h2><p class="mute">Shown in the header, prints and documents.</p><input id="cn" style="width:100%" value="${esc(STATE.company)}"><div class="row" style="margin-top:12px"><button class="btn p" id="cnok">Save</button><button class="btn" onclick="closeModal()">Cancel</button></div>`);$('#cnok').onclick=()=>{STATE.company=$('#cn').value||STATE.company;DB.adm_co[0].name=STATE.company;try{erpPreferences.write('erp-company',STATE.company)}catch(e){}closeModal();route()}};
  $('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
  erpDom.listen('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();openSearch()}if(e.key==='Escape'){closeModal();closeDrawer()}});
  $('#srch').onclick=openSearch;erpDom.listen('click',e=>{if(e.target.closest('#ucard'))setClient()});

}
function openSearch(){modal(`<input id="sq2" placeholder="Search screens, BPML codes, documents…" style="width:100%;font-size:16px" autocomplete="off"><div id="sres" style="margin-top:10px"><p class="mute small">Type at least 2 letters.</p></div>`);const i=$('#sq2');i.focus();i.oninput=()=>search(i.value)}
function search(q){q=q.trim().toLowerCase();if(q.length<2){$('#sres').innerHTML='';return}
  const scr=[...Object.values(HEROES).map(h=>({h:'#h-'+h.key,t:h.title,s:'Workbench · '+MODS[h.m]})),...ORDER.map(k=>({h:'#t-'+k,t:TABLES[k].title,s:'Table · '+TABLES[k].l2}))].filter(x=>(x.t+x.s).toLowerCase().includes(q)).slice(0,10);
  const acts=BPML.acts.filter(a=>(a.l5+a.what+a.uc).toLowerCase().includes(q)).slice(0,8).map(a=>{const t=L5MAP[code5(a)];return{h:'#'+(t.startsWith('h-')?t:'t-'+t),t:a.l5,s:a.what}});
  const recs=[];for(const k of ORDER){const f=TABLES[k].fields[0];for(const r of DB[k]||[]){if(String(r[f.k]).toLowerCase().includes(q)){recs.push({k,id:r[f.k],t:TABLES[k].title});if(recs.length>12)break}}if(recs.length>12)break}
  $('#sres').innerHTML=(`
  <h3 style="margin:12px 0 4px">Screens</h3>${scr.map(x=>`<div><a href="${x.h}" onclick="closeModal()">${esc(x.t)}</a> <span class="mute small">${esc(x.s)}</span></div>`).join('')||'<span class="mute">None</span>'}
  <h3 style="margin:12px 0 4px">BPML activities</h3>${acts.map(x=>`<div><a href="${x.h}" onclick="closeModal()">${esc(x.t)}</a> <span class="mute small">${esc(x.s)}</span></div>`).join('')||'<span class="mute">None</span>'}
  <h3 style="margin:12px 0 4px">Documents</h3>${recs.map(x=>`<div><a href="#t-${x.k}" onclick="closeModal();setTimeout(()=>openRec('${x.k}','${esc(x.id)}'),50)">${esc(x.id)}</a> <span class="mute small">${esc(x.t)}</span></div>`).join('')||'<span class="mute">None</span>'}`)}
function route(){const h=location.hash.slice(1)||'h-home';$('#side').innerHTML=navHtml();{const x=h.startsWith('t-')?TABLES[h.slice(2)]:HEROES[h.slice(2)];if(x){$('#pgt').textContent=x.key==='home'?'Dashboard':x.title;$('#pgs').textContent=MODS[x.m]+' · '+x.l2}}$('#side').classList.remove('open');closeDrawer();const v=$('#view');erpDom.scrollToTop();
  try{if(h.startsWith('t-')&&TABLES[h.slice(2)])listView(h.slice(2));else if(h.startsWith('h-')&&HEROES[h.slice(2)]){const x=HEROES[h.slice(2)];v.innerHTML=`<div class="crumb">${MODS[x.m]} · ${esc(x.l2)}</div>`;x.render(v)}else{location.hash='h-home'}}catch(e){v.innerHTML='<div class="rulebox bad">Screen error: '+esc(e.message)+'</div>';console.error(e)}badge()}
// ---------- generic list ----------
function listView(key){const t=TABLES[key];const s=LS[key]??={q:'',st:'',sort:null,dir:1,page:0};const cov=ruleCoverage(key);
  const F=t.fields.filter(f=>!f.aud);const cols=F.slice(0,10);const stf=F.find(f=>f.t==='st');
  let rows=rowsOf(key).map((r,i)=>({r,i}));
  if(s.q){const q=s.q.toLowerCase();rows=rows.filter(({r})=>Object.values(r).some(v=>String(v).toLowerCase().includes(q)))}
  const counts=stf?by(rows.map(x=>x.r),stf.k):{};if(s.st&&stf)rows=rows.filter(({r})=>r[stf.k]===s.st);
  if(s.sort){const f=t.fields.find(x=>x.k===s.sort);rows.sort((a,b)=>{const x=a.r[s.sort],y=b.r[s.sort];return(isNum(f)?(+x||0)-(+y||0):String(x).localeCompare(String(y)))*s.dir})}
  const tot=rows.length,P=50,pages=Math.max(1,Math.ceil(tot/P));s.page=Math.min(s.page,pages-1);const pr=rows.slice(s.page*P,s.page*P+P);
  const numCols=cols.filter(isNum).filter(f=>f.t==='money');
  $('#view').innerHTML=`<div class="crumb">${MODS[t.m]} · ${esc(t.l2)}</div><div class="head"><div><h1>${esc(t.title)}</h1><div class="small mute">${tot} records</div></div><span class="sp"></span>
  ${HERO_OF[key]?`<a class="btn" href="#h-${HERO_OF[key]}">Open workbench</a>`:''}<details class="more"><summary class="btn">More</summary><div class="menu"><button id="cov">Rule audit (${cov.n}/12 classes)</button><button id="csv">Copy as CSV</button><a href="#h-upload" onclick="UPKEY='${key}'">Upload from Excel</a></div></details><button class="btn p" id="new" ${can(key,'C')?'':'disabled title="Your role has no create right for this entity"'}>+ New</button></div>
  <div class="card"><div class="row" style="margin-bottom:10px"><input id="lq" placeholder="Filter rows…" value="${esc(s.q)}" style="width:240px">${stf?`<button class="btn s ${!s.st?'p':''}" data-st="">All ${tot+(s.st?0:0)}</button>`+Object.keys(counts).map(k=>`<button class="btn s ${s.st===k?'p':''}" data-st="${esc(k)}">${esc(k)} ${counts[k].length}</button>`).join(''):''}<span class="sp" style="flex:1"></span>${numCols.slice(0,2).map(f=>`<span class="pill">Σ ${esc(f.l)}: <b>${money(sum(rows.map(x=>x.r),f.k))}</b></span>`).join('')}</div>
  <div class="scroll" style="max-height:68vh"><table class="t"><thead><tr>${cols.map(f=>`<th data-k="${f.k}" class="${isNum(f)?'n':''}">${esc(f.l)}${s.sort===f.k?(s.dir>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>${pr.map(({r,i})=>{const od=overdue(t,r);return`<tr class="cl ${od?'warn':''}" data-i="${i}">${cols.map(f=>`<td class="${isNum(f)?'n':''}">${f.t==='ref'?esc(r[f.k]):cell(f,r[f.k])}</td>`).join('')}</tr>`}).join('')||`<tr><td colspan="${cols.length}" class="mute">No records${STATE.plant!=='ALL'?' for plant '+STATE.plant:''}</td></tr>`}</tbody></table></div>
  <div class="row" style="margin-top:8px"><span class="small mute">Rows ${tot?s.page*P+1:0}–${Math.min(tot,s.page*P+P)} of ${tot}. Rows tinted amber have a passed due / validity date (time-based rule).</span><span style="flex:1"></span><button class="btn s" id="pp" ${s.page?'':'disabled'}>Prev</button><button class="btn s" id="np" ${s.page<pages-1?'':'disabled'}>Next</button></div></div>`;
  $('#lq').oninput=e=>{s.q=e.target.value;s.page=0;clearTimeout(listSearchTimer);listSearchTimer=setTimeout(()=>{listView(key);const x=$('#lq');x.focus();x.setSelectionRange(x.value.length,x.value.length)},250)};
  erpDom.all('[data-st]').forEach(b=>b.onclick=()=>{s.st=b.dataset.st;s.page=0;listView(key)});
  erpDom.all('th[data-k]').forEach(th=>th.onclick=()=>{s.dir=s.sort===th.dataset.k?-s.dir:1;s.sort=th.dataset.k;listView(key)});
  erpDom.all('tr[data-i]').forEach(tr=>tr.onclick=()=>openRec(key,+tr.dataset.i));
  $('#pp').onclick=()=>{s.page--;listView(key)};$('#np').onclick=()=>{s.page++;listView(key)};
  $('#new').onclick=()=>formView(key,null);$('#cov').onclick=()=>covModal(key);
  $('#csv').onclick=()=>{const csv=[t.fields.map(f=>f.l).join(','),...rows.map(({r})=>t.fields.map(f=>`"${String(r[f.k]??'').replace(/"/g,'""')}"`).join(','))].join('\n');navigator.clipboard.writeText(csv).then(()=>toast(tot+' rows copied as CSV'),()=>toast('Clipboard blocked by browser','bad'))};
}
function overdue(t,r){const sf=t.fields.find(f=>f.t==='st');if(sf&&!isMaster(t)&&/^(Open|Pending|Draft|Created|Planned|In process|Partial)$/.test(r[sf.k])&&r.created_on&&days(r.created_on,iso(TODAY))>30)return true;const f=t.fields.find(f=>f.t==='date'&&/due|valid_to|expiry|next_due|target/.test(f.k));const st=t.fields.find(f=>f.t==='st');if(!f||!r[f.k])return false;if(st&&/Closed|Paid|Cleared|Delivered|Done|Settled|Returned|Realised|Calibrated/.test(r[st.k]))return false;return r[f.k]<iso(TODAY)}
function covModal(key){const c=ruleCoverage(key);const t=TABLES[key];
  modal(`<div class="row"><h2 style="flex:1">12-class rule audit · ${esc(t.title)}</h2><button class="btn" onclick="closeModal()">Close</button></div>
  <p class="mute small">${c.n} of 12 classes emitted (${c.pct}%). ${c.trans?'Transactional entity – needs ≥ 80%: '+(c.pending?'<b class="c-bad">PENDING</b>':'<b class="c-ok">COMPLETE</b>'):'Master / reference entity.'} BPML origins: ${c.origins.join(', ')||'—'}</p>
  <table class="t">${RCLASS.map(k=>`<tr><td style="width:190px"><b>${k}</b></td><td>${c.R[k].st==='emitted'?'<span class="chip c-ok">emitted</span>':'<span class="chip c-mute">n/a</span>'}</td><td>${c.R[k].st==='emitted'?c.R[k].refs.map(x=>{const r=RULES.find(y=>y.id===x);return r?`<div><b>${x}</b> ${esc(r.t)} <span class="mute small">origin ${r.o}</span></div>`:`<div>${esc(x)}</div>`}).join(''):'<span class="mute">'+esc(c.R[k].why)+'</span>'}</td></tr>`).join('')}</table>`)}
// ---------- record drawer ----------
function findIdx(key,id){const f=TABLES[key].fields[0].k;return DB[key].findIndex(r=>String(r[f])===String(id))}
function openRec(key,i){if(typeof i==='string')i=findIdx(key,i);const t=TABLES[key];const r=DB[key][i];if(!r)return;const F=t.fields;const id=r[F[0].k];const stf=F.find(f=>f.t==='st');let tab='d';
  const related=()=>{const out=[];for(const f of F.filter(f=>f.t==='ref'&&r[f.k]))out.push(`<div>→ <a href="#t-${f.a}" onclick="setTimeout(()=>openRec('${f.a}','${esc(r[f.k])}'),60)">${esc(label(f.a,r[f.k]))}</a> <span class="mute small">${esc(f.l)} · ${esc(TABLES[f.a].title)}</span></div>`);
    for(const k of ORDER){for(const f of TABLES[k].fields.filter(f=>f.t==='ref'&&f.a===key)){const hits=(DB[k]||[]).filter(x=>x[f.k]===id);if(hits.length)out.push(`<div>← ${hits.length} × <a href="#t-${k}" onclick="LS['${k}']={q:'${esc(id)}',st:'',page:0,dir:1}">${esc(TABLES[k].title)}</a> <span class="mute small">via ${esc(f.l)}: ${hits.slice(0,4).map(h=>esc(h[TABLES[k].fields[0].k])).join(', ')}${hits.length>4?'…':''}</span></div>`)}}
    const txt=JSON.stringify(r);for(const k of ['dlv','inv','prd','jwc','lot','pdi','einv','arinv','apinv','gstr2b']){if(k===key)continue;const f0=TABLES[k].fields[0].k;(DB[k]||[]).filter(x=>Object.values(x).includes(id)).slice(0,5).forEach(x=>out.push(`<div>↔ <a href="#t-${k}" onclick="setTimeout(()=>openRec('${k}','${esc(x[f0])}'),60)">${esc(x[f0])}</a> <span class="mute small">${esc(TABLES[k].title)}</span></div>`))}
    return out.join('')||'<span class="mute">No linked documents</span>'};
  const nexts=()=>{if(!stf)return[];const o=stf.a.split(',');const c=o.indexOf(r[stf.k]);return o.filter((x,j)=>j!==c)};
  const body=()=>tab==='d'?`<div class="form">${F.map(f=>`<label>${esc(f.l)}<div class="ro">${f.t==='ref'?esc(label(f.a,r[f.k])):cell(f,r[f.k])||'<span class="mute">—</span>'}</div></label>`).join('')}</div>`:
    tab==='f'?related():tab==='r'?(()=>{const c=ruleCoverage(key);const e=validate(key,r);return`<p class="small mute">Live validation of this record: ${Object.keys(e).length?'<b class="c-bad">'+Object.keys(e).length+' issue(s)</b>':'<b class="c-ok">all rules pass</b>'}</p>${Object.entries(e).map(([k,v])=>`<div class="rulebox bad">${esc(k)}: ${esc(v)}</div>`).join('')}<table class="t">${RCLASS.map(k=>`<tr><td><b>${k}</b></td><td class="small">${c.R[k].st==='emitted'?c.R[k].refs.map(esc).join('<br>'):'<span class="mute">n/a – '+esc(c.R[k].why)+'</span>'}</td></tr>`).join('')}</table>`})():
    `<table class="t"><tr><th>When</th><th>Who</th><th>What</th></tr>${STATE.log.filter(l=>l.obj===id).map(l=>`<tr><td>${l.ts}</td><td>${esc(l.user)}</td><td>${esc(l.action)} ${esc(l.detail)}</td></tr>`).join('')}<tr><td>${dd(r.changed_on)}</td><td>${esc(r.created_by)}</td><td>Changed</td></tr><tr><td>${dd(r.created_on)}</td><td>${esc(r.created_by)}</td><td>Created</td></tr></table>`;
  const draw=()=>{drawer(`<div class="dh"><div class="row"><div style="flex:1"><div class="crumb">${esc(t.title)}</div><h2>${esc(id)} ${stf?chip(r[stf.k]):''}</h2>${stf&&r.changed_on?`<div class="small mute">${Math.max(0,days(r.changed_on,iso(TODAY)))} days in current status</div>`:''}</div><button class="btn" onclick="closeDrawer()">Close</button></div>
    <div class="row" style="margin-top:8px"><button class="btn s" id="ed" ${can(key,'U')?'':'disabled title="No change right for your role"'}>Edit</button>${stf?`<select id="stc" class="small" ${can(key,'U')?'':'disabled'}><option value="">Set status…</option>${nexts().map(x=>`<option>${esc(x)}</option>`).join('')}</select>`:''}<button class="btn s" id="dl" ${can(key,'C')?'':'disabled'}>Delete</button><button class="btn s" id="cp">Copy as new</button>${HERO_OF[key]?`<a class="btn s" href="#h-${HERO_OF[key]}">Workbench</a>`:''}</div></div>
    <div class="db"><div class="tabs">${[['d','Details'],['f','Document flow'],['r','Rules'],['l','Change log']].map(([k,l])=>`<button data-tb="${k}" class="${tab===k?'on':''}">${l}</button>`).join('')}</div>${body()}</div>`);
    erpDom.all('[data-tb]').forEach(b=>b.onclick=()=>{tab=b.dataset.tb;draw()});
    $('#ed').onclick=()=>formView(key,i);$('#cp').onclick=()=>formView(key,i,true);
    if($('#stc'))$('#stc').onchange=e=>{const v=e.target.value;if(!v)return;const old=r[stf.k];
      if(/Approved|Released|Posted/.test(v)&&r.created_by===STATE.role){toast('Maker-checker: creator cannot approve own document','bad');return}
      r[stf.k]=v;r.changed_on=iso(TODAY);audit('Status '+old+' → '+v,id);xref(key,r,id,'status '+v);if(/^(Posted|Closed|Approved|Settled|Paid|Accepted)$/.test(v)&&F.some(f=>f.t==='money')&&!isMaster(t)){const ad=nextNo('19',300000);addDoc('Accounting document',ad,id,t.title+' '+v,t.m);toast('Accounting document '+ad+' posted for '+esc(id))}toast(`${esc(id)}: ${esc(old)} → <b>${esc(v)}</b>`);draw();if(location.hash==='#t-'+key)listView(key)};
    $('#dl').onclick=()=>{const refs=[];for(const k of ORDER)for(const f of TABLES[k].fields.filter(f=>f.t==='ref'&&f.a===key)){const n=(DB[k]||[]).filter(x=>x[f.k]===id).length;if(n)refs.push(n+' in '+TABLES[k].title)}
      if(refs.length){toast('<b>Delete blocked</b> (referential integrity): '+esc(refs.slice(0,3).join('; ')),'bad');return}
      if(stf&&/Posted|Paid|Closed|Settled|Delivered/.test(r[stf.k])){toast('<b>Delete blocked</b>: posted documents can only be reversed','bad');return}
      DB[key].splice(i,1);audit('Deleted',id);closeDrawer();toast(esc(id)+' deleted');listView(key)}};
  draw()}
// ---------- form ----------
function inputFor(f,v){const id='f_'+f.k;v=v??'';
  if(f.t==='ref'){const rows=DB[f.a]||[];const k0=TABLES[f.a].fields[0].k;return`<input id="${id}" list="dl_${f.a}" value="${esc(v)}"><datalist id="dl_${f.a}">${rows.slice(0,300).map(x=>`<option value="${esc(x[k0])}">${esc(label(f.a,x[k0]))}</option>`).join('')}</datalist>`}
  if((f.t==='pick'||f.t==='st'||f.t==='bool')&&(f.a||f.t==='bool')){const o=f.t==='bool'?['Yes','No']:f.a.split(',');return`<select id="${id}"><option value=""></option>${[...new Set(o)].map(x=>`<option ${x==v?'selected':''}>${esc(x)}</option>`).join('')}</select>`}
  if(f.t==='plant')return`<select id="${id}"><option></option>${DB.plant.map(p=>`<option ${p.plant===v?'selected':''}>${p.plant}</option>`).join('')}</select>`;
  if(f.t==='date')return`<input type="date" id="${id}" value="${esc(v)}">`;
  if(isNum(f))return`<input type="number" step="any" id="${id}" value="${esc(v)}">`;
  return`<input id="${id}" value="${esc(v)}">`}
function formView(key,i,copy=false){const t=TABLES[key];const F=t.fields.filter(f=>!f.aud);const r=i==null?{}:{...DB[key][i]};const isNew=i==null||copy;
  if(isNew&&F[0].t==='id'){const[p,b]=F[0].a.split(':');const nums=DB[key].map(x=>+String(x[F[0].k]).slice(p.length)).filter(n=>!isNaN(n));r[F[0].k]=p+((nums.length?Math.max(...nums):+b||1000)+1)}
  if(isNew){const st=F.find(f=>f.t==='st');if(st)r[st.k]=st.a.split(',').find(x=>/Draft|Open|Pending|Created|Planned/.test(x))||st.a.split(',')[0];const ap=F.find(f=>/approval|release/.test(f.k)&&f.t==='st');if(ap)r[ap.k]='Pending'}
  modal(`<div class="row"><h2 style="flex:1">${isNew?'New':'Change'} · ${esc(t.title)}</h2><button class="btn" onclick="closeModal()">Cancel</button><button class="btn p" id="sv">Save</button></div><p class="small mute">Fields marked * are mandatory. Number is assigned automatically. All ${F.length} fields validated on save against ${entityRuleCount(key)} entity rules.</p>
  <div class="form" id="frm">${F.map((f,j)=>`<label id="l_${f.k}">${esc(f.l)}${f.req?' *':''}${j===0&&f.t==='id'?`<div class="ro">${esc(r[f.k])}</div>`:inputFor(f,r[f.k])}<span class="em"></span></label>`).join('')}</div><div id="ferr"></div>`);
  $('#sv').onclick=()=>{const n={...r};F.forEach((f,j)=>{if(j===0&&f.t==='id')return;const el=$('#f_'+f.k);if(el)n[f.k]=isNum(f)&&el.value!==''?+el.value:el.value});
    const e=validate(key,n);const k0=F[0].k;
    if(isNew&&DB[key].some(x=>x[k0]===n[k0])&&F[0].t!=='ref')e[k0]='Duplicate key – already exists (idempotency rule)';
    if(n.vendor_invoice_no&&DB[key].some((x,j)=>j!==i&&x.vendor===n.vendor&&x.vendor_invoice_no===n.vendor_invoice_no))e.vendor_invoice_no='R-FI-15 Duplicate vendor invoice for this vendor';
    const pdf=F.find(f=>f.t==='date'&&/posting|invoice_date|value_date/.test(f.k));if(pdf&&n[pdf.k]){const p=pd(n[pdf.k]);const lab=p.toLocaleString('en-US',{month:'short'})+'-'+String(p.getFullYear()).slice(2);const per=DB.period.find(x=>x.period===lab);if(per&&per.status==='Closed')e[pdf.k]='R-FI-22 Period '+lab+' is closed for posting'}
    if(key==='vend'&&n.gstin&&n.pan&&n.gstin.slice(2,12)!==n.pan)e.gstin='R-FI-01 GSTIN does not contain this PAN';
    if(key==='vend'&&/Micro|Small|Medium/.test(n.msme_class)&&!n.udyam_no)e.udyam_no='R-FI-02 Udyam no. mandatory for MSME';
    erpDom.all('#frm label').forEach(l=>{l.classList.remove('err');l.querySelector('.em').textContent=''});
    for(const[k,v]of Object.entries(e)){const l=$('#l_'+k);if(l){l.classList.add('err');l.querySelector('.em').textContent=v}}
    if(Object.keys(e).length){$('#ferr').innerHTML=`<div class="rulebox bad"><b>${Object.keys(e).length} validation error(s)</b> – fix highlighted fields.</div>`;return}
    n.created_by=isNew?STATE.role:n.created_by;n.created_on=isNew?iso(TODAY):n.created_on;n.changed_on=iso(TODAY);
    if(isNew)DB[key].unshift(n);else DB[key][i]=n;audit(isNew?'Created':'Changed',n[k0],t.title);xref(key,n,n[k0],isNew?'created':'changed');closeModal();toast(`${esc(t.title)} <b>${esc(n[k0])}</b> saved`);if(location.hash==='#t-'+key){listView(key)}openRec(key,isNew?0:i)};
}

function xref(key,r,id,what){for(const f of TABLES[key].fields.filter(f=>f.t==='ref'&&r[f.k]))audit('Referenced by '+TABLES[key].title,r[f.k],id+' '+what)}

function addHelp(k){const v=$('#view');const hd=v.querySelector('.head');const html=helpCard(k);if(!html)return;if(hd)hd.insertAdjacentHTML('afterend',html);else v.insertAdjacentHTML('afterbegin',html);const d=v.querySelector('.help');d.addEventListener('toggle',()=>{try{erpPreferences.write('erp-help-'+k,d.open?'1':'0')}catch(e){}})}

