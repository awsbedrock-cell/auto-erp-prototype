// Entity: Recurring entries — FI04 - General Ledger. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface RecurringEntry {
  recurring: string
  description: string
  amount: number
  frequency: string
  nextRun: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const recurrMeta: EntityMeta = {"key":"recurr","file":"recurr","type":"RecurringEntry","title":"Recurring entries","module":"FI","area":"FI04 - General Ledger","idField":"recurring","master":false,"report":false,"transactional":false,"origins":["FI04A01-03"],"fields":[{"name":"recurring","label":"Recurring","kind":"id","prefix":"RE-"},{"name":"description","label":"Description","kind":"pick","options":["Factory rent","Insurance amortisation","AMC amortisation","Loan interest accrual"]},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"frequency","label":"Frequency","kind":"pick","options":["Monthly","Quarterly"]},{"name":"nextRun","label":"Next run","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const recurrSpec: EntitySpec = {"recurring":{"label":"Recurring","required":true},"description":{"label":"Description","enum":["Factory rent","Insurance amortisation","AMC amortisation","Loan interest accrual"]},"amount":{"label":"Amount ₹","type":"money","min":0},"frequency":{"label":"Frequency","enum":["Monthly","Quarterly"]},"nextRun":{"label":"Next run","type":"date"},"status":{"label":"Status","enum":["Active"]}}

export const recurrRules: RuleSpec[] = [{"origin":"FI04A01-03","id":"RECURR-NUM","cls":"numbering","kind":"numbering","title":"Auto number Recurring","logic":"Next number = highest RE-… + 1, gap-free","field":"recurring","prefix":"RE-","start":10},{"origin":"FI04A01-03","id":"RECURR-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI04A01-03","id":"RECURR-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI04A01-03","id":"RECURR-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI04A01-03","id":"RECURR-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI04A01-03","id":"RECURR-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI04A01-03","id":"RECURR-DUE-nextRun","cls":"time-based jobs","kind":"flag","check":"overdue","field":"nextRun","title":"Next run passed","logic":"Open record with Next run before today is flagged (nightly job)"},{"origin":"FI04A01-03","id":"RECURR-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI04A01-03","id":"RECURR-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Accounts"},{"origin":"FI04A01-03","id":"RECURR-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI04A01-03","id":"RECURR-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["recurring"],"title":"Unique Recurring","logic":"Duplicate keys are rejected"}]

export const recurrRows: RecurringEntry[] = [
  {"recurring":"RE-11","description":"AMC amortisation","amount":870969,"frequency":"Monthly","nextRun":"2026-12-31","status":"Active","createdBy":"N. Gupta","createdOn":"2026-08-29","changedOn":"2026-12-10"},
  {"recurring":"RE-12","description":"Insurance amortisation","amount":101757,"frequency":"Monthly","nextRun":"2026-12-15","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-28","changedOn":"2026-12-04"},
  {"recurring":"RE-13","description":"AMC amortisation","amount":485907.5,"frequency":"Quarterly","nextRun":"2026-12-24","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-06","changedOn":"2026-12-07"},
  {"recurring":"RE-14","description":"Loan interest accrual","amount":294188,"frequency":"Monthly","nextRun":"2027-01-05","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-08","changedOn":"2026-11-28"},
  {"recurring":"RE-15","description":"Insurance amortisation","amount":405415.5,"frequency":"Quarterly","nextRun":"2026-12-20","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-26","changedOn":"2026-11-24"},
  {"recurring":"RE-16","description":"Loan interest accrual","amount":851170.5,"frequency":"Monthly","nextRun":"2026-12-17","status":"Active","createdBy":"A. Verma","createdOn":"2026-12-03","changedOn":"2026-11-16"}
]
