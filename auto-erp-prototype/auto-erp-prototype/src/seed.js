// ===== consistent demo data for workbenches =====
function mk(key,o){const t=TABLES[key];const r={};t.fields.forEach((f,i)=>{r[f.k]=o[f.k]!==undefined?o[f.k]:genVal(f,i,r)});return r}
const M=k=>DB.mat.find(m=>m.material===k);const CU=k=>DB.cust.find(c=>c.customer_no===k);const VE=k=>DB.vend.find(v=>v.vendor_no===k);
const RMOF={'BRK-1023':'RM-CR12','BRK-1024':'RM-CR12','BRK-2101':'RM-HR25','CRM-3301':'RM-HR30','SEAT-4410':'RM-CR16','HNG-5502':'RM-HR25','PNL-6101':'RM-CR16','BRK-7203':'RM-GI08','MNT-8104':'RM-HR25','PLT-9001':'RM-GI08','SHF-2201':'RM-EN8R','HSG-2305':'RM-ALC1'};
const WEEKLY={'BRK-1023':8000,'BRK-1024':8000,'BRK-2101':2600,'CRM-3301':1400,'SEAT-4410':9000,'HNG-5502':3200,'PNL-6101':1800,'BRK-7203':5200,'MNT-8104':1500,'PLT-9001':4200,'SHF-2201':2400,'HSG-2305':600};
const APPROVALS=[];
function seedHero(){
  const H=[];const PL=m=>M(m).plant;
  // --- scheduling agreements + schedule lines
  DB.sa=[];DB.sched=[];let sn=5500;
  DB.cmir.forEach(c=>{const m=M(c.material);const price=Math.round(m.standard_price*1.21*100)/100;const wk=WEEKLY[c.material];
    const sa={sa_no:'SA'+(++sn),customer:c.customer,material:c.material,customer_part_no:c.customer_part_no,plant:m.plant,valid_from:'2026-04-01',valid_to:'2027-03-31',price,cum_qty_received_by_oem:0,cum_qty_dispatched:0,last_schedule:'REL-'+(2600+sn%40)+' / '+dd(iso(addD(TODAY,-ri(1,4)))),release_type:'JIT (FAB)',status:'Active'};
    let cum=wk*30;
    for(let w=-4;w<=7;w++){const d=addD(TODAY,w*7-TODAY.getDay()+1);const q=Math.round(wk*(0.85+rnd()*0.3)/50)*50;
      let disp=w<0?(rnd()<.8?q:Math.round(q*(0.85+rnd()*.1)/10)*10):w===0?Math.round(q*0.45/10)*10:0;
      if(w<=0)cum+=disp;
      DB.sched.push(mk('sched',{sa_no:sa.sa_no,week:'W'+String(((Math.ceil((d-new Date(d.getFullYear(),0,1))/864e5)+1)/7|0)+1).padStart(2,'0'),delivery_date:iso(d),scheduled_qty:q,dispatched_qty:disp,balance:q-disp,type:w<=2?'Firm':w<=4?'Trade-off':'Forecast',status:w<0?(disp>=q?'Delivered':'Overdue'):w===0?'Partial':'Open'}))}
    sa.cum_qty_dispatched=cum;sa.cum_qty_received_by_oem=cum-(c.customer==='C10001'?ri(0,1)*200:0)-(c.material==='SEAT-4410'?360:0);
    DB.sa.push(mk('sa',sa))});
  // --- batches (heat / coil) and stock
  DB.batch=[];DB.stock=[];let bn=2612000;
  const heat=()=>pick(['J','T','A','S'])+ri(10,99)+pick(['K','M','P'])+ri(1000,9999);
  DB.mat.forEach(m=>{const nb=m.type==='RM'?4:m.type==='FG'||m.type==='SFG'?3:1;for(let i=0;i<nb;i++){const b='B'+(++bn);const age=ri(2,m.type==='RM'?40:25)+(i===0&&m.material==='BO-RB12'?400:0);
      if(m.batch_managed==='Yes')DB.batch.push(mk('batch',{batch:b,material:m.material,plant:m.plant,heat_no:m.type==='RM'?heat():'—',coil_no:m.type==='RM'&&m.base_uom==='KG'?'CL-'+ri(40000,99999):'—',manufactured_on:iso(addD(TODAY,-age)),mill_tc:m.type==='RM'?(i===3?'Pending':'Verified'):'Verified',status:i===3&&m.type==='RM'?'Quality':'Unrestricted'}));
      const base=m.type==='RM'?(m.base_uom==='KG'?ri(3000,14000):ri(80,400)):m.type==='FG'?Math.round(WEEKLY[m.material]*rnd()*.5/10)*10:m.type==='SFG'?ri(500,4000):ri(m.safety_stock*.5|0,m.safety_stock*2+10);
      const sl=m.type==='RM'?(m.plant==='P100'?'RM01':'RM02'):m.type==='FG'?(m.plant==='P100'?'FG01':'FG02'):m.type==='SFG'?(m.procurement==='Jobwork'?'JW01':'WP01'):m.type==='SPR'?'SP01':'BO01';
      const q=i===3&&m.type==='RM'?ri(4000,9000):0;
      DB.stock.push(mk('stock',{material:m.material,plant:m.plant,storage_loc:sl,batch:m.batch_managed==='Yes'?b:'—',unrestricted:q?0:base,quality:q,blocked:i===2&&m.type==='FG'&&rnd()<.4?ri(20,120):0,value:Math.round((base+q)*m.standard_price),last_movement:iso(addD(TODAY,-Math.min(age,ri(0,12)))),age_days:age,status:'Active'}))}});
  // hub consignment
  ['BRK-1023','BRK-1024'].forEach(mm=>DB.stock.push(mk('stock',{material:mm,plant:'P100',storage_loc:'CN01',batch:'—',unrestricted:ri(1800,3200),quality:0,blocked:0,value:0,last_movement:iso(TODAY),age_days:2,status:'Active'})));
  // --- BOM and routing
  DB.bom=[];DB.routing=[];
  DB.mat.filter(m=>m.type==='FG').forEach(m=>{const rm=RMOF[m.material];const isP2=m.plant==='P200';
    if(m.material==='BRK-1023'||m.material==='BRK-1024'){DB.bom.push(mk('bom',{parent:m.material,item:10,component:'RBK-1023',qty_per:1,uom:'NOS',component_scrap:0.5,backflush:'Yes',status:'Active'}),mk('bom',{parent:m.material,item:20,component:'PK-VCI',qty_per:0.01,uom:'NOS',component_scrap:0,backflush:'Yes',status:'Active'}));}
    else DB.bom.push(mk('bom',{parent:m.material,item:10,component:rm,qty_per:+(m.net_weight_kg*(isP2?1.25:1.12)).toFixed(3),uom:M(rm).base_uom,component_scrap:isP2?3:6,backflush:'Yes',status:'Active'}));
    if(!isP2&&!['PLT-9001','BRK-7203'].includes(m.material))DB.bom.push(mk('bom',{parent:m.material,item:20,component:m.net_weight_kg>1?'BO-WN10':'BO-WN08',qty_per:2,uom:'NOS',component_scrap:1,backflush:'Yes',status:'Active'}));
    const ops=isP2?[['10','Turning','CN-TRN1',20,48],['20','Milling & drilling','CN-VMC1',30,72],['30','Final inspection','QA-PDI',5,12]]:[['10','Blanking','PR-400',25,4],['20','Forming','PR-250',25,6],['30','Piercing','PR-150',20,5],...(['PLT-9001','BRK-7203'].includes(m.material)?[]:[['40','Weld nut projection / MIG','WL-ROB1',15,18]]),...(m.material.startsWith('BRK-10')?[['50','Zinc plating (jobwork – Ratan)','PR-400',0,0]]:[['50','CED paint','PT-ED1',10,9]]),['60','PDI and packing','QA-PDI',5,8]];
    ops.forEach(o=>DB.routing.push(mk('routing',{material:m.material,op_no:+o[0],operation:o[1],work_centre:o[2],setup_min:o[3],cycle_time_sec:o[4],die_fixture:o[2].startsWith('PR')?'D'+m.material.split('-')[1]+'-'+o[1][0]:'—',control_key:/jobwork/.test(o[1])?'PP02 (external)':'PP01 (in-house)',inspection_point:/PDI|inspection/.test(o[1])?'Yes':'No',status:'Active'})))});
  DB.bom.push(mk('bom',{parent:'RBK-1023',item:10,component:'BLK-1023',qty_per:1,uom:'NOS',component_scrap:0.5,backflush:'Yes',status:'Active'}),mk('bom',{parent:'RBK-1023',item:20,component:'BO-WN08',qty_per:2,uom:'NOS',component_scrap:1,backflush:'Yes',status:'Active'}),mk('bom',{parent:'BLK-1023',item:10,component:'RM-CR12',qty_per:0.45,uom:'KG',component_scrap:6,backflush:'Yes',status:'Active'}));
  // --- dies
  DB.die=[];const dieSpec=[['D1023-B','Blanking die – bracket LH/RH','BRK-1023','PR-400','Blanking','Own',500000,48200,463100,50000],['D1023-P','Pierce & form die – 1023','BRK-1023','PR-250','Forming','Customer-owned',400000,21000,312000,50000],['D1024-P','Pierce & form die – 1024','BRK-1024','PR-250','Forming','Customer-owned',400000,19500,298400,50000],['D2101-F','Forming die – engine mount','BRK-2101','PR-250','Forming','Own',300000,12200,121800,40000],['D3301-F','Draw die – cross member','CRM-3301','PR-400','Forming','Customer-owned',250000,31800,245600,40000],['D4410-P','Progressive die – seat track','SEAT-4410','PR-PRG','Progressive','Own',800000,52400,612000,60000],['D5502-P','Progressive die – hinge','HNG-5502','PR-PRG','Progressive','Customer-owned',600000,9800,188000,60000],['D6101-F','Forming die – dash reinf.','PNL-6101','PR-250','Forming','Own',300000,6100,72400,40000],['D7203-P','Progressive die – hanger','BRK-7203','PR-150','Progressive','Own',700000,38900,540200,60000],['D8104-F','Forming die – radiator support','MNT-8104','PR-400','Forming','Customer-owned',300000,14400,96000,40000],['D9001-B','Blank & form – heat shield','PLT-9001','PR-150','Blanking','Own',500000,44100,301200,50000],['F2101-W','Weld fixture – engine mount','BRK-2101','WL-ROB1','Weld fixture','Own',200000,8100,118900,30000]];
  dieSpec.forEach(d=>DB.die.push(mk('die',{die_no:d[0],description:d[1],material:d[2],work_centre:d[3],type:d[4],ownership:d[5],stroke_life:d[6],strokes_since_pm:d[7],total_strokes:d[8],pm_interval_strokes:d[9],last_pm:iso(addD(TODAY,-ri(5,60))),location:d[3],status:d[0]==='D3301-F'?'In maintenance':'In use'})));
  // --- production orders
  DB.prd=[];let pn=1000400;
  DB.mat.filter(m=>m.type==='FG'||m.type==='SFG').forEach(m=>{for(let i=0;i<3;i++){const st=i===0?'Technically complete':i===1?'Confirmed':'Released';const q=Math.round((WEEKLY[m.material]||3000)*.4/100)*100;const good=st==='Released'?0:st==='Confirmed'?Math.round(q*.6/10)*10:q-ri(5,40);const r=DB.routing.find(x=>x.material===m.material&&x.work_centre.startsWith('PR'))||DB.routing.find(x=>x.material===m.material);const dz=DB.die.find(x=>x.material===m.material);
    DB.prd.push(mk('prd',{order_no:'PRD'+(++pn),material:m.material,plant:m.plant,work_centre:r?r.work_centre:(m.plant==='P200'?'CN-TRN1':'PR-400'),order_qty:q,confirmed_good:good,rework:st==='Released'?0:ri(0,30),scrap:st==='Released'?0:ri(2,45),basic_start:iso(addD(TODAY,(i-2)*2)),basic_finish:iso(addD(TODAY,(i-2)*2+1)),die:dz?dz.die_no:'—',first_off:i===2&&rnd()<.5?'Pending':'Approved',status:st}))}});
  // --- OEE daily
  DB.oee=[];DB.wc.forEach(w=>{for(let d=-13;d<=0;d++){const pm=w.shifts*w.hours_per_shift*60||960;const dt=w.work_centre==='PR-PRG'&&d>-2?ri(200,420):ri(40,190);const a=(pm-dt)/pm*100,p=ri(78,96),q=ri(965,995)/10;const o=a*p*q/10000;DB.oee.push(mk('oee',{date:iso(addD(TODAY,d)),work_centre:w.work_centre,planned_min:pm,downtime_min:dt,availability:+a.toFixed(1),performance:p,quality:q,oee:+o.toFixed(1),status:o>=w.std_oee_target?'OK':'Below target'}))}});
  // --- inspection lots (incoming coils etc.)
  DB.lot=[];let ln=890100;
  DB.batch.filter(b=>M(b.material).type==='RM'||M(b.material).type==='BOP').slice(0,26).forEach((b,i)=>{const m=M(b.material);const ven=m.material.startsWith('RM-')?pick(['V20001','V20002','V20013']):'V20003';const qty=m.base_uom==='KG'?ri(4000,12000):ri(2000,20000);const pend=b.status==='Quality'||i%7===0;
    DB.lot.push(mk('lot',{lot_no:'IL'+(++ln),origin:'01 GR',material:m.material,vendor:ven,batch:b.batch,lot_qty:qty,sample_size:m.base_uom==='KG'?5:qty>10000?315:200,defects:pend?0:ri(0,2),mill_tc:b.mill_tc,usage_decision:pend?'Pending':'Accepted',decided_by:pend?'':pick(PEOPLE),status:pend?'Open':'Closed'}))});
  // --- PPAP
  DB.ppap=[];let ppn=400;DB.cmir.forEach(c=>{const pending=c.material==='CRM-3301';const interim=c.material==='PNL-6101';DB.ppap.push(mk('ppap',{ppap:'PPAP-'+(++ppn),customer:c.customer,material:c.material,level:'Level 3',elements_done:pending?13:interim?17:18,elements_total:18,submitted_on:iso(addD(TODAY,pending?-6:-ri(60,400))),psw_status:pending?'Pending':interim?'Interim':'Approved',supply_allowed:pending?'No':'Yes',status:pending||interim?'Open':'Closed'}))});
  // --- 8D
  DB['8d']=[];[['C10001','BRK-1023','Hole Ø8 oversize found at OEM line – 140 pcs',-18,'D5',186000],['C10003','SEAT-4410','Weld nut missing on seat track bracket',-34,'D7',92000],['C10005','HNG-5502','Burr on hinge edge – operator cut',-9,'D3',41000],['C10007','BRK-7203','White rust on hanger bracket in transit',-51,'D8',64000],['C10001','BRK-1024','Wrong label – LH part in RH bin',-4,'D2',12000],['C10003','CRM-3301','Flatness out of spec after ECN rev D',-12,'D4',138000]].forEach((r,i)=>DB['8d'].push(mk('8d',{'8d_no':'8D-'+(2601+i),notification:'QN'+(200100+i),customer:r[0],material:r[1],problem:r[2],opened_on:iso(addD(TODAY,r[3])),target_close:iso(addD(TODAY,r[3]+21)),current_step:r[4],copq:r[5],status:r[4]==='D8'?'Closed':'Open'})));
  // --- SPC subgroups
  DB.spc=[];for(let i=0;i<30;i++){const drift=i>21?(i-21)*0.0045:0;const g=()=>+(8.0+drift+(rnd()+rnd()+rnd()-1.5)*0.018).toFixed(3);DB.spc.push(mk('spc',{subgroup:'SG-'+(i+1),material:'BRK-1023',characteristic:'Hole diameter',time:`${String(6+(i>>1)).padStart(2,'0')}:${i%2?'30':'00'}`,x1:g(),x2:g(),x3:g(),x4:g(),x5:g(),status:'In control'}))}
  // --- projects and WBS
  DB.proj=[];DB.wbs=[];[['PRJ-01','Tata X-model brackets (6 dies)','New part development','C10003',8600000,7900000,5200000,1400000,120],['PRJ-02','M&M Scorpio-N dash reinforcement','New part development','C10005',3200000,3050000,3010000,0,-60],['PRJ-03','250T servo press – Plant 1','Capex','',18000000,16400000,6100000,3200000,75],['PRJ-04','CED paint line upgrade','Capex','',40000000,22000000,9800000,4000000,160],['PRJ-05','Hyundai Creta facelift hanger','New part development','C10007',2400000,900000,250000,200000,200]].forEach(p=>{DB.proj.push(mk('proj',{project:p[0],description:p[1],type:p[2],customer:p[3],budget:p[4],committed:p[5],actual:p[6],advance:p[7],sop_date:iso(addD(TODAY,p[8])),status:'Released'}));
    const parts=p[2]==='Capex'?['Machine','Civil & foundation','Electrical','Installation & trial']:['Dies','Fixtures','Gauges','Trials & PPAP'];parts.forEach((w,i)=>DB.wbs.push(mk('wbs',{wbs:p[0]+'.'+(i+1),project:p[0],description:w,budget:Math.round(p[4]*[.55,.2,.12,.13][i]),actual:Math.round(p[6]*[.6,.2,.1,.1][i]),settlement:p[2]==='Capex'?'Asset (own tool)':i===0?'Customer billing':'Asset (own tool)',status:'Released'})))});
  // --- deliveries + invoices + AR
  DB.dlv=[];DB.inv=[];DB.arinv=[];DB.einv=[];DB.pdi=[];let dn=800400,inn=2600800,pdin=44100,arn=100300;
  const gst=(c,v)=>c.state==='Haryana'&&true?{t:v*.18,ig:c.state!=='Haryana'}:{t:v*.18};
  DB.sa.forEach(sa=>{const c=CU(sa.customer);const n=ri(3,5);for(let i=0;i<n;i++){const d=addD(TODAY,-ri(1,40));const q=Math.round(WEEKLY[sa.material]/3/20)*20;const no='DLV'+(++dn);const bt='B'+ri(2612000,2612099);
    DB.dlv.push(mk('dlv',{delivery_no:no,ref_doc:sa.sa_no,customer:sa.customer,material:sa.material,qty:q,batch:bt,plant:sa.plant,picking:'Done',packing_labels:'Done',pdi:'Pass',gi_posted:'Yes',vehicle_no:pick(['HR55AK4410','HR38X9921','MH14GH7781','MH12KQ0099']),lr_no:'LR'+ri(10000,99999),asn:'ASN'+ri(300000,399999),gate_out_time:`${ri(6,22)}:${pick(['05','20','40'])}`,status:'Delivered'}));
    const tv=Math.round(q*sa.price*100)/100,g=Math.round(tv*.18*100)/100;const ino='INV'+(++inn);
    DB.inv.push(mk('inv',{invoice_no:ino,type:'Tax invoice',customer:sa.customer,delivery:no,material:sa.material,qty:q,taxable_value:tv,gst:g,total:tv+g,invoice_date:iso(d),irn:Array.from({length:8},()=>ri(0,15).toString(16)).join('')+'…'+ri(1000,9999),ack_no:'1121'+ri(10000000,99999999),e_way_bill:tv+g>50000?'34'+ri(10000000,99999999)*10:'Not required',ewb_valid_to:iso(addD(d,c.state==='Haryana'?1:3)),accounting_doc:'90'+ri(10000000,99999999),status:'Posted'}));
    DB.einv.push(mk('einv',{invoice:ino,irn:DB.inv.at(-1).irn,ack_no:DB.inv.at(-1).ack_no,ack_date:iso(d),signed_qr:'Yes',within_30_day_window:'Yes',cancel_allowed_till:iso(addD(d,1)),status:'Generated'}));
    const days=Number(String(c.payment_terms).match(/\d+/)?.[0]||30);const due=addD(d,days);const od=Math.max(0,Math.round((TODAY-due)/864e5));const rec=od>0&&rnd()<.5?tv+g:0;
    DB.arinv.push(mk('arinv',{doc_no:'90'+(++arn),customer:sa.customer,invoice:ino,invoice_date:iso(d),amount:tv+g,received:rec,deduction:0,balance:tv+g-rec,due_date:iso(due),days_overdue:od,bucket:rec?'Not due':od===0?'Not due':od<=30?'0-30':od<=60?'31-60':'61-90',status:rec?'Cleared':'Open'}))}});
  // older AR to make aging realistic
  DB.cust.filter(c=>c.group!=='Scrap buyer').forEach(c=>{for(let i=0;i<3;i++){const d=addD(TODAY,-ri(45,140));const amt=ri(200000,4000000);const due=addD(d,45);const od=Math.round((TODAY-due)/864e5);const ded=rnd()<.4?Math.round(amt*ri(5,30)/1000):0;
    DB.arinv.push(mk('arinv',{doc_no:'90'+(++arn),customer:c.customer_no,invoice:'INV'+ri(2600100,2600700),invoice_date:iso(d),amount:amt,received:amt-ded-(od>60?Math.round(amt*.12):0),deduction:ded,balance:ded+(od>60?Math.round(amt*.12):0),due_date:iso(due),days_overdue:Math.max(0,od),bucket:od<=0?'Not due':od<=30?'0-30':od<=60?'31-60':od<=90?'61-90':'>90',status:ded||od>60?'Partial':'Cleared'}))}});
  // today's open deliveries for dispatch cockpit
  const openD=[['SA5501',1400,'Pass','Done'],['SA5502',1400,'Pending','Done'],['SA5503',600,'Pass','Open'],['SA5504',350,'Pass','Done'],['SA5506',1200,'Pass','Done'],['SA5507',600,'Pending','Open'],['SA5508',1600,'Fail','Done'],['SA5510',1000,'Pass','Done'],['SA5511',500,'Pass','Done']];
  openD.forEach(([s,q,p,pk])=>{const sa=DB.sa.find(x=>x.sa_no===s);if(!sa)return;const no='DLV'+(++dn);DB.dlv.unshift(mk('dlv',{delivery_no:no,ref_doc:s,customer:sa.customer,material:sa.material,qty:q,batch:'B'+ri(2612000,2612099),plant:sa.plant,picking:'Done',packing_labels:pk,pdi:p,gi_posted:'No',vehicle_no:'',lr_no:'',asn:'',gate_out_time:'',status:'Open'}));
    DB.pdi.unshift(mk('pdi',{pdi_no:'PDI-'+(++pdin),delivery:no,material:sa.material,batch:DB.dlv[0].batch,sample:p==='Pending'?0:13,result:p==='Fail'?'Fail':'Pass',date:iso(TODAY),status:p}))});
  // --- AP invoices
  DB.apinv=[];let apn=600100;
  DB.vend.filter(v=>v.category!=='Import').forEach(v=>{for(let i=0;i<4;i++){const d=addD(TODAY,-ri(3,62));const tv=ri(40000,v.category==='Raw material'?2400000:500000);const g=Math.round(tv*.18);const tdsc=DB.tdscode.find(t=>t.code===v.tds_code);const tds=Math.round(tv*(tdsc?tdsc.rate:0)/100);
    const ms=v.msme_class;const d45=45-Math.round((TODAY-d)/864e5);const paid=rnd()<.35;const blk=!paid&&rnd()<.12?pick(['Price variance','Qty variance','Quality']):'—';
    DB.apinv.push(mk('apinv',{doc_no:'5100'+(++apn),type:{"Raw material":'PO invoice (3-way)',"Bought-out":'PO invoice (3-way)',Jobwork:'Jobwork bill',Toolmaker:'Capex / tooling',Transporter:'Freight','Service / AMC':'Service bill'}[v.category]||'PO invoice (3-way)',vendor:v.vendor_no,vendor_invoice_no:v.name.split(' ')[0].slice(0,3).toUpperCase()+'/26-27/'+ri(100,999),invoice_date:iso(d),po:'4500020'+ri(100,999),taxable:tv,gst:g,tds,net_payable:tv+g-tds,due_date:iso(addD(d,Number(String(v.payment_terms).match(/\d+/)?.[0]||0))),msme:ms,days_to_45:ms==='Micro'||ms==='Small'?d45:null,block:blk,status:paid?'Paid':blk!=='—'?'Blocked':'Posted'}))}});
  // --- GSTR-2B
  DB.gstr2b=[];DB.apinv.filter(a=>VE(a.vendor).gstin).forEach((a,i)=>{const v=VE(a.vendor);let tb=a.taxable,xb=a.gst,t2=tb,x2=xb,m='Matched';
    if(v.vendor_no==='V20013'){t2=0;x2=0;m='Not in 2B'}else if(i%9===4){x2=Math.round(xb*.5);t2=Math.round(tb*.5);m='Mismatch'}else if(i%13===6){m='Mismatch';x2=xb-ri(500,4000)}
    DB.gstr2b.push(mk('gstr2b',{supplier_gstin:v.gstin,vendor:v.vendor_no,invoice_no:a.vendor_invoice_no,invoice_date:a.invoice_date,taxable_2b:t2,tax_2b:x2,taxable_books:tb,tax_books:xb,difference:xb-x2,match:m,status:'Open'}))});
  [['06AAHFK7711C1Z9','KAR/26-27/118',182000],['27AABCS1102K1Z4','SH/1147',64000]].forEach(([g,n,t])=>DB.gstr2b.push(mk('gstr2b',{supplier_gstin:g,vendor:'',invoice_no:n,invoice_date:iso(addD(TODAY,-30)),taxable_2b:t,tax_2b:t*.18,taxable_books:0,tax_books:0,difference:-t*.18,match:'Not in books',status:'Open'})));
  // --- jobwork challans
  DB.jwc=[];let jn=26000;[['V20004','RBK-1023',[ -6,-12,-20,-28,-35,-200,-310,-372]],['V20005','SHF-2201',[-4,-15,-44,-350]],['V20014','HSG-2305',[-8,-22,-381]]].forEach(([v,mm,ds])=>ds.forEach(dd_=>{const q=ri(10,60)*100;const back=dd_<-25?(dd_<-300?Math.round(q*.8/10)*10:q-ri(0,1)*50):dd_<-10?Math.round(q*.5/10)*10:0;const sc=back?ri(2,25):0;const bal=q-back-sc;const so=addD(TODAY,dd_);
    DB.jwc.push(mk('jwc',{challan_no:'JWC'+(++jn),jobworker:v,subcon_po:'4500070'+ri(100,199),material:mm,batch:'B'+ri(2612000,2612099),qty_sent:q,qty_received:back,scrap_at_jobworker:sc,balance:bal,sent_on:iso(so),due_back_1_yr:iso(addD(so,365)),days_out:-dd_,value:Math.round(q*M(mm).standard_price),itc_04_quarter:'Q'+(Math.floor(((so.getMonth()+9)%12)/3)+1)+' FY'+(so.getMonth()>=3?so.getFullYear()+1:so.getFullYear()).toString().slice(2),status:bal<=0?'Closed':-dd_>365?'Overdue':back?'Partial':'Open'}))}));
  // --- approvals inbox
  const ap=(m,type,doc,what,amt,role,age,rule)=>APPROVALS.push({id:'WF'+(70000+APPROVALS.length),m,type,doc,what,amt,role,age,rule,st:'Pending'});
  ap('MM','PO release','PO4500020311','Shree Ganesh Steel – CRCA 1.2 mm, 24 MT',1702800,'Plant Head',1,'R-MM-07');
  ap('MM','PO release','PO4500080004','Capex – 250T servo press (PRJ-03), advance 20%',16400000,'CFO',2,'R-MM-09');
  ap('SD','Price change','PCR-2611','Maruti BRK-1023 steel revision ₹86.40→₹89.10 from 01-Oct',412000,'CFO',3,'R-SD-12');
  ap('QM','Usage decision','IL890107','Accept with deviation – coating 7.2 µm vs ≥ 8 µm (5,000 pcs)',0,'Quality Head',0,'R-QM-08');
  ap('FI','Payment run','PR-1211','Weekly run – 32 invoices, 9 MSME items',8455000,'CFO',0,'R-FI-14');
  ap('FI','Journal voucher','1900010411','Provision – power Nov-26',1840000,'Finance Head',1,'R-FI-21');
  ap('SD','Credit note','CN-7741','Tata Motors – rejection 140 pcs SEAT-4410',29800,'Sales Head',2,'R-SD-27');
  ap('PS','Budget supplement','BSR-41','PRJ-01 extra die station after ECN rev D',620000,'CFO',4,'R-PS-03');
  ap('SD','Scrap sale','SS-421','CRCA skeleton 6.8 MT to Shiv Metal @ ₹31.50/kg',214200,'Plant Head',0,'R-SD-31');
  ap('SD','Credit block release','DLV800497','M&M Chakan over credit limit by ₹14.0 L',1400000,'CFO',0,'R-SD-05');
  ap('MM','Physical inventory difference','PID1017','Weld nut M8 – short 3,200 pcs',5920,'Plant Head',1,'R-MM-22');
  ap('SD','Sample order (free of charge)','SO72041','Hyundai – 50 pcs MNT-8104 proto',15900,'Sales Head',3,'R-SD-18');
}
