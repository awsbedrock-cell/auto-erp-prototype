import { useState } from 'react'
import { S } from '../../strings'
import { prdRows } from '../../data/prd'
import { dieRows, type Die } from '../../data/die'
import { bomRows } from '../../data/bom'
import { resvRows } from '../../data/resv'
import { firstoffRows } from '../../data/firstoff'
import { batchRows } from '../../data/batch'
import { confRows } from '../../data/conf'
import { scraprepRows } from '../../data/scraprep'
import { moRows } from '../../data/mo'
import { scrapReasons } from '../../data/qualityRefs'
import { demoPeople } from '../../data/demo'
import { shifts } from '../../data/demo'
import { allPass, runGuards, type CheckResult } from '../../lib/rules'
import { fill, num, pick, today } from '../../lib/format'
import { addStock, material, movement, stockOf, takeStock } from '../../store/db'
import { addDoc, audit, commit, nextNo, recordRule, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Field, FormGrid, Input, Notice, Progress, RuleBox, Select, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, MTYPE, MVT, NR, SLOC, ST } from '../../data/codes'

const dieTone = (d: Die) => { const r = runGuards('die', 'stroke', d, {}, false)[0]; return r?.ok === false ? 'bad' as const : r?.ok === 'warn' ? 'warn' as const : 'ok' as const }
export function Confirm() {
  useStore()
  const T = S.confirm; const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
  const ords = prdRows.filter(p => ['Released', ST.Created, ST.Confirmed].includes(p.status) && (session.plant === DEMO.AllPlants || p.plant === session.plant))
  const [sel, setSel] = useState<string | null>(null); const o = ords.find(x => x.orderNo === sel) ?? ords.find(x => x.status === ST.Released) ?? ords[0]
  const [shift, setShift] = useState('A'); const [good, setGood] = useState(() => (o ? Math.min(o.orderQty - o.confirmedGood, Math.round(o.orderQty / 20) * 10) : 0)); const [rw, setRw] = useState(0); const [scrap, setScrap] = useState(5); const [reason, setReason] = useState(''); const [hrs, setHrs] = useState(6.5)
  const [res, setRes] = useState<CheckResult[]>([]); const [msg, setMsg] = useState('')
  const die = o ? dieRows.find(d => d.dieNo === o.die) : undefined; const m = o ? material(o.material) : undefined; const bom = o ? bomRows.filter(b => b.parent === o.material) : []
  const pick2 = (no: string) => { setSel(no); const x = prdRows.find(p => p.orderNo === no); if (x) setGood(Math.min(x.orderQty - x.confirmedGood, Math.round(x.orderQty / 20) * 10)); setRes([]); setMsg('') }
  const release = () => { if (!o) return; o.status = ST.Released; audit(T.release, o.orderNo); recordRule('R-PP-06', true, ST.CreatedToReleased, T.release)
    bom.forEach(b => resvRows.unshift({ reservation: nextNo(NR.RS, 77500), productionOrder: o.orderNo, material: b.component, requiredQty: Math.ceil(o.orderQty * b.qtyPer), pickedQty: 0, storageLoc: SLOC.RM01, requiredDate: o.basicStart, status: ST.Open, ...stamp })); commit(); toast(fill(T.released, { o: o.orderNo })) }
  const firstOff = () => { if (!o) return; o.firstOff = ST.Approved; firstoffRows.unshift({ entry: nextNo(NR.Fo, 7100), order: o.orderNo, workCentre: o.workCentre, type: KIND.FirstOff, date: today(), shift: 'A', result: ST.OK, approvedBy: DEMO.QaPrefix + pick(demoPeople), status: ST.Approved, ...stamp }); recordRule('R-PP-07', true, T.foDone, T.firstOff); commit(); toast(T.foDone) }
  const teco = () => { if (!o) return; if (!o.confirmedGood) { toast(T.tecoNone, 'bad'); return } o.status = ST.TechnicallyComplete; audit(T.teco, o.orderNo); commit(); toast(fill(T.tecoDone, { o: o.orderNo })) }
  const post = () => { if (!o || !m) return; if (good + rw + scrap <= 0) { toast(T.enterQty, 'bad'); return }
    const r = runGuards('prd', 'confirm', o, { scrap, reason, qty: good + scrap, good }); setRes(r); if (!allPass(r)) { commit(); return }
    const list: string[] = []; bom.forEach(b => { const n = Math.ceil((good + scrap) * b.qtyPer * (1 + b.componentScrap / 100)); takeStock(b.component, n); movement(MVT.C261GIToOrder, b.component, n, SLOC.RM01, '—', o.orderNo); list.push(`${b.component} −${num(n)}`) })
    const bt = nextNo('B', 2614000); addStock(o.material, good, m.type === MTYPE.FG ? (m.plant === DEMO.P100 ? SLOC.FG01 : SLOC.FG02) : SLOC.WP01, bt); movement(MVT.C101GRFromOrder, o.material, good, '—', SLOC.FG01, o.orderNo)
    batchRows.unshift({ batch: bt, material: o.material, plant: o.plant, heatNo: DEMO.FromComponents, coilNo: '—', mill: '—', millTc: ST.Verified, manufacturedOn: today(), shelfLifeExp: '', status: 'Unrestricted', ...stamp })
    o.confirmedGood += good; o.rework += rw; o.scrap += scrap; o.status = o.confirmedGood >= o.orderQty ? ST.Confirmed : ST.Released
    let dmsg = ''; if (die) { die.strokesSincePm += good + scrap; die.totalStrokes += good + scrap; const p = die.strokesSincePm / die.pmIntervalStrokes; dmsg = fill(T.dieTail, { d: die.dieNo, p: Math.round(p * 100) }); const dr = runGuards('die', 'stroke', die)[0]
      if (dr?.ok === false) { die.status = ST.InMaintenance; moRows.unshift({ order: nextNo(NR.MO, 400900), type: KIND.PM03DieMaintenance, equipment: '', notification: '', plannedCost: 18000, actualCost: 0, sparesIssued: 0, technician: DEMO.ToolRoom, start: today(), status: ST.Released, ...stamp }); recordRule('R-PM-05', false, T.diePm, T.diePm) } }
    confRows.unshift({ confirmation: nextNo(NR.CNF, 900900), order: o.orderNo, op: 10, workCentre: o.workCentre, shift, goodQty: good, rework: rw, scrap, scrapReason: reason || '—', machineHrs: hrs, labourHrs: hrs, strokes: good + scrap, operator: pick(demoPeople), status: ST.Posted, ...stamp })
    if (scrap) scraprepRows.unshift({ date: today(), workCentre: o.workCentre, material: o.material, scrapQty: scrap, reasonCode: reason, cost: Math.round(scrap * m.standardPrice), shift, status: ST.Posted, ...stamp })
    recordRule('R-PP-09', true, bt, T.post); recordRule('R-PP-10', true, `+${good + scrap}`, T.post); addDoc(S.docType.confirmation, o.orderNo, bt, `${num(good)}`, 'PP')
    setMsg(fill(T.posted, { q: num(good), b: bt, list: list.join(', '), die: dmsg })); commit(); toast(fill(T.toast, { q: num(good), b: bt, die: dmsg })) }
  return (
    <>
      <WorkbenchHeader wb="confirm" />
      <Split>
        <Card title={T.orders}><Table maxHeight="520px" rows={ords} onRow={x => pick2(x.orderNo)} selected={x => x === o} columns={[
          { key: 'o', label: T.order, render: x => x.orderNo }, { key: 'm', label: T.material, nowrap: true, render: x => x.material }, { key: 'w', label: T.wc, render: x => x.workCentre },
          { key: 'q', label: T.qty, numeric: true, render: x => num(x.orderQty) }, { key: 'g', label: T.good, numeric: true, render: x => num(x.confirmedGood) }, { key: 'f', label: T.firstOff, render: x => <Badge value={x.firstOff} /> }, { key: 's', label: T.status, render: x => <Badge value={x.status} /> }]} /></Card>
        <Card>{!o || !m ? <p className="text-subtle">{T.none}</p> : <>
          <div className="flex items-center gap-2"><h2 className="flex-1">{o.orderNo}</h2><Badge value={o.status} /></div>
          <div className="text-xs text-subtle">{o.material} {m.description} · {o.workCentre} · {o.die}</div>
          {die && <div className="my-2.5"><div className="flex justify-between text-xs"><span>{fill(T.dieBar, { die: die.dieNo })}</span><b>{num(die.strokesSincePm)} / {num(die.pmIntervalStrokes)}</b></div><Progress value={die.strokesSincePm} max={die.pmIntervalStrokes} tone={dieTone(die)} /></div>}
          {o.status === ST.Created ? <Button variant="primary" onClick={release}>{T.release}</Button> : o.firstOff !== ST.Approved ? <><RuleBox r={runGuards('prd', 'confirm', o, { scrap: 0, qty: 0 }, false)[0]} /><Button onClick={firstOff}>{T.recordFo}</Button></> : <>
            <FormGrid>
              <Field label={T.shift}><Select value={shift} onChange={e => setShift(e.target.value)} options={shifts} /></Field>
              <Field label={T.goodQty}><Input type="number" value={good} onChange={e => setGood(Number(e.target.value))} /></Field>
              <Field label={T.rework}><Input type="number" value={rw} onChange={e => setRw(Number(e.target.value))} /></Field>
              <Field label={T.scrap}><Input type="number" value={scrap} onChange={e => setScrap(Number(e.target.value))} /></Field>
              <Field label={T.reason}><Select value={reason} onChange={e => setReason(e.target.value)} options={['', ...scrapReasons]} /></Field>
              <Field label={T.hrs}><Input type="number" step="0.1" value={hrs} onChange={e => setHrs(Number(e.target.value))} /></Field>
            </FormGrid>
            <h3 className="mt-2.5">{T.backflush}</h3>
            <Table rows={bom} columns={[{ key: 'c', label: '', render: b => b.component }, { key: 'q', label: '', render: b => <span className="text-xs">{fill(T.qtyPer, { q: b.qtyPer, u: b.uom, s: b.componentScrap })}</span> }, { key: 's', label: '', numeric: true, render: b => <span className="text-xs">{fill(T.stock, { n: num(stockOf(b.component)) })}</span> }]} />
            <div className="mt-2.5 flex gap-2"><Button variant="primary" onClick={post}>{T.post}</Button><Button onClick={teco}>{T.teco}</Button></div></>}
          {res.filter(r => r.ok !== true).map(r => <RuleBox key={r.id} r={r} />)}
          {msg && <Notice tone="ok">{msg}</Notice>}
        </>}</Card>
      </Split>
    </>
  )
}
