// Entity: Complaint intake — CR04 - Customer Service. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ComplaintIntake {
  ticket: string
  account: string
  channel: string
  topic: string
  linkedQn: string
  owner: string
  slaHrs: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const complaintMeta: EntityMeta = {"key":"complaint","file":"complaint","type":"ComplaintIntake","title":"Complaint intake","module":"CRM","area":"CR04 - Customer Service","idField":"ticket","master":false,"report":false,"transactional":true,"origins":["CR04A01-01"],"fields":[{"name":"ticket","label":"Ticket","kind":"id","prefix":"TK-"},{"name":"account","label":"Account","kind":"ref","ref":"cust"},{"name":"channel","label":"Channel","kind":"pick","options":["E-mail","OEM portal","Phone","Visit"]},{"name":"topic","label":"Topic","kind":"pick","options":["Quality","Delivery","Invoice","Packing"]},{"name":"linkedQn","label":"Linked QN","kind":"doc"},{"name":"owner","label":"Owner","kind":"person"},{"name":"slaHrs","label":"SLA hrs","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Open","Closed","Escalated"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const complaintSpec: EntitySpec = {"ticket":{"label":"Ticket","required":true},"account":{"label":"Account","required":true},"channel":{"label":"Channel","enum":["E-mail","OEM portal","Phone","Visit"]},"topic":{"label":"Topic","enum":["Quality","Delivery","Invoice","Packing"]},"linkedQn":{"label":"Linked QN"},"owner":{"label":"Owner"},"slaHrs":{"label":"SLA hrs","type":"number","min":0},"status":{"label":"Status","enum":["Open","Closed","Escalated"]}}

export const complaintRules: RuleSpec[] = [{"origin":"CR04A01-01","id":"COMPLAINT-NUM","cls":"numbering","kind":"numbering","title":"Auto number Ticket","logic":"Next number = highest TK-… + 1, gap-free","field":"ticket","prefix":"TK-","start":5000},{"origin":"CR04A01-01","id":"COMPLAINT-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CR04A01-01","id":"COMPLAINT-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Open","Closed","Escalated"],"title":"Status flow","logic":"Open → Closed → Escalated"},{"origin":"CR04A01-01","id":"COMPLAINT-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CR04A01-01","id":"COMPLAINT-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CR04A01-01","id":"COMPLAINT-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"CR04A01-01","id":"COMPLAINT-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CR04A01-01","id":"COMPLAINT-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Customer Service"},{"origin":"CR04A01-01","id":"COMPLAINT-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CR04A01-01","id":"COMPLAINT-REF-account","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"account","ref":"cust","title":"Account must exist","logic":"Account must exist in Customers (BP); referenced records cannot be deleted"},{"origin":"CR04A01-01","id":"COMPLAINT-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["ticket"],"title":"Unique Ticket","logic":"Duplicate keys are rejected"}]

export const complaintRows: ComplaintIntake[] = [
  {"ticket":"TK-5001","account":"C10008","channel":"OEM portal","topic":"Quality","linkedQn":"QN35097","owner":"K. Reddy","slaHrs":60,"status":"Open","createdBy":"R. Sharma","createdOn":"2026-12-10","changedOn":"2026-11-21"},
  {"ticket":"TK-5002","account":"C10007","channel":"OEM portal","topic":"Delivery","linkedQn":"QN62875","owner":"A. Verma","slaHrs":32,"status":"Closed","createdBy":"K. Reddy","createdOn":"2026-11-12","changedOn":"2026-12-11"},
  {"ticket":"TK-5003","account":"C10006","channel":"Visit","topic":"Quality","linkedQn":"QN79451","owner":"P. Iyer","slaHrs":34,"status":"Open","createdBy":"M. Joshi","createdOn":"2026-09-26","changedOn":"2026-11-16"},
  {"ticket":"TK-5004","account":"C10013","channel":"Visit","topic":"Quality","linkedQn":"QN78401","owner":"P. Iyer","slaHrs":45,"status":"Open","createdBy":"M. Joshi","createdOn":"2026-12-09","changedOn":"2026-11-17"},
  {"ticket":"TK-5005","account":"C10004","channel":"Visit","topic":"Packing","linkedQn":"QN88250","owner":"P. Iyer","slaHrs":40,"status":"Closed","createdBy":"N. Gupta","createdOn":"2026-11-04","changedOn":"2026-11-18"},
  {"ticket":"TK-5006","account":"C10001","channel":"OEM portal","topic":"Invoice","linkedQn":"QN48059","owner":"V. Patil","slaHrs":25,"status":"Open","createdBy":"K. Reddy","createdOn":"2026-09-09","changedOn":"2026-11-30"},
  {"ticket":"TK-5007","account":"C10009","channel":"Phone","topic":"Packing","linkedQn":"QN79267","owner":"J. Bhatia","slaHrs":49,"status":"Open","createdBy":"A. Verma","createdOn":"2026-10-07","changedOn":"2026-11-14"},
  {"ticket":"TK-5008","account":"C10005","channel":"Phone","topic":"Delivery","linkedQn":"QN43749","owner":"A. Verma","slaHrs":45,"status":"Open","createdBy":"M. Joshi","createdOn":"2026-11-04","changedOn":"2026-12-12"},
  {"ticket":"TK-5009","account":"C10003","channel":"Visit","topic":"Delivery","linkedQn":"QN54716","owner":"H. Mehta","slaHrs":29,"status":"Open","createdBy":"T. Nair","createdOn":"2026-09-24","changedOn":"2026-11-30"},
  {"ticket":"TK-5010","account":"C10004","channel":"OEM portal","topic":"Quality","linkedQn":"QN16445","owner":"D. Singh","slaHrs":51,"status":"Escalated","createdBy":"A. Verma","createdOn":"2026-08-30","changedOn":"2026-12-08"},
  {"ticket":"TK-5011","account":"C10007","channel":"Phone","topic":"Invoice","linkedQn":"QN79784","owner":"T. Nair","slaHrs":56,"status":"Closed","createdBy":"M. Joshi","createdOn":"2026-11-05","changedOn":"2026-12-13"},
  {"ticket":"TK-5012","account":"C10009","channel":"OEM portal","topic":"Packing","linkedQn":"QN22611","owner":"A. Verma","slaHrs":66,"status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-09-13","changedOn":"2026-11-30"},
  {"ticket":"TK-5013","account":"C10005","channel":"E-mail","topic":"Delivery","linkedQn":"QN64508","owner":"M. Joshi","slaHrs":50,"status":"Open","createdBy":"V. Patil","createdOn":"2026-08-28","changedOn":"2026-11-30"},
  {"ticket":"TK-5014","account":"C10009","channel":"E-mail","topic":"Delivery","linkedQn":"QN95979","owner":"S. Kulkarni","slaHrs":24,"status":"Closed","createdBy":"P. Iyer","createdOn":"2026-10-02","changedOn":"2026-12-03"},
  {"ticket":"TK-5015","account":"C10007","channel":"Phone","topic":"Quality","linkedQn":"QN72878","owner":"P. Iyer","slaHrs":47,"status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-08-28","changedOn":"2026-12-10"},
  {"ticket":"TK-5016","account":"C10013","channel":"Phone","topic":"Packing","linkedQn":"QN58814","owner":"S. Kulkarni","slaHrs":58,"status":"Open","createdBy":"P. Iyer","createdOn":"2026-11-19","changedOn":"2026-11-19"},
  {"ticket":"TK-5017","account":"C10005","channel":"OEM portal","topic":"Invoice","linkedQn":"QN53409","owner":"H. Mehta","slaHrs":41,"status":"Closed","createdBy":"A. Verma","createdOn":"2026-09-05","changedOn":"2026-12-12"},
  {"ticket":"TK-5018","account":"C10009","channel":"Visit","topic":"Packing","linkedQn":"QN30747","owner":"H. Mehta","slaHrs":72,"status":"Closed","createdBy":"M. Joshi","createdOn":"2026-09-09","changedOn":"2026-11-16"},
  {"ticket":"TK-5019","account":"C10010","channel":"OEM portal","topic":"Packing","linkedQn":"QN34913","owner":"N. Gupta","slaHrs":55,"status":"Open","createdBy":"M. Joshi","createdOn":"2026-10-19","changedOn":"2026-12-01"},
  {"ticket":"TK-5020","account":"C10011","channel":"Visit","topic":"Quality","linkedQn":"QN78517","owner":"K. Reddy","slaHrs":46,"status":"Open","createdBy":"P. Iyer","createdOn":"2026-11-30","changedOn":"2026-12-09"}
]
