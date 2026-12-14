import { S } from '../../strings'
import { notifRows, type MaintenanceNotification } from '../../data/notif'
import { eqRows } from '../../data/eq'
import { moRows } from '../../data/mo'
import { mttrRows } from '../../data/mttr'
import { pmcompRows } from '../../data/pmcomp'
import { matRows } from '../../data/mat'
import { wcRows } from '../../data/wc'
import { demoPeople } from '../../data/demo'
import { dd, fill, pick, ri, sum, today } from '../../lib/format'
import { takeStock } from '../../store/db'
import { audit, commit, nextNo, recordRule, session, toast, useStore } from '../../store/session'
import { Badge, Button, Grid, Kanban, StatCard } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { KIND, MTYPE, NR, ST } from '../../data/codes'

export function Maintenance() {
  useStore()
  const T = S.maint; const n = [...notifRows].sort((a, b) => b.reportedAt.localeCompare(a.reportedAt))
  const act = (x: MaintenanceNotification) => { const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
    if (x.status === ST.Open) { const sp = matRows.find(m => m.type === MTYPE.SPR)!; const mo = nextNo(NR.MO, 401000)
      moRows.unshift({ order: mo, type: KIND.PM01Breakdown, equipment: x.equipment, notification: x.notification, plannedCost: sp.standardPrice + 4000, actualCost: 0, sparesIssued: 1, technician: pick(demoPeople), start: today(), status: ST.Released, ...stamp })
      takeStock(sp.material, 1); x.status = ST.InProcess; x.orderNo = mo; toast(fill(T.ordered, { o: mo, s: sp.material })) }
    else { const mo = moRows.find(o => o.order === x.orderNo); if (mo) { mo.actualCost = mo.plannedCost + ri(500, 3000); mo.status = ST.Completed } x.status = ST.Closed; const wc = wcRows.find(w => w.status === ST.Breakdown); if (wc) wc.status = ST.Running; recordRule('R-PM-02', true, x.notification, T.close); toast(T.closed) }
    audit(x.status, x.notification); commit() }
  return (
    <>
      <WorkbenchHeader wb="maint" />
      <Grid cols={4}>
        <StatCard label={T.mttr} value={fill(T.h, { n: (sum(mttrRows, r => r.mttrHrs) / mttrRows.length).toFixed(1) })} hint={T.tMttr} />
        <StatCard label={T.mtbf} value={fill(T.h, { n: (sum(mttrRows, r => r.mtbfHrs) / mttrRows.length).toFixed(0) })} hint={T.tMtbf} />
        <StatCard label={T.openBd} value={n.filter(x => x.status !== ST.Closed && x.breakdown === ST.Yes).length} />
        <StatCard label={T.pmc} value={(sum(pmcompRows, r => r.compliance) / pmcompRows.length).toFixed(0) + '%'} hint={T.tPmc} />
      </Grid>
      <div className="mt-3"><Kanban columns={T.cols.map(c => ({ key: c, title: c, count: n.filter(x => x.status === c).length, items: n.filter(x => x.status === c).slice(0, 8).map(x => (
        <div key={x.notification}><div className="flex items-center gap-2"><b className="flex-1">{x.notification}</b>{x.breakdown === ST.Yes && <Badge value={T.breakdown} tone="bad" />}</div>
          {eqRows.find(e => e.equipment === x.equipment)?.description} · {x.problem}<div className="text-xs text-subtle">{fill(T.meta, { d: dd(x.reportedAt), h: x.downtimeHrs, by: x.reportedBy })}</div>
          {c !== ST.Closed && <Button size="sm" className="mt-1" onClick={() => act(x)}>{c === ST.Open ? T.createOrder : T.close}</Button>}</div>)) }))} /></div>
    </>
  )
}
