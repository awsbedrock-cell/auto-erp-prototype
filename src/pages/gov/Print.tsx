import { useState } from 'react'
import { S } from '../../strings'
import { session } from '../../store/session'
import { invRows } from '../../data/inv'
import { custRows } from '../../data/cust'
import { cmirRows } from '../../data/cmir'
import { jwcRows } from '../../data/jwc'
import { vendRows } from '../../data/vend'
import { dlvRows } from '../../data/dlv'
import { poRows } from '../../data/po'
import { plantRows } from '../../data/plant'
import { admCoRows } from '../../data/admCo'
import { demoCompany } from '../../data/company'
import { material } from '../../store/db'
import { dd, fill, money, num, today } from '../../lib/format'
import { Card, Tabs } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, ST } from '../../data/codes'

function Qr() {
  const cells = Array.from({ length: 529 }, (_, i) => { const x = i % 23, y = Math.floor(i / 23); const fin = (x < 7 && y < 7) || (x > 15 && y < 7) || (x < 7 && y > 15); const on = fin ? (x % 22 < 1 || y % 22 < 1 || x === 6 || y === 6 || x === 16 || y === 16 || (x > 1 && x < 5 && y > 1 && y < 5) || (x > 17 && x < 21 && y > 1 && y < 5) || (x > 1 && x < 5 && y > 17 && y < 21)) : (x * 7 + y * 13 + x * y) % 5 < 2; return on ? <rect key={i} x={x} y={y} width={1} height={1} /> : null })
  return <svg viewBox="0 0 23 23" className="h-[92px] w-[92px] fill-ink">{cells}</svg>
}
function Bars({ text }: { text: string }) {
  return <svg viewBox="0 0 130 23" className="h-[46px] w-[260px] fill-ink">{[...text].flatMap((c, i) => [0, 1, 2, 3].map(j => <rect key={`${i}-${j}`} x={i * 4 + j} y={0} width={(c.charCodeAt(0) >> j) & 1 ? 0.9 : 0.45} height={18} />))}<text x={65} y={22.5} fontSize={3.4} textAnchor="middle">{text}</text></svg>
}
type K = 'inv' | 'jwc' | 'lbl' | 'po'
export function Print() {
  const T = S.print; const [tab, setTab] = useState<K>('inv'); const co = admCoRows[0]; const pl = plantRows[0]
  const td = 'border border-subtle/50 px-1.5 py-1 text-left align-top'
  let doc: React.ReactNode = null
  if (tab === 'inv') { const i = invRows[0]; const c = custRows.find(x => x.customerNo === i.customer)!; const cm = cmirRows.find(x => x.material === i.material && x.customer === i.customer); const intra = c.state === DEMO.Haryana; const m = material(i.material)!
    doc = <>
      <div className="flex justify-between gap-3"><div><b className="text-base">{session.company}</b><br />{pl.address}<br />{T.gstin} {co.gstin} · {T.pan} {co.pan} · {T.cin} {co.cin}</div><div className="text-right"><b className="text-[15px]">{T.taxInvoice}</b><br />{T.original}<br /><Qr /></div></div>
      <table className="mt-2 w-full border-collapse"><tbody><tr><td className={td}><b>{T.invoice}</b> {i.invoiceNo}<br /><b>{T.date}</b> {dd(i.invoiceDate)}<br /><b>{T.irn}</b> {i.irn}<br /><b>{T.ack}</b> {i.ackNo}</td><td className={td}><b>{T.billTo}</b><br />{c.name}<br />{c.city}, {c.state}<br />{T.gstin} {c.gstin}<br />{T.dock}: {c.dockUnloadingPoint}</td><td className={td}><b>{T.ewb}</b> {i.eWayBill}<br /><b>{T.validTo}</b> {dd(i.ewbValidTo)}<br /><b>{T.delivery}</b> {i.delivery}<br /><b>{T.pos}</b> {c.state}</td></tr></tbody></table>
      <table className="mt-2 w-full border-collapse"><thead><tr>{['#', T.part, T.hsn, T.qty, T.rate, T.taxable, ...(intra ? [T.cgst, T.sgst] : [T.igst]), T.total].map(h => <th key={h} className={td}>{h}</th>)}</tr></thead>
        <tbody><tr><td className={td}>1</td><td className={td}>{i.material} {m.description}<br />{cm?.customerPartNo}</td><td className={td}>{m.hsnCode}</td><td className={td}>{num(i.qty)}</td><td className={td}>{money(i.taxableValue / i.qty)}</td><td className={td}>{money(i.taxableValue)}</td>{intra ? <><td className={td}>{money(i.gst / 2)}</td><td className={td}>{money(i.gst / 2)}</td></> : <td className={td}>{money(i.gst)}</td>}<td className={td}><b>{money(i.total)}</b></td></tr></tbody></table>
      <p className="mt-2">{fill(T.words, { amt: num(Math.round(i.total)), city: demoCompany.jurisdiction })}</p><div className="mt-8 text-right">{fill(T.forCo, { co: session.company })}<br /><br />{T.sign}</div></> }
  if (tab === 'jwc') { const j = jwcRows[0]; const v = vendRows.find(x => x.vendorNo === j.jobworker)!; const m = material(j.material)!
    doc = <><b className="text-[15px]">{T.challanTitle}</b> {T.challanRule}<table className="mt-3 w-full border-collapse"><tbody><tr><td className={td}><b>{session.company}</b><br />{T.gstin} {co.gstin}</td><td className={td}><b>{T.jobworker}</b><br />{v.name}<br />{T.gstin} {v.gstin}</td><td className={td}><b>{T.challan}</b> {j.challanNo}<br />{T.date} {dd(j.sentOn)}<br />{T.returnDue} {dd(j.dueBack1Yr)}</td></tr></tbody></table>
      <table className="mt-2 w-full border-collapse"><thead><tr>{[T.material, T.hsn, T.batch, T.qty, T.value, T.process].map(h => <th key={h} className={td}>{h}</th>)}</tr></thead><tbody><tr><td className={td}>{j.material} {m.description}</td><td className={td}>{m.hsnCode}</td><td className={td}>{j.batch}</td><td className={td}>{num(j.qtySent)}</td><td className={td}>{money(j.value)}</td><td className={td}>{T.plating}</td></tr></tbody></table><p className="mt-2">{fill(T.challanNote, { q: j.itc04Quarter })}</p></> }
  if (tab === 'lbl') { const d = dlvRows.find(x => x.status === ST.Open) ?? dlvRows[0]; const cm = cmirRows.find(x => x.material === d.material); const c = custRows.find(x => x.customerNo === d.customer)
    doc = <div className="max-w-[460px] border-2 border-ink p-2.5"><div className="flex justify-between"><b>{session.company}</b><b>{fill(T.bin, { n: Math.ceil(d.qty / 100) })}</b></div><div className="text-[22px] font-bold">{cm?.customerPartNo ?? d.material}</div><div>{cm?.customerDescription} · {cm?.model}</div>
      <div className="flex justify-between"><span>{T.binQty} <b className="text-xl">100</b></span><span>{T.batch} {d.batch}</span><span>{dd(today())}</span></div><Bars text={`${d.deliveryNo}/${(cm?.customerPartNo ?? '').replace(/ /g, '')}`} /><div className="text-xs">{fill(T.supplierCode, { code: demoCompany.supplierCode, dock: c?.dockUnloadingPoint ?? '' })}</div></div> }
  if (tab === 'po') { const p = poRows[0]; const v = vendRows.find(x => x.vendorNo === p.vendor)!
    doc = <><b className="text-[15px]">{T.poTitle}</b><table className="mt-3 w-full border-collapse"><tbody><tr><td className={td}><b>{session.company}</b><br />{T.gstin} {co.gstin}</td><td className={td}><b>{T.vendor}</b><br />{v.name}<br />{T.gstin} {v.gstin} · {T.msme} {v.msmeClass}</td><td className={td}><b>{T.invoice}</b> {p.poNo}<br />{T.date} {dd(p.createdOn)}<br />{T.delivery} {dd(p.deliveryDate)}</td></tr></tbody></table>
      <table className="mt-2 w-full border-collapse"><thead><tr>{[T.material, T.qty, T.rate, T.value].map(h => <th key={h} className={td}>{h}</th>)}</tr></thead><tbody><tr><td className={td}>{p.material} {material(p.material)?.description}</td><td className={td}>{num(p.qty)}</td><td className={td}>{money(p.netPrice)}</td><td className={td}>{money(p.poValue)}</td></tr></tbody></table><p className="mt-2">{fill(T.poTerms, { terms: v.paymentTerms })}</p></> }
  return (
    <>
      <WorkbenchHeader wb="print" />
      <Tabs<K> value={tab} onChange={setTab} tabs={(Object.keys(T.tabs) as K[]).map(k => ({ key: k, label: T.tabs[k] }))} />
      <Card><div className="overflow-x-auto text-xs">{doc}</div></Card>
    </>
  )
}
