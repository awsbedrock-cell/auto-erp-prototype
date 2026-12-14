// Entity: Number ranges — ADM02 - Configuration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface NumberRange {
  object: string
  prefix: string
  from: number
  to: number
  current: number
  fiscalYear: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const numrangeMeta: EntityMeta = {"key":"numrange","file":"numrange","type":"NumberRange","title":"Number ranges","module":"ADM","area":"ADM02 - Configuration","idField":"object","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"object","label":"Object","kind":"pick","options":["Sales invoice","Delivery","Scheduling agreement","Purchase order","GRN","Jobwork challan","Production order","Inspection lot","Journal voucher","Debit note","Credit note","Maintenance order","8D report"]},{"name":"prefix","label":"Prefix","kind":"pick","options":["INV","DLV","SA","PO","GRN","JWC","PRD","IL","JV","DN","CN","MO","8D"]},{"name":"from","label":"From","kind":"qty"},{"name":"to","label":"To","kind":"qty"},{"name":"current","label":"Current","kind":"qty"},{"name":"fiscalYear","label":"Fiscal year","kind":"pick","options":["2026-27"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const numrangeSpec: EntitySpec = {"object":{"label":"Object","required":true,"enum":["Sales invoice","Delivery","Scheduling agreement","Purchase order","GRN","Jobwork challan","Production order","Inspection lot","Journal voucher","Debit note","Credit note","Maintenance order","8D report"]},"prefix":{"label":"Prefix","enum":["INV","DLV","SA","PO","GRN","JWC","PRD","IL","JV","DN","CN","MO","8D"]},"from":{"label":"From","type":"number","min":0},"to":{"label":"To","type":"number","min":0},"current":{"label":"Current","type":"number","min":0},"fiscalYear":{"label":"Fiscal year","enum":["2026-27"]},"status":{"label":"Status","enum":["Active"]}}

export const numrangeRules: RuleSpec[] = [{"origin":"","id":"NUMRANGE-KEY","cls":"numbering","kind":"unique","title":"Object is the key","logic":"Entered by user, must be unique","fields":["object"]},{"origin":"","id":"NUMRANGE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"NUMRANGE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"NUMRANGE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"NUMRANGE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"NUMRANGE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"NUMRANGE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["object"],"title":"Unique Object","logic":"Duplicate keys are rejected"}]

export const numrangeRows: NumberRange[] = [
  {"object":"Scheduling agreement","prefix":"JV","from":100000,"to":999999,"current":161906,"fiscalYear":"2026-27","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-08","changedOn":"2026-12-10"},
  {"object":"8D report","prefix":"SA","from":100000,"to":999999,"current":177588,"fiscalYear":"2026-27","status":"Active","createdBy":"D. Singh","createdOn":"2026-08-27","changedOn":"2026-11-16"},
  {"object":"Credit note","prefix":"INV","from":100000,"to":999999,"current":124575,"fiscalYear":"2026-27","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-28","changedOn":"2026-11-16"},
  {"object":"8D report","prefix":"GRN","from":100000,"to":999999,"current":128229,"fiscalYear":"2026-27","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-04","changedOn":"2026-11-23"},
  {"object":"Debit note","prefix":"SA","from":100000,"to":999999,"current":132542,"fiscalYear":"2026-27","status":"Active","createdBy":"M. Joshi","createdOn":"2026-10-28","changedOn":"2026-11-19"},
  {"object":"8D report","prefix":"CN","from":100000,"to":999999,"current":106760,"fiscalYear":"2026-27","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-10","changedOn":"2026-12-04"},
  {"object":"Maintenance order","prefix":"PRD","from":100000,"to":999999,"current":137511,"fiscalYear":"2026-27","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-08","changedOn":"2026-11-21"},
  {"object":"GRN","prefix":"DN","from":100000,"to":999999,"current":120516,"fiscalYear":"2026-27","status":"Active","createdBy":"N. Gupta","createdOn":"2026-11-21","changedOn":"2026-11-30"},
  {"object":"Scheduling agreement","prefix":"DN","from":100000,"to":999999,"current":118126,"fiscalYear":"2026-27","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-26","changedOn":"2026-12-12"},
  {"object":"Delivery","prefix":"MO","from":100000,"to":999999,"current":115655,"fiscalYear":"2026-27","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-29","changedOn":"2026-12-06"},
  {"object":"Credit note","prefix":"SA","from":100000,"to":999999,"current":131057,"fiscalYear":"2026-27","status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-16","changedOn":"2026-12-06"},
  {"object":"Credit note","prefix":"CN","from":100000,"to":999999,"current":168261,"fiscalYear":"2026-27","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-11","changedOn":"2026-11-20"},
  {"object":"Journal voucher","prefix":"GRN","from":100000,"to":999999,"current":171522,"fiscalYear":"2026-27","status":"Active","createdBy":"R. Sharma","createdOn":"2026-11-09","changedOn":"2026-11-26"}
]
