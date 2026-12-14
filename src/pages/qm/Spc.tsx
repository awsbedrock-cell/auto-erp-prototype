import { useState } from 'react'
import { S } from '../../strings'
import { spcRows } from '../../data/spc'
import { spcLimits as L } from '../../data/qualityRefs'
import { fill, nowTime, rnd, today } from '../../lib/format'
import { commit, session, useStore } from '../../store/session'
import { Button, Card, Field, FormGrid, Grid, Input, LineChart, Modal, RuleBox, StatCard } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, NR, ST } from '../../data/codes'

export function Spc() {
  useStore()
  const T = S.spc; const [add, setAdd] = useState(false); const [xs, setXs] = useState<number[]>([])
  const xb = spcRows.map(s => (s.x1 + s.x2 + s.x3 + s.x4 + s.x5) / 5); const rg = spcRows.map(s => Math.max(s.x1, s.x2, s.x3, s.x4, s.x5) - Math.min(s.x1, s.x2, s.x3, s.x4, s.x5))
  const X = xb.slice(0, L.baseline).reduce((a, b) => a + b, 0) / L.baseline; const R = rg.slice(0, L.baseline).reduce((a, b) => a + b, 0) / L.baseline
  const ucl = X + L.a2 * R, lcl = X - L.a2 * R; const sig = R / L.d2; const cp = (L.usl - L.lsl) / (6 * sig), cpk = Math.min(L.usl - X, X - L.lsl) / (3 * sig)
  let run = 0, viol = -1; xb.forEach((x, i) => { run = x > X ? (run > 0 ? run + 1 : 1) : (run < 0 ? run - 1 : -1); if (Math.abs(run) >= 7 && viol < 0) viol = i; if ((x > ucl || x < lcl) && viol < 0) viol = i })
  const labels = spcRows.map(s => s.time)
  const save = () => { const [x1, x2, x3, x4, x5] = xs; spcRows.push({ subgroup: NR.Sg + (spcRows.length + 1), material: DEMO.BRK1023, characteristic: DEMO.HoleDiameter, time: nowTime(), x1, x2, x3, x4, x5, status: ST.InControl, createdBy: session.role, createdOn: today(), changedOn: today() }); setAdd(false); commit() }
  return (
    <>
      <WorkbenchHeader wb="spc" actions={<Button variant="primary" onClick={() => { setXs(Array.from({ length: 5 }, () => +(8 + (rnd() - 0.4) * 0.04).toFixed(3))); setAdd(true) }}>{T.add}</Button>} />
      <Grid cols={4}>
        <StatCard label={T.xbb} value={X.toFixed(4)} hint={T.target} /><StatCard label={T.cp} value={cp.toFixed(2)} hint={T.min} />
        <StatCard label={T.cpk} value={cpk.toFixed(2)} hint={T.special} tone={cpk < 1.33 ? 'dn' : 'up'} />
        <StatCard label={T.status} value={viol >= 0 ? T.out : T.inControl} hint={viol >= 0 ? fill(T.from, { n: viol + 1 }) : T.noRule} tone={viol >= 0 ? 'dn' : 'up'} />
      </Grid>
      {viol >= 0 && <RuleBox r={{ id: 'R-QM-07', ok: false, title: T.out, msg: fill(T.runBroken, { n: viol + 1 }) }} />}
      {cpk < 1.33 && <RuleBox r={{ id: 'R-QM-06', ok: 'warn', title: T.cpk, msg: fill(T.cpkLow, { n: cpk.toFixed(2) }) }} />}
      <Card className="mt-3" title={T.xbar}><LineChart height={210} labels={labels} format={v => v.toFixed(3)} series={[{ name: T.mean, values: xb.map(x => +x.toFixed(4)) }, { name: T.ucl, values: xb.map(() => +ucl.toFixed(4)), color: 'rgb(var(--bad))' }, { name: T.lcl, values: xb.map(() => +lcl.toFixed(4)), color: 'rgb(var(--bad))' }]} /></Card>
      <Card className="mt-3" title={T.rchart}><LineChart height={150} labels={labels} format={v => v.toFixed(3)} series={[{ name: T.range, values: rg.map(x => +x.toFixed(4)) }, { name: T.ucl, values: rg.map(() => +(L.d4 * R).toFixed(4)), color: 'rgb(var(--bad))' }]} /></Card>
      <Modal open={add} onClose={() => setAdd(false)} title={T.newSg} actions={<><Button onClick={() => setAdd(false)}>{T.cancel}</Button><Button variant="primary" onClick={save}>{T.addBtn}</Button></>}>
        <FormGrid>{xs.map((x, i) => <Field key={i} label={fill(T.x, { n: i + 1 })}><Input type="number" step="0.001" value={x} onChange={e => setXs(a => a.map((y, j) => (j === i ? Number(e.target.value) : y)))} /></Field>)}</FormGrid>
      </Modal>
    </>
  )
}
