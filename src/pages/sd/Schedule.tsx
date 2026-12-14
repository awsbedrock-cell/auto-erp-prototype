import { useState } from 'react'
import { S } from '../../strings'
import { saRows } from '../../data/sa'
import { schedRows, type ScheduleLine } from '../../data/sched'
import { custRows } from '../../data/cust'
import { ppapRows } from '../../data/ppap'
import { schuplRows } from '../../data/schupl'
import { runGuards } from '../../lib/rules'
import { dd, fill, money, num, ri, rnd, sum, today } from '../../lib/format'
import { audit, commit, nextNo, recordRule, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Grid, Modal, Notice, Progress, Select, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { NR, ST } from '../../data/codes'

export function Schedule() {
  useStore()
  const T = S.schedule; const [saNo, setSa] = useState(saRows[0].saNo)
  const [rel, setRel] = useState<{ rel: string; lines: { l: ScheduleLine; q: number; ch: number }[] } | null>(null)
  const sa = saRows.find(x => x.saNo === saNo)!; const c = custRows.find(x => x.customerNo === sa.customer)!
  const lines = schedRows.filter(s => s.saNo === saNo).sort((a, b) => a.deliveryDate.localeCompare(b.deliveryDate))
  const pp = ppapRows.find(x => x.customer === sa.customer && x.material === sa.material); const diff = sa.cumQtyDispatched - sa.cumQtyReceivedByOem
  const mx = Math.max(...lines.map(l => l.scheduledQty)); const [cn, plant] = c.name.split(' – ')
  const upload = () => { const start = lines.find(l => l.status === ST.Partial)?.deliveryDate ?? today(); setRel({ rel: NR.Rel + ri(2700, 2799), lines: lines.filter(l => l.deliveryDate >= start).map(l => { const ch = rnd() < 0.55 ? 0 : Math.round(l.scheduledQty * (rnd() * 0.5 - 0.2) / 50) * 50; return { l, q: l.scheduledQty + ch, ch } }) }) }
  const isFlag = (x: { l: ScheduleLine; ch: number }) => x.l.type === ST.Firm && Math.abs(x.ch / x.l.scheduledQty * 100) > 20
  const post = () => {
    if (!rel) return; const flags = rel.lines.filter(isFlag).length
    rel.lines.forEach(x => { x.l.scheduledQty = x.q; x.l.balance = x.q - x.l.dispatchedQty }); sa.lastSchedule = `${rel.rel} / ${dd(today())}`
    schuplRows.unshift({ uploadId: nextNo(NR.Upl, 800), customer: sa.customer, source: c.integration, releaseNo: rel.rel, receivedOn: today(), lines: rel.lines.length, linesChanged: rel.lines.filter(x => x.ch).length, qtyIncrease: sum(rel.lines.filter(x => x.ch > 0), x => x.ch), qtyDecrease: -sum(rel.lines.filter(x => x.ch < 0), x => x.ch), errors: 0, status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() })
    audit(T.post, sa.saNo, rel.rel); recordRule('R-SD-07', flags ? 'warn' : true, fill(T.flagged, { n: flags }), T.check)
    commit(); setRel(null); toast(fill(T.posted, { rel: rel.rel, n: rel.lines.filter(x => x.ch).length }) + (flags ? fill(T.alerts, { n: flags }) : ''), flags ? 'warn' : 'ok')
  }
  const priceOk = runGuards('dlv', 'invoice', { refDoc: sa.saNo }, {}, false)[0]
  return (
    <>
      <WorkbenchHeader wb="schedule" actions={<><Select className="!w-auto max-w-[320px]" value={saNo} onChange={e => setSa(e.target.value)} options={saRows.map(s => ({ value: s.saNo, label: `${s.saNo} · ${custRows.find(x => x.customerNo === s.customer)?.name.split(' – ')[0]} · ${s.material}` }))} /><Button variant="primary" onClick={upload}>{T.upload}</Button></>} />
      <Grid cols={6}>
        <StatCard label={T.customer} value={<span className="text-base">{cn}</span>} hint={plant ?? c.city} />
        <StatCard label={T.part} value={sa.material} hint={sa.customerPartNo} />
        <StatCard label={T.price} value={money(sa.price)} hint={fill(T.validTo, { d: dd(sa.validTo) })} />
        <StatCard label={T.cumDisp} value={num(sa.cumQtyDispatched)} hint={T.fy} />
        <StatCard label={T.cumOem} value={num(sa.cumQtyReceivedByOem)} hint={diff ? fill(T.inTransit, { n: num(diff) }) : T.matched} tone={diff ? 'dn' : ''} />
        <StatCard label={T.ppap} value={pp?.pswStatus ?? '—'} hint={pp?.supplyAllowed === ST.No ? T.blocked : T.allowed} tone={pp?.pswStatus === ST.Pending ? 'dn' : ''} />
      </Grid>
      {diff > 0 && <Notice tone="warn">{fill(T.cumWarn, { n: num(diff) })}</Notice>}
      {priceOk && priceOk.ok === false && <Notice tone="bad">{priceOk.msg}</Notice>}
      <Card className="mt-3" title={fill(T.lines, { rel: sa.lastSchedule })}>
        <Table rows={lines} rowTone={l => (l.status === ST.Overdue ? 'bad' : '')} columns={[
          { key: 'w', label: T.week, render: l => l.week }, { key: 'd', label: T.date, render: l => dd(l.deliveryDate) }, { key: 'z', label: T.zone, render: l => <Badge value={l.type} /> },
          { key: 's', label: T.scheduled, numeric: true, render: l => num(l.scheduledQty) }, { key: 'x', label: T.dispatched, numeric: true, render: l => num(l.dispatchedQty) }, { key: 'b', label: T.balance, numeric: true, render: l => num(l.balance) },
          { key: 'p', label: T.progress, render: l => <div className="min-w-[140px] space-y-0.5"><Progress value={l.scheduledQty} max={mx} tone="mute" /><Progress value={l.dispatchedQty} max={mx} tone={l.status === ST.Overdue ? 'bad' : 'ok'} /></div> },
          { key: 'st', label: T.status, render: l => <Badge value={l.status} /> }]} />
        <p className="mt-2 text-xs text-subtle">{T.zonesNote}</p>
      </Card>
      <Card className="mt-3" title={T.adherence}>
        <Table rows={saRows} onRow={s => setSa(s.saNo)} columns={[
          { key: 'a', label: T.sa, render: s => s.saNo }, { key: 'c', label: T.customer, render: s => custRows.find(x => x.customerNo === s.customer)?.name }, { key: 'm', label: T.part, render: s => s.material },
          ...(() => { const p = (s: typeof saRows[number]) => schedRows.filter(x => x.saNo === s.saNo && x.deliveryDate < today()); return [
            { key: 's', label: T.scheduled, numeric: true, render: (s: typeof saRows[number]) => num(sum(p(s), x => x.scheduledQty)) },
            { key: 'd', label: T.dispatched, numeric: true, render: (s: typeof saRows[number]) => num(sum(p(s), x => x.dispatchedQty)) },
            { key: 'r', label: T.adh, numeric: true, render: (s: typeof saRows[number]) => { const a = sum(p(s), x => x.scheduledQty), b = sum(p(s), x => x.dispatchedQty); return <span className={b / a < 0.95 ? 'text-bad' : 'text-ok'}>{(b / a * 100).toFixed(1)}%</span> } },
            { key: 'k', label: T.backlog, numeric: true, render: (s: typeof saRows[number]) => num(sum(p(s), x => x.scheduledQty - x.dispatchedQty)) }] })()]} />
      </Card>
      <Modal open={!!rel} wide onClose={() => setRel(null)} title={rel ? fill(T.releaseTitle, { rel: rel.rel, via: c.integration }) : ''} actions={<><Button onClick={() => setRel(null)}>{T.cancel}</Button><Button variant="primary" onClick={post}>{T.post}</Button></>}>
        <p className="mb-2 text-xs text-subtle">{T.releaseHint}</p>
        {rel && <Table rows={rel.lines} rowTone={x => (isFlag(x) ? 'bad' : x.ch ? 'warn' : '')} columns={[
          { key: 'w', label: T.week, render: x => x.l.week }, { key: 'z', label: T.zone, render: x => x.l.type }, { key: 'c', label: T.current, numeric: true, render: x => num(x.l.scheduledQty) }, { key: 'n', label: T.newQty, numeric: true, render: x => num(x.q) },
          { key: 'd', label: T.change, numeric: true, render: x => `${x.ch > 0 ? '+' : ''}${num(x.ch)} (${(x.ch / x.l.scheduledQty * 100).toFixed(0)}%)` },
          { key: 'k', label: T.check, render: x => <span className="text-xs">{isFlag(x) ? (x.ch > 0 ? T.firmUp : T.firmDown) : x.ch ? T.accepted : '—'}</span> }]} />}
      </Modal>
    </>
  )
}
