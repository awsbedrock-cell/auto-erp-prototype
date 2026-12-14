import { useState } from 'react'
import { S } from '../../strings'
import { matRows, type Material } from '../../data/mat'
import { schedRows } from '../../data/sched'
import { saRows } from '../../data/sa'
import { stockRows } from '../../data/stock'
import { prdRows } from '../../data/prd'
import { bomRows } from '../../data/bom'
import { routingRows } from '../../data/routing'
import { wcRows } from '../../data/wc'
import { dieRows } from '../../data/die'
import { prRows } from '../../data/pr'
import { vendRows } from '../../data/vend'
import { addDays, fill, num, sum, today } from '../../lib/format'
import { fgStock } from '../../store/db'
import { addDoc, audit, commit, nextNo, recordRule, session, toast, useStore } from '../../store/session'
import { Button, Card, Grid, HBars, Notice, Select, Split, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, MTYPE, NR, ST } from '../../data/codes'
import { formulas } from '../../lib/rules'

interface Plan { m: Material; gross: number; stk: number; open: number; ss: number; net: number; plan: number }
interface Result { out: Plan[]; prs: { m: Material; q: number; v: string; p: number }[]; ex: string[]; cap: Record<string, number> }
export function Mrp() {
  useStore()
  const T = S.mrp; const [hz, setHz] = useState(4); const [res, setRes] = useState<Result | null>(null)
  const run = () => {
    const end = addDays(today(), hz * 7); const weekStart = schedRows.find(s => s.status === ST.Partial)?.deliveryDate ?? today(); const need: Record<string, number> = {}; const ex: string[] = []
    const out = matRows.filter(m => m.type === MTYPE.FG).map(m => {
      const gross = sum(schedRows.filter(s => saRows.find(a => a.saNo === s.saNo)?.material === m.material && s.deliveryDate >= weekStart && s.deliveryDate <= end), s => s.balance)
      const stk = fgStock(m.material) + sum(stockRows.filter(s => s.material === m.material), s => s.quality)
      const open = sum(prdRows.filter(p => p.material === m.material && p.status === ST.Released), p => p.orderQty - p.confirmedGood)
      const net = formulas('plnord', { gross, safetyStock: m.safetyStock, stock: stk, openOrders: open }).netRequirement; const lot = Number((m.lotSize.match(/[\d,]+/)?.[0] ?? '0').replace(/,/g, ''))
      const plan = net > 0 ? (lot ? Math.ceil(net / lot) * lot : net) : 0
      if (plan) { need[m.material] = plan; if (stk < m.safetyStock) ex.push(`${m.material}: ${T.exBelow}`); if (schedRows.some(s => s.status === ST.Overdue && saRows.find(a => a.saNo === s.saNo)?.material === m.material)) ex.push(`${m.material}: ${T.exPast}`) }
      return { m, gross, stk, open, ss: m.safetyStock, net: Math.max(0, net), plan }
    })
    const comp: Record<string, number> = {}
    const explode = (mat: string, q: number) => bomRows.filter(b => b.parent === mat).forEach(b => { const r = q * b.qtyPer * (1 + b.componentScrap / 100); if (bomRows.some(x => x.parent === b.component)) explode(b.component, r); else comp[b.component] = (comp[b.component] ?? 0) + r })
    Object.entries(need).forEach(([k, q]) => explode(k, q))
    const prs: Result['prs'] = []
    Object.entries(comp).forEach(([k, q]) => { const m = matRows.find(x => x.material === k); if (!m) return; const net = q + m.safetyStock - sum(stockRows.filter(s => s.material === k), s => s.unrestricted)
      if (net > 0) { const src: [string, number][] = /^RM-(CR|HR)/.test(k) ? [['V20001', 60], ['V20002', 40]] : k.startsWith(DEMO.BO) ? [['V20003', 100]] : [['V20002', 100]]; src.forEach(([v, p]) => prs.push({ m, q: Math.round(net * p / 100), v, p })) } })
    const cap: Record<string, number> = {}
    Object.entries(need).forEach(([k, q]) => routingRows.filter(r => r.material === k).forEach(r => { cap[r.workCentre] = (cap[r.workCentre] ?? 0) + q * r.cycleTimeSec / 3600 + r.setupMin / 60 }))
    audit(T.run, DEMO.MRP, `${out.filter(o => o.plan).length} / ${prs.length}`); recordRule('R-PP-03', true, T.run, T.fgNet); ex.forEach(e => recordRule('R-PP-04', 'warn', e, T.exceptions)); commit()
    setRes({ out, prs, ex, cap })
  }
  const avail = (w: string) => (wcRows.find(x => x.workCentre === w)?.capacityHrsDay ?? 16) * 6 * hz
  const convert = () => { if (!res) return; const st = { createdBy: session.role, createdOn: today(), changedOn: today() }; let n = 0
    res.out.filter(o => o.plan).forEach(o => { const r = routingRows.find(x => x.material === o.m.material); prdRows.unshift({ orderNo: nextNo(NR.PRD, 1000900), material: o.m.material, plant: o.m.plant, workCentre: r?.workCentre ?? DEMO.PR400, orderQty: o.plan, confirmedGood: 0, rework: 0, scrap: 0, basicStart: addDays(today(), 1), basicFinish: addDays(today(), 3), die: dieRows.find(d => d.material === o.m.material)?.dieNo ?? '—', firstOff: ST.Pending, status: ST.Created, ...st }); n++ })
    res.prs.forEach(p => prRows.unshift({ prNo: nextNo(NR.PR, 10041000), source: DEMO.MRP, material: p.m.material, qty: p.q, requiredDate: addDays(today(), 7), plant: p.m.plant, requisitioner: DEMO.MRP, fixedVendor: p.v, status: ST.Open, ...st }))
    addDoc(S.docType.mrpConversion, `${n}`, `${res.prs.length}`, '', 'PP'); setRes(null); commit(); toast(fill(T.converted, { n, p: res.prs.length })) }
  const maxLoad = res ? Math.max(0, ...Object.entries(res.cap).map(([w, h]) => h / avail(w) * 100)) : 0
  return (
    <>
      <WorkbenchHeader wb="mrp" actions={<><Select className="!w-auto" value={hz} onChange={e => { setHz(Number(e.target.value)); setRes(null) }} options={[2, 4, 6, 8].map(x => ({ value: String(x), label: fill(T.weeks, { n: x }) }))} /><Button variant="primary" onClick={run}>{T.run}</Button></>} />
      {!res ? <Card><p>{T.start}</p></Card> : <>
        <Grid cols={4}>
          <StatCard label={T.planned} value={res.out.filter(o => o.plan).length} hint={T.fgInHouse} /><StatCard label={T.prs} value={res.prs.length} hint={T.rmBop} />
          <StatCard label={T.exceptions} value={res.ex.length} tone={res.ex.length ? 'dn' : ''} /><StatCard label={T.maxLoad} value={maxLoad.toFixed(0) + '%'} tone={maxLoad > 100 ? 'dn' : ''} />
        </Grid>
        {res.ex.map(e => <Notice key={e} tone="warn">{e}</Notice>)}
        <Card className="mt-3" title={T.fgNet}><Table rows={res.out} columns={[
          { key: 'm', label: T.material, render: o => <><b>{o.m.material}</b> <span className="text-xs text-subtle">{o.m.description}</span></> }, { key: 'g', label: T.gross, numeric: true, render: o => num(o.gross) },
          { key: 's', label: T.stock, numeric: true, render: o => num(o.stk) }, { key: 'o', label: T.openOrders, numeric: true, render: o => num(o.open) }, { key: 'f', label: T.safety, numeric: true, render: o => num(o.ss) },
          { key: 'n', label: T.net, numeric: true, render: o => num(o.net) }, { key: 'p', label: T.plan, numeric: true, render: o => <><b>{num(o.plan)}</b> <span className="text-xs text-subtle">{o.m.lotSize}</span></> }]} /></Card>
        <div className="mt-3"><Split>
          <Card title={T.prTitle}><Table rows={res.prs} empty={T.covered} columns={[{ key: 'm', label: T.material, render: p => p.m.material }, { key: 'v', label: T.vendor, render: p => <span className="text-xs">{vendRows.find(v => v.vendorNo === p.v)?.name}</span> }, { key: 'q', label: T.quota, numeric: true, render: p => `${p.p}%` }, { key: 'x', label: T.qty, numeric: true, render: p => `${num(p.q)} ${p.m.baseUom}` }]} /></Card>
          <Card title={fill(T.load, { n: hz })}><HBars max={120} format={v => v + '%'} items={Object.entries(res.cap).map(([w, h]) => { const p = Math.round(h / avail(w) * 100); return { label: fill(T.loadLine, { wc: w, h: num(Math.round(h)), a: num(avail(w)) }), value: p, tone: p > 100 ? 'bad' as const : p > 85 ? 'warn' as const : 'ok' as const } })} /></Card>
        </Split></div>
        <Button variant="primary" className="mt-3" onClick={convert}>{T.convert}</Button>
      </>}
    </>
  )
}
