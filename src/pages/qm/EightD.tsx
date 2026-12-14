import { useState } from 'react'
import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { eightDRows } from '../../data/eightD'
import { containRows } from '../../data/contain'
import { custRows } from '../../data/cust'
import { eightDSteps, eightDStarter } from '../../data/qualityRefs'
import { runGuards } from '../../lib/rules'
import { daysBetween, dd, fill, money, today } from '../../lib/format'
import { audit, commit, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Grid, Modal, Notice, Select, StatCard, Steps } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

export function EightD() {
  useStore()
  const T = S.d8; const [sel, setSel] = useState(eightDRows[0].eightDNo); const [print, setPrint] = useState(false)
  const r = eightDRows.find(x => x.eightDNo === sel)!; const cur = Number(r.currentStep.slice(1)); const age = daysBetween(r.openedOn, today()); const closed = r.status === ST.Closed
  if (!r.notes) r.notes = Object.fromEntries(Object.entries(eightDStarter).map(([k, v]) => [k, fill(v, { problem: r.problem })]))
  const cust = custRows.find(c => c.customerNo === r.customer)?.name ?? ''
  const next = () => { const g = runGuards('8d', 'next', r, { text: r.notes![cur] ?? '', step: eightDSteps[cur - 1] }); if (g.some(x => x.ok === false)) { commit(); toast(g[0].msg, 'bad'); return }
    if (cur === 8) { r.status = ST.Closed; audit(T.close, sel) } else { r.currentStep = 'D' + (cur + 1); audit(fill(T.completed, { s: eightDSteps[cur - 1] }), sel) }
    commit(); toast(cur === 8 ? T.closed : fill(T.completed, { s: eightDSteps[cur - 1] })) }
  return (
    <>
      <WorkbenchHeader wb="d8" actions={<Select className="!w-auto" value={sel} onChange={e => setSel(e.target.value)} options={eightDRows.map(x => x.eightDNo)} />} />
      <Grid cols={4}>
        <StatCard label={T.customer} value={<span className="text-base">{cust.split(' – ')[0]}</span>} hint={r.material} />
        <StatCard label={T.age} value={fill(T.days, { n: age })} hint={T.target} tone={age > 21 ? 'dn' : ''} />
        <StatCard label={T.step} value={r.currentStep} hint={eightDSteps[cur - 1]} /><StatCard label={T.copq} value={money(r.copq)} hint={T.copqHint} />
      </Grid>
      {age > 21 && !closed && <Notice tone="bad">{fill(T.overdue, { n: age - 21 })}</Notice>}
      <Steps steps={eightDSteps.map((l, i) => ({ label: l, done: i + 1 < cur || closed }))} current={closed ? 99 : cur - 1} />
      <div className="grid gap-3 md:grid-cols-2">{eightDSteps.map((s, i) => (
        <Card key={s} title={s} right={i + 1 < cur || closed ? <Badge value={T.done} tone="ok" /> : i + 1 === cur ? <Badge value={T.current} tone="warn" /> : null}>
          <textarea rows={3} className="w-full" disabled={i + 1 > cur || closed} value={r.notes![i + 1] ?? ''} onChange={e => { r.notes![i + 1] = e.target.value; commit() }} />
          {i === 2 && <div className="text-xs text-subtle">{fill(T.containment, { n: containRows.filter(c => c.n8d === sel).length })} · <Link className="text-primary" to="/w/trace">{T.trace}</Link></div>}
        </Card>))}</div>
      <div className="mt-3 flex gap-2"><Button variant="primary" disabled={closed} onClick={next}>{cur === 8 ? T.close : fill(T.next, { s: r.currentStep })}</Button><Button onClick={() => setPrint(true)}>{T.print}</Button></div>
      <Modal open={print} wide onClose={() => setPrint(false)} title={fill(T.report, { no: sel })} actions={<Button onClick={() => setPrint(false)}>{T.closeBtn}</Button>}>
        <div className="text-xs"><b>{cust}</b> · {r.material}<br />{fill(T.opened, { d: dd(r.openedOn), c: money(r.copq) })}
          <table className="mt-2 w-full border-collapse"><tbody>{eightDSteps.map((s, i) => <tr key={s}><th className="w-[180px] border border-line p-1.5 text-left">{s}</th><td className="border border-line p-1.5">{r.notes![i + 1]}</td></tr>)}</tbody></table></div>
      </Modal>
    </>
  )
}
