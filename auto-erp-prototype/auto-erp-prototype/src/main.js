// ===== boot =====
addAudit();seedAll(true);seedHero();seedAll(false);fillRefs();
(function(){DB.dlv.filter(d=>d.status==='Open').forEach(d=>{if(d.material==='BRK-2101')return;const have=fgStock(d.material);if(have<d.qty+400){const s=DB.stock.find(x=>x.material===d.material&&/FG0/.test(x.storage_loc));if(s){s.unrestricted+=d.qty+400-have;s.value=Math.round(s.unrestricted*M(d.material).standard_price)}}});
  const s=DB.stock.find(x=>x.material==='BRK-2101'&&/FG0/.test(x.storage_loc));const d=DB.dlv.find(x=>x.status==='Open'&&x.material==='BRK-2101');if(s&&d)s.unrestricted=Math.round(d.qty*.4);
  const mm=DB.dlv.find(x=>x.status==='Open'&&x.customer==='C10005');const a=APPROVALS.find(x=>x.type==='Credit block release');if(mm&&a){a.doc=mm.delivery_no;a.amt=Math.round(mm.qty*DB.sa.find(z=>z.sa_no===mm.ref_doc).price*1.18)}
  DB.adm_co[0].name=STATE.company;DB.apqp.forEach((x,i)=>{x.project=DB.proj[i%DB.proj.length].project});DB.cot.forEach(x=>{x.part=pick(DB.mat.filter(m=>m.type==='FG')).material});})();

DB.plnord=DB.mat.filter(m=>m.type==='FG'||m.type==='SFG').map((m,i)=>mk('plnord',{planned_order:'PLO'+(120001+i),material:m.material,qty:Math.round((WEEKLY[m.material]||2000)*.8/100)*100,start:iso(addD(TODAY,i%5)),finish:iso(addD(TODAY,i%5+2)),type:m.procurement==='Jobwork'?'Subcontract':'In-house',exception:i%6===2?'Start date in past':i%7===3?'Below safety stock':'—',status:i%3?'Planned':'Firmed'}));
(function(){const TY={'Raw material':['RM'],'Bought-out':['BOP'],'Packing':['PKG'],'Consumables':['CONS'],'Service / AMC':['SPR'],'Import':['RM','SPR'],'Jobwork':['SFG'],'Toolmaker':['SPR'],'Transporter':['PKG'],'Calibration lab':['SPR']};
  DB.po.forEach((p,i)=>{const v=VE(p.vendor);const ms=DB.mat.filter(m=>(TY[v.category]||['RM']).includes(m.type));const m=ms[i%ms.length];p.material=m.material;p.net_price=+(m.standard_price*(0.97+rnd()*.06)).toFixed(2);p.qty=m.base_uom==='KG'?ri(8,24)*1000:ri(5,40)*500;p.po_value=Math.round(p.qty*p.net_price);p.plant=m.plant});
  ['RM-CR12','RM-CR16','RM-HR25'].forEach((mm,i)=>DB.po.unshift(mk('po',{po_no:'PO45000210'+(10+i),po_type:'Standard',vendor:'V20001',material:mm,qty:24000,net_price:M(mm).standard_price,po_value:Math.round(24000*M(mm).standard_price),delivery_date:iso(addD(TODAY,i)),plant:'P100',release:'Approved',gr_status:'Open',status:'Open'})));})();
erpDom.expose('erpWorkspace', { roles: ROLE_LIST, role: STATE.role, routes: ['/', ...ORDER.map(k => '/t-' + k), ...Object.keys(HEROES).map(k => '/h-' + k)], bind: shell, render: route });

