// Generates src/data/<entity>.ts (typed model + spec + rules + rows) from tools/state.json.
import fs from 'node:fs'
const S = JSON.parse(fs.readFileSync(new URL('./state.json', import.meta.url)))
const OUT = new URL('../src/data/', import.meta.url).pathname
const camel = k => { const m = { '8d_no': 'eightDNo' }; if (m[k]) return m[k]; let c = k.replace(/_([a-z0-9])/g, (_, x) => x.toUpperCase()); if (/^\d/.test(c)) c = 'n' + c; return c }
const FILE = { '8d': 'eightD', '26as': 'tds26as', '15ca': 'form15ca' }
const fileOf = k => FILE[k] || camel(k)
const pascal = s => s.replace(/\(.*?\)/g, '').replace(/[^A-Za-z0-9 ]+/g, ' ').trim().split(/\s+/).map(w => w[0].toUpperCase() + w.slice(1)).join('')
const singular = t => { const w = t.replace(/\(.*?\)/g, '').trim(); const p = w.split(' '); let l = p.pop(); if (/ies$/.test(l)) l = l.slice(0, -3) + 'y'; else if (/(ches|shes|sses|xes)$/.test(l)) l = l.slice(0, -2); else if (/s$/.test(l) && !/ss$/.test(l)) l = l.slice(0, -1); return [...p, l].join(' ') }
const NAMEFIX = { 'Scheduling agreements (OEM)': 'SchedulingAgreement', 'Customers (BP)': 'Customer', 'Vendors (BP)': 'Vendor', 'Batches (heat / coil no.)': 'Batch', 'Material master': 'Material', 'Billing documents': 'BillingDocument', 'Goods receipts (GRN)': 'GoodsReceipt', 'Material documents (movements)': 'MaterialDocument', 'Jobwork challans (ITC-04)': 'JobworkChallan', 'Dies and fixtures': 'Die', 'OEE daily': 'OeeDaily', 'Customer part numbers (CMIR)': 'CustomerPartNumber', 'Part prices (condition records)': 'PartPrice', 'Vendor invoices (AP)': 'VendorInvoice', 'Customer open items (AR)': 'CustomerOpenItem', '8D reports': 'EightDReport', 'Bills of material': 'BomItem', 'Routings and operations': 'RoutingOperation', 'SPC subgroups': 'SpcSubgroup', 'GSTR-2B lines': 'Gstr2bLine', 'Projects (tooling / capex)': 'Project', 'WBS elements': 'WbsElement', 'Stock by batch': 'StockItem', 'Schedule lines': 'ScheduleLine', 'Outbound deliveries': 'Delivery', 'E-invoice (IRN) log': 'EInvoice', 'PDI reports': 'PdiReport', 'Inspection lots': 'InspectionLot', 'PPAP submissions': 'PpapSubmission', 'Production orders': 'ProductionOrder', 'Planned orders': 'PlannedOrder', 'Sampling schemes (AQL)': 'SamplingScheme', 'Company codes': 'CompanyCode', 'Users': 'User', 'Plants': 'Plant', 'Storage locations': 'StorageLocation', 'GL accounts': 'GlAccount', 'House banks': 'HouseBank', 'GST tax codes': 'GstTaxCode', 'TDS / TCS codes': 'TdsTcsCode', 'Fixed assets': 'FixedAsset', 'Work centres': 'WorkCentre', 'Cost centres': 'CostCentre', 'Profit centres': 'ProfitCentre', 'Functional locations': 'FunctionalLocation', 'Equipment': 'Equipment', 'Inspection characteristics': 'InspectionCharacteristic', 'Gauges and instruments': 'Gauge', 'Number ranges': 'NumberRange', 'Posting periods': 'PostingPeriod', 'Approval matrix': 'ApprovalRule', 'Roles and authorisations': 'RoleAuthorisation', '26AS reconciliation': 'Tds26asReconciliation' }
const typeName = t => NAMEFIX[t.title] || pascal(singular(t.title))
// rule → entity mapping
const HERO_TABLE = { approvals: 'po', upload: 'upload', print: 'inv', fin: 'fs', walker: 'sa', home: 'dlv', overview: 'dlv' }
const heroTables = h => Object.keys(S.HERO_OF).filter(k => S.HERO_OF[k] === h)
const entityOfL5 = code => { const t = S.L5MAP[code]; if (!t) return null; if (!t.startsWith('h-')) return t; const h = t.slice(2); return heroTables(h)[0] || HERO_TABLE[h] || null }
const originsOf = key => Object.keys(S.L5MAP).filter(c => { const t = S.L5MAP[c]; return t === key || (t.startsWith('h-') && S.HERO_OF[key] === t.slice(2)) })
// manual computes (field names in camel); dropped if the field is missing
const COMPUTE = { po: ['poValue', 'mul', 'qty', 'netPrice'], inv: ['total', 'add', 'taxableValue', 'gst'], sched: ['balance', 'sub', 'scheduledQty', 'dispatchedQty'], jwc: ['balance', 'sub3', 'qtySent', 'qtyReceived', 'scrapAtJobworker'], arinv: ['balance', 'sub3', 'amount', 'received', 'deduction'], apinv: ['netPayable', 'addsub', 'taxable', 'gst', 'tds'], wb: ['netKg', 'sub', 'grossKg', 'tareKg'], gate: ['netKg', 'sub', 'weighbridgeGrossKg', 'tareKg'], pi: ['difference', 'sub', 'countedQty', 'bookQty'], margin: ['grossMargin', 'sub', 'revenue', 'cogs'], pcc: ['variance', 'sub', 'actualCost', 'targetCost'], pfmea: ['rpn', 'mul3', 's', 'o', 'd'], consig: ['stockAtHub', 'sub', 'fillUpQty', 'consumedByOem'], advance: ['outstanding', 'sub', 'amount', 'adjusted'], gstr2b: ['difference', 'sub', 'taxBooks', 'tax2b'], so: ['value', 'mul', 'qty', 'rate'], scrapsale: ['tcs1', 'pct1', 'taxable'], oee: ['oee', 'oee', 'availability', 'performance', 'quality'] }
const exprOf = c => { const [, op, a, b, d] = c; switch (op) { case 'mul': return { op: 'mul', args: [a, b] }; case 'add': return { op: 'add', args: [a, b] }; case 'sub': return { op: 'sub', args: [a, b] }; case 'sub3': return { op: 'sub', args: [a, b, d] }; case 'addsub': return { op: 'sub', args: [{ op: 'add', args: [a, b] }, d] }; case 'mul3': return { op: 'mul', args: [a, b, d] }; case 'pct1': return { op: 'mul', args: [a, 0.01] }; case 'oee': return { op: 'div', args: [{ op: 'mul', args: [a, b, d] }, 10000] }; default: return null } }
const isMaster = t => /Master Data|Organisation|Configuration|Users|Account Management/.test(t.l2)
const isReport = t => /report|register|summary|log|analysis|PPM|poor quality|daily|backlog|where-used|statements|compliance|monitor|rating|uploads|S&OP|requirements|milestones|checklist|containment|consumption|aging|shelf|lines$|weighing|free issue|E-way|E-invoice|revaluation|runs$/i.test(t.title)
const LEDGER = new Set(['apinv', 'arinv', 'inv', 'dn', 'jv', 'payrun', 'receipt', 'advance', 'suppinv', 'scrapsale', 'toolbill', 'oemded', 'bankst', 'cashj', 'deprun', 'assettr', 'auc', 'rcm', 'tds', 'fxreval', 'grn', 'mvt', 'dlv', 'conf', 'pi', 'mo', 'pcc', 'wip', 'alloc', 'clabour', 'treds', '15ca', 'importpo', 'transfer', 'retvend', 'retord', 'warranty', 'consig', 'jwc', 'einv', 'gstr2b', 'export'])
// action guards per entity (executed by workbenches through lib/rules.ts)
const ACTION_RULES = {
  dlv: [['R-SD-10', 'pgi', 'ppapApproved'], ['R-SD-02', 'pgi', 'packingDone'], ['R-SD-11', 'pgi', 'pdiPassed'], ['R-FI-05', 'pgi', 'creditWithinLimit', null, { gstFactor: 1.18 }], ['R-MM-19', 'pgi', 'fgStockAvailable'], ['R-SD-15', 'gateOut', 'vehicleFormat'], ['R-FI-24', 'gateOut', 'ewbValidity', null, { ewbThreshold: 50000, kmPerDay: 200 }], ['R-FI-23', 'invoice', 'priceValid'], ['R-SD-11', 'pdi', 'pdiSpec', null, { lsl: 7.9, usl: 8.1, sample: 13 }]],
  grn: [['R-MM-13', 'post', 'gateEntryOpen'], ['R-MM-03', 'post', 'heatNoForSteel'], ['R-MM-16', 'post', 'challanUnique'], ['R-MM-17', 'post', 'overDeliveryTolerance', null, { steelPct: 2, otherPct: 0 }], ['R-MM-05', 'post', 'approvedSupplier'], ['R-MM-14', 'weigh', 'weighbridgeTolerance', null, { tolerancePct: 0.5 }]],
  lot: [['R-QM-02', 'decide', 'defectsWithinAc'], ['R-QM-03', 'decide', 'millTcVerified']],
  prd: [['R-PP-07', 'confirm', 'firstOffApproved'], ['R-PP-08', 'confirm', 'scrapReason'], ['R-PP-08', 'confirm', 'scrapRatio', null, { maxPct: 2 }], ['R-PP-11', 'confirm', 'dieNotLocked'], ['R-MM-19', 'confirm', 'componentsAvailable']],
  die: [['R-PP-11', 'stroke', 'diePmDue', null, { warnPct: 90, lockPct: 100 }]],
  apinv: [['R-FI-04', 'pay', 'vendorNotBlocked'], ['R-FI-08', 'pay', 'invoiceNotBlocked'], ['R-FI-01', 'pay', 'panGstinValidated'], ['R-FI-12', 'propose', 'paymentPriority', null, { msmeWindowDays: 7, dueWindowDays: 7 }]],
  payrun: [['R-FI-13', 'approve', 'makerChecker'], ['R-FI-14', 'approve', 'approverByAmount', null, { cfoAbove: 5000000 }]],
  ppap: [['R-QM-05', 'submit', 'allElementsDone', null, { elements: 18 }]],
  '8d': [['R-QM-09', 'next', 'stepFilled'], ['R-QM-10', 'flag', 'closureTarget', null, { days: 21 }]],
  jwc: [['R-FI-27', 'flag', 'within365Days', null, { days: 365, warnDays: 300, gstRate: 0.18 }], ['R-MM-11', 'receive', 'processLossAllowance', null, { allowancePct: 1 }]],
  proj: [['R-PS-01', 'commit', 'withinBudget', null, { warnPct: 90 }]],
  rfqin: [['R-CR-01', 'advance', 'feasibilitySigned'], ['R-CR-03', 'lose', 'lossReasonGiven']],
  vend: [['R-FI-01', 'save', 'gstinContainsPan', 'gstin'], ['R-FI-02', 'save', 'udyamForMsme', 'udyamNo']],
  downtime: [['R-PP-13', 'save', 'reasonForStoppage', 'category', { minutes: 5 }]],
  pricechg: [['R-SD-12', 'supplementary', 'pcrApproved']],
  fs: [['R-FI-22', 'closePeriod', 'closeTasksDone'], ['R-FI-11', 'closePeriod', 'noMsmeOverdue']],
}
// formulas the workbenches compute (target ← expression), evaluated in order
const FORMULAS = {
  plnord: [['R-PP-03', 'netRequirement', { op: 'sub', args: [{ op: 'add', args: ['gross', 'safetyStock'] }, 'stock', 'openOrders'] }, 'Net = gross + safety stock − stock − open orders']],
  pricechg: [['R-SD-16', 'grossWeight', { op: 'mul', args: ['netWeight', 1.12] }, 'Gross weight = net weight × 1.12 (scrap)'], ['R-SD-16', 'priceDelta', { op: 'mul', args: [{ op: 'sub', args: ['newIndex', 'baseIndex'] }, 'grossWeight'] }, 'Price change per piece = (new index − base index) × gross weight']],
  quotecost: [['R-CO-03', 'rmNet', { op: 'sub', args: [{ op: 'mul', args: ['gw', 'rm'] }, { op: 'mul', args: [{ op: 'sub', args: ['gw', 'nw'] }, 'sr'] }] }, 'RM net of scrap = gross wt × RM rate − scrap wt × scrap rate'],
    ['R-CO-03', 'overheadAmt', { op: 'div', args: [{ op: 'mul', args: [{ op: 'add', args: ['rmNet', 'conv'] }, 'oh'] }, 100] }, 'Overheads = (RM + conversion) × overhead %'],
    ['R-CO-03', 'profitAmt', { op: 'div', args: [{ op: 'mul', args: [{ op: 'add', args: ['rmNet', 'conv', 'overheadAmt'] }, 'pr'] }, 100] }, 'Profit = (RM + conversion + overheads) × profit %'],
    ['R-CO-03', 'toolAmort', { op: 'div', args: ['tool', { op: 'mul', args: ['vol', 'yrs'] }] }, 'Tool amortisation = tool cost ÷ (volume × years)'],
    ['R-CO-03', 'piecePrice', { op: 'add', args: ['rmNet', 'conv', 'overheadAmt', 'profitAmt', 'pk', 'fr', 'toolAmort'] }, 'Piece price = sum of all elements']],
  sa: [['R-SD-06', 'openQty', { op: 'sub', args: ['cumScheduled', 'cumDispatched'] }, 'Open qty = cum. scheduled − cum. dispatched']],
}
const q = v => JSON.stringify(v)
// optional fields written at runtime by the workbenches
const EXTRA = { dlv: ['invoiceNo?: string', 'irn?: string', 'ewbNo?: string', 'creditReleased?: boolean', 'dispatchedToday?: boolean'], grn: ['challanNo?: string'], pricechg: ['saNo?: string', 'suppInvoice?: string'], ppap: ['elements?: boolean[]'], '8d': ['notes?: Record<string, string>'], notif: ['orderNo?: string'] }
const reg = [], audit = {}
for (const key of S.ORDER) {
  const t = S.TABLES[key]; const rows = S.DB[key] || []; const fields = t.fields
  const seen = new Set()
  const F = fields.map(f => { let name = camel(f.k); if (seen.has(name)) name += f.t === 'money' ? 'Amount' : 'Round'; seen.add(name); return { ...f, name } })
  const DUPFIX = { cpp: (r, i) => ({ material: S.DB.mat.filter(m => m.type === 'FG')[i % 12].material, materialAmount: r.material }), tooltrial: (r, i) => ({ trial: 'TT-' + (201 + i), trialRound: r.trial }) }
  const data = rows.map((r, i) => ({ ...Object.fromEntries(F.map(f => [f.name, r[f.k] ?? null])), ...(DUPFIX[key] ? DUPFIX[key](r, i) : {}) }))
  const idF = F[0]; const st = F.find(f => f.t === 'st')
  // TS types
  const tsType = f => { const vals = data.map(r => r[f.name]); const hasNull = vals.some(v => v === null || v === undefined); const nonNull = vals.filter(v => v !== null && v !== undefined); const allNum = nonNull.length ? nonNull.every(v => typeof v === 'number') : ['money', 'qty', 'num', 'pct'].includes(f.t); return (allNum ? 'number' : 'string') + (hasNull ? ' | null' : '') }
  const TN = typeName(t)
  // spec
  const spec = {}
  for (const f of F) { if (f.aud) continue; const vals = data.map(r => r[f.name]).filter(v => v !== null && v !== undefined && v !== ''); const neg = vals.some(v => typeof v === 'number' && v < 0)
    const s = { label: f.l }; if (f.req) s.required = true
    if (f.t === 'gstin') s.type = 'gstin'; else if (f.t === 'pan') s.type = 'pan'; else if (f.t === 'email') s.type = 'email'; else if (f.t === 'phone') s.type = 'phone'; else if (f.t === 'date') s.type = 'date'
    else if (f.t === 'money') { if (neg || vals.some(v => typeof v === 'number' && Math.round(v * 100) !== v * 100)) { s.type = 'number' } else s.type = 'money'; if (!neg) s.min = 0 }
    else if (['qty', 'num'].includes(f.t)) { s.type = 'number'; if (!neg) s.min = 0 } else if (f.t === 'pct') { s.type = 'number'; if (!neg) { s.min = 0; s.max = 100 } }
    else if ((f.t === 'pick' || f.t === 'st') && f.a) { const opts = [...new Set([...f.a.split(','), ...vals.map(String)])]; s.enum = opts } else if (f.t === 'bool') s.enum = ['Yes', 'No']
    spec[f.name] = s }
  // rules
  const R = []; const origins = originsOf(key); const org = origins[0] || ''
  const add = (o) => R.push({ origin: org, ...o })
  const biz = S.RULES.filter(r => entityOfL5(r.o) === key)
  const acts = (ACTION_RULES[key] || [])
  for (const r of biz) { const a = acts.filter(x => x[0] === r.id); if (a.length) a.forEach(x => add({ id: r.id, cls: r.c, kind: 'guard', title: r.t, logic: r.logic, origin: r.o, on: x[1], check: x[2], ...(x[3] ? { field: x[3] } : {}), ...(x[4] ? { params: x[4] } : {}) })); else add({ id: r.id, cls: r.c, kind: 'policy', title: r.t, logic: r.logic, origin: r.o }) }
  for (const x of acts) if (!biz.some(r => r.id === x[0])) { const r = S.RULES.find(y => y.id === x[0]); add({ id: x[0], cls: r ? r.c : 'field validation', kind: 'guard', title: r ? r.t : x[2], logic: r ? r.logic : '', origin: r ? r.o : org, on: x[1], check: x[2], ...(x[3] ? { field: x[3] } : {}), ...(x[4] ? { params: x[4] } : {}) }) }
  for (const [id, target, expr, logic] of FORMULAS[key] || []) { const r = S.RULES.find(y => y.id === id); add({ id, cls: 'computed / derived', kind: 'formula', target, expr, title: r ? r.t : target, logic, origin: r ? r.o : org }) }
  const K = key.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (idF.t === 'id') { const [p, b] = idF.a.split(':'); add({ id: `${K}-NUM`, cls: 'numbering', kind: 'numbering', title: `Auto number ${idF.l}`, logic: `Next number = highest ${p}… + 1, gap-free`, field: idF.name, prefix: p, start: +b || 1000 }) }
  else if (isMaster(t)) add({ id: `${K}-KEY`, cls: 'numbering', kind: 'unique', title: `${idF.l} is the key`, logic: 'Entered by user, must be unique', fields: [idF.name] })
  if (Object.values(spec).some(s => s.required || s.type || s.enum)) add({ id: `${K}-SPEC`, cls: 'field validation', kind: 'spec', title: 'Field formats and mandatory fields', logic: 'Every field checked against the entity spec (lib/validation.ts) on save' })
  const vf = F.find(f => /validFrom|fromDate|start/.test(f.name) && f.t === 'date'), vt = F.find(f => /validTo|toDate|End|end$|finish/.test(f.name) && f.t === 'date')
  if (vf && vt) add({ id: `${K}-DATES`, cls: 'field validation', kind: 'guard', on: 'save', check: 'dateOrder', field: vf.name, other: vt.name, title: `${vt.l} not before ${vf.l}`, logic: `${vt.l} ≥ ${vf.l}` })
  if (st) add({ id: `${K}-FLOW`, cls: 'status flow', kind: 'flow', field: st.name, states: spec[st.name].enum, title: 'Status flow', logic: spec[st.name].enum.join(' → ') })
  const fin = st && /Approved|Released|Posted|Accepted|Settled/.test(st.a); const appr = F.find(f => /approval|release|maker|checker|usageDecision|psw/i.test(f.name))
  if (appr || fin) add({ id: `${K}-MC`, cls: 'completeness / maker-checker', kind: 'guard', on: 'approve', check: 'makerChecker', title: 'Creator cannot approve', logic: 'The user who created the record cannot set it to an approved / posted state' })
  else if (Object.values(spec).some(s => s.required)) add({ id: `${K}-REQ`, cls: 'completeness / maker-checker', kind: 'spec', title: 'Complete before save', logic: 'All mandatory fields filled before save' })
  const c = COMPUTE[key]; if (c && F.some(f => f.name === c[0])) add({ id: `${K}-CALC`, cls: 'computed / derived', kind: 'compute', target: c[0], expr: exprOf(c), title: `${F.find(f => f.name === c[0]).l} calculated`, logic: 'Recalculated on every save' })
  if (st && !isMaster(t)) add({ id: `${K}-AGE`, cls: 'computed / derived', kind: 'compute', target: 'daysInStatus', expr: { op: 'daysSince', args: ['changedOn'] }, title: 'Days in current status', logic: 'Today − changed on' })
  const refs = F.filter(f => f.t === 'ref')
  if (refs.length && st) add({ id: `${K}-XREF`, cls: 'cross-entity effects', kind: 'effect', check: 'logOnRefs', title: 'Activity logged on linked records', logic: 'Save or status change is written to the change log of ' + [...new Set(refs.map(f => S.TABLES[f.a]?.title))].join(', ') })
  if (S.HERO_OF[key]) add({ id: `${K}-WB`, cls: 'cross-entity effects', kind: 'effect', check: 'workbench', title: 'Workbench updates linked records', logic: 'Actions on the workbench screen post stock, documents and status on related entities' })
  const inbound = S.ORDER.filter(k2 => S.TABLES[k2].fields.some(f => f.t === 'ref' && f.a === key))
  if (inbound.length) add({ id: `${K}-DEL`, cls: 'referential integrity', kind: 'guard', on: 'delete', check: 'notReferenced', title: 'Cannot delete while referenced', logic: 'Blocked while used by ' + inbound.map(k2 => S.TABLES[k2].title).slice(0, 6).join(', ') + (inbound.length > 6 ? '…' : '') })
  const mf = F.some(f => f.t === 'money')
  if (LEDGER.has(key) || (t.m === 'FI' && !isMaster(t)) || (mf && st && !isMaster(t))) add({ id: `${K}-POST`, cls: 'ledger / settlement', kind: 'effect', check: 'postAccounting', on: 'status', title: 'Posting creates accounting document', logic: 'Status Posted / Closed / Approved / Paid creates an accounting document' })
  const dts = F.filter(f => f.t === 'date' && /due|valid|expiry|next|target|sop|By|ewb/i.test(f.name))
  dts.forEach(f => add({ id: `${K}-DUE-${f.name}`, cls: 'time-based jobs', kind: 'flag', check: 'overdue', field: f.name, title: `${f.l} passed`, logic: `Open record with ${f.l} before today is flagged (nightly job)` }))
  if (st && !isMaster(t)) add({ id: `${K}-AGEING`, cls: 'time-based jobs', kind: 'flag', check: 'openTooLong', field: st.name, value: 30, title: 'Open more than 30 days', logic: 'Open / pending records older than 30 days are flagged' })
  add({ id: `${K}-RBAC`, cls: 'access', kind: 'access', title: 'Role-based access', logic: 'Rights from BPML “Who does it”: ' + (Object.keys(S.RBAC[key] || {}).join(', ') || 'Superadmin only') })
  add({ id: `${K}-AUDIT`, cls: 'audit / versioning', kind: 'effect', check: 'auditTrail', title: 'Change log', logic: 'Created by / on and changed on kept; every change logged' })
  refs.forEach(f => add({ id: `${K}-REF-${f.name}`, cls: 'referential integrity', kind: 'guard', on: 'save', check: 'refExists', field: f.name, ref: f.a, title: `${f.l} must exist`, logic: `${f.l} must exist in ${S.TABLES[f.a]?.title}; referenced records cannot be deleted` }))
  if (idF.t === 'id' || isMaster(t)) add({ id: `${K}-UNIQ`, cls: 'idempotency / duplicates', kind: 'unique', fields: [idF.name], title: `Unique ${idF.l}`, logic: 'Duplicate keys are rejected' })
  if (F.some(f => f.name === 'vendorInvoiceNo')) add({ id: 'R-FI-15', cls: 'idempotency / duplicates', kind: 'unique', fields: ['vendor', 'vendorInvoiceNo'], title: 'Duplicate vendor invoice', logic: 'Vendor + vendor invoice no. unique', origin: 'FI02A01-01' })
  const pd = F.find(f => f.t === 'date' && /posting|invoiceDate|valueDate/.test(f.name)); if (pd) add({ id: `${K}-PERIOD`, cls: 'time-based jobs', kind: 'guard', on: 'save', check: 'periodOpen', field: pd.name, title: 'Posting period open', logic: 'No posting into a closed period (R-FI-22)' })
  const cls = new Set(R.map(r => r.cls)); const trans = !isMaster(t) && !!st && spec[st.name].enum.length > 1 && !isReport(t)
  audit[key] = { n: cls.size, trans }
  // fields meta
  const fm = F.map(f => { const o = { name: f.name, label: f.l, kind: f.t === 'txt' ? 'text' : f.t }; if (f.t === 'ref') o.ref = f.a; if (f.aud) o.audit = true; if (spec[f.name]?.enum && (f.t === 'pick' || f.t === 'st' || f.t === 'bool')) o.options = spec[f.name].enum; if (f.t === 'id') o.prefix = f.a.split(':')[0]; return o })
  const fn = fileOf(key); const v = fn
  const src = `// Entity: ${t.title} — ${t.l2}. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ${TN} {
${F.map(f => `  ${f.name}: ${tsType(f)}`).join('\n')}${(EXTRA[key] || []).map(x => '\n  ' + x).join('')}
}

export const ${v}Meta: EntityMeta = ${q({ key, file: fn, type: TN, title: t.title, module: t.m, area: t.l2, idField: idF.name, master: isMaster(t), report: isReport(t), transactional: trans, origins, fields: fm })}

export const ${v}Spec: EntitySpec = ${q(spec)}

export const ${v}Rules: RuleSpec[] = ${q(R)}

export const ${v}Rows: ${TN}[] = [
${data.map(d => '  ' + q(d)).join(',\n')}
]
`
  fs.writeFileSync(OUT + fn + '.ts', src)
  reg.push({ key, fn, TN })
}
const idx = `// Entity registry — every entity file, in BPML order.
import type { EntityDef } from './types'
export type { EntityDef, EntityMeta, RuleSpec, FieldMeta, Row } from './types'
${reg.map(r => `import { ${r.fn}Meta, ${r.fn}Spec, ${r.fn}Rules, ${r.fn}Rows } from './${r.fn}'`).join('\n')}

export const ENTITIES: Record<string, EntityDef> = {
${reg.map(r => `  ${q(r.key)}: { meta: ${r.fn}Meta, spec: ${r.fn}Spec, rules: ${r.fn}Rules, rows: ${r.fn}Rows as unknown as EntityDef['rows'] },`).join('\n')}
}

export const ENTITY_ORDER: string[] = ${q(reg.map(r => r.key))}
`
fs.writeFileSync(OUT + 'index.ts', idx)
// BPML + governance data
const cc = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [camel(k), v]))
fs.writeFileSync(OUT + 'bpml.ts', `// Auto Industry BPML — activities, end-to-end scenarios, RICEFW gaps and KPIs (from the client workbook).
export interface BpmlActivity { m: string; l2: string; l3: string; l4: string; l5: string; what: string; uc: string; who: string; tc: string; fit: string; reuse: string }
export interface BpmlScenarioStep { s: string; n: number; what: string; m: string; act: string; who: string; out: string; story: string }
export interface RicefwGap { id: string; type: string; title: string; m: string; code: string; what: string; reuse: string; lvl: string; phase: string }
export interface BusinessKpi { m: string; k: string; f: string; ex: string; src: string; freq: string; own: string }

export const bpmlActivities: BpmlActivity[] = ${q(S.BPML.acts.map(a => ({ m: a.m, l2: a.l2, l3: a.l3, l4: a.l4, l5: a.l5, what: a.what || '', uc: a.uc || '', who: a.who || '', tc: a.tc || '', fit: a.fit || '', reuse: a.reuse || '' })))}

export const bpmlScenarios: BpmlScenarioStep[] = ${q(S.BPML.sc)}

export const ricefwGaps: RicefwGap[] = ${q(S.BPML.gaps)}

export const businessKpis: BusinessKpi[] = ${q(S.BPML.kpis)}
`)
fs.writeFileSync(OUT + 'traceability.ts', `// BPML L5 activity → screen map, workbench ↔ entity links, roles and RBAC derived from “Who does it”.
export interface RoleInfo { acts: number; mods: string[] }
export const l5ToScreen: Record<string, string> = ${q(S.L5MAP)}
export const workbenchOfEntity: Record<string, string> = ${q(S.HERO_OF)}
export const roles: Record<string, RoleInfo> = ${q(S.ROLES)}
export const rbac: Record<string, Record<string, string[]>> = ${q(S.RBAC)}
export const ruleAudit: Record<string, { n: number; trans: boolean }> = ${q(audit)}
`)
fs.writeFileSync(OUT + 'approval.ts', `// Entity: Approval requests — cross-module workflow inbox.
import type { EntitySpec } from '../lib/validation'
export interface Approval { id: string; m: string; type: string; doc: string; what: string; amt: number; role: string; age: number; rule: string; st: string; by?: string; note?: string; maker?: string; pay?: string[] }
export const approvalSpec: EntitySpec = { note: { label: 'Comment', max: 300 } }
export const approvalRows: Approval[] = ${q(S.APPROVALS.map(a => ({ id: a.id, m: a.m, type: a.type, doc: a.doc, what: a.what, amt: a.amt, role: a.role, age: a.age, rule: a.rule, st: a.st })))}
`)
fs.writeFileSync(OUT + 'demo.ts', `// Demo calendar, people and planning constants used by the sample data.
export interface DemoCalendar { today: string; fiscalYear: string }
export const demoCalendar: DemoCalendar = { today: ${q(S.TODAY)}, fiscalYear: '2026-27' }
export const demoPeople: string[] = ${q(S.PEOPLE)}
export const rawMaterialOf: Record<string, string> = ${q(S.RMOF)}
export const weeklyVolume: Record<string, number> = ${q(S.WEEKLY)}
export const distanceKm: Record<string, number> = { Haryana: 28, Maharashtra: 1410, Gujarat: 960, 'Tamil Nadu': 2240, Rajasthan: 110 }
export const transporters: string[] = ['Sai Road Carriers', 'Own vehicle']
export const jobworkMaterials: string[] = ['RBK-1023', 'SHF-2201', 'HSG-2305']
export const shifts: string[] = ['A', 'B', 'C']
export const millTcStatuses: string[] = ['Verified', 'Pending']
`)
console.log('entities', reg.length, 'pending', Object.entries(audit).filter(([, a]) => a.trans && a.n / 12 < .8).map(([k]) => k))
