import { useState } from 'react'
import { S } from '../../strings'
import { dieRows } from '../../data/die'
import { diehistRows } from '../../data/diehist'
import { dd, fill, money, num, ri, today } from '../../lib/format'
import { audit, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Modal, Progress, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, NR, ST } from '../../data/codes'
import { runGuards } from '../../lib/rules'

export function Dies() {
  useStore()
  const T = S.dies; const [hist, setHist] = useState<string | null>(null)
  const pm = (no: string) => { const d = dieRows.find(x => x.dieNo === no)!; diehistRows.unshift({ entry: nextNo(NR.Dh, 500), die: d.dieNo, date: today(), activity: DEMO.Sharpening, strokesAt: d.totalStrokes, cost: ri(6000, 22000), doneBy: DEMO.ToolRoom, status: ST.Done, createdBy: session.role, createdOn: today(), changedOn: today() })
    d.strokesSincePm = 0; d.lastPm = today(); d.status = ST.InUse; audit(T.completePm, d.dieNo); commit(); toast(fill(T.done, { d: d.dieNo })) }
  return (
    <>
      <WorkbenchHeader wb="dies" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{dieRows.map(d => { const g = runGuards('die', 'stroke', d, {}, false)[0]; const p = d.strokesSincePm / d.pmIntervalStrokes, l = d.totalStrokes / d.strokeLife; return (
        <Card key={d.dieNo} title={d.dieNo} right={<Badge value={p >= 1 ? T.locked : d.status} />}>
          <div className="text-xs text-subtle">{d.description} · {d.workCentre} · {d.ownership}</div>
          <div className="mt-2 text-xs">{T.sincePm} <b>{num(d.strokesSincePm)}</b> / {num(d.pmIntervalStrokes)}</div><Progress value={d.strokesSincePm} max={d.pmIntervalStrokes} tone={g?.ok === false ? 'bad' : g?.ok === 'warn' ? 'warn' : 'ok'} />
          <div className="mt-1.5 text-xs">{T.life} <b>{num(d.totalStrokes)}</b> / {num(d.strokeLife)} ({(l * 100).toFixed(0)}%)</div><Progress value={d.totalStrokes} max={d.strokeLife} tone={l > 0.9 ? 'bad' : l > 0.75 ? 'warn' : 'default'} />
          <div className="mt-2 flex items-center gap-2"><span className="flex-1 text-xs text-subtle">{fill(T.lastPm, { d: dd(d.lastPm) })}</span>{(g?.ok !== true || d.status === ST.InMaintenance) && <Button size="sm" variant="primary" onClick={() => pm(d.dieNo)}>{T.completePm}</Button>}<Button size="sm" onClick={() => setHist(d.dieNo)}>{T.history}</Button></div>
        </Card>) })}</div>
      <Modal open={!!hist} onClose={() => setHist(null)} title={fill(T.card, { d: hist ?? '' })} actions={<Button onClick={() => setHist(null)}>{T.close}</Button>}>
        <Table rows={diehistRows.filter(x => x.die === hist)} empty={T.none} columns={[{ key: 'd', label: T.date, render: x => dd(x.date) }, { key: 'a', label: T.activity, render: x => x.activity }, { key: 's', label: T.at, numeric: true, render: x => num(x.strokesAt) }, { key: 'c', label: T.cost, numeric: true, render: x => money(x.cost) }, { key: 'b', label: T.by, render: x => x.doneBy }]} />
      </Modal>
    </>
  )
}
