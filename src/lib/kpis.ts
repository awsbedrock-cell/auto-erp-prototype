// Live KPI calculations from the entity data.
import { schedRows } from '../data/sched'
import { oeeRows } from '../data/oee'
import { arinvRows } from '../data/arinv'
import { invRows } from '../data/inv'
import { apinvRows } from '../data/apinv'
import { gstr2bRows } from '../data/gstr2b'
import { jwcRows } from '../data/jwc'
import { projRows } from '../data/proj'
import { gaugeRows } from '../data/gauge'
import { addDays, sum, today } from './format'
import { ST } from '../data/codes'

export function liveKpis() {
  const t = today()
  const past = schedRows.filter(s => s.deliveryDate < t)
  const otif = past.filter(s => s.dispatchedQty >= s.scheduledQty).length / Math.max(1, past.length) * 100
  const adh = sum(past, s => s.dispatchedQty) / Math.max(1, sum(past, s => s.scheduledQty)) * 100
  const week = oeeRows.filter(o => o.date >= addDays(t, -6))
  const oee = sum(week, o => o.oee) / Math.max(1, week.length)
  const dso = sum(arinvRows.filter(a => a.balance > 0), a => a.balance) / Math.max(1, sum(invRows, i => i.total)) * 40
  const ms = apinvRows.filter(a => a.daysTo45 != null)
  const msOk = ms.filter(a => a.status === ST.Paid || (a.daysTo45 ?? 0) >= 0).length / Math.max(1, ms.length) * 100
  const risk = sum(gstr2bRows.filter(g => g.match === ST.Mismatch || g.match === ST.NotIn2B), g => g.difference)
  const jw = jwcRows.filter(j => j.daysOut > 365 && j.balance > 0).length
  const adv = sum(projRows, p => p.advance)
  const cal = gaugeRows.filter(g => g.nextDue >= t).length / Math.max(1, gaugeRows.length) * 100
  return { otif, adh, oee, dso, msOk, risk, jw, adv, cal }
}
