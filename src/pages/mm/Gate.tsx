import { useState } from 'react'
import { S } from '../../strings'
import { vendRows } from '../../data/vend'
import { poRows } from '../../data/po'
import { gateRows } from '../../data/gate'
import { wbRows } from '../../data/wb'
import { batchRows } from '../../data/batch'
import { grnRows } from '../../data/grn'
import { lotRows } from '../../data/lot'
import { samplingRows } from '../../data/sampling'
import { allPass, runGuards, type CheckResult } from '../../lib/rules'
import { fill, nowTime, num, pick, today } from '../../lib/format'
import { addStock, material, movement } from '../../store/db'
import { addDoc, commit, nextNo, session, toast, useStore } from '../../store/session'
import { demoPeople } from '../../data/demo'
import { millTcStatuses } from '../../data/demo'
import { Badge, Button, Card, Field, FormGrid, Input, LinkButton, ReadOnly, RuleBox, Select, Split, Steps, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, MTYPE, MVT, NR, SLOC, ST } from '../../data/codes'

export function Gate() {
  useStore()
  const T = S.gate; const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
  const [step, setStep] = useState(0); const [ven, setVen] = useState<string>(DEMO.V20001); const [poNo, setPo] = useState(''); const [veh, setVeh] = useState('HR55AK4410'); const [ch, setCh] = useState(''); const [chq, setChq] = useState(8000)
  const [gross, setGross] = useState(23140); const [tare, setTare] = useState(7110); const [heat, setHeat] = useState(''); const [coil, setCoil] = useState(''); const [mtc, setMtc] = useState('Verified'); const [rq, setRq] = useState(0)
  const [ge, setGe] = useState(''); const [out, setOut] = useState({ grn: '', lot: '' }); const [res, setRes] = useState<CheckResult[]>([])
  const pos = poRows.filter(p => p.vendor === ven && p.status === ST.Open && material(p.material)); const po = pos.find(p => p.poNo === poNo) ?? pos[0]; const m = po ? material(po.material) : undefined
  const steel = !!m && m.type === MTYPE.RM && m.baseUom === MTYPE.KG; const net = gross - tare
  const create = () => { if (!ch) { toast(T.challanReq, 'bad'); return }
    const no = nextNo(NR.GE, 920000); gateRows.unshift({ gateEntry: no, direction: KIND.Inward, vehicleNo: veh.toUpperCase(), driver: pick(demoPeople), vendorCustomer: vendRows.find(v => v.vendorNo === ven)?.name ?? '', docRef: ch, weighbridgeGrossKg: 0, tareKg: 0, netKg: 0, inTime: nowTime(), outTime: '', status: 'Open', ...stamp })
    setGe(no); setRes(runGuards('grn', 'post', {}, { gateEntry: no, vendor: ven, challan: ch, production: m?.type === MTYPE.RM }).filter(r => r.id === 'R-MM-13' || r.id === 'R-MM-16' || r.id === 'R-MM-05')); setRq(steel ? net : chq); setStep(steel ? 1 : 2); commit(); toast(fill(T.created, { no })) }
  const weigh = () => { wbRows.unshift({ slip: nextNo(NR.WB, 45000), gateEntry: ge, grossKg: gross, tareKg: tare, netKg: net, challanKg: chq, variance: +((net - chq) / chq * 100).toFixed(2), tolerance: 0.5, status: Math.abs((net - chq) / chq * 100) <= 0.5 ? ST.WithinTolerance : ST.OutOfTolerance, ...stamp })
    setRes(runGuards('grn', 'weigh', {}, { net, challanKg: chq, price: po?.netPrice ?? 0 })); setRq(net); setStep(2); commit() }
  const post = () => { if (!po || !m) return
    const r = runGuards('grn', 'post', {}, { gateEntry: ge, steel, heat, coil, vendor: ven, challan: ch, qty: rq, poQty: po.qty, production: m.type === MTYPE.RM }); setRes(r); if (!allPass(r)) { commit(); return }
    const b = nextNo('B', 2613000); batchRows.unshift({ batch: b, material: m.material, plant: m.plant, heatNo: heat || '—', coilNo: coil || '—', mill: DEMO.JSWVijayanagar, millTc: mtc, manufacturedOn: today(), shelfLifeExp: '', status: 'Quality', ...stamp })
    addStock(m.material, rq, m.type === MTYPE.RM ? SLOC.RM01 : SLOC.BO01, b, true); movement(MVT.C101GR, m.material, rq, DEMO.Vendor, SLOC.QI01, po.poNo)
    const grn = nextNo(NR.GRN, 5000901000); const lot = nextNo(NR.IL, 890500)
    grnRows.unshift({ grnNo: grn, gateEntry: ge, po: po.poNo, vendor: ven, material: m.material, qtyReceived: rq, challanQty: chq, batch: b, stockType: ST.Quality, inspectionLot: lot, postingDate: today(), status: ST.Posted, challanNo: ch, ...stamp })
    const sz = m.baseUom === MTYPE.KG ? 5 : (samplingRows.find(s => rq >= s.lotSizeFrom && rq <= s.lotSizeTo)?.sampleSize ?? 80)
    lotRows.unshift({ lotNo: lot, origin: KIND.C01GR, material: m.material, vendor: ven, batch: b, lotQty: rq, sampleSize: sz, defects: 0, millTc: mtc, usageDecision: ST.Pending, decidedBy: '', status: 'Open', ...stamp })
    po.status = rq >= po.qty ? ST.Closed : ST.Open; po.grStatus = rq >= po.qty ? ST.Delivered : ST.Partial; const g = gateRows.find(x => x.gateEntry === ge); if (g) g.status = ST.Closed
    addDoc(S.docType.grn, grn, po.poNo, `${num(rq)} ${m.baseUom} ${m.material} ${b}`, 'MM'); setOut({ grn, lot }); setStep(3); commit(); toast(fill(T.grnDone, { grn, b, lot })) }
  return (
    <>
      <WorkbenchHeader wb="gate" />
      <Steps steps={T.steps.map((l, i) => ({ label: l, done: i < step }))} current={step} />
      <Split>
        <Card>
          {step === 0 && <><h2 className="mb-2">{T.s1}</h2><FormGrid>
            <Field label={T.vendor}><Select value={ven} onChange={e => { setVen(e.target.value); setPo('') }} options={vendRows.filter(v => /Raw|Bought|Pack|Consum/.test(v.category)).map(v => ({ value: v.vendorNo, label: v.name }))} /></Field>
            <Field label={T.po}><Select value={po?.poNo ?? ''} onChange={e => setPo(e.target.value)} options={pos.length ? pos.map(p => ({ value: p.poNo, label: `${p.poNo} · ${p.material} · ${num(p.qty)}` })) : [{ value: '', label: T.noPo }]} /></Field>
            <Field label={T.vehicle}><Input value={veh} onChange={e => setVeh(e.target.value)} /></Field>
            <Field label={T.challan}><Input value={ch} placeholder={T.placeholderChallan} onChange={e => setCh(e.target.value)} /></Field>
            <Field label={fill(T.challanQty, { uom: m?.baseUom ?? '' })}><Input type="number" value={chq} onChange={e => setChq(Number(e.target.value))} /></Field>
          </FormGrid><Button variant="primary" className="mt-2.5" disabled={!po} onClick={create}>{T.create}</Button></>}
          {step === 1 && <><h2 className="mb-2">{T.s2}</h2><FormGrid>
            <Field label={T.gross}><Input type="number" value={gross} onChange={e => setGross(Number(e.target.value))} /></Field>
            <Field label={T.tare}><Input type="number" value={tare} onChange={e => setTare(Number(e.target.value))} /></Field>
            <Field label={T.net}><ReadOnly>{num(net)}</ReadOnly></Field>
            <Field label={T.variance}><ReadOnly><span className={Math.abs((net - chq) / chq * 100) > 0.5 ? 'text-bad' : 'text-ok'}>{((net - chq) / chq * 100).toFixed(2)}%</span></ReadOnly></Field>
          </FormGrid><Button variant="primary" className="mt-2.5" onClick={weigh}>{T.confirm}</Button></>}
          {step === 2 && po && m && <><h2 className="mb-2">{T.s3}</h2><FormGrid>
            <Field label={T.po}><ReadOnly>{po.poNo}</ReadOnly></Field><Field label={T.material}><ReadOnly>{m.material} {m.description}</ReadOnly></Field>
            <Field label={T.recvQty}><Input type="number" value={rq} onChange={e => setRq(Number(e.target.value))} /></Field>
            <Field label={T.heat + (steel ? T.star : '')}><Input value={heat} placeholder={T.placeholderHeat} onChange={e => setHeat(e.target.value)} /></Field>
            <Field label={T.coil + (steel ? T.star : '')}><Input value={coil} placeholder={T.placeholderCoil} onChange={e => setCoil(e.target.value)} /></Field>
            <Field label={T.mtc}><Select value={mtc} onChange={e => setMtc(e.target.value)} options={millTcStatuses} /></Field>
          </FormGrid><p className="mt-2 text-xs text-subtle">{fill(T.tol, { q: num(po.qty), t: steel ? T.t2 : T.t0 })}</p><Button variant="primary" className="mt-1" onClick={post}>{T.post}</Button></>}
          {step === 3 && <><h2 className="mb-2">{T.s4}</h2><p>{fill(T.done, { grn: out.grn, lot: out.lot })}</p><div className="mt-2 flex gap-2"><LinkButton variant="primary" to="/w/incoming">{T.openInc}</LinkButton><Button onClick={() => { setStep(0); setCh(''); setHeat(''); setCoil(''); setRes([]) }}>{T.newTruck}</Button></div></>}
          {res.map(r => <RuleBox key={r.id} r={r} />)}
        </Card>
        <Card title={T.today}><Table rows={gateRows.slice(0, 10)} columns={[{ key: 'g', label: '', render: g => g.gateEntry }, { key: 'v', label: '', render: g => g.vehicleNo }, { key: 'n', label: '', render: g => <span className="text-xs">{g.vendorCustomer}</span> }, { key: 's', label: '', render: g => <Badge value={g.status} /> }]} /></Card>
      </Split>
    </>
  )
}
