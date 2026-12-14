import { useState } from 'react'
import { S } from '../../strings'
import { wcRows } from '../../data/wc'
import { oeeRows } from '../../data/oee'
import { downtimeRows, type DowntimeLog } from '../../data/downtime'
import { notifRows } from '../../data/notif'
import { eqRows } from '../../data/eq'
import { downtimeCategories } from '../../data/qualityRefs'
import { runGuards } from '../../lib/rules'
import { ddShort, fill, groupBy, num, sum, today } from '../../lib/format'
import { commit, nextNo, recordRule, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Field, FormGrid, Grid, HBars, Input, LineChart, Modal, Select, Split, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, NR, ST } from '../../data/codes'

export function Oee() {
  useStore()
  const T = S.oee; const [wc, setWc] = useState<string>(DEMO.PR400); const [log, setLog] = useState(false); const [cat, setCat] = useState(''); const [min, setMin] = useState(35); const [rem, setRem] = useState(T.defaultRemark)
  const w = wcRows.find(x => x.workCentre === wc)!; const rows = oeeRows.filter(o => o.workCentre === wc).sort((a, b) => a.date.localeCompare(b.date)); const last = rows[rows.length - 1]
  const par = Object.entries(groupBy(downtimeRows.filter(d => d.workCentre === wc), d => d.category)).map(([label, a]) => ({ label, value: sum(a, d => d.minutes) })).sort((a, b) => b.value - a.value)
  const save = () => { const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
    const rec: DowntimeLog = { entry: nextNo(NR.Dt, 5900), workCentre: wc, date: today(), shift: 'A', category: cat, minutes: min, remarks: rem, status: ST.Open, ...stamp }
    const g = runGuards('downtime', 'save', rec); if (g.some(x => x.ok === false)) { toast(g[0].msg, 'bad'); return }
    downtimeRows.unshift(rec); last.downtimeMin += min; last.availability = +((last.plannedMin - last.downtimeMin) / last.plannedMin * 100).toFixed(1); last.oee = +(last.availability * last.performance * last.quality / 10000).toFixed(1)
    if (cat === ST.Breakdown) { w.status = ST.Breakdown; const eq = eqRows.find(e => /press/i.test(e.description)) ?? eqRows[0]; const no = nextNo(NR.MN, 100900)
      notifRows.unshift({ notification: no, type: KIND.M1Breakdown, equipment: eq.equipment, reportedBy: session.role, reportedAt: today(), problem: rem, breakdown: ST.Yes, downtimeHrs: +(min / 60).toFixed(1), status: ST.Open, ...stamp }); recordRule('R-PM-01', true, no, T.log); toast(fill(T.breakdown, { n: no }), 'warn') }
    setLog(false); commit(); toast(fill(T.logged, { n: last.oee })) }
  return (
    <>
      <WorkbenchHeader wb="oee" actions={<><Select className="!w-auto" value={wc} onChange={e => setWc(e.target.value)} options={wcRows.map(x => x.workCentre)} /><Button onClick={() => { setCat(''); setLog(true) }}>{T.log}</Button></>} />
      <Grid cols={4}>
        <StatCard label={T.today} value={last.oee + '%'} hint={fill(T.target, { n: w.stdOeeTarget })} tone={last.oee < w.stdOeeTarget ? 'dn' : 'up'} />
        <StatCard label={T.availability} value={last.availability + '%'} hint={fill(T.downOf, { d: num(last.downtimeMin), p: num(last.plannedMin) })} />
        <StatCard label={T.performance} value={last.performance + '%'} hint={T.perfHint} /><StatCard label={T.quality} value={last.quality + '%'} hint={T.qualHint} />
      </Grid>
      <div className="mt-3"><Split>
        <Card title={fill(T.trend, { wc: w.description })}><LineChart series={[{ name: T.oeeLine, values: rows.map(r => r.oee) }, { name: T.availLine, values: rows.map(r => r.availability) }]} labels={rows.map(r => ddShort(r.date))} format={v => v.toFixed(0) + '%'} target={w.stdOeeTarget} targetLabel={fill(T.target, { n: w.stdOeeTarget })} /></Card>
        <Card title={T.pareto}><HBars items={par.map((p, i) => ({ ...p, tone: i === 0 ? 'bad' as const : undefined }))} /></Card>
      </Split></div>
      <Card className="mt-3" title={T.allLines}><Table rows={wcRows} onRow={x => setWc(x.workCentre)} rowTone={x => { const o = oeeRows.filter(y => y.workCentre === x.workCentre).at(-1); return o && o.oee < x.stdOeeTarget ? 'warn' : '' }} columns={[
        { key: 'w', label: T.wc, render: x => <>{x.workCentre} <span className="text-xs text-subtle">{x.description}</span></> }, { key: 's', label: T.status, render: x => <Badge value={x.status} /> },
        ...(['availability', 'performance', 'quality', 'oee'] as const).map((k, i) => ({ key: k, label: [T.a, T.p, T.q, T.oee][i], numeric: true, render: (x: typeof wcRows[number]) => `${oeeRows.filter(y => y.workCentre === x.workCentre).at(-1)?.[k]}%` })),
        { key: 't', label: T.tgt, numeric: true, render: x => `${x.stdOeeTarget}%` }]} /></Card>
      <Modal open={log} onClose={() => setLog(false)} title={fill(T.logTitle, { wc })} actions={<><Button onClick={() => setLog(false)}>{T.cancel}</Button><Button variant="primary" onClick={save}>{T.save}</Button></>}>
        <FormGrid><Field label={T.category}><Select value={cat} onChange={e => setCat(e.target.value)} options={['', ...downtimeCategories]} /></Field>
          <Field label={T.minutes}><Input type="number" value={min} onChange={e => setMin(Number(e.target.value))} /></Field><Field label={T.remarks}><Input value={rem} onChange={e => setRem(e.target.value)} /></Field></FormGrid>
      </Modal>
    </>
  )
}
