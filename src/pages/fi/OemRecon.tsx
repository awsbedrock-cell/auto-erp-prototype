import { useState } from 'react'
import { S } from '../../strings'
import { custRows } from '../../data/cust'
import { arinvRows } from '../../data/arinv'
import { oemdedRows } from '../../data/oemded'
import { receiptRows } from '../../data/receipt'
import { dd, fill, lakh, money, today } from '../../lib/format'
import { addDoc, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, HBars, RuleBox, Select, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, NR, ST } from '../../data/codes'

export function OemRecon() {
  useStore()
  const T = S.oemrecon; const [cust, setCust] = useState<string>(DEMO.C10001); const c = custRows.find(x => x.customerNo === cust)!
  const ar = arinvRows.filter(a => a.customer === cust && a.balance > 0).sort((a, b) => a.invoiceDate.localeCompare(b.invoiceDate)); const cov = ar.slice(0, Math.max(1, ar.length - 2))
  const amt = Math.round(cov.reduce((s, a) => s + a.balance, 0))
  const ded: [string, number, string, string][] = [[T.dRej, Math.round(amt * 0.004), T.mDn, KIND.RejectionDebit], [T.dLate, Math.round(amt * 0.002), '—', KIND.LateDeliveryPenalty], [T.dPrice, Math.round(amt * 0.006), T.mPcr, KIND.PriceDifference], [T.dUnexp, Math.round(amt * 0.0015), '—', KIND.Unexplained]]
  const paid = amt - ded.reduce((s, d) => s + d[1], 0); const cn = c.name.split(' – ')[0]
  const buckets = ['Not due', '0-30', '31-60', '61-90', DEMO.Over90].map(b => ({ label: b, value: arinvRows.filter(a => a.customer === cust && a.bucket === b).reduce((s, a) => s + a.balance, 0), tone: /61|>90/.test(b) ? 'bad' as const : b === '31-60' ? 'warn' as const : undefined }))
  const post = () => { const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
    cov.forEach(a => { a.received = a.amount; a.balance = 0; a.status = ST.Cleared })
    ded.forEach(d => oemdedRows.unshift({ deduction: nextNo(NR.Ded, 1100), customer: cust, paymentAdvice: DEMO.PA, invoice: cov[0]?.invoice ?? '', type: d[3], amount: d[1], matchedTo: d[2], status: d[2] === '—' ? ST.Disputed : ST.Matched, ...stamp }))
    c.creditExposure = Math.max(0, c.creditExposure - amt); const no = nextNo(NR.Rcpt, 4100)
    receiptRows.unshift({ receipt: no, customer: cust, valueDate: today(), bank: DEMO.SBI01, utr: DEMO.UTR, amount: paid, invoicesCleared: cov.length, autoMatched: ST.Yes, status: ST.Cleared, ...stamp })
    addDoc(S.docType.customerReceipt, no, cust, money(paid), 'FI'); commit(); toast(fill(T.posted, { n: cov.length })) }
  return (
    <>
      <WorkbenchHeader wb="oemrecon" actions={<Select className="!w-auto" value={cust} onChange={e => setCust(e.target.value)} options={custRows.filter(x => x.group === 'OEM').map(x => ({ value: x.customerNo, label: x.name }))} />} />
      <Split>
        <Card title={fill(T.advice, { pa: `PA-${cust.slice(-3)}26`, utr: `SBIN${cust.slice(-5)}1214` })}>
          <Table rows={[[T.covered, `${cov.length} · ${money(amt)}`, ''] as string[], ...ded.map(d => [fill(T.less, { d: d[0] }), '− ' + money(d[1]), d[2]]), [T.received, money(paid), '']]}
            rowTone={r => (r[2] === '—' ? 'warn' : '')} columns={[{ key: 'a', label: '', render: r => r[0] }, { key: 'b', label: '', numeric: true, render: r => <b>{r[1]}</b> }, { key: 'c', label: '', render: r => (r[2] ? <Badge value={r[2] === '—' ? 'Open' : ST.Matched} /> : null) }]} />
          <RuleBox r={{ id: 'R-FI-20', ok: 'warn', title: T.dUnexp, msg: fill(T.dispute, { amt: money(ded[1][1] + ded[3][1]), c: cn }) }} />
          <Button variant="primary" disabled={!ar.length} onClick={post}>{T.post}</Button>
        </Card>
        <Card title={fill(T.ageing, { c: c.name })}><HBars items={buckets} format={lakh} /><p className="mt-2 text-xs text-subtle">{fill(T.limits, { l: lakh(c.creditLimit), e: lakh(c.creditExposure), t: c.paymentTerms })}</p></Card>
      </Split>
      <Card className="mt-3" title={T.open}><Table rows={ar} rowTone={a => (a.daysOverdue > 60 ? 'bad' : a.daysOverdue > 0 ? 'warn' : '')} columns={[
        { key: 'd', label: T.doc, render: a => a.docNo }, { key: 'i', label: T.invoice, render: a => a.invoice }, { key: 't', label: T.date, render: a => dd(a.invoiceDate) }, { key: 'u', label: T.due, render: a => dd(a.dueDate) },
        { key: 'a', label: T.amount, numeric: true, render: a => money(a.amount) }, { key: 'b', label: T.balance, numeric: true, render: a => money(a.balance) }, { key: 'o', label: T.overdue, numeric: true, render: a => a.daysOverdue }, { key: 'k', label: T.bucket, render: a => a.bucket }]} /></Card>
    </>
  )
}
