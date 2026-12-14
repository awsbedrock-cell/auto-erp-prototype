// ===== core: state, helpers, engine =====
const $=s=>erpDom.find(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let _seed=20261214;const rnd=()=>{_seed|=0;_seed=_seed+0x6D2B79F5|0;let t=Math.imul(_seed^_seed>>>15,1|_seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ri=(a,b)=>Math.floor(a+rnd()*(b-a+1));const pick=a=>a[Math.floor(rnd()*a.length)];
const wpick=a=>{const r=rnd();return a[r<.55?0:r<.75?Math.min(1,a.length-1):Math.floor(rnd()*a.length)]};
const _t=new Date();const TODAY=new Date(_t.getFullYear(),_t.getMonth(),_t.getDate());
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pd=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c)};
const dd=s=>{if(!s)return'';const d=pd(s);return`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`};
const days=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const INR=new Intl.NumberFormat('en-IN',{maximumFractionDigits:2,minimumFractionDigits:2});
const NUM=new Intl.NumberFormat('en-IN',{maximumFractionDigits:2});
const money=n=>'₹'+INR.format(+n||0);const num=n=>NUM.format(+n||0);
const lakh=n=>'₹'+NUM.format(Math.round((+n||0)/1000)/100)+' L';
const sum=(a,f)=>a.reduce((s,x)=>s+(+(typeof f=='function'?f(x):x[f])||0),0);
const by=(a,k)=>a.reduce((m,x)=>((m[x[k]]??=[]).push(x),m),{});
const FY='2026-27';

// ===== registry =====
const MODS={HOME:'Home',SD:'Sales & Distribution',MM:'Materials Management',PP:'Production Planning',QM:'Quality Management',PM:'Plant Maintenance',FI:'Financial Accounting',CO:'Controlling & Costing',PS:'Tooling & Capex Projects',CRM:'Customer Relationship',ADM:'Administration'};
const TABLES={};const DB={};const HEROES={};const ORDER=[];
const STATE={company:ERP_BRAND.company,plant:'ALL',role:'Superadmin',log:[],docs:[],fired:[],seq:{}};
try{const c=erpPreferences.read('erp-company');if(c)STATE.company=c}catch(e){}
const AUDIT=[['Created by','person'],['Created on','date:-120:-1'],['Changed on','date:-30:0']];
function T(m,key,title,l2,spec,n=30,opts={}){
  const fields=spec.split(';').map(s=>{const[l,rest='txt']=s.split('|');const ix=rest.indexOf(':');const t=ix<0?rest:rest.slice(0,ix),a=ix<0?'':rest.slice(ix+1);const req=l.endsWith('*');return{l:req?l.slice(0,-1):l,t,a,req,k:(req?l.slice(0,-1):l).toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')}});
  TABLES[key]={m,key,title,l2,fields,n,...opts};ORDER.push(key);
}
function H(m,key,title,l2,render,desc=''){HEROES[key]={m,key,title,l2,render,desc}}
const PEOPLE=['R. Sharma','A. Verma','S. Kulkarni','P. Iyer','N. Gupta','K. Reddy','M. Joshi','V. Patil','D. Singh','H. Mehta','T. Nair','J. Bhatia'];
const nv=(x,d)=>x===undefined||x===''||isNaN(+x)?d:+x;
function genVal(f,i,rec){
  const[a,b,c]=f.a.split(':');
  switch(f.t){
    case'id':return(a||'DOC')+String((+b||1000)+i+1);
    case'ref':{const r=DB[a];if(!r||!r.length)return'';return r[Math.floor(rnd()*r.length)][TABLES[a].fields[0].k]}
    case'pick':case'txt':return f.a?pick(f.a.split(',')):pick(['Standard','General','Regular']);
    case'st':return wpick(f.a.split(','));
    case'date':return iso(addD(TODAY,ri(nv(a,-60),nv(b,30))));
    case'money':return Math.round(nv(a,1000)+rnd()*(nv(b,100000)-nv(a,1000)))+(rnd()<.5?.5:0);
    case'qty':return ri(nv(a,10),nv(b,5000));
    case'num':{const v=nv(a,0)+rnd()*(nv(b,100)-nv(a,0));return+(v.toFixed(nv(c,0)))}
    case'pct':return+(nv(a,0)+rnd()*(nv(b,100)-nv(a,0))).toFixed(1);
    case'bool':return rnd()<(+a||.5)?'Yes':'No';
    case'person':return pick(PEOPLE);
    case'gstin':return pick(['06','27','29','33','24','09'])+'AAB'+'CDEFGHKLM'[ri(0,8)]+String(ri(1000,9999))+'R1Z'+ri(1,9);
    case'pan':return'AAB'+'CFHPT'[ri(0,4)]+'K'+String(ri(1000,9999))+'L';
    case'phone':return'+91 9'+ri(100000000,999999999);
    case'email':return(rec&&rec.name?String(rec.name).split(' ')[0].toLowerCase():'contact')+'@example.in';
    case'doc':return(a||'DOC')+ri(10000,99999);
    case'plant':return pick(['P100','P200']);
    case'time':return`${String(ri(6,22)).padStart(2,'0')}:${pick(['00','15','30','45'])}`;
    default:return f.a?pick(f.a.split(',')):'';
  }
}
function addAudit(){for(const key of ORDER){const t=TABLES[key];t.fields.push(...AUDIT.filter(x=>!t.fields.some(f=>f.l===x[0])).map(([l,s])=>{const[tt,...r]=s.split(':');return{l,t:tt,a:r.join(':'),k:l.toLowerCase().replace(/ /g,'_'),aud:1}}))}}
function seedAll(fixedOnly){
  for(const key of ORDER){const t=TABLES[key];if(DB[key])continue;if(fixedOnly&&!t.rows)continue;
    const rows=[];const N=t.rows?t.rows.length:t.n;for(let i=0;i<N;i++){const r={};const fx=t.rows?t.rows[i]:null;t.fields.forEach((f,j)=>{r[f.k]=fx&&fx[j]!==undefined&&fx[j]!==null?fx[j]:genVal(f,i,r)});rows.push(r)}
    DB[key]=rows;}
}
function fillRefs(){for(const key of ORDER){for(const f of TABLES[key].fields.filter(f=>f.t==='ref')){if(!(DB[f.a]||[]).length)continue;for(const r of DB[key])if(r[f.k]===''&&!['gstr2b','proj'].includes(key))r[f.k]=genVal(f,0,r)}}}
function rowsOf(key){const t=TABLES[key];let r=DB[key]||[];if(STATE.plant!=='ALL'&&t.fields.some(f=>f.k==='plant'))r=r.filter(x=>!x.plant||x.plant===STATE.plant);return r}
function label(key,id){const t=TABLES[key];if(!t)return id;const r=(DB[key]||[]).find(x=>x[t.fields[0].k]===id);if(!r)return id;const nf=t.fields.find(f=>/name|description|title/.test(f.k));return nf?`${id} · ${r[nf.k]}`:id}
function nextNo(prefix,start=50000){STATE.seq[prefix]=(STATE.seq[prefix]||start)+1;return prefix+STATE.seq[prefix]}
function chip(v){const s=String(v??'');const c=/^(Active|Released|Approved|Posted|Closed|Accepted|Paid|Completed|Matched|Cleared|OK|Pass|Yes|Valid|Done|Delivered|Won|Settled|Calibrated|Submitted|In use|Running|Approved \(full\)|Nominated|Generated|Confirmed|Reconciled|Returned)$/i.test(s)?'ok':/(Blocked|Rejected|Overdue|Failed|Expired|Breakdown|Lost|Cancelled|Mismatch|Hold|Down|Fail|Critical|Not in 2B|Over limit|Scrapped|Escalated)/i.test(s)?'bad':/(Draft|Pending|Open|Partial|Planned|In process|Parked|Due|Interim|Quality|Under|Waiting|Created|Warning|Proposed|Submitted for|Changeover|Idle|Rework|Not in books)/i.test(s)?'warn':'info';return`<span class="chip c-${c}">${esc(s)}</span>`}
function cell(f,v){if(v===''||v==null)return'';switch(f.t){case'money':return money(v);case'qty':case'num':return num(v);case'pct':return v+'%';case'date':return dd(v);case'st':return chip(v);case'ref':return esc(v);default:return esc(v)}}
const isNum=f=>['money','qty','num','pct'].includes(f.t);

// ===== toasts / modal / drawer =====
function toast(msg,kind='ok'){const d=erpDom.create('div');d.className='toast '+kind;d.innerHTML=msg;$('#toasts').append(d);setTimeout(()=>d.remove(),kind==='bad'?7000:4200)}
function modal(html){$('#modal .box').innerHTML=html;$('#modal').classList.add('open')}
function closeModal(){$('#modal').classList.remove('open')}
function drawer(html){$('#drawer').innerHTML=html;$('#drawer').classList.add('open')}
function closeDrawer(){$('#drawer').classList.remove('open')}
function audit(action,obj,detail=''){STATE.log.unshift({ts:new Date().toLocaleTimeString('en-IN'),user:STATE.role,action,obj,detail});badge()}
function addDoc(type,no,ref,detail,m){STATE.docs.unshift({type,no,ref,detail,m,ts:new Date().toLocaleTimeString('en-IN')});audit('Created '+type,no,detail)}
function fire(id,ok,msg){const r=RULES.find(x=>x.id===id);STATE.fired.unshift({id,ok,msg,title:r?r.t:id,ts:new Date().toLocaleTimeString('en-IN')});if(ok===true&&msg&&msg!=='OK'&&!/<[a-z]/.test(msg))return`<div class="rulebox ok"><div class="rt"><span class="st">✓</span><span>${msg}</span><code title="${esc(r?r.t:'')}">${esc(id)}</code></div></div>`;const lab=ok===true?'✓ Passed':ok==='warn'?'! Check':'✕ Blocked';return`<div class="rulebox ${ok===true?'ok':ok==='warn'?'warn':'bad'}"><div class="rt"><span class="st">${lab}</span><span>${esc(r?r.t:'')}</span><code title="Business rule – see Business rules registry">${esc(id)}</code></div>${msg&&msg!=='OK'?`<div style="margin-top:3px">${msg}</div>`:''}</div>`}
function badge(){const n=APPROVALS.filter(a=>a.st==='Pending').length;const b=$('#apcount');if(b)b.textContent=n}

// ===== validation =====
const RX={gstin:/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,pan:/^[A-Z]{5}[0-9]{4}[A-Z]$/,email:/^[^@\s]+@[^@\s]+\.[^@\s]+$/,phone:/^\+?[0-9 ]{10,15}$/};
const TABLE_RULES={};
function validate(key,rec){
  const t=TABLES[key];
  const e=erpModels.validateRecord(rec,t.validation);
  for(const f of t.fields){
    const value=rec[f.k];
    if(f.t==='ref' && value!=='' && value!=null && DB[f.a] &&
       !DB[f.a].some(row=>row[TABLES[f.a].fields[0].k]===value)){
      e[f.k]='Not found in '+TABLES[f.a].title;
    }
  }
  const vf=t.fields.find(f=>/valid_from|from_date|start/.test(f.k)&&f.t==='date'),vt=t.fields.find(f=>/valid_to|to_date|end|finish/.test(f.k)&&f.t==='date');
  if(vf&&vt&&rec[vf.k]&&rec[vt.k]&&rec[vt.k]<rec[vf.k])e[vt.k]=vt.l+' cannot be before '+vf.l;
  if(TABLE_RULES[key])Object.assign(e,TABLE_RULES[key](rec)||{});
  return e}
function autoRuleCount(){let n=0;for(const k of ORDER){for(const f of TABLES[k].fields){if(f.aud)continue;if(f.req)n++;if(['gstin','pan','email','ref','money','qty','num','pct'].includes(f.t))n++}}return n}


