import { useState } from 'react'
import { S } from '../../strings'
import { gstr2bRows, type Gstr2bLine } from '../../data/gstr2b'
import { vendRows } from '../../data/vend'
import { rcmRows } from '../../data/rcm'
import { dd, fill, groupBy, money, sum, today } from '../../lib/format'
import { audit, commit, nextNo, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Field, Grid, Modal, RuleBox, Select, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, NR, ST } from '../../data/codes'

const KINDS = ['Matched', ST.Mismatch, ST.NotIn2B, ST.NotInBooks]
export function Gstr() {
  useStore()
  const T = S.gstr; const [f, setF] = useState(''); const [cur, setCur] = useState<Gstr2bLine | null>(null); const [act, setAct] = useState('')
  const rows = gstr2bRows.filter(g => !f || g.match === f); const c = groupBy(gstr2bRows, g => g.match)
  const risk = sum(gstr2bRows.filter(g => g.match === ST.Mismatch || g.match === ST.NotIn2B), g => g.difference)
  const opts = cur?.match === ST.NotInBooks ? [T.aBook, T.aIgnore] : [T.aAmend, T.aCorrect, T.aReverse]
  const save = () => { if (!cur) return; const a = act || opts[0]
    if (a === T.aBook || a === T.aCorrect) { cur.taxBooks = cur.tax2b; cur.taxableBooks = cur.taxable2b; cur.difference = 0; cur.match = ST.Matched }
    else if (a === T.aReverse) { rcmRows.unshift({ entry: nextNo(NR.Rcm, 200), type: KIND.Rule37Reversal180DaysUnpaid, base: cur.taxableBooks, tax: cur.taxBooks, period: DEMO.Nov26, status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() }); cur.match = ST.Matched; cur.difference = 0 }
    else cur.status = T.followUp
    audit(a, cur.invoiceNo); setCur(null); commit() }
  const remind = () => { const vs = [...new Set(gstr2bRows.filter(g => g.match === ST.NotIn2B).map(g => vendRows.find(v => v.vendorNo === g.vendor)?.name ?? ''))]; toast(fill(T.reminded, { n: vs.length, list: vs.join(', ') }), 'warn') }
  return (
    <>
      <WorkbenchHeader wb="gstr" actions={<Button onClick={remind}>{T.remind}</Button>} />
      <Grid cols={4}>{KINDS.map(k => <StatCard key={k} label={k} value={(c[k] ?? []).length} hint={fill(T.tax, { v: money(sum(c[k] ?? [], g => (k === ST.NotInBooks ? g.tax2b : g.taxBooks))) })} tone={k === ST.Matched ? 'up' : 'dn'} />)}</Grid>
      <RuleBox r={{ id: 'R-FI-26', ok: risk > 0 ? 'warn' : true, title: T.title, msg: fill(T.risk, { v: money(risk) }) }} />
      <Card className="mt-3">
        <div className="mb-2 flex flex-wrap gap-1.5">{['', ...KINDS].map(k => <Button key={k} size="sm" variant={f === k ? 'primary' : 'default'} onClick={() => setF(k)}>{k || T.all}</Button>)}</div>
        <Table rows={rows} rowTone={g => (g.match === ST.Matched ? '' : 'warn')} columns={[
          { key: 'g', label: T.gstin, render: g => <span className="text-xs">{g.supplierGstin}</span> }, { key: 'v', label: T.vendor, render: g => <span className="text-xs">{vendRows.find(v => v.vendorNo === g.vendor)?.name ?? '—'}</span> },
          { key: 'i', label: T.invoice, render: g => g.invoiceNo }, { key: 'd', label: T.date, render: g => dd(g.invoiceDate) }, { key: 't', label: T.t2b, numeric: true, render: g => money(g.taxable2b) },
          { key: 'x', label: T.x2b, numeric: true, render: g => money(g.tax2b) }, { key: 'b', label: T.xb, numeric: true, render: g => money(g.taxBooks) }, { key: 'f', label: T.diff, numeric: true, render: g => <span className={g.difference ? 'text-bad' : ''}>{money(g.difference)}</span> },
          { key: 'm', label: T.match, render: g => <Badge value={g.match} /> }, { key: 'a', label: '', render: g => (g.match !== 'Matched' ? <Button size="sm" onClick={() => { setAct(''); setCur(g) }}>{T.resolve}</Button> : null) }]} />
      </Card>
      <Modal open={!!cur} onClose={() => setCur(null)} title={fill(T.resolveTitle, { inv: cur?.invoiceNo ?? '' })} actions={<><Button onClick={() => setCur(null)}>{T.cancel}</Button><Button variant="primary" onClick={save}>{T.save}</Button></>}>
        <p className="mb-2">{fill(T.status, { m: cur?.match ?? '', d: money(cur?.difference ?? 0) })}</p><Field label={T.action}><Select value={act || opts[0]} onChange={e => setAct(e.target.value)} options={opts} /></Field>
      </Modal>
    </>
  )
}
