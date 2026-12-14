import { useState } from 'react'
import { S } from '../../strings'
import { jwcRows, type JobworkChallan } from '../../data/jwc'
import { vendRows } from '../../data/vend'
import { dnRows } from '../../data/dn'
import { stockRows } from '../../data/stock'
import { jobworkMaterials } from '../../data/demo'
import { ruleParam, runGuards } from '../../lib/rules'
import { addDays, dd, fill, groupBy, lakh, money, num, ri, sum, today } from '../../lib/format'
import { addStock, material, movement, takeStock } from '../../store/db'
import { addDoc, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Field, FormGrid, Grid, Input, Modal, Progress, RuleBox, Select, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, MVT, NR, SLOC, ST } from '../../data/codes'

export function Jobwork() {
  useStore()
  const T = S.jobwork; const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
  const [rc, setRc] = useState<JobworkChallan | null>(null); const [good, setGood] = useState(0); const [scrap, setScrap] = useState(0)
  const [nw, setNw] = useState(false); const [nj, setNj] = useState<string>(DEMO.V20004); const [nm, setNm] = useState<string>(DEMO.RBK1023); const [nq, setNq] = useState(4000)
  const LIMIT = ruleParam('jwc', 'within365Days', 'days'), WARN = ruleParam('jwc', 'within365Days', 'warnDays'), GST_JW = ruleParam('jwc', 'within365Days', 'gstRate')
  const rows = [...jwcRows].sort((a, b) => b.daysOut - a.daysOut); const od = rows.filter(j => j.daysOut > LIMIT && j.balance > 0)
  const price = (m: string) => material(m)?.standardPrice ?? 0; const vname = (v: string) => vendRows.find(x => x.vendorNo === v)?.name ?? v
  const receive = () => { if (!rc) return; if (good + scrap > rc.balance) { toast(T.tooMuch, 'bad'); return }
    rc.qtyReceived += good; rc.scrapAtJobworker += scrap; rc.balance = rc.qtySent - rc.qtyReceived - rc.scrapAtJobworker; rc.status = rc.balance <= 0 ? ST.Closed : ST.Partial
    const outM = rc.material === DEMO.RBK1023 ? DEMO.BRK1023 : rc.material; addStock(outM, good, SLOC.FG01, 'B' + ri(2613100, 2613199), true)
    movement(MVT.C101GRSubcontract, outM, good, SLOC.JW01, SLOC.QI01, rc.challanNo); movement(MVT.C543ConsumedAtJobworker, rc.material, good + scrap, SLOC.JW01, '—', rc.challanNo)
    const allow = Math.floor(rc.qtySent * ruleParam('jwc', 'processLossAllowance', 'allowancePct') / 100); if (rc.scrapAtJobworker > allow) { const ex = rc.scrapAtJobworker - allow; dnRows.unshift({ debitNote: nextNo(NR.DN, 7100), vendor: rc.jobworker, reason: KIND.IncomingRejection, refDoc: rc.challanNo, amount: Math.round(ex * price(rc.material)), gst: Math.round(ex * price(rc.material) * GST_JW), status: ST.Draft, ...stamp }); toast(fill(T.excess, { n: ex }), 'warn') }
    addDoc(S.docType.jobworkReceipt, rc.challanNo, '', `${num(good)} / ${scrap}`, 'MM'); setRc(null); commit(); toast(fill(T.recvDone, { q: num(good), m: outM })) }
  const send = () => { const avail = sum(stockRows.filter(s => s.material === nm), s => s.unrestricted); if (nq > avail) { toast(fill(T.short, { n: num(avail), m: nm }), 'bad'); return }
    takeStock(nm, nq); movement(MVT.C541ToSubcontractor, nm, nq, SLOC.WP01, SLOC.JW01, ''); const no = nextNo('JWC', 26100)
    jwcRows.unshift({ challanNo: no, jobworker: nj, subconPo: '4500070' + ri(200, 299), material: nm, batch: 'B' + ri(2612000, 2612099), qtySent: nq, qtyReceived: 0, scrapAtJobworker: 0, balance: nq, sentOn: today(), dueBack1Yr: addDays(today(), 365), daysOut: 0, value: Math.round(nq * price(nm)), itc04Quarter: DEMO.Q3FY27, status: ST.Open, ...stamp })
    addDoc(S.docType.jobworkChallan, no, nj, `${num(nq)} × ${nm}`, 'MM'); setNw(false); commit(); toast(fill(T.created, { no, d: dd(addDays(today(), 365)) })) }
  return (
    <>
      <WorkbenchHeader wb="jobwork" actions={<Button variant="primary" onClick={() => setNw(true)}>{T.send}</Button>} />
      <Grid cols={4}>
        <StatCard label={T.open} value={rows.filter(j => j.balance > 0).length} />
        <StatCard label={T.pcs} value={num(sum(rows, j => j.balance))} hint={fill(T.value, { v: lakh(sum(rows, j => j.balance * price(j.material))) })} />
        <StatCard label={T.over} value={od.length} hint={T.deemed} tone={od.length ? 'dn' : 'up'} />
        <StatCard label={T.gst} value={lakh(sum(od, j => j.balance * price(j.material) * GST_JW))} hint={T.gstHint} tone={od.length ? 'dn' : ''} />
      </Grid>
      <div className="mt-2">{od.map(j => <RuleBox key={j.challanNo} r={runGuards('jwc', 'flag', j, {}, false)[0]} />)}</div>
      <Card className="mt-3"><Table rows={rows} rowTone={j => (j.daysOut > LIMIT && j.balance > 0 ? 'bad' : j.daysOut > WARN && j.balance > 0 ? 'warn' : '')} columns={[
        { key: 'c', label: T.challan, render: j => j.challanNo }, { key: 'j', label: T.jobworker, render: j => <span className="text-xs">{vname(j.jobworker)}</span> }, { key: 'm', label: T.material, nowrap: true, render: j => j.material },
        { key: 's', label: T.sent, numeric: true, render: j => num(j.qtySent) }, { key: 'r', label: T.received, numeric: true, render: j => num(j.qtyReceived) }, { key: 'x', label: T.scrap, numeric: true, render: j => num(j.scrapAtJobworker) },
        { key: 'b', label: T.balance, numeric: true, render: j => <b>{num(j.balance)}</b> }, { key: 'o', label: T.sentOn, render: j => dd(j.sentOn) },
        { key: 'd', label: T.daysOut, render: j => <div className="min-w-[120px]"><Progress value={j.daysOut} max={LIMIT} tone={j.daysOut > LIMIT ? 'bad' : j.daysOut > WARN ? 'warn' : 'ok'} /><span className="text-xs">{fill(T.days, { n: j.daysOut })}</span></div> },
        { key: 'i', label: T.itc, render: j => <span className="text-xs">{j.itc04Quarter}</span> }, { key: 't', label: T.status, render: j => <Badge value={j.status} /> },
        { key: 'a', label: '', render: j => (j.balance > 0 ? <Button size="sm" onClick={() => { setRc(j); setGood(j.balance); setScrap(0) }}>{T.receive}</Button> : null) }]} /></Card>
      <Card className="mt-3" title={T.summary}><Table rows={Object.entries(groupBy(rows, j => j.itc04Quarter)).sort()} columns={[
        { key: 'q', label: T.quarter, render: ([q]) => q }, { key: 'c', label: T.challans, numeric: true, render: ([, a]) => a.length }, { key: 's', label: T.qtySent, numeric: true, render: ([, a]) => num(sum(a, j => j.qtySent)) },
        { key: 'r', label: T.qtyRecv, numeric: true, render: ([, a]) => num(sum(a, j => j.qtyReceived)) }, { key: 'p', label: T.pending, numeric: true, render: ([, a]) => num(sum(a, j => j.balance)) }]} /></Card>
      <Modal open={!!rc} onClose={() => setRc(null)} title={rc ? fill(T.recvTitle, { no: rc.challanNo }) : ''} actions={<><Button onClick={() => setRc(null)}>{T.cancel}</Button><Button variant="primary" onClick={receive}>{T.post}</Button></>}>
        {rc && <><p className="mb-2 text-xs text-subtle">{fill(T.recvHint, { v: vname(rc.jobworker), b: num(rc.balance) })}</p><FormGrid>
          <Field label={T.good}><Input type="number" value={good} onChange={e => setGood(Number(e.target.value))} /></Field>
          <Field label={T.rej}><Input type="number" value={scrap} onChange={e => setScrap(Number(e.target.value))} /></Field>
          <Field label={T.vinv}><Input defaultValue={`RE/${ri(100, 999)}`} /></Field></FormGrid></>}
      </Modal>
      <Modal open={nw} onClose={() => setNw(false)} title={T.newTitle} actions={<><Button onClick={() => setNw(false)}>{T.cancel}</Button><Button variant="primary" onClick={send}>{T.createChallan}</Button></>}>
        <FormGrid>
          <Field label={T.jobworker}><Select value={nj} onChange={e => setNj(e.target.value)} options={vendRows.filter(v => v.category === KIND.Jobwork).map(v => ({ value: v.vendorNo, label: v.name }))} /></Field>
          <Field label={T.material}><Select value={nm} onChange={e => setNm(e.target.value)} options={jobworkMaterials} /></Field>
          <Field label={T.qty}><Input type="number" value={nq} onChange={e => setNq(Number(e.target.value))} /></Field>
        </FormGrid><p className="mt-2 text-xs text-subtle">{T.newHint} {money(nq * price(nm))}</p>
      </Modal>
    </>
  )
}
