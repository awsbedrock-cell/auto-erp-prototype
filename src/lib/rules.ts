// Rule engine: runs the declarative RuleSpec data attached to each entity (data/<entity>.ts).
// Named checks below are the only place business logic for guards lives.
import { ENTITIES } from '../data'
import type { Expr, Row, RuleSpec } from '../data/types'
import { validateRecord } from './validation'
import { daysBetween, fill, lakh, money, num, pd, today } from './format'
import { ruleText as T } from '../strings/rules'
import { session, recordRule } from '../store/session'
import { custRows } from '../data/cust'
import { saRows } from '../data/sa'
import { ppapRows } from '../data/ppap'
import { vendRows } from '../data/vend'
import { periodRows } from '../data/period'
import { bomRows } from '../data/bom'
import { dieRows } from '../data/die'
import { grnRows } from '../data/grn'
import { closeRows } from '../data/close'
import { apinvRows } from '../data/apinv'
import { fgStock, material, stockOf } from '../store/db'

export interface CheckResult { id: string; ok: boolean | 'warn'; msg: string; title: string }
export type Extra = Record<string, string | number | boolean | undefined>
type Check = (r: Row, x: Extra, rule: RuleSpec) => { ok: boolean | 'warn'; msg: string }
const n = (v: unknown) => Number(v) || 0
const s = (v: unknown) => String(v ?? '')
const ok = (msg: string) => ({ ok: true as const, msg })
const bad = (msg: string) => ({ ok: false as const, msg })

export const CHECKS: Record<string, Check> = {
  ppapApproved: r => { const p = ppapRows.find(x => x.customer === r.customer && x.material === r.material); return !p || p.pswStatus === 'Approved' || p.pswStatus === 'Interim' ? ok(T.ppapApprovedOk) : bad(fill(T.ppapApprovedBad, { material: s(r.material) })) },
  packingDone: r => r.packingLabels === 'Done' ? ok(T.packingDoneOk) : bad(T.packingDoneBad),
  pdiPassed: r => r.pdi === 'Pass' ? ok(T.pdiPassedOk) : bad(r.pdi === 'Fail' ? T.pdiFailed : T.pdiPending),
  creditWithinLimit: r => { const c = custRows.find(x => x.customerNo === r.customer); const sa = saRows.find(x => x.saNo === r.refDoc); if (!c) return ok(T.creditOk); const exp = c.creditExposure + n(r.qty) * (sa?.price ?? 0) * 1.18; return exp <= c.creditLimit || r.creditReleased ? ok(T.creditOk) : bad(fill(T.creditBad, { exposure: lakh(exp), limit: lakh(c.creditLimit) })) },
  fgStockAvailable: r => fgStock(s(r.material)) >= n(r.qty) ? ok(T.stockOk) : bad(fill(T.stockBad, { have: num(fgStock(s(r.material))), need: num(r.qty) })),
  vehicleFormat: (_r, x) => !/^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{4}$/.test(s(x.vehicle)) ? bad(T.vehicleBad) : !s(x.lr) ? bad(T.lrBad) : ok(T.vehicleOk),
  ewbValidity: (_r, x) => n(x.value) <= 50000 ? ok(T.ewbNotNeeded) : ok(fill(T.ewbOk, { days: Math.max(1, Math.ceil(n(x.km) / 200)), km: num(x.km) })),
  priceValid: r => { const sa = saRows.find(x => x.saNo === r.refDoc); return sa && sa.validTo >= today() ? ok(T.priceOk) : bad(T.priceBad) },
  gateEntryOpen: (_r, x) => x.gateEntry ? ok(fill(T.gateOk, { no: s(x.gateEntry) })) : bad(T.gateBad),
  heatNoForSteel: (_r, x) => !x.steel || (x.heat && x.coil) ? ok(T.heatOk) : bad(T.heatBad),
  challanUnique: (_r, x) => grnRows.some(g => g.vendor === x.vendor && g.challanNo === x.challan) ? bad(T.challanBad) : ok(T.challanOk),
  overDeliveryTolerance: (_r, x) => { const lim = n(x.poQty) * (x.steel ? 1.02 : 1); return n(x.qty) > lim ? bad(fill(T.overBad, { limit: num(lim) })) : ok(T.overOk) },
  approvedSupplier: (_r, x) => vendRows.find(v => v.vendorNo === x.vendor)?.approvedSupplierAsl === 'Not approved' && x.production ? bad(T.aslBad) : ok(T.aslOk),
  weighbridgeTolerance: (_r, x) => { const v = (n(x.net) - n(x.challanKg)) / (n(x.challanKg) || 1) * 100; return Math.abs(v) <= 0.5 ? ok(T.wbOk) : { ok: 'warn', msg: fill(T.wbBad, { net: num(x.net), debit: money((n(x.challanKg) - n(x.net)) * n(x.price)) }) } },
  defectsWithinAc: (_r, x) => x.decision !== 'Accept' || n(x.defects) <= n(x.ac) ? ok(T.acOk) : bad(fill(T.acBad, { defects: n(x.defects), ac: n(x.ac) })),
  millTcVerified: (r, x) => x.decision !== 'Accept' || !x.steel || r.millTc === 'Verified' ? ok(T.mtcOk) : bad(T.mtcBad),
  firstOffApproved: r => r.firstOff === 'Approved' ? ok(T.firstOffOk) : bad(T.firstOffBad),
  scrapReason: (_r, x) => n(x.scrap) > 0 && !x.reason ? bad(T.scrapReasonBad) : ok(T.scrapReasonOk),
  dieNotLocked: r => { const d = dieRows.find(x => x.dieNo === r.die); return d && d.strokesSincePm >= d.pmIntervalStrokes ? bad(fill(T.dieBad, { die: d.dieNo })) : ok(T.dieOk) },
  componentsAvailable: (r, x) => { const short = bomRows.filter(b => b.parent === r.material).map(b => ({ b, need: Math.ceil(n(x.qty) * b.qtyPer * (1 + b.componentScrap / 100)) })).filter(y => stockOf(y.b.component) < y.need); return short.length ? bad(fill(T.componentsBad, { list: short.map(y => `${y.b.component} need ${num(y.need)}, have ${num(stockOf(y.b.component))}`).join('; ') })) : ok(T.componentsOk) },
  vendorNotBlocked: r => vendRows.find(v => v.vendorNo === r.vendor)?.status === 'Blocked' ? bad(T.vendorBlockedBad) : ok(T.okGeneric),
  invoiceNotBlocked: r => r.status === 'Blocked' ? bad(fill(T.invoiceBlockedBad, { reason: s(r.block) })) : ok(T.okGeneric),
  panGstinValidated: r => vendRows.find(v => v.vendorNo === r.vendor)?.panGstinValidated === 'No' ? bad(T.kycBad) : ok(T.okGeneric),
  makerChecker: (r, x) => { const maker = s(x.maker ?? r.createdBy); return maker && maker === session.role ? bad(fill(T.makerCheckerBad, { maker })) : ok(T.makerCheckerOk) },
  allElementsDone: r => n(r.elementsDone) >= 18 ? ok(T.elementsOk) : bad(fill(T.elementsBad, { open: 18 - n(r.elementsDone) })),
  stepFilled: (_r, x) => s(x.text).trim() ? ok(T.stepOk) : bad(fill(T.stepBad, { step: s(x.step) })),
  within365Days: r => n(r.daysOut) > 365 && n(r.balance) > 0 ? bad(fill(T.within365Bad, { no: s(r.challanNo), qty: num(r.balance), days: n(r.daysOut), gst: money(n(r.balance) * (material(s(r.material))?.standardPrice ?? 0) * 0.18) })) : ok(T.within365Ok),
  withinBudget: (r, x) => n(r.committed) + n(x.amount) > n(r.budget) ? bad(fill(T.budgetBad, { over: money(n(r.committed) + n(x.amount) - n(r.budget)) })) : ok(T.budgetOk),
  feasibilitySigned: r => r.stage === 'Feasibility' && r.feasibility === 'Not feasible' ? bad(T.feasBad) : ok(T.feasOk),
  lossReasonGiven: (_r, x) => x.reason ? ok(T.lossOk) : bad(T.lossBad),
  gstinContainsPan: r => r.gstin && r.pan && s(r.gstin).slice(2, 12) !== r.pan ? bad(T.panInGstinBad) : ok(T.okGeneric),
  udyamForMsme: r => /Micro|Small|Medium/.test(s(r.msmeClass)) && !r.udyamNo ? bad(T.udyamBad) : ok(T.okGeneric),
  reasonForStoppage: r => n(r.minutes) > 5 && !r.category ? bad(T.stoppageBad) : ok(T.okGeneric),
  pcrApproved: r => r.approval === 'Approved' ? ok(T.pcrOk) : bad(T.pcrBad),
  closeTasksDone: () => { const o = closeRows.filter(c => c.status !== 'Done').length; return o ? bad(fill(T.closeTasksBad, { n: o })) : ok(T.okGeneric) },
  noMsmeOverdue: () => { const o = apinvRows.filter(a => a.daysTo45 != null && a.daysTo45 < 0 && a.status !== 'Paid').length; return o ? bad(fill(T.msmeOverdueBad, { n: o })) : ok(T.okGeneric) },
  dateOrder: (r, _x, rule) => r[rule.field!] && r[rule.other!] && s(r[rule.other!]) < s(r[rule.field!]) ? bad(fill(T.dateOrderBad, { to: rule.other!, from: rule.field! })) : ok(T.okGeneric),
  refExists: (r, _x, rule) => { const v = r[rule.field!]; if (v === '' || v == null || !ENTITIES[rule.ref!]) return ok(T.okGeneric); const d = ENTITIES[rule.ref!]; return d.rows.some(x => s(x[d.meta.idField]) === s(v)) ? ok(T.okGeneric) : bad(fill(T.refBad, { entity: d.meta.title })) },
  periodOpen: (r, _x, rule) => { const v = s(r[rule.field!]); if (!v) return ok(T.okGeneric); const p = pd(v); const lab = p.toLocaleString('en-US', { month: 'short' }) + '-' + String(p.getFullYear()).slice(2); const per = periodRows.find(x => x.period === lab); return per && per.status === 'Closed' ? bad(fill(T.periodBad, { period: lab })) : ok(T.okGeneric) },
}

const evalExpr = (e: Expr | string | number, r: Row): number => {
  if (typeof e === 'number') return e
  if (typeof e === 'string') return n(r[e])
  const a = e.args.map(x => (e.op === 'daysSince' && typeof x === 'string' ? 0 : evalExpr(x, r)))
  switch (e.op) {
    case 'add': return a.reduce((p, c) => p + c, 0)
    case 'sub': return a.slice(1).reduce((p, c) => p - c, a[0])
    case 'mul': return a.reduce((p, c) => p * c, 1)
    case 'div': return a[0] / (a[1] || 1)
    case 'daysSince': return r[String(e.args[0])] ? Math.max(0, daysBetween(s(r[String(e.args[0])]), today())) : 0
  }
}
export const computeValue = (rule: RuleSpec, r: Row) => (rule.expr ? Math.round(evalExpr(rule.expr, r) * 100) / 100 : 0)

/** Apply compute rules that write into real fields. */
export function applyComputes(key: string, r: Row) {
  for (const rule of ENTITIES[key].rules) if (rule.kind === 'compute' && rule.target && rule.target in r) r[rule.target] = computeValue(rule, r)
}

/** Run every guard for an action ('save', 'pgi', 'post', …) and record what fired. */
export function runGuards(key: string, on: string, obj: object, x: Extra = {}, record = true): CheckResult[] {
  const r = obj as Row
  return ENTITIES[key].rules.filter(rule => rule.kind === 'guard' && rule.on === on && rule.check && CHECKS[rule.check]).map(rule => {
    const res = CHECKS[rule.check!](r, x, rule); if (record) recordRule(rule.id, res.ok, res.msg, rule.title)
    return { id: rule.id, ok: res.ok, msg: res.msg, title: rule.title }
  })
}
export const allPass = (rs: CheckResult[]) => rs.every(r => r.ok !== false)

/** Full save validation: spec + unique + guards. Returns {field|ruleId: message}. */
export function validateSave(key: string, r: Row, isNew: boolean, index?: number): Record<string, string> {
  const d = ENTITIES[key]
  const errs: Record<string, string> = { ...validateRecord(r as Record<string, unknown>, d.spec) }
  for (const rule of d.rules.filter(x => x.kind === 'unique' && x.fields)) {
    const f = rule.fields!; const dup = d.rows.some((x, i) => (isNew || i !== index) && f.every(k => s(x[k]) === s(r[k]) && s(r[k]) !== ''))
    if (dup) errs[f[f.length - 1]] = `${rule.id} ${T.duplicateBad}`
  }
  for (const res of runGuards(key, 'save', r, {}, false)) if (res.ok === false) {
    const rule = d.rules.find(x => x.id === res.id)!; errs[rule.field ?? rule.other ?? res.id] = `${res.id} ${res.msg}`
  }
  return errs
}
export function nextNumber(key: string) {
  const d = ENTITIES[key]; const rule = d.rules.find(r => r.kind === 'numbering'); if (!rule) return ''
  const p = rule.prefix ?? ''; const nums = d.rows.map(r => Number(s(r[d.meta.idField]).slice(p.length))).filter(x => !Number.isNaN(x))
  return p + ((nums.length ? Math.max(...nums) : rule.start ?? 1000) + 1)
}
export function deleteBlockers(key: string, id: string): string[] {
  const out: string[] = []
  for (const d of Object.values(ENTITIES)) for (const f of d.meta.fields.filter(f => f.ref === key)) { const c = d.rows.filter(r => s(r[f.name]) === id).length; if (c) out.push(`${c} in ${d.meta.title}`) }
  return out
}
/** Time-based flags (overdue dates, open > 30 days) for list tinting. */
export function isFlagged(key: string, r: Row) {
  const d = ENTITIES[key]; const t = today()
  for (const rule of d.rules.filter(x => x.kind === 'flag')) {
    const st = d.meta.fields.find(f => f.kind === 'st'); const v = st ? s(r[st.name]) : ''
    if (/Closed|Paid|Cleared|Delivered|Done|Settled|Returned|Realised|Calibrated|Posted|Approved/.test(v)) continue
    if (rule.check === 'overdue' && r[rule.field!] && s(r[rule.field!]) < t) return true
    if (rule.check === 'openTooLong' && /^(Open|Pending|Draft|Created|Planned|In process|Partial)$/.test(v) && r.createdOn && daysBetween(s(r.createdOn), t) > n(rule.value)) return true
  }
  return false
}
export const RULE_CLASSES = ['numbering', 'field validation', 'status flow', 'completeness / maker-checker', 'computed / derived', 'cross-entity effects', 'ledger / settlement', 'time-based jobs', 'access', 'audit / versioning', 'referential integrity', 'idempotency / duplicates'] as const
export function coverage(key: string) {
  const d = ENTITIES[key]; const by = Object.fromEntries(RULE_CLASSES.map(c => [c, d.rules.filter(r => r.cls === c)]))
  const n2 = RULE_CLASSES.filter(c => by[c].length).length
  return { byClass: by, n: n2, pct: Math.round(n2 / 12 * 100), pending: d.meta.transactional && n2 / 12 < 0.8 }
}
