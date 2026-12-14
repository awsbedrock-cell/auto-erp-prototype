import { S } from '../../strings'
import { businessKpis } from '../../data/bpml'
import { liveKpis } from '../../lib/kpis'
import { groupBy, lakh, rnd } from '../../lib/format'
import { Badge, Card, LineChart } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'

export function Kpi() {
  const k = liveKpis()
  const live: Record<string, string> = { 'On-time in-full (OTIF)': k.otif.toFixed(0) + '%', 'Schedule adherence': k.adh.toFixed(0) + '%', OEE: k.oee.toFixed(0) + '%', 'MSME paid within 45 days': k.msOk.toFixed(0) + '%', 'GST input at risk': lakh(k.risk), 'Jobwork stock aging': `${k.jw}`, 'Tooling advance outstanding': lakh(k.adv), 'Calibration compliance': k.cal.toFixed(0) + '%', 'DSO (days sales outstanding)': k.dso.toFixed(0) }
  const g = groupBy(businessKpis, x => x.m)
  return (
    <>
      <WorkbenchHeader wb="kpi" />
      {Object.entries(g).map(([m, list]) => (
        <div key={m}><h2 className="mb-2 mt-4">{S.modules[m]}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{list.map(x => {
            const base = parseFloat(String(x.ex).replace(/[^0-9.]/g, '')) || 1; const tr = S.kpi.months.map(() => +(base * (0.9 + rnd() * 0.2)).toFixed(1)); tr[5] = base
            return <Card key={x.k} title={<span className="text-[12.5px] font-medium text-subtle">{x.k}</span>} right={<Badge value={live[x.k] ? S.kpi.live : S.kpi.sample} tone={live[x.k] ? 'ok' : 'mute'} />}>
              <div className="text-[25px] font-bold">{live[x.k] ?? x.ex}</div><LineChart height={60} series={[{ name: x.k, values: tr }]} labels={[...S.kpi.months]} format={() => ''} />
              <div className="text-xs text-subtle">{x.f}</div><div className="text-xs">{x.freq} · {x.own} · <span className="text-subtle">{x.src}</span></div></Card>
          })}</div></div>))}
    </>
  )
}
