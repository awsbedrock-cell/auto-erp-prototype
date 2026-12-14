import { useState } from 'react'
import { S } from '../../strings'
import { dlvRows, type Delivery } from '../../data/dlv'
import { saRows } from '../../data/sa'
import { custRows } from '../../data/cust'
import { schedRows } from '../../data/sched'
import { plantRows as plants } from '../../data/plant'
import { labelRows } from '../../data/label'
import { pdiRows } from '../../data/pdi'
import { invRows } from '../../data/inv'
import { einvRows } from '../../data/einv'
import { arinvRows } from '../../data/arinv'
import { ewbRows } from '../../data/ewb'
import { asnRows } from '../../data/asn'
import { approvalRows } from '../../data/approval'
import { distanceKm, transporters } from '../../data/demo'
import { allPass, ruleParam, runGuards } from '../../lib/rules'
import { api } from '../../lib/api'
import { addDays, dd, fill, money, num, nowTime, pick, ri, rnd, today } from '../../lib/format'
import { material, movement, takeStock } from '../../store/db'
import { addDoc, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Dot, Field, FormGrid, Input, Modal, RuleBox, Select, Split, Steps, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, MTYPE, MVT, NR, ROLE, SLOC, ST } from '../../data/codes'

const GST_FACTOR = ruleParam('dlv', 'creditWithinLimit', 'gstFactor', 1)
const EWB = { ewbThreshold: ruleParam('dlv', 'ewbValidity', 'ewbThreshold'), kmPerDay: ruleParam('dlv', 'ewbValidity', 'kmPerDay', 200) }
const PDI = { lsl: ruleParam('dlv', 'pdiSpec', 'lsl'), usl: ruleParam('dlv', 'pdiSpec', 'usl'), sample: ruleParam('dlv', 'pdiSpec', 'sample') }
const stamp = () => ({ createdBy: session.role, createdOn: today(), changedOn: today() })

function Panel({ d }: { d: Delivery }) {
  const T = S.dispatch
  const c = custRows.find(x => x.customerNo === d.customer)!; const sa = saRows.find(x => x.saNo === d.refDoc)!
  const [veh, setVeh] = useState(pick(['HR55AK4410', DEMO.HR38X9921, DEMO.HR26DQ1182])); const [lr, setLr] = useState('LR' + ri(10000, 99999)); const [km, setKm] = useState(distanceKm[c.state] ?? 300)
  const [pdiOpen, setPdiOpen] = useState(false); const [vals, setVals] = useState<number[]>([]); const [vis, setVis] = useState<string>(ST.OK)
  const checks = d.giPosted === ST.Yes ? [] : runGuards('dlv', 'pgi', d, {}, false)
  const tv = Math.round(d.qty * sa.price * 100) / 100; const g = Math.round(tv * (GST_FACTOR - 1) * 100) / 100
  const intra = c.state === plants.find(p => p.plant === d.plant)?.state
  const steps = [d.picking === ST.Done, d.packingLabels === ST.Done, d.pdi === ST.Pass, d.giPosted === ST.Yes, !!d.irn, !!d.ewbNo || (!!d.invoiceNo && tv + g <= EWB.ewbThreshold), !!d.asn].map((done, i) => ({ label: T.steps[i], done }))
  const cur = steps.findIndex(s => !s.done)
  const labels = () => { d.packingLabels = ST.Done; const n = Math.ceil(d.qty / 100); for (let i = 1; i <= Math.min(n, 3); i++) labelRows.unshift({ label: nextNo(NR.Label, 700500), delivery: d.deliveryNo, customer: d.customer, material: d.material, bin: i, qtyInBin: 100, format: KIND.Maruti2D, printed: today(), scannedAtOem: ST.No, status: ST.Printed, ...stamp() }); addDoc(S.docType.oemLabels, `${n}`, d.deliveryNo, '', 'SD'); commit(); toast(fill(T.labelsDone, { n })) }
  const openPdi = () => { setVals(Array.from({ length: 5 }, () => +(8 + (rnd() - 0.5) * 0.08).toFixed(3))); setVis(ST.OK); setPdiOpen(true) }
  const savePdi = () => { const bad = vals.filter(x => x < PDI.lsl || x > PDI.usl).length + (vis === ST.NG ? 1 : 0); d.pdi = bad ? ST.Fail : ST.Pass; const p = pdiRows.find(x => x.delivery === d.deliveryNo)
    if (p) { p.result = d.pdi; p.status = d.pdi; p.sample = 13 } else pdiRows.unshift({ pdiNo: nextNo(NR.Pdi, 44500), delivery: d.deliveryNo, material: d.material, batch: d.batch, sample: PDI.sample, result: d.pdi, inspector: session.role, date: today(), status: d.pdi, ...stamp() })
    setPdiOpen(false); commit(); toast(bad ? fill(T.pdiFail, { n: bad }) : T.pdiPass, bad ? 'bad' : 'ok') }
  const credit = () => { if (approvalRows.some(a => a.doc === d.deliveryNo && a.st === ST.Pending)) { toast(T.creditWaiting, 'warn'); return }
    approvalRows.unshift({ id: NR.WF + (70100 + approvalRows.length), m: 'SD', type: KIND.CreditBlockRelease, doc: d.deliveryNo, what: fill(T.creditWhat, { cust: c.name }), amt: Math.round(d.qty * sa.price * GST_FACTOR), role: ROLE.CFO, age: 0, rule: 'R-SD-05', st: ST.Pending }); commit(); toast(T.creditSent, 'warn') }
  const pgi = () => { const res = runGuards('dlv', 'pgi', d); if (!allPass(res)) { commit(); return }
    const got = takeStock(d.material, d.qty, MTYPE.FG); movement(MVT.C601GIDelivery, d.material, got, SLOC.FG01, c.name, d.deliveryNo); d.giPosted = ST.Yes; sa.cumQtyDispatched += d.qty
    const ln = schedRows.find(s => s.saNo === sa.saNo && (s.status === ST.Partial || s.status === ST.Overdue)); if (ln) { ln.dispatchedQty += d.qty; ln.balance = ln.scheduledQty - ln.dispatchedQty; if (ln.balance <= 0) ln.status = ST.Delivered }
    c.creditExposure += Math.round(d.qty * sa.price * GST_FACTOR); addDoc(S.docType.goodsIssue, '601', d.deliveryNo, `${num(d.qty)} × ${d.material}`, 'SD'); commit(); toast(fill(T.pgiDone, { q: num(d.qty), cum: num(sa.cumQtyDispatched) })) }
  const invoice = () => { const res = runGuards('dlv', 'invoice', d); if (!allPass(res)) { commit(); toast(res[0].msg, 'bad'); return }
    const ino = nextNo(NR.INV, 2601000); const r = api.generateIrn(ino); d.invoiceNo = ino; d.irn = r.irn
    invRows.unshift({ invoiceNo: ino, type: KIND.TaxInvoice, customer: d.customer, delivery: d.deliveryNo, material: d.material, qty: d.qty, taxableValue: tv, gst: g, total: tv + g, invoiceDate: today(), irn: r.irn, ackNo: r.ackNo, eWayBill: '', ewbValidTo: '', accountingDoc: '90' + ri(10000000, 99999999), status: ST.Posted, ...stamp() })
    einvRows.unshift({ invoice: ino, irn: r.irn, ackNo: r.ackNo, ackDate: today(), signedQr: ST.Yes, within30DayWindow: ST.Yes, cancelAllowedTill: addDays(today(), 1), status: ST.Generated, ...stamp() })
    arinvRows.unshift({ docNo: '90' + ri(100900, 100999), customer: d.customer, invoice: ino, invoiceDate: today(), amount: tv + g, received: 0, deduction: 0, balance: tv + g, dueDate: addDays(today(), 45), daysOverdue: 0, bucket: ST.NotDue, status: ST.Open, ...stamp() })
    addDoc(KIND.TaxInvoice, ino, d.deliveryNo, money(tv + g), 'SD'); commit(); toast(fill(T.invDone, { inv: ino, ms: r.ms })) }
  const gateOut = () => { const v = veh.trim().toUpperCase().replace(/\s/g, ''); const res = runGuards('dlv', 'gateOut', d, { vehicle: v, lr: lr.trim(), km, value: tv + g }); if (!allPass(res)) { commit(); toast(res.find(x => x.ok === false)!.msg, 'bad'); return }
    const inv = invRows.find(i => i.invoiceNo === d.invoiceNo)!
    if (inv.total > EWB.ewbThreshold) { const days = Math.max(1, Math.ceil(km / EWB.kmPerDay)); d.ewbNo = api.generateEwb(inv.invoiceNo); inv.eWayBill = d.ewbNo; inv.ewbValidTo = addDays(today(), days)
      ewbRows.unshift({ ewbNo: d.ewbNo, invoice: inv.invoiceNo, fromPincode: '122051', toPincode: '', distanceKm: km, vehicle: v, mode: 'Road', generatedOn: today(), validTo: inv.ewbValidTo, partBUpdated: ST.Yes, status: ST.Active, ...stamp() }) }
    d.vehicleNo = v; d.lrNo = lr; d.gateOutTime = nowTime(); d.asn = nextNo(NR.ASN, 300900); d.status = ST.Delivered; d.dispatchedToday = true; const edi = c.integration === KIND.EDIVDA4905
    asnRows.unshift({ asnNo: d.asn, delivery: d.deliveryNo, customer: d.customer, sentVia: edi ? KIND.EDIDESADV : KIND.OEMPortal, sentAt: today(), vehicle: v, bins: Math.ceil(d.qty / 100), oemAcknowledgement: api.sendAsn(d.deliveryNo, edi), error: '—', status: ST.Accepted, ...stamp() })
    addDoc(S.docType.asn, d.asn, d.deliveryNo, v, 'SD'); commit(); toast(fill(T.gateDone, { t: d.gateOutTime, ewb: d.ewbNo ? fill(T.ewbPart, { no: d.ewbNo }) : '', asn: d.asn })) }
  const cogs = d.qty * (material(d.material)?.standardPrice ?? 0)
  return (
    <Card>
      <div className="flex items-center gap-2"><h2 className="flex-1">{d.deliveryNo}</h2><Badge value={d.status} /></div>
      <div className="text-xs text-subtle">{c.name} · {d.material} {material(d.material)?.description} · {fill(T.pcs, { n: num(d.qty) })} · {sa.saNo} @ {money(sa.price)}</div>
      <Steps steps={steps} current={cur} />
      {checks.map(r => <RuleBox key={r.id} r={r} />)}
      <div className="mt-2 flex flex-wrap gap-2">
        {d.packingLabels !== ST.Done && <Button onClick={labels}>{fill(T.printLabels, { n: Math.ceil(d.qty / 100) })}</Button>}
        {d.pdi !== ST.Pass && <Button onClick={openPdi}>{T.recordPdi}</Button>}
        {checks.find(x => x.id === 'R-FI-05')?.ok === false && <Button onClick={credit}>{T.creditRelease}</Button>}
        {d.giPosted !== ST.Yes && <Button variant="primary" disabled={!allPass(checks)} onClick={pgi}>{T.pgi}</Button>}
        {d.giPosted === ST.Yes && !d.irn && <Button variant="primary" onClick={invoice}>{T.irnBtn}</Button>}
      </div>
      {d.irn && !d.asn && <><div className="mt-2.5"><FormGrid>
        <Field label={T.vehicleNo}><Input value={veh} onChange={e => setVeh(e.target.value)} /></Field>
        <Field label={T.transporter}><Select options={transporters} /></Field>
        <Field label={T.lr}><Input value={lr} onChange={e => setLr(e.target.value)} /></Field>
        <Field label={T.km}><Input type="number" value={km} onChange={e => setKm(Number(e.target.value))} /></Field>
      </FormGrid></div><Button variant="primary" className="mt-2" onClick={gateOut}>{tv + g > EWB.ewbThreshold ? T.goEwb : T.goOnly}</Button></>}
      {d.giPosted === ST.Yes && <><h3 className="mt-3">{T.posting}</h3><Table rows={[
        [T.mvt601, T.fgToCust, fill(T.pcs, { n: num(d.qty) })], [T.cogs, T.fgInv, money(cogs)],
        ...(d.invoiceNo ? [[`Dr ${c.name.split(' – ')[0]}`, T.sales, money(tv)], ['', intra ? T.cgstSgst : T.igstOut, intra ? `${money(g / 2)} + ${money(g / 2)}` : money(g)], [fill(T.invLine, { inv: d.invoiceNo, irn: d.irn ?? '' }), '', money(tv + g)]] : [])]}
        columns={[0, 1, 2].map(i => ({ key: String(i), label: '', numeric: i === 2, render: (r: string[]) => <span className="text-xs">{r[i]}</span> }))} /></>}
      <Modal open={pdiOpen} onClose={() => setPdiOpen(false)} title={fill(T.pdiTitle, { dlv: d.deliveryNo, mat: d.material })} actions={<><Button onClick={() => setPdiOpen(false)}>{T.close}</Button><Button variant="primary" onClick={savePdi}>{T.saveResult}</Button></>}>
        <p className="mb-2 text-xs text-subtle">{fill(T.pdiHint, { lot: num(d.qty), n: PDI.sample })}</p>
        <FormGrid>{vals.map((v, i) => <Field key={i} label={fill(T.sample, { n: i + 1 })}><Input type="number" step="0.001" value={v} onChange={e => setVals(a => a.map((x, j) => (j === i ? Number(e.target.value) : x)))} /></Field>)}
          <Field label={T.visual}><Select value={vis} onChange={e => setVis(e.target.value)} options={[T.ok, T.ng]} /></Field></FormGrid>
      </Modal>
    </Card>
  )
}
export function Dispatch() {
  useStore()
  const T = S.dispatch
  const open = dlvRows.filter(d => d.status === ST.Open && (session.plant === DEMO.AllPlants || d.plant === session.plant))
  const done = dlvRows.filter(d => d.dispatchedToday)
  const [sel, setSel] = useState<string | null>(null); const [mk, setMk] = useState(false)
  const d = dlvRows.find(x => x.deliveryNo === sel && x.status === ST.Open) ?? open[0]
  const create = (saNo: string, q: number) => { const sa = saRows.find(a => a.saNo === saNo)!; const no = nextNo(NR.DLV, 800900)
    dlvRows.unshift({ deliveryNo: no, refDoc: saNo, customer: sa.customer, material: sa.material, qty: q, batch: 'B' + ri(2612100, 2612199), plant: sa.plant, picking: ST.Done, packingLabels: ST.Open, pdi: ST.Pending, giPosted: ST.No, vehicleNo: '', lrNo: '', asn: '', gateOutTime: '', status: 'Open', ...stamp() })
    addDoc(S.docType.delivery, no, saNo, `${num(q)} × ${sa.material}`, 'SD'); setSel(no); setMk(false); commit(); toast(fill(T.dlvCreated, { no })) }
  const due = schedRows.filter(s => s.status === ST.Partial || s.status === ST.Overdue).slice(0, 14)
  return (
    <>
      <WorkbenchHeader wb="dispatch" actions={<Badge value={fill(T.open, { o: open.length, d: done.length })} tone="info" />} />
      <Split>
        <Card title={T.openDeliveries}>
          <Table rows={open} onRow={x => setSel(x.deliveryNo)} selected={x => x === d} empty={T.none} columns={[
            { key: 'd', label: T.delivery, render: x => <b>{x.deliveryNo}</b> },
            { key: 'c', label: T.customer, render: x => { const [a, b] = (custRows.find(c => c.customerNo === x.customer)?.name ?? '').split(' – '); return <span className="text-xs">{a.replace(' India Ltd', '')}<br /><span className="text-subtle">{b}</span></span> } },
            { key: 'p', label: T.part, nowrap: true, render: x => x.material }, { key: 'q', label: T.qty, numeric: true, render: x => num(x.qty) },
            ...T.checks.map((h, i) => ({ key: h, label: h, render: (x: Delivery) => { const r = runGuards('dlv', 'pgi', x, {}, false)[i]; return r ? <Dot tone={r.ok === true ? 'ok' : 'bad'} title={r.msg} /> : null } }))]} />
          <Button className="mt-2" onClick={() => setMk(true)}>{T.create}</Button>
        </Card>
        {d ? <Panel key={d.deliveryNo} d={d} /> : <Card><p className="text-subtle">{T.select}</p></Card>}
      </Split>
      {done.length > 0 && <Card className="mt-3" title={T.session}><Table rows={done} columns={[
        { key: 'd', label: T.delivery, render: x => x.deliveryNo }, { key: 'i', label: T.invoice, render: x => x.invoiceNo }, { key: 'r', label: T.irn, render: x => <span className="text-xs">{x.irn}</span> },
        { key: 'e', label: T.ewb, render: x => x.ewbNo }, { key: 'v', label: T.vehicle, render: x => x.vehicleNo }, { key: 'a', label: T.asn, render: x => x.asn }]} /></Card>}
      <Modal open={mk} wide onClose={() => setMk(false)} title={T.dueLines} actions={<Button onClick={() => setMk(false)}>{T.close}</Button>}>
        <Table rows={due} columns={[
          { key: 's', label: S.schedule.sa, render: s => s.saNo }, { key: 'c', label: T.customer, render: s => <span className="text-xs">{custRows.find(c => c.customerNo === saRows.find(a => a.saNo === s.saNo)?.customer)?.name}</span> },
          { key: 'p', label: T.part, render: s => saRows.find(a => a.saNo === s.saNo)?.material }, { key: 'w', label: T.week, render: s => `${s.week} · ${dd(s.deliveryDate)}` }, { key: 'q', label: T.openQty, numeric: true, render: s => num(s.balance) },
          { key: 'b', label: '', render: s => <Button size="sm" onClick={() => create(s.saNo, Math.max(100, Math.ceil(s.balance / 100) * 100))}>{T.createBtn}</Button> }]} />
      </Modal>
    </>
  )
}
