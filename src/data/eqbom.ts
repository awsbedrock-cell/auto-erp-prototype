// Entity: Equipment BOM (spares) — PM01 - Maintenance Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface EquipmentBOM {
  equipment: string
  spare: string
  qty: number
  criticalSpare: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const eqbomMeta: EntityMeta = {"key":"eqbom","file":"eqbom","type":"EquipmentBOM","title":"Equipment BOM (spares)","module":"PM","area":"PM01 - Maintenance Master Data","idField":"equipment","master":true,"report":false,"transactional":false,"origins":["PM01A01-03"],"fields":[{"name":"equipment","label":"Equipment","kind":"ref","ref":"eq"},{"name":"spare","label":"Spare","kind":"ref","ref":"mat"},{"name":"qty","label":"Qty","kind":"qty"},{"name":"criticalSpare","label":"Critical spare","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const eqbomSpec: EntitySpec = {"equipment":{"label":"Equipment","required":true},"spare":{"label":"Spare","required":true},"qty":{"label":"Qty","type":"number","min":0},"criticalSpare":{"label":"Critical spare","enum":["Yes","No"]},"status":{"label":"Status","enum":["Active"]}}

export const eqbomRules: RuleSpec[] = [{"origin":"PM01A01-03","id":"EQBOM-KEY","cls":"numbering","kind":"unique","title":"Equipment is the key","logic":"Entered by user, must be unique","fields":["equipment"]},{"origin":"PM01A01-03","id":"EQBOM-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PM01A01-03","id":"EQBOM-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"PM01A01-03","id":"EQBOM-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PM01A01-03","id":"EQBOM-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Equipment, Material master"},{"origin":"PM01A01-03","id":"EQBOM-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Maintenance"},{"origin":"PM01A01-03","id":"EQBOM-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PM01A01-03","id":"EQBOM-REF-equipment","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"equipment","ref":"eq","title":"Equipment must exist","logic":"Equipment must exist in Equipment; referenced records cannot be deleted"},{"origin":"PM01A01-03","id":"EQBOM-REF-spare","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"spare","ref":"mat","title":"Spare must exist","logic":"Spare must exist in Material master; referenced records cannot be deleted"},{"origin":"PM01A01-03","id":"EQBOM-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["equipment"],"title":"Unique Equipment","logic":"Duplicate keys are rejected"}]

export const eqbomRows: EquipmentBOM[] = [
  {"equipment":"EQ10008","spare":"BRK-1023","qty":1,"criticalSpare":"No","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-26","changedOn":"2026-11-17"},
  {"equipment":"EQ10009","spare":"PK-VCI","qty":3,"criticalSpare":"No","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-11","changedOn":"2026-11-26"},
  {"equipment":"EQ10003","spare":"HNG-5502","qty":2,"criticalSpare":"Yes","status":"Active","createdBy":"H. Mehta","createdOn":"2026-11-26","changedOn":"2026-11-23"},
  {"equipment":"EQ10008","spare":"RM-ALC1","qty":4,"criticalSpare":"No","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-24","changedOn":"2026-11-20"},
  {"equipment":"EQ10013","spare":"BRK-2101","qty":1,"criticalSpare":"No","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-03","changedOn":"2026-11-21"},
  {"equipment":"EQ10008","spare":"HSG-2305","qty":1,"criticalSpare":"No","status":"Active","createdBy":"T. Nair","createdOn":"2026-12-10","changedOn":"2026-11-22"},
  {"equipment":"EQ10024","spare":"CN-CO2","qty":1,"criticalSpare":"No","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-08-22","changedOn":"2026-11-30"},
  {"equipment":"EQ10002","spare":"PK-VCI","qty":3,"criticalSpare":"No","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-24","changedOn":"2026-11-20"},
  {"equipment":"EQ10004","spare":"BO-WN08","qty":1,"criticalSpare":"Yes","status":"Active","createdBy":"M. Joshi","createdOn":"2026-11-24","changedOn":"2026-11-17"},
  {"equipment":"EQ10007","spare":"BLK-1023","qty":3,"criticalSpare":"Yes","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-19","changedOn":"2026-12-10"},
  {"equipment":"EQ10022","spare":"RM-HR30","qty":4,"criticalSpare":"No","status":"Active","createdBy":"T. Nair","createdOn":"2026-08-25","changedOn":"2026-12-09"},
  {"equipment":"EQ10020","spare":"BO-HB825","qty":1,"criticalSpare":"No","status":"Active","createdBy":"T. Nair","createdOn":"2026-08-18","changedOn":"2026-12-02"},
  {"equipment":"EQ10016","spare":"RM-CR16","qty":3,"criticalSpare":"No","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-03","changedOn":"2026-12-03"},
  {"equipment":"EQ10009","spare":"CRM-3301","qty":4,"criticalSpare":"Yes","status":"Active","createdBy":"R. Sharma","createdOn":"2026-08-19","changedOn":"2026-12-14"},
  {"equipment":"EQ10010","spare":"HSG-2305","qty":4,"criticalSpare":"No","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-05","changedOn":"2026-11-20"},
  {"equipment":"EQ10023","spare":"PLT-9001","qty":2,"criticalSpare":"No","status":"Active","createdBy":"D. Singh","createdOn":"2026-12-10","changedOn":"2026-11-21"},
  {"equipment":"EQ10010","spare":"BLK-1023","qty":1,"criticalSpare":"Yes","status":"Active","createdBy":"A. Verma","createdOn":"2026-09-23","changedOn":"2026-12-03"},
  {"equipment":"EQ10004","spare":"BLK-1023","qty":1,"criticalSpare":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-08-16","changedOn":"2026-12-13"},
  {"equipment":"EQ10013","spare":"RM-CR12","qty":3,"criticalSpare":"No","status":"Active","createdBy":"M. Joshi","createdOn":"2026-08-23","changedOn":"2026-11-29"},
  {"equipment":"EQ10005","spare":"RM-CR16","qty":4,"criticalSpare":"No","status":"Active","createdBy":"D. Singh","createdOn":"2026-11-28","changedOn":"2026-11-16"},
  {"equipment":"EQ10004","spare":"HSG-2305","qty":2,"criticalSpare":"No","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-27","changedOn":"2026-11-16"},
  {"equipment":"EQ10020","spare":"CRM-3301","qty":1,"criticalSpare":"No","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-04","changedOn":"2026-11-21"},
  {"equipment":"EQ10023","spare":"HNG-5502","qty":2,"criticalSpare":"Yes","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-31","changedOn":"2026-12-02"},
  {"equipment":"EQ10009","spare":"HNG-5502","qty":1,"criticalSpare":"Yes","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-08","changedOn":"2026-11-27"}
]
