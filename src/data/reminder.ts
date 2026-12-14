// Entity: Dunning and statements — FI03 - Accounts Receivable. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface DunningAndStatement {
  run: string
  customer: string
  level: string
  overdue: number
  interest: number
  sent: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const reminderMeta: EntityMeta = {"key":"reminder","file":"reminder","type":"DunningAndStatement","title":"Dunning and statements","module":"FI","area":"FI03 - Accounts Receivable","idField":"run","master":false,"report":true,"transactional":false,"origins":["FI03D01-02","FI03D01-03","FI03D01-04"],"fields":[{"name":"run","label":"Run","kind":"id","prefix":"DUN-"},{"name":"customer","label":"Customer","kind":"ref","ref":"cust"},{"name":"level","label":"Level","kind":"pick","options":["1 Reminder","2 Second notice","3 Interest notice"]},{"name":"overdue","label":"Overdue ₹","kind":"money"},{"name":"interest","label":"Interest ₹","kind":"money"},{"name":"sent","label":"Sent","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Sent","Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const reminderSpec: EntitySpec = {"run":{"label":"Run","required":true},"customer":{"label":"Customer","required":true},"level":{"label":"Level","enum":["1 Reminder","2 Second notice","3 Interest notice"]},"overdue":{"label":"Overdue ₹","type":"money","min":0},"interest":{"label":"Interest ₹","type":"money","min":0},"sent":{"label":"Sent","type":"date"},"status":{"label":"Status","enum":["Sent","Draft"]}}

export const reminderRules: RuleSpec[] = [{"origin":"FI03D01-04","id":"R-FI-32","cls":"computed / derived","kind":"policy","title":"Interest on delayed payment","logic":"Distributor overdue > 30 days charged 18% p.a. on reminder level 3."},{"origin":"FI03D01-02","id":"REMINDER-NUM","cls":"numbering","kind":"numbering","title":"Auto number Run","logic":"Next number = highest DUN-… + 1, gap-free","field":"run","prefix":"DUN-","start":100},{"origin":"FI03D01-02","id":"REMINDER-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI03D01-02","id":"REMINDER-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Sent","Draft"],"title":"Status flow","logic":"Sent → Draft"},{"origin":"FI03D01-02","id":"REMINDER-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI03D01-02","id":"REMINDER-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI03D01-02","id":"REMINDER-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"FI03D01-02","id":"REMINDER-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI03D01-02","id":"REMINDER-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI03D01-02","id":"REMINDER-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: AR Team"},{"origin":"FI03D01-02","id":"REMINDER-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI03D01-02","id":"REMINDER-REF-customer","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"customer","ref":"cust","title":"Customer must exist","logic":"Customer must exist in Customers (BP); referenced records cannot be deleted"},{"origin":"FI03D01-02","id":"REMINDER-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["run"],"title":"Unique Run","logic":"Duplicate keys are rejected"}]

export const reminderRows: DunningAndStatement[] = [
  {"run":"DUN-101","customer":"C10010","level":"1 Reminder","overdue":346062,"interest":10214.5,"sent":"2026-11-30","status":"Draft","createdBy":"R. Sharma","createdOn":"2026-10-28","changedOn":"2026-11-18"},
  {"run":"DUN-102","customer":"C10013","level":"2 Second notice","overdue":213317,"interest":4455.5,"sent":"2026-12-12","status":"Sent","createdBy":"S. Kulkarni","createdOn":"2026-12-10","changedOn":"2026-11-21"},
  {"run":"DUN-103","customer":"C10006","level":"1 Reminder","overdue":600583,"interest":7169,"sent":"2026-11-29","status":"Sent","createdBy":"H. Mehta","createdOn":"2026-09-08","changedOn":"2026-11-19"},
  {"run":"DUN-104","customer":"C10013","level":"1 Reminder","overdue":150411,"interest":5734,"sent":"2026-12-04","status":"Draft","createdBy":"K. Reddy","createdOn":"2026-11-30","changedOn":"2026-11-29"},
  {"run":"DUN-105","customer":"C10006","level":"2 Second notice","overdue":152035,"interest":20955,"sent":"2026-12-02","status":"Sent","createdBy":"K. Reddy","createdOn":"2026-12-12","changedOn":"2026-11-14"},
  {"run":"DUN-106","customer":"C10012","level":"2 Second notice","overdue":130919.5,"interest":24651.5,"sent":"2026-11-30","status":"Sent","createdBy":"T. Nair","createdOn":"2026-11-18","changedOn":"2026-11-28"},
  {"run":"DUN-107","customer":"C10007","level":"2 Second notice","overdue":763283.5,"interest":4828.5,"sent":"2026-12-10","status":"Draft","createdBy":"T. Nair","createdOn":"2026-10-07","changedOn":"2026-12-09"},
  {"run":"DUN-108","customer":"C10002","level":"2 Second notice","overdue":190715.5,"interest":24399.5,"sent":"2026-12-05","status":"Sent","createdBy":"H. Mehta","createdOn":"2026-10-10","changedOn":"2026-12-11"},
  {"run":"DUN-109","customer":"C10004","level":"2 Second notice","overdue":233956,"interest":19883.5,"sent":"2026-11-24","status":"Sent","createdBy":"V. Patil","createdOn":"2026-11-22","changedOn":"2026-12-13"},
  {"run":"DUN-110","customer":"C10003","level":"1 Reminder","overdue":667324,"interest":20947,"sent":"2026-12-11","status":"Sent","createdBy":"M. Joshi","createdOn":"2026-10-27","changedOn":"2026-11-29"},
  {"run":"DUN-111","customer":"C10009","level":"1 Reminder","overdue":867425,"interest":14519,"sent":"2026-12-10","status":"Sent","createdBy":"S. Kulkarni","createdOn":"2026-10-23","changedOn":"2026-12-12"},
  {"run":"DUN-112","customer":"C10003","level":"1 Reminder","overdue":480749.5,"interest":8476.5,"sent":"2026-11-25","status":"Draft","createdBy":"V. Patil","createdOn":"2026-10-01","changedOn":"2026-12-07"}
]
