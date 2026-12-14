import { useState } from 'react'
import { S } from '../../strings'
import { projRows } from '../../data/proj'
import { wbsRows } from '../../data/wbs'
import { apqpRows } from '../../data/apqp'
import { vendRows } from '../../data/vend'
import { projpoRows } from '../../data/projpo'
import { ruleParam, runGuards } from '../../lib/rules'
import { dd, fill, lakh, money, today } from '../../lib/format'
import { addDoc, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Field, FormGrid, Grid, HBars, Input, Modal, RuleBox, Select, Split, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, NR, ST } from '../../data/codes'

export function Projects() {
  useStore()
  const T = S.proj; const [sel, setSel] = useState<string>(DEMO.PRJ01); const [po, setPo] = useState(false); const [w, setW] = useState(''); const [v, setV] = useState('V20006'); const [amt, setAmt] = useState(850000)
  const p = projRows.find(x => x.project === sel)!; const wbs = wbsRows.filter(x => x.project === sel); const ms = apqpRows.filter(a => a.project === sel); const WARN = ruleParam('proj', 'withinBudget', 'warnPct') / 100; const avail = p.budget - p.committed; const pct = p.committed / p.budget
  const create = () => { const g = runGuards('proj', 'commit', p, { amount: amt }); if (g.some(x => x.ok === false)) { commit(); toast(g[0].msg, 'bad'); return }
    p.committed += amt; const no = nextNo(NR.PO, 4500090100); const ww = w || wbs[0]?.wbs || ''
    projpoRows.unshift({ po: no, project: sel, wbs: ww, toolmaker: v, die: DEMO.BlankingDie, value: amt, advancePaid: 0, delivered: ST.No, status: ST.Open, createdBy: session.role, createdOn: today(), changedOn: today() })
    addDoc(S.docType.projectPo, no, sel, money(amt), 'PS'); setPo(false); commit(); toast(fill(T.created, { po: no, w: ww })) }
  return (
    <>
      <WorkbenchHeader wb="proj" actions={<><Select className="!w-auto max-w-[320px]" value={sel} onChange={e => setSel(e.target.value)} options={projRows.map(x => ({ value: x.project, label: `${x.project} · ${x.description}` }))} /><Button variant="primary" onClick={() => setPo(true)}>{T.commit}</Button></>} />
      <Grid cols={4}>
        <StatCard label={T.budget} value={lakh(p.budget)} hint={p.type} /><StatCard label={T.committed} value={lakh(p.committed)} hint={fill(T.ofBudget, { p: (pct * 100).toFixed(0) })} tone={pct > WARN ? 'dn' : ''} />
        <StatCard label={T.actual} value={lakh(p.actual)} hint={T.invoicesPosted} /><StatCard label={T.advance} value={lakh(p.advance)} hint={T.adjust} />
      </Grid>
      {pct >= WARN && <RuleBox r={{ id: 'R-PS-01', ok: 'warn', title: T.committed, msg: fill(T.warn, { p: (pct * 100).toFixed(0) }) }} />}
      <div className="mt-3"><Split>
        <Card title={T.wbs}><Table rows={wbs} columns={[{ key: 'w', label: T.wbs, render: x => x.wbs }, { key: 'e', label: T.element, render: x => x.description }, { key: 'b', label: T.budget, numeric: true, render: x => lakh(x.budget) }, { key: 'a', label: T.actual, numeric: true, render: x => lakh(x.actual) }, { key: 's', label: T.settles, render: x => <span className="text-xs">{x.settlement}</span> }]} /></Card>
        <Card title={T.consumption}><HBars max={p.budget} format={lakh} items={[{ label: T.committed, value: p.committed, tone: pct > WARN ? 'warn' : undefined }, { label: T.actual, value: p.actual }, { label: T.advance, value: p.advance, tone: 'warn' }, { label: T.available, value: Math.max(0, avail), tone: 'ok' }]} /><p className="text-xs text-subtle">{fill(T.sop, { d: dd(p.sopDate) })}</p></Card>
      </Split></div>
      {ms.length > 0 && <Card className="mt-3" title={T.apqp}><Table rows={ms} columns={[{ key: 'p', label: '', render: x => x.phase }, { key: 'm', label: '', render: x => x.milestone }, { key: 'd', label: '', render: x => dd(x.planned) }, { key: 's', label: '', render: x => <Badge value={x.status} /> }]} /></Card>}
      <Modal open={po} onClose={() => setPo(false)} title={fill(T.poTitle, { p: sel })} actions={<><Button onClick={() => setPo(false)}>{T.cancel}</Button><Button variant="primary" onClick={create}>{T.create}</Button></>}>
        <FormGrid>
          <Field label={T.wbs}><Select value={w || wbs[0]?.wbs} onChange={e => setW(e.target.value)} options={wbs.map(x => x.wbs)} /></Field>
          <Field label={T.vendor}><Select value={v} onChange={e => setV(e.target.value)} options={vendRows.filter(x => /Tool|Service/.test(x.category)).map(x => ({ value: x.vendorNo, label: x.name }))} /></Field>
          <Field label={T.value}><Input type="number" value={amt} onChange={e => setAmt(Number(e.target.value))} /></Field>
        </FormGrid><p className="mt-2 text-xs text-subtle">{fill(T.avail, { v: money(avail) })}</p>
      </Modal>
    </>
  )
}
