// Entity: ITC-04 jobwork return — FI07 - Taxation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ITC04JobworkReturn {
  quarter: string
  jobworker: string
  challansSent: number
  qtySent: number
  qtyReceivedBack: number
  pending1Yr: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const itc04Meta: EntityMeta = {"key":"itc04","file":"itc04","type":"ITC04JobworkReturn","title":"ITC-04 jobwork return","module":"FI","area":"FI07 - Taxation","idField":"quarter","master":false,"report":false,"transactional":true,"origins":["FI07A01-03"],"fields":[{"name":"quarter","label":"Quarter","kind":"pick","options":["Q1 FY27","Q2 FY27","Q3 FY27"]},{"name":"jobworker","label":"Jobworker","kind":"ref","ref":"vend"},{"name":"challansSent","label":"Challans sent","kind":"qty"},{"name":"qtySent","label":"Qty sent","kind":"qty"},{"name":"qtyReceivedBack","label":"Qty received back","kind":"qty"},{"name":"pending1Yr","label":"Pending > 1 yr","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Filed","Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const itc04Spec: EntitySpec = {"quarter":{"label":"Quarter","required":true,"enum":["Q1 FY27","Q2 FY27","Q3 FY27"]},"jobworker":{"label":"Jobworker"},"challansSent":{"label":"Challans sent","type":"number","min":0},"qtySent":{"label":"Qty sent","type":"number","min":0},"qtyReceivedBack":{"label":"Qty received back","type":"number","min":0},"pending1Yr":{"label":"Pending > 1 yr","type":"number","min":0},"status":{"label":"Status","enum":["Filed","Draft"]}}

export const itc04Rules: RuleSpec[] = [{"origin":"FI07A01-03","id":"R-FI-27","cls":"time-based jobs","kind":"policy","title":"Jobwork 1-year rule (ITC-04)","logic":"Inputs not returned from jobworker within 1 year (capital goods 3 years) are treated as supply; GST payable."},{"origin":"FI07A01-03","id":"ITC04-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI07A01-03","id":"ITC04-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Filed","Draft"],"title":"Status flow","logic":"Filed → Draft"},{"origin":"FI07A01-03","id":"ITC04-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI07A01-03","id":"ITC04-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI07A01-03","id":"ITC04-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Vendors (BP)"},{"origin":"FI07A01-03","id":"ITC04-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI07A01-03","id":"ITC04-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI07A01-03","id":"ITC04-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Tax Team"},{"origin":"FI07A01-03","id":"ITC04-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI07A01-03","id":"ITC04-REF-jobworker","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"jobworker","ref":"vend","title":"Jobworker must exist","logic":"Jobworker must exist in Vendors (BP); referenced records cannot be deleted"}]

export const itc04Rows: ITC04JobworkReturn[] = [
  {"quarter":"Q1 FY27","jobworker":"V20001","challansSent":16,"qtySent":33983,"qtyReceivedBack":20359,"pending1Yr":2,"status":"Filed","createdBy":"A. Verma","createdOn":"2026-08-29","changedOn":"2026-12-06"},
  {"quarter":"Q2 FY27","jobworker":"V20011","challansSent":18,"qtySent":30387,"qtyReceivedBack":43663,"pending1Yr":1,"status":"Draft","createdBy":"R. Sharma","createdOn":"2026-08-27","changedOn":"2026-11-14"},
  {"quarter":"Q1 FY27","jobworker":"V20010","challansSent":30,"qtySent":34977,"qtyReceivedBack":43478,"pending1Yr":0,"status":"Filed","createdBy":"J. Bhatia","createdOn":"2026-08-23","changedOn":"2026-11-18"},
  {"quarter":"Q3 FY27","jobworker":"V20011","challansSent":33,"qtySent":46022,"qtyReceivedBack":5362,"pending1Yr":0,"status":"Filed","createdBy":"K. Reddy","createdOn":"2026-09-06","changedOn":"2026-12-11"},
  {"quarter":"Q3 FY27","jobworker":"V20012","challansSent":18,"qtySent":2097,"qtyReceivedBack":19435,"pending1Yr":0,"status":"Filed","createdBy":"K. Reddy","createdOn":"2026-08-19","changedOn":"2026-11-29"},
  {"quarter":"Q1 FY27","jobworker":"V20010","challansSent":23,"qtySent":23946,"qtyReceivedBack":57060,"pending1Yr":0,"status":"Filed","createdBy":"K. Reddy","createdOn":"2026-09-03","changedOn":"2026-11-19"},
  {"quarter":"Q3 FY27","jobworker":"V20002","challansSent":40,"qtySent":47958,"qtyReceivedBack":27228,"pending1Yr":1,"status":"Draft","createdBy":"T. Nair","createdOn":"2026-10-21","changedOn":"2026-11-21"},
  {"quarter":"Q2 FY27","jobworker":"V20002","challansSent":18,"qtySent":1886,"qtyReceivedBack":35251,"pending1Yr":0,"status":"Filed","createdBy":"T. Nair","createdOn":"2026-08-16","changedOn":"2026-12-12"},
  {"quarter":"Q2 FY27","jobworker":"V20011","challansSent":10,"qtySent":4061,"qtyReceivedBack":27161,"pending1Yr":2,"status":"Filed","createdBy":"T. Nair","createdOn":"2026-11-30","changedOn":"2026-12-14"},
  {"quarter":"Q1 FY27","jobworker":"V20005","challansSent":22,"qtySent":53938,"qtyReceivedBack":47084,"pending1Yr":1,"status":"Filed","createdBy":"H. Mehta","createdOn":"2026-11-08","changedOn":"2026-12-09"},
  {"quarter":"Q3 FY27","jobworker":"V20009","challansSent":20,"qtySent":5727,"qtyReceivedBack":47324,"pending1Yr":2,"status":"Draft","createdBy":"V. Patil","createdOn":"2026-12-12","changedOn":"2026-11-17"},
  {"quarter":"Q2 FY27","jobworker":"V20007","challansSent":8,"qtySent":29459,"qtyReceivedBack":806,"pending1Yr":0,"status":"Filed","createdBy":"T. Nair","createdOn":"2026-09-15","changedOn":"2026-11-19"}
]
