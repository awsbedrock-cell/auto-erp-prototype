// Entity: Budget supplements — PS02 - Planning and Budget. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface BudgetSupplement {
  request: string
  project: string
  amount: number
  reason: string
  approval: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const budsupMeta: EntityMeta = {"key":"budsup","file":"budsup","type":"BudgetSupplement","title":"Budget supplements","module":"PS","area":"PS02 - Planning and Budget","idField":"request","master":false,"report":false,"transactional":true,"origins":["PS02A01-03"],"fields":[{"name":"request","label":"Request","kind":"id","prefix":"BSR-"},{"name":"project","label":"Project","kind":"ref","ref":"proj"},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"reason","label":"Reason","kind":"pick","options":["Additional die station","ECN from OEM","Trial failure rework","Price escalation"]},{"name":"approval","label":"Approval","kind":"st","options":["Approved","Pending","Rejected"]},{"name":"status","label":"Status","kind":"st","options":["Open","Closed"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const budsupSpec: EntitySpec = {"request":{"label":"Request","required":true},"project":{"label":"Project","required":true},"amount":{"label":"Amount ₹","type":"money","min":0},"reason":{"label":"Reason","enum":["Additional die station","ECN from OEM","Trial failure rework","Price escalation"]},"approval":{"label":"Approval","enum":["Approved","Pending","Rejected"]},"status":{"label":"Status","enum":["Open","Closed"]}}

export const budsupRules: RuleSpec[] = [{"origin":"PS02A01-03","id":"R-PS-03","cls":"completeness / maker-checker","kind":"policy","title":"Supplementary budget approval","logic":"Any budget supplement needs CFO approval with reason."},{"origin":"PS02A01-03","id":"BUDSUP-NUM","cls":"numbering","kind":"numbering","title":"Auto number Request","logic":"Next number = highest BSR-… + 1, gap-free","field":"request","prefix":"BSR-","start":40},{"origin":"PS02A01-03","id":"BUDSUP-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PS02A01-03","id":"BUDSUP-FLOW","cls":"status flow","kind":"flow","field":"approval","states":["Approved","Pending","Rejected"],"title":"Status flow","logic":"Approved → Pending → Rejected"},{"origin":"PS02A01-03","id":"BUDSUP-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"PS02A01-03","id":"BUDSUP-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PS02A01-03","id":"BUDSUP-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Projects (tooling / capex)"},{"origin":"PS02A01-03","id":"BUDSUP-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"PS02A01-03","id":"BUDSUP-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"approval","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PS02A01-03","id":"BUDSUP-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Management"},{"origin":"PS02A01-03","id":"BUDSUP-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PS02A01-03","id":"BUDSUP-REF-project","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"project","ref":"proj","title":"Project must exist","logic":"Project must exist in Projects (tooling / capex); referenced records cannot be deleted"},{"origin":"PS02A01-03","id":"BUDSUP-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["request"],"title":"Unique Request","logic":"Duplicate keys are rejected"}]

export const budsupRows: BudgetSupplement[] = [
  {"request":"BSR-41","project":"PRJ-03","amount":1420305,"reason":"ECN from OEM","approval":"Pending","status":"Closed","createdBy":"J. Bhatia","createdOn":"2026-09-17","changedOn":"2026-11-28"},
  {"request":"BSR-42","project":"PRJ-03","amount":656001.5,"reason":"Price escalation","approval":"Pending","status":"Closed","createdBy":"J. Bhatia","createdOn":"2026-11-13","changedOn":"2026-12-09"},
  {"request":"BSR-43","project":"PRJ-01","amount":595706.5,"reason":"Price escalation","approval":"Pending","status":"Open","createdBy":"V. Patil","createdOn":"2026-11-29","changedOn":"2026-11-26"},
  {"request":"BSR-44","project":"PRJ-01","amount":860964,"reason":"Price escalation","approval":"Approved","status":"Open","createdBy":"T. Nair","createdOn":"2026-12-09","changedOn":"2026-11-15"},
  {"request":"BSR-45","project":"PRJ-05","amount":993908,"reason":"Additional die station","approval":"Pending","status":"Open","createdBy":"N. Gupta","createdOn":"2026-10-04","changedOn":"2026-12-11"},
  {"request":"BSR-46","project":"PRJ-05","amount":361369,"reason":"Additional die station","approval":"Pending","status":"Open","createdBy":"M. Joshi","createdOn":"2026-12-11","changedOn":"2026-11-19"},
  {"request":"BSR-47","project":"PRJ-04","amount":1329849.5,"reason":"Trial failure rework","approval":"Pending","status":"Open","createdBy":"H. Mehta","createdOn":"2026-12-12","changedOn":"2026-12-08"},
  {"request":"BSR-48","project":"PRJ-01","amount":489676.5,"reason":"Additional die station","approval":"Approved","status":"Open","createdBy":"M. Joshi","createdOn":"2026-09-12","changedOn":"2026-12-07"}
]
