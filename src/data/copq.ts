// Entity: Cost of poor quality — QM08 - Quality Reports. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CostOfPoorQuality {
  month: string
  category: string
  amount: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const copqMeta: EntityMeta = {"key":"copq","file":"copq","type":"CostOfPoorQuality","title":"Cost of poor quality","module":"QM","area":"QM08 - Quality Reports","idField":"month","master":false,"report":true,"transactional":false,"origins":["QM08A01-02"],"fields":[{"name":"month","label":"Month","kind":"pick","options":["Sep-26","Oct-26","Nov-26"]},{"name":"category","label":"Category","kind":"pick","options":["Internal scrap","Rework","Customer rejection","Warranty","Sorting at OEM","Premium freight"]},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Final"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const copqSpec: EntitySpec = {"month":{"label":"Month","required":true,"enum":["Sep-26","Oct-26","Nov-26"]},"category":{"label":"Category","enum":["Internal scrap","Rework","Customer rejection","Warranty","Sorting at OEM","Premium freight"]},"amount":{"label":"Amount ₹","type":"money","min":0},"status":{"label":"Status","enum":["Final"]}}

export const copqRules: RuleSpec[] = [{"origin":"QM08A01-02","id":"COPQ-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM08A01-02","id":"COPQ-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Final"],"title":"Status flow","logic":"Final"},{"origin":"QM08A01-02","id":"COPQ-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM08A01-02","id":"COPQ-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"QM08A01-02","id":"COPQ-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"QM08A01-02","id":"COPQ-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"QM08A01-02","id":"COPQ-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Quality Head"},{"origin":"QM08A01-02","id":"COPQ-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const copqRows: CostOfPoorQuality[] = [
  {"month":"Sep-26","category":"Customer rejection","amount":258583.5,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-10-22","changedOn":"2026-12-14"},
  {"month":"Sep-26","category":"Premium freight","amount":250666,"status":"Final","createdBy":"M. Joshi","createdOn":"2026-09-23","changedOn":"2026-11-30"},
  {"month":"Nov-26","category":"Rework","amount":97753.5,"status":"Final","createdBy":"A. Verma","createdOn":"2026-11-04","changedOn":"2026-12-11"},
  {"month":"Oct-26","category":"Sorting at OEM","amount":38580.5,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-10-08","changedOn":"2026-12-09"},
  {"month":"Sep-26","category":"Warranty","amount":125046.5,"status":"Final","createdBy":"H. Mehta","createdOn":"2026-08-31","changedOn":"2026-12-03"},
  {"month":"Nov-26","category":"Customer rejection","amount":129094,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-12-10","changedOn":"2026-11-30"},
  {"month":"Oct-26","category":"Customer rejection","amount":252218.5,"status":"Final","createdBy":"H. Mehta","createdOn":"2026-11-17","changedOn":"2026-12-03"},
  {"month":"Oct-26","category":"Customer rejection","amount":60345.5,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-11-22","changedOn":"2026-12-08"},
  {"month":"Sep-26","category":"Premium freight","amount":316938.5,"status":"Final","createdBy":"R. Sharma","createdOn":"2026-10-03","changedOn":"2026-12-09"},
  {"month":"Oct-26","category":"Premium freight","amount":382840.5,"status":"Final","createdBy":"R. Sharma","createdOn":"2026-09-16","changedOn":"2026-11-21"},
  {"month":"Nov-26","category":"Sorting at OEM","amount":237052.5,"status":"Final","createdBy":"P. Iyer","createdOn":"2026-11-06","changedOn":"2026-11-17"},
  {"month":"Oct-26","category":"Premium freight","amount":284376.5,"status":"Final","createdBy":"R. Sharma","createdOn":"2026-11-20","changedOn":"2026-11-24"},
  {"month":"Nov-26","category":"Internal scrap","amount":158799.5,"status":"Final","createdBy":"N. Gupta","createdOn":"2026-12-02","changedOn":"2026-12-13"},
  {"month":"Oct-26","category":"Sorting at OEM","amount":350501.5,"status":"Final","createdBy":"P. Iyer","createdOn":"2026-11-12","changedOn":"2026-11-23"},
  {"month":"Oct-26","category":"Internal scrap","amount":248670.5,"status":"Final","createdBy":"K. Reddy","createdOn":"2026-12-05","changedOn":"2026-11-30"},
  {"month":"Oct-26","category":"Sorting at OEM","amount":96285,"status":"Final","createdBy":"M. Joshi","createdOn":"2026-08-26","changedOn":"2026-12-03"},
  {"month":"Oct-26","category":"Sorting at OEM","amount":343563,"status":"Final","createdBy":"T. Nair","createdOn":"2026-09-14","changedOn":"2026-12-04"},
  {"month":"Oct-26","category":"Premium freight","amount":399041,"status":"Final","createdBy":"T. Nair","createdOn":"2026-08-23","changedOn":"2026-11-22"}
]
