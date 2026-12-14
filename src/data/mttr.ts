// Entity: Breakdown analysis (MTTR / MTBF) — PM06 - Maintenance Reports. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface BreakdownAnalysi {
  equipment: string
  month: string
  breakdowns: number
  breakdownHrs: number
  runningHrs: number
  mttrHrs: number
  mtbfHrs: number
  cost: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const mttrMeta: EntityMeta = {"key":"mttr","file":"mttr","type":"BreakdownAnalysi","title":"Breakdown analysis (MTTR / MTBF)","module":"PM","area":"PM06 - Maintenance Reports","idField":"equipment","master":false,"report":true,"transactional":false,"origins":["PM06A01-01","PM06A01-02"],"fields":[{"name":"equipment","label":"Equipment","kind":"ref","ref":"eq"},{"name":"month","label":"Month","kind":"pick","options":["Oct-26","Nov-26"]},{"name":"breakdowns","label":"Breakdowns","kind":"qty"},{"name":"breakdownHrs","label":"Breakdown hrs","kind":"num"},{"name":"runningHrs","label":"Running hrs","kind":"qty"},{"name":"mttrHrs","label":"MTTR hrs","kind":"num"},{"name":"mtbfHrs","label":"MTBF hrs","kind":"num"},{"name":"cost","label":"Cost ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["OK","Watch"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const mttrSpec: EntitySpec = {"equipment":{"label":"Equipment","required":true},"month":{"label":"Month","enum":["Oct-26","Nov-26"]},"breakdowns":{"label":"Breakdowns","type":"number","min":0},"breakdownHrs":{"label":"Breakdown hrs","type":"number","min":0},"runningHrs":{"label":"Running hrs","type":"number","min":0},"mttrHrs":{"label":"MTTR hrs","type":"number","min":0},"mtbfHrs":{"label":"MTBF hrs","type":"number","min":0},"cost":{"label":"Cost ₹","type":"money","min":0},"status":{"label":"Status","enum":["OK","Watch"]}}

export const mttrRules: RuleSpec[] = [{"origin":"PM06A01-01","id":"R-PM-04","cls":"computed / derived","kind":"policy","title":"MTTR / MTBF","logic":"MTTR = breakdown hours ÷ breakdowns; MTBF = running hours ÷ breakdowns."},{"origin":"PM06A01-01","id":"MTTR-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PM06A01-01","id":"MTTR-FLOW","cls":"status flow","kind":"flow","field":"status","states":["OK","Watch"],"title":"Status flow","logic":"OK → Watch"},{"origin":"PM06A01-01","id":"MTTR-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PM06A01-01","id":"MTTR-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PM06A01-01","id":"MTTR-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Equipment"},{"origin":"PM06A01-01","id":"MTTR-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"PM06A01-01","id":"MTTR-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PM06A01-01","id":"MTTR-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Maintenance Head"},{"origin":"PM06A01-01","id":"MTTR-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PM06A01-01","id":"MTTR-REF-equipment","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"equipment","ref":"eq","title":"Equipment must exist","logic":"Equipment must exist in Equipment; referenced records cannot be deleted"}]

export const mttrRows: BreakdownAnalysi[] = [
  {"equipment":"EQ10012","month":"Nov-26","breakdowns":5,"breakdownHrs":19.6,"runningHrs":327,"mttrHrs":2.3,"mtbfHrs":131,"cost":25356,"status":"OK","createdBy":"M. Joshi","createdOn":"2026-10-21","changedOn":"2026-12-04"},
  {"equipment":"EQ10002","month":"Nov-26","breakdowns":1,"breakdownHrs":18.4,"runningHrs":384,"mttrHrs":3.2,"mtbfHrs":191,"cost":129664,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-08-18","changedOn":"2026-12-04"},
  {"equipment":"EQ10018","month":"Oct-26","breakdowns":1,"breakdownHrs":11.5,"runningHrs":531,"mttrHrs":1.1,"mtbfHrs":236,"cost":44960.5,"status":"OK","createdBy":"R. Sharma","createdOn":"2026-11-27","changedOn":"2026-11-29"},
  {"equipment":"EQ10020","month":"Nov-26","breakdowns":5,"breakdownHrs":2.7,"runningHrs":529,"mttrHrs":1.5,"mtbfHrs":263,"cost":110272,"status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-10-22","changedOn":"2026-11-28"},
  {"equipment":"EQ10008","month":"Nov-26","breakdowns":2,"breakdownHrs":14.7,"runningHrs":585,"mttrHrs":1.8,"mtbfHrs":225,"cost":78410,"status":"OK","createdBy":"R. Sharma","createdOn":"2026-11-16","changedOn":"2026-12-02"},
  {"equipment":"EQ10015","month":"Nov-26","breakdowns":0,"breakdownHrs":10,"runningHrs":401,"mttrHrs":3.3,"mtbfHrs":289,"cost":40149,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-10-08","changedOn":"2026-12-13"},
  {"equipment":"EQ10006","month":"Nov-26","breakdowns":5,"breakdownHrs":3.6,"runningHrs":524,"mttrHrs":1,"mtbfHrs":328,"cost":114840,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-10-07","changedOn":"2026-11-29"},
  {"equipment":"EQ10021","month":"Nov-26","breakdowns":6,"breakdownHrs":6.7,"runningHrs":439,"mttrHrs":2.5,"mtbfHrs":372,"cost":143350.5,"status":"Watch","createdBy":"J. Bhatia","createdOn":"2026-09-17","changedOn":"2026-11-29"},
  {"equipment":"EQ10022","month":"Oct-26","breakdowns":2,"breakdownHrs":1.5,"runningHrs":366,"mttrHrs":1.1,"mtbfHrs":415,"cost":38306,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-11-26","changedOn":"2026-11-24"},
  {"equipment":"EQ10012","month":"Oct-26","breakdowns":5,"breakdownHrs":6.1,"runningHrs":519,"mttrHrs":1.3,"mtbfHrs":375,"cost":16437.5,"status":"OK","createdBy":"V. Patil","createdOn":"2026-12-05","changedOn":"2026-11-17"},
  {"equipment":"EQ10013","month":"Oct-26","breakdowns":0,"breakdownHrs":8.3,"runningHrs":558,"mttrHrs":2.8,"mtbfHrs":201,"cost":29096,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-08-23","changedOn":"2026-12-02"},
  {"equipment":"EQ10019","month":"Oct-26","breakdowns":3,"breakdownHrs":6.9,"runningHrs":532,"mttrHrs":1.2,"mtbfHrs":434,"cost":149991,"status":"OK","createdBy":"D. Singh","createdOn":"2026-12-01","changedOn":"2026-11-21"},
  {"equipment":"EQ10001","month":"Oct-26","breakdowns":0,"breakdownHrs":15.2,"runningHrs":540,"mttrHrs":3.1,"mtbfHrs":305,"cost":109793.5,"status":"Watch","createdBy":"J. Bhatia","createdOn":"2026-12-11","changedOn":"2026-12-12"},
  {"equipment":"EQ10020","month":"Oct-26","breakdowns":4,"breakdownHrs":8.6,"runningHrs":532,"mttrHrs":3.1,"mtbfHrs":508,"cost":97013,"status":"OK","createdBy":"V. Patil","createdOn":"2026-09-10","changedOn":"2026-12-11"},
  {"equipment":"EQ10017","month":"Oct-26","breakdowns":2,"breakdownHrs":12.4,"runningHrs":515,"mttrHrs":0.6,"mtbfHrs":450,"cost":65104.5,"status":"OK","createdBy":"T. Nair","createdOn":"2026-11-11","changedOn":"2026-12-14"},
  {"equipment":"EQ10020","month":"Oct-26","breakdowns":0,"breakdownHrs":14.1,"runningHrs":313,"mttrHrs":1.1,"mtbfHrs":545,"cost":77201,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-08-29","changedOn":"2026-12-10"},
  {"equipment":"EQ10009","month":"Oct-26","breakdowns":5,"breakdownHrs":9.3,"runningHrs":593,"mttrHrs":2.7,"mtbfHrs":494,"cost":44065,"status":"Watch","createdBy":"V. Patil","createdOn":"2026-12-06","changedOn":"2026-11-27"},
  {"equipment":"EQ10016","month":"Oct-26","breakdowns":1,"breakdownHrs":12.2,"runningHrs":397,"mttrHrs":2.4,"mtbfHrs":499,"cost":56840.5,"status":"OK","createdBy":"V. Patil","createdOn":"2026-10-03","changedOn":"2026-12-10"},
  {"equipment":"EQ10006","month":"Nov-26","breakdowns":5,"breakdownHrs":6,"runningHrs":400,"mttrHrs":2.1,"mtbfHrs":502,"cost":31064.5,"status":"Watch","createdBy":"D. Singh","createdOn":"2026-10-12","changedOn":"2026-12-01"},
  {"equipment":"EQ10010","month":"Oct-26","breakdowns":2,"breakdownHrs":18.9,"runningHrs":452,"mttrHrs":2.9,"mtbfHrs":468,"cost":3208,"status":"Watch","createdBy":"V. Patil","createdOn":"2026-10-14","changedOn":"2026-12-11"},
  {"equipment":"EQ10005","month":"Oct-26","breakdowns":1,"breakdownHrs":11,"runningHrs":448,"mttrHrs":3.8,"mtbfHrs":489,"cost":5425,"status":"OK","createdBy":"D. Singh","createdOn":"2026-12-07","changedOn":"2026-11-26"},
  {"equipment":"EQ10012","month":"Nov-26","breakdowns":3,"breakdownHrs":8.6,"runningHrs":502,"mttrHrs":3.7,"mtbfHrs":371,"cost":38368.5,"status":"Watch","createdBy":"J. Bhatia","createdOn":"2026-10-05","changedOn":"2026-11-14"},
  {"equipment":"EQ10016","month":"Nov-26","breakdowns":5,"breakdownHrs":14.9,"runningHrs":342,"mttrHrs":2.1,"mtbfHrs":71,"cost":119346.5,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-09-17","changedOn":"2026-11-30"},
  {"equipment":"EQ10007","month":"Oct-26","breakdowns":1,"breakdownHrs":2.1,"runningHrs":465,"mttrHrs":2.4,"mtbfHrs":439,"cost":71755,"status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-09-15","changedOn":"2026-11-26"}
]
