// Entity: Parked documents for approval — FI04 - General Ledger. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ParkedDocumentsForApproval {
  doc: string
  type: string
  amount: number
  maker: string
  level: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const parkedMeta: EntityMeta = {"key":"parked","file":"parked","type":"ParkedDocumentsForApproval","title":"Parked documents for approval","module":"FI","area":"FI04 - General Ledger","idField":"doc","master":false,"report":false,"transactional":true,"origins":["FI04A01-02"],"fields":[{"name":"doc","label":"Doc","kind":"id","prefix":"1900"},{"name":"type","label":"Type","kind":"pick","options":["JV","Non-PO bill","Credit note"]},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"maker","label":"Maker","kind":"person"},{"name":"level","label":"Level","kind":"pick","options":["L1","L2"]},{"name":"status","label":"Status","kind":"st","options":["Pending","Approved","Rejected"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const parkedSpec: EntitySpec = {"doc":{"label":"Doc","required":true},"type":{"label":"Type","enum":["JV","Non-PO bill","Credit note"]},"amount":{"label":"Amount ₹","type":"money","min":0},"maker":{"label":"Maker"},"level":{"label":"Level","enum":["L1","L2"]},"status":{"label":"Status","enum":["Pending","Approved","Rejected"]}}

export const parkedRules: RuleSpec[] = [{"origin":"FI04A01-02","id":"R-FI-21","cls":"completeness / maker-checker","kind":"policy","title":"Parked JV approval","logic":"JV above ₹10 lakh is parked and posted only after Finance Head approval."},{"origin":"FI04A01-02","id":"PARKED-NUM","cls":"numbering","kind":"numbering","title":"Auto number Doc","logic":"Next number = highest 1900… + 1, gap-free","field":"doc","prefix":"1900","start":20000},{"origin":"FI04A01-02","id":"PARKED-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI04A01-02","id":"PARKED-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Pending","Approved","Rejected"],"title":"Status flow","logic":"Pending → Approved → Rejected"},{"origin":"FI04A01-02","id":"PARKED-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI04A01-02","id":"PARKED-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI04A01-02","id":"PARKED-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI04A01-02","id":"PARKED-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI04A01-02","id":"PARKED-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Accounts"},{"origin":"FI04A01-02","id":"PARKED-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI04A01-02","id":"PARKED-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["doc"],"title":"Unique Doc","logic":"Duplicate keys are rejected"}]

export const parkedRows: ParkedDocumentsForApproval[] = [
  {"doc":"190020001","type":"Non-PO bill","amount":2353811.5,"maker":"N. Gupta","level":"L1","status":"Rejected","createdBy":"V. Patil","createdOn":"2026-08-18","changedOn":"2026-12-02"},
  {"doc":"190020002","type":"Credit note","amount":295608,"maker":"A. Verma","level":"L1","status":"Approved","createdBy":"S. Kulkarni","createdOn":"2026-10-30","changedOn":"2026-11-17"},
  {"doc":"190020003","type":"Credit note","amount":2494741,"maker":"N. Gupta","level":"L1","status":"Pending","createdBy":"P. Iyer","createdOn":"2026-10-02","changedOn":"2026-11-17"},
  {"doc":"190020004","type":"Credit note","amount":1429478,"maker":"A. Verma","level":"L2","status":"Approved","createdBy":"J. Bhatia","createdOn":"2026-09-27","changedOn":"2026-11-23"},
  {"doc":"190020005","type":"Non-PO bill","amount":2706326.5,"maker":"V. Patil","level":"L1","status":"Pending","createdBy":"P. Iyer","createdOn":"2026-11-09","changedOn":"2026-11-29"},
  {"doc":"190020006","type":"Non-PO bill","amount":1360930.5,"maker":"J. Bhatia","level":"L1","status":"Approved","createdBy":"V. Patil","createdOn":"2026-12-01","changedOn":"2026-12-02"},
  {"doc":"190020007","type":"JV","amount":1355005,"maker":"S. Kulkarni","level":"L2","status":"Approved","createdBy":"S. Kulkarni","createdOn":"2026-11-30","changedOn":"2026-12-08"},
  {"doc":"190020008","type":"Credit note","amount":1853158,"maker":"N. Gupta","level":"L2","status":"Pending","createdBy":"K. Reddy","createdOn":"2026-11-26","changedOn":"2026-11-29"},
  {"doc":"190020009","type":"JV","amount":532070,"maker":"K. Reddy","level":"L1","status":"Pending","createdBy":"J. Bhatia","createdOn":"2026-11-18","changedOn":"2026-12-13"},
  {"doc":"190020010","type":"Non-PO bill","amount":387572.5,"maker":"R. Sharma","level":"L2","status":"Approved","createdBy":"A. Verma","createdOn":"2026-09-17","changedOn":"2026-11-28"},
  {"doc":"190020011","type":"JV","amount":1472414.5,"maker":"P. Iyer","level":"L1","status":"Pending","createdBy":"V. Patil","createdOn":"2026-09-18","changedOn":"2026-12-10"},
  {"doc":"190020012","type":"Credit note","amount":2157754.5,"maker":"V. Patil","level":"L2","status":"Approved","createdBy":"P. Iyer","createdOn":"2026-12-11","changedOn":"2026-11-28"},
  {"doc":"190020013","type":"Credit note","amount":1154072,"maker":"A. Verma","level":"L1","status":"Pending","createdBy":"K. Reddy","createdOn":"2026-09-21","changedOn":"2026-12-14"},
  {"doc":"190020014","type":"JV","amount":2539644.5,"maker":"K. Reddy","level":"L2","status":"Pending","createdBy":"V. Patil","createdOn":"2026-09-10","changedOn":"2026-12-07"},
  {"doc":"190020015","type":"JV","amount":2944829.5,"maker":"K. Reddy","level":"L1","status":"Pending","createdBy":"M. Joshi","createdOn":"2026-09-30","changedOn":"2026-11-27"},
  {"doc":"190020016","type":"Credit note","amount":196534.5,"maker":"J. Bhatia","level":"L2","status":"Pending","createdBy":"T. Nair","createdOn":"2026-09-20","changedOn":"2026-12-07"}
]
