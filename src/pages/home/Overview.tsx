import { useState } from 'react'
import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { session, useStore } from '../../store/session'
import { liveKpis } from '../../lib/kpis'
import { dd, fill, lakh, money, num, today } from '../../lib/format'
import { dlvRows } from '../../data/dlv'
import { custRows } from '../../data/cust'
import { saRows } from '../../data/sa'
import { dieRows } from '../../data/die'
import { apinvRows } from '../../data/apinv'
import { vendRows } from '../../data/vend'
import { jwcRows } from '../../data/jwc'
import { ppapRows } from '../../data/ppap'
import { gaugeRows } from '../../data/gauge'
import { wcRows } from '../../data/wc'
import { oeeRows } from '../../data/oee'
import { Badge, Card, Grid, LinkButton, Notice, PageHeader, Split, StatCard, Table, Button } from '../../components/ui'
import { ScreenRules } from '../../components/governance/ScreenRules'
import { DEMO, ST } from '../../data/codes'
import { ruleParam } from '../../lib/rules'

type Alert = { tone: 'bad' | 'warn'; text: string; to: string }
export function Overview() {
  useStore()
  const T = S.overview; const k = liveKpis(); const [all, setAll] = useState(false)
  const alerts: Alert[] = []
  dlvRows.filter(d => d.status === ST.Open).forEach(d => {
    const c = custRows.find(x => x.customerNo === d.customer); const sa = saRows.find(x => x.saNo === d.refDoc)
    if (c && c.creditExposure + d.qty * (sa?.price ?? 0) * ruleParam('dlv', 'creditWithinLimit', 'gstFactor', 1) > c.creditLimit && !d.creditReleased) alerts.push({ tone: 'bad', to: '/w/dispatch', text: fill(T.aCredit, { dlv: d.deliveryNo, cust: c.name, exp: lakh(c.creditExposure), limit: lakh(c.creditLimit) }) })
    if (d.pdi !== ST.Pass) alerts.push({ tone: 'warn', to: '/w/dispatch', text: fill(T.aPdi, { pdi: d.pdi, dlv: d.deliveryNo, mat: d.material }) })
  })
  dieRows.filter(d => d.strokesSincePm / d.pmIntervalStrokes * 100 >= ruleParam('die', 'diePmDue', 'warnPct')).forEach(d => alerts.push({ tone: d.strokesSincePm >= d.pmIntervalStrokes ? 'bad' : 'warn', to: '/w/dies', text: fill(T.aDie, { die: d.dieNo, pct: Math.round(d.strokesSincePm / d.pmIntervalStrokes * 100), strokes: num(d.strokesSincePm) }) }))
  apinvRows.filter(a => a.status !== ST.Paid && a.daysTo45 != null && a.daysTo45 <= 10).forEach(a => alerts.push({ tone: (a.daysTo45 ?? 0) < 0 ? 'bad' : 'warn', to: '/w/payrun', text: fill(T.aMsme, { inv: a.vendorInvoiceNo, vendor: vendRows.find(v => v.vendorNo === a.vendor)?.name ?? '', days: (a.daysTo45 ?? 0) < 0 ? fill(T.aMsmePast, { n: Math.abs(a.daysTo45 ?? 0) }) : fill(T.aMsmeLeft, { n: a.daysTo45 ?? 0 }), amt: money(a.netPayable) }) }))
  jwcRows.filter(j => j.balance > 0 && j.daysOut > 300).forEach(j => alerts.push({ tone: j.daysOut > 365 ? 'bad' : 'warn', to: '/w/jobwork', text: fill(T.aJw, { no: j.challanNo, vendor: vendRows.find(v => v.vendorNo === j.jobworker)?.name ?? '', days: j.daysOut, qty: num(j.balance) }) }))
  ppapRows.filter(p => p.pswStatus === ST.Pending).forEach(p => alerts.push({ tone: 'bad', to: '/w/ppap', text: fill(T.aPpap, { mat: p.material, cust: custRows.find(c => c.customerNo === p.customer)?.name ?? '' }) }))
  gaugeRows.filter(g => g.nextDue < today()).slice(0, 3).forEach(g => alerts.push({ tone: 'warn', to: '/e/gauge', text: fill(T.aGauge, { g: g.gauge, desc: g.description, date: dd(g.nextDue) }) }))
  const wcs = wcRows.filter(w => session.plant === DEMO.AllPlants || w.plant === session.plant)
  return (
    <>
      <PageHeader title={T.title} subtitle={fill(T.sub, { company: session.company, date: dd(today()), role: session.role })} actions={<><LinkButton to="/w/walker">{T.runScenario}</LinkButton><LinkButton variant="primary" to="/w/dispatch">{T.dispatch}</LinkButton></>} />
      <ScreenRules workbench="overview" title={T.title} />
      <Grid cols={4}>
        <StatCard label={T.otif} value={k.otif.toFixed(0) + '%'} hint={T.t96} tone={k.otif < 96 ? 'dn' : 'up'} />
        <StatCard label={T.oee} value={k.oee.toFixed(1) + '%'} hint={T.t68} tone={k.oee < 68 ? 'dn' : 'up'} />
        <StatCard label={T.msme} value={k.msOk.toFixed(0) + '%'} hint={T.t100} tone={k.msOk < 100 ? 'dn' : 'up'} />
        <StatCard label={T.gst} value={lakh(k.risk)} hint={T.mismatches} tone="dn" />
      </Grid>
      <div className="mt-3"><Split>
        <Card title={T.attention} right={<Badge value={alerts.length} tone="bad" />}>
          {(all ? alerts : alerts.slice(0, 6)).map((a, i) => <Notice key={i} tone={a.tone}>{a.text} <Link to={a.to} className="font-medium text-primary">{T.open}</Link></Notice>)}
          {!all && alerts.length > 6 && <Button size="sm" onClick={() => setAll(true)}>{fill(T.showAll, { n: alerts.length })}</Button>}
        </Card>
        <Card title={T.lineStatus}>
          <Table rows={wcs} columns={[
            { key: 'w', label: T.wc, render: w => <>{w.workCentre} <span className="text-xs text-subtle">{w.description}</span></> },
            { key: 's', label: T.status, render: w => <Badge value={w.status} /> },
            { key: 'o', label: T.oeeToday, numeric: true, render: w => { const o = oeeRows.find(x => x.workCentre === w.workCentre && x.date === today()); return o ? <span className={o.oee < w.stdOeeTarget ? 'text-bad' : ''}>{o.oee}%</span> : '—' } }]} />
        </Card>
      </Split></div>
    </>
  )
}
