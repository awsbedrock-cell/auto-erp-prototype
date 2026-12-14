// Entity: Loss reasons — CR02 - New Business (RFQ to Nomination). Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface LossReason {
  rfq: string
  lostTo: string
  reason: string
  ourPrice: number
  winningPrice: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const lossrsnMeta: EntityMeta = {"key":"lossrsn","file":"lossrsn","type":"LossReason","title":"Loss reasons","module":"CRM","area":"CR02 - New Business (RFQ to Nomination)","idField":"rfq","master":false,"report":false,"transactional":false,"origins":["CR02A01-05"],"fields":[{"name":"rfq","label":"RFQ","kind":"ref","ref":"rfqin"},{"name":"lostTo","label":"Lost to","kind":"pick","options":["Competitor A","Competitor B","In-house at OEM"]},{"name":"reason","label":"Reason","kind":"pick","options":["Price (>5% higher)","Tooling cost","Capacity","Location","Technical"]},{"name":"ourPrice","label":"Our price ₹","kind":"money"},{"name":"winningPrice","label":"Winning price ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Logged"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const lossrsnSpec: EntitySpec = {"rfq":{"label":"RFQ","required":true},"lostTo":{"label":"Lost to","enum":["Competitor A","Competitor B","In-house at OEM"]},"reason":{"label":"Reason","enum":["Price (>5% higher)","Tooling cost","Capacity","Location","Technical"]},"ourPrice":{"label":"Our price ₹","type":"money","min":0},"winningPrice":{"label":"Winning price ₹","type":"money","min":0},"status":{"label":"Status","enum":["Logged"]}}

export const lossrsnRules: RuleSpec[] = [{"origin":"CR02A01-05","id":"R-CR-03","cls":"field validation","kind":"policy","title":"Loss reason mandatory","logic":"RFQ moved to Lost needs loss reason and competitor price if known."},{"origin":"CR02A01-05","id":"LOSSRSN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CR02A01-05","id":"LOSSRSN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Logged"],"title":"Status flow","logic":"Logged"},{"origin":"CR02A01-05","id":"LOSSRSN-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CR02A01-05","id":"LOSSRSN-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CR02A01-05","id":"LOSSRSN-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customer RFQs"},{"origin":"CR02A01-05","id":"LOSSRSN-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CR02A01-05","id":"LOSSRSN-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CR02A01-05","id":"LOSSRSN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Key Account Manager"},{"origin":"CR02A01-05","id":"LOSSRSN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CR02A01-05","id":"LOSSRSN-REF-rfq","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"rfq","ref":"rfqin","title":"RFQ must exist","logic":"RFQ must exist in Customer RFQs; referenced records cannot be deleted"}]

export const lossrsnRows: LossReason[] = [
  {"rfq":"CRFQ-306","lostTo":"Competitor A","reason":"Location","ourPrice":299.5,"winningPrice":157.5,"status":"Logged","createdBy":"R. Sharma","createdOn":"2026-08-17","changedOn":"2026-11-25"},
  {"rfq":"CRFQ-302","lostTo":"Competitor A","reason":"Location","ourPrice":127,"winningPrice":50,"status":"Logged","createdBy":"K. Reddy","createdOn":"2026-08-24","changedOn":"2026-12-12"},
  {"rfq":"CRFQ-310","lostTo":"Competitor A","reason":"Location","ourPrice":346,"winningPrice":361,"status":"Logged","createdBy":"P. Iyer","createdOn":"2026-11-05","changedOn":"2026-11-15"},
  {"rfq":"CRFQ-307","lostTo":"Competitor A","reason":"Location","ourPrice":69,"winningPrice":568,"status":"Logged","createdBy":"N. Gupta","createdOn":"2026-11-22","changedOn":"2026-12-12"},
  {"rfq":"CRFQ-315","lostTo":"Competitor B","reason":"Location","ourPrice":542,"winningPrice":170.5,"status":"Logged","createdBy":"N. Gupta","createdOn":"2026-08-20","changedOn":"2026-11-22"},
  {"rfq":"CRFQ-315","lostTo":"In-house at OEM","reason":"Location","ourPrice":432.5,"winningPrice":265,"status":"Logged","createdBy":"P. Iyer","createdOn":"2026-12-02","changedOn":"2026-11-22"},
  {"rfq":"CRFQ-309","lostTo":"Competitor B","reason":"Capacity","ourPrice":132,"winningPrice":533,"status":"Logged","createdBy":"H. Mehta","createdOn":"2026-12-11","changedOn":"2026-12-01"},
  {"rfq":"CRFQ-313","lostTo":"In-house at OEM","reason":"Price (>5% higher)","ourPrice":550.5,"winningPrice":186.5,"status":"Logged","createdBy":"M. Joshi","createdOn":"2026-09-22","changedOn":"2026-12-13"}
]
