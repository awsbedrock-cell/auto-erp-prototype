// Entity: Term loans and working capital — FI04 - General Ledger. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface TermLoansAndWorkingCapital {
  facility: string
  bank: string
  type: string
  sanctioned: number
  outstanding: number
  rate: number
  nextEmi: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const loanMeta: EntityMeta = {"key":"loan","file":"loan","type":"TermLoansAndWorkingCapital","title":"Term loans and working capital","module":"FI","area":"FI04 - General Ledger","idField":"facility","master":false,"report":false,"transactional":false,"origins":["FI04C01-01"],"fields":[{"name":"facility","label":"Facility","kind":"id","prefix":"LN-"},{"name":"bank","label":"Bank","kind":"ref","ref":"bank"},{"name":"type","label":"Type","kind":"pick","options":["Term loan","Cash credit","PCFC","LC limit"]},{"name":"sanctioned","label":"Sanctioned ₹","kind":"money"},{"name":"outstanding","label":"Outstanding ₹","kind":"money"},{"name":"rate","label":"Rate %","kind":"num"},{"name":"nextEmi","label":"Next EMI","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const loanSpec: EntitySpec = {"facility":{"label":"Facility","required":true},"bank":{"label":"Bank"},"type":{"label":"Type","enum":["Term loan","Cash credit","PCFC","LC limit"]},"sanctioned":{"label":"Sanctioned ₹","type":"money","min":0},"outstanding":{"label":"Outstanding ₹","type":"money","min":0},"rate":{"label":"Rate %","type":"number","min":0},"nextEmi":{"label":"Next EMI","type":"date"},"status":{"label":"Status","enum":["Active"]}}

export const loanRules: RuleSpec[] = [{"origin":"FI04C01-01","id":"LOAN-NUM","cls":"numbering","kind":"numbering","title":"Auto number Facility","logic":"Next number = highest LN-… + 1, gap-free","field":"facility","prefix":"LN-","start":10},{"origin":"FI04C01-01","id":"LOAN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI04C01-01","id":"LOAN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI04C01-01","id":"LOAN-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI04C01-01","id":"LOAN-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI04C01-01","id":"LOAN-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of House banks"},{"origin":"FI04C01-01","id":"LOAN-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI04C01-01","id":"LOAN-DUE-nextEmi","cls":"time-based jobs","kind":"flag","check":"overdue","field":"nextEmi","title":"Next EMI passed","logic":"Open record with Next EMI before today is flagged (nightly job)"},{"origin":"FI04C01-01","id":"LOAN-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI04C01-01","id":"LOAN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Treasury"},{"origin":"FI04C01-01","id":"LOAN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI04C01-01","id":"LOAN-REF-bank","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"bank","ref":"bank","title":"Bank must exist","logic":"Bank must exist in House banks; referenced records cannot be deleted"},{"origin":"FI04C01-01","id":"LOAN-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["facility"],"title":"Unique Facility","logic":"Duplicate keys are rejected"}]

export const loanRows: TermLoansAndWorkingCapital[] = [
  {"facility":"LN-11","bank":"SBI02","type":"PCFC","sanctioned":51419761,"outstanding":39604723.5,"rate":10.49,"nextEmi":"2026-12-30","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-29","changedOn":"2026-11-20"},
  {"facility":"LN-12","bank":"SBI02","type":"LC limit","sanctioned":57831122.5,"outstanding":45185569.5,"rate":9.04,"nextEmi":"2026-12-25","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-02","changedOn":"2026-11-16"},
  {"facility":"LN-13","bank":"HDF01","type":"Term loan","sanctioned":117013084,"outstanding":76149737,"rate":9.43,"nextEmi":"2026-12-24","status":"Active","createdBy":"A. Verma","createdOn":"2026-09-20","changedOn":"2026-12-09"},
  {"facility":"LN-14","bank":"SBI01","type":"PCFC","sanctioned":135726503.5,"outstanding":54115537,"rate":9.13,"nextEmi":"2027-01-10","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-20","changedOn":"2026-12-02"},
  {"facility":"LN-15","bank":"HDF01","type":"Term loan","sanctioned":88961956.5,"outstanding":46178274.5,"rate":9.67,"nextEmi":"2026-12-24","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-11","changedOn":"2026-12-12"}
]
