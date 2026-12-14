import { useState } from 'react'
import { S } from '../../strings'
import { saRows } from '../../data/sa'
import { custRows } from '../../data/cust'
import { invRows } from '../../data/inv'
import { pricechgRows } from '../../data/pricechg'
import { suppinvRows } from '../../data/suppinv'
import { priceRows } from '../../data/price'
import { approvalRows } from '../../data/approval'
import { formulas, runGuards } from '../../lib/rules'
import { addDays, daysBetween, dd, fill, money, num, today } from '../../lib/format'
import { material } from '../../store/db'
import { addDoc, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Button, Card, Field, FormGrid, Input, LinkButton, RuleBox, Select, Split, Table, Badge } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { KIND, NR, ROLE, ST } from '../../data/codes'

export function PriceRevision() {
  useStore()
  const T = S.pricerev; const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
  const [saNo, setSa] = useState(saRows[0].saNo); const [base, setBase] = useState(62); const [idx, setIdx] = useState(68.5); const [eff, setEff] = useState(addDays(today(), -60))
  const sa = saRows.find(x => x.saNo === saNo)!; const m = material(sa.material)!; const cn = custRows.find(c => c.customerNo === sa.customer)?.name.split(' – ')[0] ?? ''
  const f = formulas('pricechg', { netWeight: m.netWeightKg, newIndex: idx, baseIndex: base }); const gw = +f.grossWeight.toFixed(3); const delta = +f.priceDelta.toFixed(2); const nr = +(sa.price + delta).toFixed(2)
  const invs = invRows.filter(i => i.customer === sa.customer && i.material === sa.material && i.invoiceDate >= eff && i.type === KIND.TaxInvoice)
  const tq = invs.reduce((a, i) => a + i.qty, 0); const amt = +(tq * delta).toFixed(2); const kind = amt < 0 ? T.creditNote : T.invoice
  const pcr = pricechgRows.find(p => p.saNo === sa.saNo); const guard = pcr ? runGuards('pricechg', 'supplementary', pcr, {}, false)[0] : null
  const raise = () => { const no = nextNo(NR.Pcr, 2650)
    pricechgRows.unshift({ request: no, customer: sa.customer, material: sa.material, oldRate: sa.price, newRate: nr, effectiveFromBackDate: eff, reason: KIND.SteelPriceRevision, retroImpact: amt, approval: ST.Pending, status: ST.Open, saNo: sa.saNo, ...stamp })
    approvalRows.unshift({ id: NR.WF + (70200 + approvalRows.length), m: 'SD', type: KIND.PriceChange, doc: no, what: fill(T.what, { cust: cn, mat: sa.material, old: money(sa.price), new: money(nr), d: dd(eff) }), amt: Math.abs(amt), role: ROLE.CFO, age: 0, rule: 'R-SD-12', st: ST.Pending })
    addDoc(S.docType.priceChangeRequest, no, sa.saNo, money(amt), 'SD'); commit(); toast(fill(T.sent, { no }), 'warn') }
  const supp = () => { if (!pcr) return; const g = runGuards('pricechg', 'supplementary', pcr); if (g.some(x => x.ok === false)) { commit(); return }
    const no = nextNo(NR.SUP, 26100); suppinvRows.unshift({ suppInvoice: no, customer: sa.customer, material: sa.material, pcr: pcr.request, refInvoices: invs.length, qty: tq, rateDiff: delta, taxable: amt, type: amt < 0 ? KIND.CreditNote : KIND.SupplementaryInvoice, status: ST.Posted, ...stamp })
    sa.price = nr; pcr.status = ST.Closed; pcr.suppInvoice = no
    priceRows.unshift({ condition: KIND.PR00BasePrice, customer: sa.customer, material: sa.material, rate: nr, validFrom: eff, validTo: '2027-03-31', steelIndexBaseKg: idx, approval: ST.Approved, status: ST.Active, ...stamp })
    addDoc(KIND.SupplementaryInvoice, no, pcr.request, money(amt), 'SD'); commit(); toast(fill(T.posted, { no, n: invs.length })) }
  const row = (a: string, b: string) => <tr><td className="border-b border-line py-1.5">{a}</td><td className="border-b border-line py-1.5 text-right">{b}</td></tr>
  return (
    <>
      <WorkbenchHeader wb="pricerev" />
      <Split>
        <Card>
          <FormGrid>
            <Field label={T.sa}><Select value={saNo} onChange={e => setSa(e.target.value)} options={saRows.map(s => ({ value: s.saNo, label: `${s.saNo} · ${s.material}` }))} /></Field>
            <Field label={T.base}><Input type="number" step="0.1" value={base} onChange={e => setBase(Number(e.target.value))} /></Field>
            <Field label={T.idx}><Input type="number" step="0.1" value={idx} onChange={e => setIdx(Number(e.target.value))} /></Field>
            <Field label={T.eff}><Input type="date" value={eff} onChange={e => { if (daysBetween(e.target.value, today()) > 365) { toast(T.fyOnly, 'bad'); return } setEff(e.target.value) }} /></Field>
          </FormGrid>
          <table className="mt-3 w-full text-[13px]"><tbody>
            {row(fill(T.gross, { n: m.netWeightKg }), fill(T.kg, { v: gw }))}{row(T.idxChange, fill(T.perKg, { v: money(idx - base) }))}{row(T.perPc, money(delta))}{row(T.curNew, `${money(sa.price)} → ${money(nr)}`)}
            {row(fill(T.invs, { d: dd(eff) }), fill(T.invCount, { n: invs.length, q: num(tq) }))}{row(fill(T.suppValue, { kind }), money(amt) + fill(T.plusGst, { g: money(amt * 0.18) }))}
          </tbody></table>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {!pcr && <Button variant="primary" onClick={raise}>{T.raise}</Button>}
            {pcr && !pcr.suppInvoice && (pcr.approval === ST.Approved ? <Button variant="primary" onClick={supp}>{fill(T.create, { kind })}</Button> : <><Badge value={fill(T.waiting, { no: pcr.request })} tone="warn" /><LinkButton to="/w/approvals">{T.openApprovals}</LinkButton></>)}
          </div>
          {guard && <RuleBox r={guard} />}
          {pcr?.suppInvoice && <RuleBox r={{ id: 'R-SD-16', ok: true, title: '', msg: fill(T.done, { no: pcr.suppInvoice, price: money(sa.price) }) }} />}
        </Card>
        <Card title={T.affected}><Table maxHeight="440px" rows={invs} empty={T.none} columns={[
          { key: 'i', label: T.inv, render: i => i.invoiceNo }, { key: 'd', label: T.date, render: i => dd(i.invoiceDate) }, { key: 'q', label: T.qty, numeric: true, render: i => num(i.qty) },
          { key: 'o', label: T.oldRate, numeric: true, render: i => money(i.taxableValue / i.qty) }, { key: 'x', label: T.diff, numeric: true, render: i => money(i.qty * delta) }]} /></Card>
      </Split>
    </>
  )
}
