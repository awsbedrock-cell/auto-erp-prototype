import { S } from '../../strings'
import { salesregRows } from '../../data/salesreg'
import { closeRows } from '../../data/close'
import { periodRows } from '../../data/period'
import { runGuards } from '../../lib/rules'
import { fill, money } from '../../lib/format'
import { commit, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Dot, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, ST } from '../../data/codes'

const SHARE = [1, 0.006, -0.58, -0.01, -0.09, -0.018, -0.035, -0.12]
export function Financials() {
  useStore()
  const T = S.fin; const rev = salesregRows.filter(s => s.month === DEMO.Nov26).reduce((a, s) => a + s.net, 0) || 182000000
  const lines = T.lines.map((l, i) => [l, rev * SHARE[i]] as [string, number]); const pbt = lines.reduce((a, l) => a + l[1], 0)
  const nov = periodRows.find(p => p.period === DEMO.Nov26)!
  const close = () => { const g = runGuards('fs', 'closePeriod', {}); const bad = g.find(x => x.ok === false); if (bad) { commit(); toast(bad.msg, 'bad'); return } nov.status = ST.Closed; commit(); toast(T.closed) }
  return (
    <>
      <WorkbenchHeader wb="fin" />
      <Split>
        <Card title={T.title}><p className="mb-2 text-xs text-subtle">{T.sub}</p><Table rows={[...lines, [T.pbt, pbt] as [string, number], [T.margin, pbt / rev * 100] as [string, number]]} columns={[{ key: 'l', label: '', render: (r, i) => (i >= lines.length ? <b>{r[0]}</b> : r[0]) }, { key: 'v', label: '', numeric: true, render: (r, i) => (i === lines.length + 1 ? `${r[1].toFixed(1)}%` : money(r[1])) }]} /></Card>
        <Card title={T.close}>
          {closeRows.map(c => <div key={c.task} className="flex items-center gap-2 border-b border-line py-1"><Dot tone={c.status === ST.Done ? 'ok' : c.status === ST.Overdue ? 'bad' : 'warn'} /><span className="flex-1">{c.task}</span><span className="text-xs text-subtle">{c.dueDay} · {c.owner}</span></div>)}
          <div className="mt-2 text-xs text-subtle">{fill(T.progress, { d: closeRows.filter(c => c.status === ST.Done).length, t: closeRows.length })} <Badge value={nov.status} /></div>
          <Button className="mt-2" onClick={close}>{T.closeBtn}</Button>
        </Card>
      </Split>
    </>
  )
}
