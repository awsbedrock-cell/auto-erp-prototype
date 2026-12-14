import { useState } from 'react'
import { S } from '../../strings'
import { prdRows } from '../../data/prd'
import { dieRows } from '../../data/die'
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

export function Confirm() {
  useStore()
  const T = S.confirm; const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
  const ords = prdRows.filter(p => ['Released', 'Created', 'Confirmed'].includes(p.status) && (session.plant === 'ALL' || p.plant === session.plant))
  const [sel, setSel] = useState<string | null>(null); const o = ords.find(x => x.orderNo === sel) ?? ords.find(x => x.status === 'Released') ?? ords[0]
  const [shift, setShift] = useState('A'); const [good, setGood] = useState(() => (o ? Math.min(o.orderQty - o.confirmedGood, Math.round(o.orderQty / 20) * 10) : 0)); const [rw, setRw] = useState(0); const [scrap, setScrap] = useState(5); const [reason, setReason] = useState(''); const [hrs, setHrs] = useState(6.5)
  const [res, setRes] = useState<CheckResult[]>([]); const [msg, setMsg] = useState('')
  const die = o ? dieRows.find(d => d.dieNo === o.die) : undefined; const m = o ? material(o.material) : undefined; const bom = o ? bomRows.filter(b => b.parent === o.material) : []
  const pick2 = (no: string) => { setSel(no); const x = prdRows.find(p => p.orderNo === no); if (x) setGood(Math.min(x.orderQty - x.confirmedGood, Math.round(x.orderQty / 20) * 10)); setRes([]); setMsg('') }
  const release = () => { if (!o) return; o.status = 'Released'; audit(T.release, o.orderNo); recordRule('R-PP-06', true, 'Created → Released', T.release)
    bom.forEach(b => resvRows.unshift({ reservation: nextNo('RS', 77500), productionOrder: o.orderNo, material: b.component, requiredQty: Math.ceil(o.orderQty * b.qtyPer), pickedQty: 0, storageLoc: 'RM01', requiredDate: o.basicStart, status: 'Open', ...stamp })); commit(); toast(fill(T.released, { o: o.orderNo })) }
  const firstOff = () => { if (!o) return; o.firstOff = 'Approved'; firstoffRows.unshift({ entry: nextNo('FO-', 7100), order: o.orderNo, workCentre: o.workCentre, type: 'First-off', date: today(), shift: 'A', result: 'OK', approvedBy: 'QA – ' + pick(demoPeople), status: 'Approved', ...stamp }); recordRule('R-PP-07', true, T.foDone, T.firstOff); commit(); toast(T.foDone) }
  const teco = () => { if (!o) return; if (!o.confirmedGood) { toast(T.tecoNone, 'bad'); return } o.status = 'Technically complete'; audit(T.teco, o.orderNo); commit(); toast(fill(T.tecoDone, { o: o.orderNo })) }
  const post = () => { if (!o || !m) return; if (good + rw + scrap <= 0) { toast(T.enterQty, 'bad'); return }
    const r = runGuards('prd', 'confirm', o, { scrap, reason, qty: good + scrap }); setRes(r); if (!allPass(r)) { commit(); return }
    const list: string[] = []; bom.forEach(b => { const n = Math.ceil((good + scrap) * b.qtyPer * (1 + b.componentScrap / 100)); takeStock(b.component, n); movement('261 GI to order', b.component, n, 'RM01', '—', o.orderNo); list.push(`${b.component} −${num(n)}`) })
    const bt = nextNo('B', 2614000); addStock(o.material, good, m.type === 'FG' ? (m.plant === 'P100' ? 'FG01' : 'FG02') : 'WP01', bt); movement('101 GR from order', o.material, good, '—', 'FG01', o.orderNo)
    batchRows.unshift({ batch: bt, material: o.material, plant: o.plant, heatNo: '(from components)', coilNo: '—', mill: '—', millTc: 'Verified', manufacturedOn: today(), shelfLifeExp: '', status: 'Unrestricted', ...stamp })
    o.confirmedGood += good; o.rework += rw; o.scrap += scrap; o.status = o.confirmedGood >= o.orderQty ? 'Confirmed' : 'Released'
    let dmsg = ''; if (die) { die.strokesSincePm += good + scrap; die.totalStrokes += good + scrap; const p = die.strokesSincePm / die.pmIntervalStrokes; dmsg = fill(T.dieTail, { d: die.dieNo, p: Math.round(p * 100) })
      if (p >= 1) { die.status = 'In maintenance'; moRows.unshift({ order: nextNo('MO', 400900), type: 'PM03 Die maintenance', equipment: '', notification: '', plannedCost: 18000, actualCost: 0, sparesIssued: 0, technician: 'Tool room', start: today(), status: 'Released', ...stamp }); recordRule('R-PM-05', false, T.diePm, T.diePm) } else if (p >= 0.9) recordRule('R-PP-11', 'warn', T.dieWarn, T.dieWarn) }
    confRows.unshift({ confirmation: nextNo('CNF', 900900), order: o.orderNo, op: 10, workCentre: o.workCentre, shift, goodQty: good, rework: rw, scrap, scrapReason: reason || '—', machineHrs: hrs, labourHrs: hrs, strokes: good + scrap, operator: pick(demoPeople), status: 'Posted', ...stamp })
    if (scrap) scraprepRows.unshift({ date: today(), workCentre: o.workCentre, material: o.material, scrapQty: scrap, reasonCode: reason, cost: Math.round(scrap * m.standardPrice), shift, status: 'Posted', ...stamp })
    if (good && scrap > good * 0.02) recordRule('R-PP-08', 'warn', fill(T.scrapHigh, { p: (scrap / good * 100).toFixed(1) }), T.scrap)
    recordRule('R-PP-09', true, bt, T.post); recordRule('R-PP-10', true, `+${good + scrap}`, T.post); addDoc('Confirmation', o.orderNo, bt, `${num(good)}`, 'PP')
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
          {die && <div className="my-2.5"><div className="flex justify-between text-xs"><span>{fill(T.dieBar, { die: die.dieNo })}</span><b>{num(die.strokesSincePm)} / {num(die.pmIntervalStrokes)}</b></div><Progress value={die.strokesSincePm} max={die.pmIntervalStrokes} tone={die.strokesSincePm >= die.pmIntervalStrokes ? 'bad' : die.strokesSincePm / die.pmIntervalStrokes >= 0.9 ? 'warn' : 'ok'} /></div>}
          {o.status === 'Created' ? <Button variant="primary" onClick={release}>{T.release}</Button> : o.firstOff !== 'Approved' ? <><RuleBox r={runGuards('prd', 'confirm', o, { scrap: 0, qty: 0 }, false)[0]} /><Button onClick={firstOff}>{T.recordFo}</Button></> : <>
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
