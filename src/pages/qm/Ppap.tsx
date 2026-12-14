import { useState } from 'react'
import { S } from '../../strings'
import { ppapRows } from '../../data/ppap'
import { custRows } from '../../data/cust'
import { saRows } from '../../data/sa'
import { ppapElements } from '../../data/qualityRefs'
import { runGuards } from '../../lib/rules'
import { fill, today } from '../../lib/format'
import { material } from '../../store/db'
import { audit, commit, recordRule, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Progress, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

export function Ppap() {
  useStore()
  const T = S.ppap; const [sel, setSel] = useState(ppapRows.find(p => p.pswStatus === ST.Pending)?.ppap ?? ppapRows[0].ppap)
  const p = ppapRows.find(x => x.ppap === sel)!; if (!p.elements) p.elements = ppapElements.map((_, i) => i < p.elementsDone)
  const cname = (c: string) => custRows.find(x => x.customerNo === c)?.name ?? c
  const toggle = (i: number, v: boolean) => { p.elements![i] = v; p.elementsDone = p.elements!.filter(Boolean).length; commit() }
  const submit = () => { const g = runGuards('ppap', 'submit', p); if (g.some(x => x.ok === false)) { commit(); toast(g[0].msg, 'bad'); return } p.pswStatus = ST.SubmittedForApproval; p.submittedOn = today(); audit(T.submit, p.ppap); commit(); toast(fill(T.submitted, { c: cname(p.customer) })) }
  const approve = () => { p.pswStatus = ST.Approved; p.supplyAllowed = ST.Yes; p.status = ST.Closed; audit(T.approve, p.ppap); recordRule('R-SD-10', true, p.material, T.approve); commit(); toast(fill(T.approved, { m: p.material })) }
  return (
    <>
      <WorkbenchHeader wb="ppap" />
      <Split>
        <Card title={`${p.ppap} · ${p.material}`} right={<Badge value={p.pswStatus} />}>
          <div className="text-xs text-subtle">{fill(T.supply, { c: cname(p.customer), d: material(p.material)?.description ?? '', s: p.supplyAllowed, sa: saRows.filter(s => s.customer === p.customer && s.material === p.material).map(s => s.saNo).join(', ') })}</div>
          <div className="my-2.5"><Progress value={p.elementsDone} max={18} tone={p.elementsDone === 18 ? 'ok' : 'warn'} /></div>
          <Table rows={ppapElements} columns={[{ key: 'n', label: '', render: (_e, i) => i + 1 }, { key: 'e', label: '', render: e => e }, { key: 'c', label: '', render: (_e, i) => <label className="inline-flex items-center gap-1.5 text-xs"><input type="checkbox" className="!min-h-0" checked={!!p.elements![i]} disabled={p.pswStatus === ST.Approved} onChange={ev => toggle(i, ev.target.checked)} />{p.elements![i] ? T.done : T.open}</label> }]} />
          <div className="mt-2.5 flex flex-wrap gap-2"><Button variant="primary" disabled={p.pswStatus === ST.Approved} onClick={submit}>{T.submit}</Button><Button disabled={p.pswStatus !== ST.SubmittedForApproval} onClick={approve}>{T.approve}</Button></div>
        </Card>
        <Card title={T.all}><Table rows={ppapRows} onRow={x => setSel(x.ppap)} selected={x => x === p} columns={[
          { key: 'i', label: T.id, render: x => x.ppap }, { key: 'c', label: T.customer, render: x => <span className="text-xs">{cname(x.customer).split(' – ')[0]}</span> }, { key: 'm', label: T.part, render: x => x.material },
          { key: 'e', label: T.elements, numeric: true, render: x => fill(T.of18, { n: x.elementsDone }) }, { key: 'p', label: T.psw, render: x => <Badge value={x.pswStatus} /> }, { key: 's', label: T.supplyCol, render: x => <Badge value={x.supplyAllowed === ST.No ? T.blocked : T.yes} /> }]} /></Card>
      </Split>
    </>
  )
}
