// Entity: Spares consumption — PM02 - Breakdown Maintenance. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface SparesConsumption {
  issue: string
  order: string
  spare: string
  qty: number
  value: number
  date: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const sparesMeta: EntityMeta = {"key":"spares","file":"spares","type":"SparesConsumption","title":"Spares consumption","module":"PM","area":"PM02 - Breakdown Maintenance","idField":"issue","master":false,"report":true,"transactional":false,"origins":[],"fields":[{"name":"issue","label":"Issue","kind":"id","prefix":"SI-"},{"name":"order","label":"Order","kind":"ref","ref":"mo"},{"name":"spare","label":"Spare","kind":"ref","ref":"mat"},{"name":"qty","label":"Qty","kind":"qty"},{"name":"value","label":"Value ₹","kind":"money"},{"name":"date","label":"Date","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Posted"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const sparesSpec: EntitySpec = {"issue":{"label":"Issue","required":true},"order":{"label":"Order"},"spare":{"label":"Spare"},"qty":{"label":"Qty","type":"number","min":0},"value":{"label":"Value ₹","type":"money","min":0},"date":{"label":"Date","type":"date"},"status":{"label":"Status","enum":["Posted"]}}

export const sparesRules: RuleSpec[] = [{"origin":"","id":"SPARES-NUM","cls":"numbering","kind":"numbering","title":"Auto number Issue","logic":"Next number = highest SI-… + 1, gap-free","field":"issue","prefix":"SI-","start":1000},{"origin":"","id":"SPARES-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"SPARES-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted"],"title":"Status flow","logic":"Posted"},{"origin":"","id":"SPARES-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"","id":"SPARES-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"","id":"SPARES-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Maintenance orders, Material master"},{"origin":"","id":"SPARES-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"","id":"SPARES-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"","id":"SPARES-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"SPARES-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"SPARES-REF-order","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"order","ref":"mo","title":"Order must exist","logic":"Order must exist in Maintenance orders; referenced records cannot be deleted"},{"origin":"","id":"SPARES-REF-spare","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"spare","ref":"mat","title":"Spare must exist","logic":"Spare must exist in Material master; referenced records cannot be deleted"},{"origin":"","id":"SPARES-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["issue"],"title":"Unique Issue","logic":"Duplicate keys are rejected"}]

export const sparesRows: SparesConsumption[] = [
  {"issue":"SI-1001","order":"MO400004","spare":"MNT-8104","qty":4,"value":6220.5,"date":"2026-12-11","status":"Posted","createdBy":"A. Verma","createdOn":"2026-09-03","changedOn":"2026-12-12"},
  {"issue":"SI-1002","order":"MO400017","spare":"MNT-8104","qty":1,"value":12629,"date":"2026-11-17","status":"Posted","createdBy":"P. Iyer","createdOn":"2026-10-03","changedOn":"2026-11-22"},
  {"issue":"SI-1003","order":"MO400036","spare":"SP-HSK4","qty":3,"value":23986,"date":"2026-12-13","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-09-28","changedOn":"2026-12-06"},
  {"issue":"SI-1004","order":"MO400006","spare":"PNL-6101","qty":1,"value":18201.5,"date":"2026-11-16","status":"Posted","createdBy":"N. Gupta","createdOn":"2026-11-18","changedOn":"2026-11-27"},
  {"issue":"SI-1005","order":"MO400015","spare":"SP-PRX1","qty":3,"value":6082,"date":"2026-11-17","status":"Posted","createdBy":"K. Reddy","createdOn":"2026-10-24","changedOn":"2026-11-19"},
  {"issue":"SI-1006","order":"MO400031","spare":"BO-WN08","qty":3,"value":12490,"date":"2026-11-15","status":"Posted","createdBy":"T. Nair","createdOn":"2026-10-10","changedOn":"2026-12-05"},
  {"issue":"SI-1007","order":"MO400035","spare":"BO-RB12","qty":3,"value":23546,"date":"2026-11-22","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-08-16","changedOn":"2026-11-16"},
  {"issue":"SI-1008","order":"MO400004","spare":"RM-GI08","qty":4,"value":11455.5,"date":"2026-12-05","status":"Posted","createdBy":"V. Patil","createdOn":"2026-10-17","changedOn":"2026-12-06"},
  {"issue":"SI-1009","order":"MO400013","spare":"CN-ED01","qty":2,"value":20289,"date":"2026-12-08","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-11-12","changedOn":"2026-11-17"},
  {"issue":"SI-1010","order":"MO400028","spare":"SEAT-4410","qty":4,"value":8908,"date":"2026-11-23","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-12-13","changedOn":"2026-12-12"},
  {"issue":"SI-1011","order":"MO400019","spare":"RM-HR30","qty":4,"value":32328,"date":"2026-12-12","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-11-23","changedOn":"2026-11-15"},
  {"issue":"SI-1012","order":"MO400007","spare":"MNT-8104","qty":3,"value":30868,"date":"2026-11-22","status":"Posted","createdBy":"D. Singh","createdOn":"2026-11-07","changedOn":"2026-11-21"},
  {"issue":"SI-1013","order":"MO400033","spare":"BRK-7203","qty":2,"value":32257,"date":"2026-11-20","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-10-30","changedOn":"2026-11-17"},
  {"issue":"SI-1014","order":"MO400010","spare":"HSG-2305","qty":3,"value":34887.5,"date":"2026-11-14","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-10-15","changedOn":"2026-11-21"},
  {"issue":"SI-1015","order":"MO400004","spare":"BO-WN08","qty":1,"value":37604.5,"date":"2026-12-06","status":"Posted","createdBy":"V. Patil","createdOn":"2026-09-10","changedOn":"2026-12-10"},
  {"issue":"SI-1016","order":"MO400010","spare":"PNL-6101","qty":1,"value":38486.5,"date":"2026-11-18","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-10-12","changedOn":"2026-11-17"},
  {"issue":"SI-1017","order":"MO400003","spare":"SHF-2201","qty":2,"value":34258,"date":"2026-11-27","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-11-10","changedOn":"2026-11-16"},
  {"issue":"SI-1018","order":"MO400028","spare":"RM-CR16","qty":1,"value":2440,"date":"2026-12-01","status":"Posted","createdBy":"J. Bhatia","createdOn":"2026-12-07","changedOn":"2026-11-26"},
  {"issue":"SI-1019","order":"MO400021","spare":"CN-ED01","qty":4,"value":18614,"date":"2026-11-26","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-09-17","changedOn":"2026-12-05"},
  {"issue":"SI-1020","order":"MO400016","spare":"MNT-8104","qty":3,"value":33042,"date":"2026-12-11","status":"Posted","createdBy":"P. Iyer","createdOn":"2026-09-10","changedOn":"2026-11-22"},
  {"issue":"SI-1021","order":"MO400023","spare":"PNL-6101","qty":3,"value":4250,"date":"2026-11-26","status":"Posted","createdBy":"A. Verma","createdOn":"2026-10-01","changedOn":"2026-11-16"},
  {"issue":"SI-1022","order":"MO400003","spare":"BLK-1023","qty":4,"value":9847,"date":"2026-12-11","status":"Posted","createdBy":"T. Nair","createdOn":"2026-09-23","changedOn":"2026-11-15"},
  {"issue":"SI-1023","order":"MO400015","spare":"BO-WN10","qty":1,"value":12946.5,"date":"2026-11-23","status":"Posted","createdBy":"S. Kulkarni","createdOn":"2026-10-17","changedOn":"2026-12-13"},
  {"issue":"SI-1024","order":"MO400016","spare":"PNL-6101","qty":4,"value":15856.5,"date":"2026-11-26","status":"Posted","createdBy":"K. Reddy","createdOn":"2026-10-11","changedOn":"2026-11-19"},
  {"issue":"SI-1025","order":"MO400031","spare":"BRK-7203","qty":2,"value":24956.5,"date":"2026-11-18","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-09-14","changedOn":"2026-12-08"},
  {"issue":"SI-1026","order":"MO400009","spare":"SHF-2201","qty":4,"value":16537.5,"date":"2026-12-04","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-11-05","changedOn":"2026-12-14"},
  {"issue":"SI-1027","order":"MO400002","spare":"RM-CR16","qty":2,"value":21745,"date":"2026-11-26","status":"Posted","createdBy":"K. Reddy","createdOn":"2026-09-09","changedOn":"2026-12-04"},
  {"issue":"SI-1028","order":"MO400031","spare":"BLK-1023","qty":1,"value":9766,"date":"2026-12-12","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-09-22","changedOn":"2026-11-21"},
  {"issue":"SI-1029","order":"MO400007","spare":"RBK-1023","qty":1,"value":19779.5,"date":"2026-11-15","status":"Posted","createdBy":"P. Iyer","createdOn":"2026-11-02","changedOn":"2026-11-15"},
  {"issue":"SI-1030","order":"MO400035","spare":"CN-CO2","qty":3,"value":10469.5,"date":"2026-11-22","status":"Posted","createdBy":"S. Kulkarni","createdOn":"2026-10-20","changedOn":"2026-12-08"}
]
