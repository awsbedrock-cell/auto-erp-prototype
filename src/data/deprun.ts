// Entity: Depreciation runs — FI06 - Asset Accounting. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface DepreciationRun {
  run: string
  period: string
  assets: number
  depreciation: number
  errors: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const deprunMeta: EntityMeta = {"key":"deprun","file":"deprun","type":"DepreciationRun","title":"Depreciation runs","module":"FI","area":"FI06 - Asset Accounting","idField":"run","master":false,"report":true,"transactional":false,"origins":["FI06A02-01"],"fields":[{"name":"run","label":"Run","kind":"pick","options":["Book (Companies Act)","Income Tax"]},{"name":"period","label":"Period","kind":"pick","options":["Sep-26","Oct-26","Nov-26"]},{"name":"assets","label":"Assets","kind":"qty"},{"name":"depreciation","label":"Depreciation ₹","kind":"money"},{"name":"errors","label":"Errors","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Posted","Test run"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const deprunSpec: EntitySpec = {"run":{"label":"Run","required":true,"enum":["Book (Companies Act)","Income Tax"]},"period":{"label":"Period","enum":["Sep-26","Oct-26","Nov-26"]},"assets":{"label":"Assets","type":"number","min":0},"depreciation":{"label":"Depreciation ₹","type":"money","min":0},"errors":{"label":"Errors","type":"number","min":0},"status":{"label":"Status","enum":["Posted","Test run"]}}

export const deprunRules: RuleSpec[] = [{"origin":"FI06A02-01","id":"R-FI-29","cls":"computed / derived","kind":"policy","title":"Depreciation – two books","logic":"Companies Act SLM and Income Tax WDV run in parallel areas."},{"origin":"FI06A02-01","id":"DEPRUN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI06A02-01","id":"DEPRUN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted","Test run"],"title":"Status flow","logic":"Posted → Test run"},{"origin":"FI06A02-01","id":"DEPRUN-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI06A02-01","id":"DEPRUN-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI06A02-01","id":"DEPRUN-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI06A02-01","id":"DEPRUN-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI06A02-01","id":"DEPRUN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Finance"},{"origin":"FI06A02-01","id":"DEPRUN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const deprunRows: DepreciationRun[] = [
  {"run":"Book (Companies Act)","period":"Sep-26","assets":375,"depreciation":5703395,"errors":2,"status":"Test run","createdBy":"K. Reddy","createdOn":"2026-10-03","changedOn":"2026-12-13"},
  {"run":"Income Tax","period":"Sep-26","assets":277,"depreciation":3539375,"errors":0,"status":"Test run","createdBy":"M. Joshi","createdOn":"2026-12-05","changedOn":"2026-11-21"},
  {"run":"Income Tax","period":"Sep-26","assets":327,"depreciation":4773843,"errors":0,"status":"Posted","createdBy":"P. Iyer","createdOn":"2026-08-19","changedOn":"2026-11-25"},
  {"run":"Book (Companies Act)","period":"Sep-26","assets":230,"depreciation":2447065.5,"errors":1,"status":"Test run","createdBy":"N. Gupta","createdOn":"2026-08-16","changedOn":"2026-11-30"},
  {"run":"Income Tax","period":"Nov-26","assets":370,"depreciation":4588691,"errors":2,"status":"Posted","createdBy":"P. Iyer","createdOn":"2026-10-13","changedOn":"2026-11-20"},
  {"run":"Book (Companies Act)","period":"Sep-26","assets":263,"depreciation":2426105,"errors":1,"status":"Posted","createdBy":"K. Reddy","createdOn":"2026-10-19","changedOn":"2026-11-15"}
]
