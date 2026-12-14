import { useMemo, useState } from 'react'
import { S } from '../../strings'
import { apinvRows, type VendorInvoice } from '../../data/apinv'
import { vendRows } from '../../data/vend'
import { payrunRows } from '../../data/payrun'
import { approvalRows } from '../../data/approval'
import { ruleParam, runGuards } from '../../lib/rules'
import { addDays, dd, fill, lakh, money, today } from '../../lib/format'
import { audit, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Grid, Input, RuleBox, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, NR, ROLE, ST } from '../../data/codes'

export function PaymentRun() {
  const ver = useStore()
  const T = S.payrun; const [cap, setCap] = useState(6000000); const [manual, setManual] = useState<Record<string, boolean>>({}); const [seed, setSeed] = useState(0)
  const MSME_DAYS = ruleParam('apinv', 'paymentPriority', 'msmeWindowDays'), DUE_DAYS = ruleParam('apinv', 'paymentPriority', 'dueWindowDays'), CFO_ABOVE = ruleParam('payrun', 'approverByAmount', 'cfoAbove')
  const prop = useMemo(() => {
    const open = apinvRows.filter(a => a.status === ST.Posted || a.status === ST.Blocked)
    const pri = (a: VendorInvoice) => (vendRows.find(v => v.vendorNo === a.vendor)?.status === ST.Blocked ? 9 : a.daysTo45 != null && a.daysTo45 <= MSME_DAYS ? 0 : a.dueDate < today() ? 2 : 3)
    let tot = 0
    return open.sort((a, b) => pri(a) - pri(b) || a.dueDate.localeCompare(b.dueDate)).map(a => {
      const why = runGuards('apinv', 'pay', a, {}, false).find(x => x.ok === false)?.msg ?? ''
      const auto = !why && (pri(a) === 0 || a.dueDate <= addDays(today(), DUE_DAYS)) && tot + a.netPayable <= cap; if (auto) tot += a.netPayable
      return { a, auto, why }
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cap, seed, ver, MSME_DAYS, DUE_DAYS])
  const inc = (x: typeof prop[number]) => !x.why && (manual[x.a.docNo] ?? x.auto)
  const sel = prop.filter(inc); const tot = sel.reduce((s, x) => s + x.a.netPayable, 0); const ms = sel.filter(x => x.a.daysTo45 != null)
  const risk = prop.filter(x => x.a.daysTo45 != null && x.a.daysTo45 <= MSME_DAYS && !inc(x))
  const submit = () => { if (!sel.length) { toast(T.nothing, 'bad'); return }
    const id = nextNo(NR.PayRun, 1300); const role = tot > CFO_ABOVE ? ROLE.CFO : ROLE.FinanceHead
    payrunRows.unshift({ runId: id, runDate: today(), vendors: new Set(sel.map(x => x.a.vendor)).size, invoices: sel.length, amount: tot, msmeItems: ms.length, houseBank: DEMO.SBI01, bankFile: ST.Pending, maker: session.role, checker: '', status: 'Proposal', createdBy: session.role, createdOn: today(), changedOn: today() })
    approvalRows.unshift({ id: NR.WF + (70400 + approvalRows.length), m: 'FI', type: KIND.PaymentRun, doc: id, what: fill(T.what, { i: sel.length, m: ms.length }), amt: tot, role, age: 0, rule: 'R-FI-14', st: ST.Pending, pay: sel.map(x => x.a.docNo), maker: session.role })
    audit(T.submit, id, money(tot)); setManual({}); setSeed(s => s + 1); commit(); toast(fill(T.sent, { id, amt: money(tot), role }), 'warn') }
  const vname = (v: string) => vendRows.find(x => x.vendorNo === v)?.name ?? v
  return (
    <>
      <WorkbenchHeader wb="payrun" actions={<><label className="flex items-center gap-1.5 text-xs text-subtle">{T.cash}<Input className="!w-[140px]" type="number" value={cap} onChange={e => { setCap(Number(e.target.value)); setManual({}) }} /></label><Button onClick={() => { setManual({}); setSeed(s => s + 1) }}>{T.repropose}</Button></>} />
      <Grid cols={4}>
        <StatCard label={T.proposed} value={money(tot)} hint={fill(T.invVendors, { i: sel.length, v: new Set(sel.map(x => x.a.vendor)).size })} />
        <StatCard label={T.msmeIn} value={ms.length} hint={lakh(ms.reduce((s, x) => s + x.a.netPayable, 0))} />
        <StatCard label={T.msmeOut} value={risk.length} hint={lakh(risk.reduce((s, x) => s + x.a.netPayable, 0))} tone={risk.length ? 'dn' : 'up'} />
        <StatCard label={T.excluded} value={prop.filter(x => x.why).length} hint={T.excludedHint} />
      </Grid>
      <RuleBox r={{ id: 'R-FI-11', ok: risk.length ? false : true, title: T.msmeOut, msg: risk.length ? fill(T.msmeOutMsg, { n: risk.length }) : T.msmeOk }} />
      <Card className="mt-3"><Table rows={prop} rowTone={x => (x.why ? 'bad' : x.a.daysTo45 != null && x.a.daysTo45 <= MSME_DAYS ? 'warn' : '')} columns={[
        { key: 'c', label: '', render: x => <input type="checkbox" className="!min-h-0" checked={inc(x)} disabled={!!x.why} onChange={e => setManual(m => ({ ...m, [x.a.docNo]: e.target.checked }))} /> },
        { key: 'd', label: T.doc, render: x => x.a.docNo }, { key: 'v', label: T.vendor, render: x => <span className="text-xs">{vname(x.a.vendor)}</span> }, { key: 'm', label: T.msme, render: x => (x.a.msme === ST.NotMSME ? null : <Badge value={x.a.msme} tone="info" />) },
        { key: 'i', label: T.invoice, render: x => <span className="text-xs">{x.a.vendorInvoiceNo}</span> }, { key: 'u', label: T.due, render: x => dd(x.a.dueDate) }, { key: '4', label: T.d45, numeric: true, render: x => x.a.daysTo45 ?? '' },
        { key: 'n', label: T.net, numeric: true, render: x => money(x.a.netPayable) }, { key: 't', label: T.tds, numeric: true, render: x => money(x.a.tds) }, { key: 'w', label: T.note, render: x => <span className="text-xs text-bad">{x.why}</span> }]} /></Card>
      <div className="mt-3 flex flex-wrap items-center gap-2"><Button variant="primary" onClick={submit}>{T.submit}</Button><span className="text-xs text-subtle">{T.approverHint}</span></div>
    </>
  )
}
