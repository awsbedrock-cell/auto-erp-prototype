import { useState } from 'react'
import { S } from '../../strings'
import { rfqinRows, type CustomerRFQ } from '../../data/rfqin'
import { custRows } from '../../data/cust'
import { projRows } from '../../data/proj'
import { apqpRows } from '../../data/apqp'
import { lossrsnRows } from '../../data/lossrsn'
import { demoPeople } from '../../data/demo'
import { runGuards } from '../../lib/rules'
import { addDays, dd, fill, lakh, money, pick, today } from '../../lib/format'
import { audit, commit, recordRule, session, toast, useStore } from '../../store/session'
import { Button, Card, Field, FormGrid, HBars, Input, Kanban, Modal, Select, Split } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'

type C = Record<'gw' | 'nw' | 'rm' | 'sr' | 'conv' | 'oh' | 'pr' | 'pk' | 'fr' | 'tool' | 'vol' | 'yrs', number>
export function Rfq() {
  useStore()
  const T = S.rfq; const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
  const [c, setC] = useState<C>({ gw: 0.62, nw: 0.42, rm: 68.5, sr: 31, conv: 14.5, oh: 12, pr: 10, pk: 1.8, fr: 1.2, tool: 1800000, vol: 120000, yrs: 4 })
  const [lose, setLose] = useState<CustomerRFQ | null>(null); const [reason, setReason] = useState(''); const [win, setWin] = useState(0)
  const mat = c.gw * c.rm - (c.gw - c.nw) * c.sr; const base = mat + c.conv; const oh = base * c.oh / 100; const pr = (base + oh) * c.pr / 100; const ta = c.tool / (c.vol * c.yrs); const price = base + oh + pr + c.pk + c.fr + ta
  const parts = [mat, c.conv, oh, pr, c.pk, c.fr, ta]
  const cn = (id: string) => custRows.find(x => x.customerNo === id)?.name.split(' – ')[0] ?? id
  const next = (r: CustomerRFQ) => {
    if (r.stage === 'Feasibility' && r.feasibility === 'Pending') { toast(T.feasAuto, 'warn'); r.feasibility = 'Feasible' }
    const g = runGuards('rfqin', 'advance', r); if (g.some(x => x.ok === false)) { commit(); toast(g[0].msg, 'bad'); return }
    r.stage = T.stages[T.stages.indexOf(r.stage) + 1]
    if (r.stage === 'Nominated') { r.status = 'Won'; const pid = 'PRJ-0' + (projRows.length + 1)
      projRows.push({ project: pid, description: `${r.programme} – ${cn(r.customer)}`, type: 'New part development', customer: r.customer, budget: c.tool * r.parts, committed: 0, actual: 0, advance: 0, sopDate: addDays(today(), 240), pm: pick(demoPeople), status: 'Created', ...stamp })
      T.milestones.forEach((m, j) => apqpRows.push({ project: pid, phase: T.phases[j], milestone: m, planned: addDays(today(), 15 + j * 40), actual: '', owner: pick(demoPeople), status: 'Planned', ...stamp }))
      recordRule('R-CR-02', true, pid, T.stages[5]); toast(fill(T.nominated, { p: pid })) }
    audit(r.stage, r.rfq); commit() }
  const markLost = () => { if (!lose) return; const g = runGuards('rfqin', 'lose', lose, { reason }); if (g.some(x => x.ok === false)) { toast(g[0].msg, 'bad'); return }
    lose.stage = 'Lost'; lose.status = 'Lost'; lossrsnRows.unshift({ rfq: lose.rfq, lostTo: 'Competitor A', reason, ourPrice: +price.toFixed(2), winningPrice: win, status: 'Logged', ...stamp }); setLose(null); commit() }
  return (
    <>
      <WorkbenchHeader wb="rfq" />
      <Kanban columns={T.stages.map(s => ({ key: s, title: s, count: rfqinRows.filter(r => r.stage === s).length, items: rfqinRows.filter(r => r.stage === s).map(r => (
        <div key={r.rfq}><b>{r.rfq}</b> {cn(r.customer)}<br />{fill(T.card, { prog: r.programme, n: r.parts })}<br /><span className="text-subtle">{fill(T.value, { v: lakh(r.valueAnnual), d: dd(r.due) })}</span>
          {s !== 'Nominated' && s !== 'Lost' && <div className="mt-1 flex gap-1"><Button size="sm" onClick={() => next(r)}>{T.next}</Button>{s !== 'Received' && <Button size="sm" onClick={() => { setReason(''); setWin(0); setLose(r) }}>{T.lost}</Button>}</div>}</div>)) }))} />
      <div className="mt-3"><Split>
        <Card title={T.costing}><FormGrid>{(Object.keys(T.inputs) as (keyof C)[]).map(k => <Field key={k} label={T.inputs[k]}><Input type="number" step="any" value={c[k]} onChange={e => setC(x => ({ ...x, [k]: Number(e.target.value) }))} /></Field>)}</FormGrid></Card>
        <Card title={fill(T.piece, { v: money(price) })}><HBars format={money} items={T.parts.map((l, i) => ({ label: l, value: +parts[i].toFixed(2) }))} /><p className="mt-2 text-xs text-subtle">{fill(T.annual, { v: lakh(price * c.vol), y: (c.nw / c.gw * 100).toFixed(0) })}</p></Card>
      </Split></div>
      <Modal open={!!lose} onClose={() => setLose(null)} title={fill(T.loseTitle, { r: lose?.rfq ?? '' })} actions={<><Button onClick={() => setLose(null)}>{T.cancel}</Button><Button variant="danger" onClick={markLost}>{T.markLost}</Button></>}>
        <FormGrid><Field label={T.reason}><Select value={reason} onChange={e => setReason(e.target.value)} options={['', ...T.reasons]} /></Field><Field label={T.winPrice}><Input type="number" value={win} onChange={e => setWin(Number(e.target.value))} /></Field></FormGrid>
      </Modal>
    </>
  )
}
