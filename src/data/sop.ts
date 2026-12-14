// Entity: Monthly S&OP and capacity — PP02 - Demand and Planning. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface MonthlySOPAndCapacity {
  month: string
  workCentre: string
  requiredHrs: number
  availableHrs: number
  load: number
  action: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const sopMeta: EntityMeta = {"key":"sop","file":"sop","type":"MonthlySOPAndCapacity","title":"Monthly S&OP and capacity","module":"PP","area":"PP02 - Demand and Planning","idField":"month","master":false,"report":true,"transactional":false,"origins":["PP02A01-02"],"fields":[{"name":"month","label":"Month","kind":"pick","options":["Dec-26","Jan-27","Feb-27"]},{"name":"workCentre","label":"Work centre","kind":"ref","ref":"wc"},{"name":"requiredHrs","label":"Required hrs","kind":"qty"},{"name":"availableHrs","label":"Available hrs","kind":"qty"},{"name":"load","label":"Load %","kind":"pct"},{"name":"action","label":"Action","kind":"pick","options":["—","Add Sunday shift","Shift to PR-150","Outsource to jobworker","Overtime"]},{"name":"status","label":"Status","kind":"st","options":["Approved","Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const sopSpec: EntitySpec = {"month":{"label":"Month","required":true,"enum":["Dec-26","Jan-27","Feb-27"]},"workCentre":{"label":"Work centre"},"requiredHrs":{"label":"Required hrs","type":"number","min":0},"availableHrs":{"label":"Available hrs","type":"number","min":0},"load":{"label":"Load %","type":"number","min":0,"max":100},"action":{"label":"Action","enum":["—","Add Sunday shift","Shift to PR-150","Outsource to jobworker","Overtime"]},"status":{"label":"Status","enum":["Approved","Draft"]}}

export const sopRules: RuleSpec[] = [{"origin":"PP02A01-02","id":"R-PP-05","cls":"computed / derived","kind":"policy","title":"Capacity load","logic":"Load % = Σ(order qty × cycle time + setup) ÷ available hours; > 100% flagged red."},{"origin":"PP02A01-02","id":"SOP-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PP02A01-02","id":"SOP-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Approved","Draft"],"title":"Status flow","logic":"Approved → Draft"},{"origin":"PP02A01-02","id":"SOP-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"PP02A01-02","id":"SOP-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PP02A01-02","id":"SOP-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Work centres"},{"origin":"PP02A01-02","id":"SOP-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PP02A01-02","id":"SOP-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: PPC, Plant Head"},{"origin":"PP02A01-02","id":"SOP-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PP02A01-02","id":"SOP-REF-workCentre","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"workCentre","ref":"wc","title":"Work centre must exist","logic":"Work centre must exist in Work centres; referenced records cannot be deleted"}]

export const sopRows: MonthlySOPAndCapacity[] = [
  {"month":"Dec-26","workCentre":"AS-01","requiredHrs":282,"availableHrs":371,"load":61.7,"action":"Overtime","status":"Approved","createdBy":"K. Reddy","createdOn":"2026-08-24","changedOn":"2026-11-29"},
  {"month":"Dec-26","workCentre":"PR-PRG","requiredHrs":293,"availableHrs":366,"load":111.2,"action":"Add Sunday shift","status":"Draft","createdBy":"K. Reddy","createdOn":"2026-11-05","changedOn":"2026-12-02"},
  {"month":"Jan-27","workCentre":"PT-ED1","requiredHrs":379,"availableHrs":414,"load":94.8,"action":"Outsource to jobworker","status":"Draft","createdBy":"R. Sharma","createdOn":"2026-10-04","changedOn":"2026-12-09"},
  {"month":"Dec-26","workCentre":"AS-01","requiredHrs":457,"availableHrs":426,"load":116.3,"action":"Overtime","status":"Draft","createdBy":"R. Sharma","createdOn":"2026-09-04","changedOn":"2026-11-26"},
  {"month":"Dec-26","workCentre":"CN-VMC1","requiredHrs":403,"availableHrs":451,"load":77.9,"action":"—","status":"Approved","createdBy":"D. Singh","createdOn":"2026-12-10","changedOn":"2026-11-28"},
  {"month":"Jan-27","workCentre":"QA-PDI","requiredHrs":223,"availableHrs":493,"load":63.3,"action":"Shift to PR-150","status":"Draft","createdBy":"J. Bhatia","createdOn":"2026-09-15","changedOn":"2026-11-21"},
  {"month":"Feb-27","workCentre":"WL-ROB1","requiredHrs":214,"availableHrs":348,"load":90.6,"action":"Overtime","status":"Approved","createdBy":"V. Patil","createdOn":"2026-09-16","changedOn":"2026-12-01"},
  {"month":"Jan-27","workCentre":"PR-PRG","requiredHrs":414,"availableHrs":385,"load":91.7,"action":"Outsource to jobworker","status":"Approved","createdBy":"J. Bhatia","createdOn":"2026-12-06","changedOn":"2026-11-22"},
  {"month":"Jan-27","workCentre":"WL-SPT2","requiredHrs":252,"availableHrs":462,"load":86.9,"action":"Add Sunday shift","status":"Approved","createdBy":"V. Patil","createdOn":"2026-12-01","changedOn":"2026-11-26"},
  {"month":"Jan-27","workCentre":"WL-SPT2","requiredHrs":476,"availableHrs":307,"load":77.1,"action":"Add Sunday shift","status":"Draft","createdBy":"R. Sharma","createdOn":"2026-12-13","changedOn":"2026-11-24"},
  {"month":"Dec-26","workCentre":"QA-PDI","requiredHrs":294,"availableHrs":377,"load":105.6,"action":"—","status":"Draft","createdBy":"H. Mehta","createdOn":"2026-11-09","changedOn":"2026-12-01"},
  {"month":"Feb-27","workCentre":"CN-VMC2","requiredHrs":220,"availableHrs":420,"load":73.2,"action":"—","status":"Approved","createdBy":"J. Bhatia","createdOn":"2026-11-30","changedOn":"2026-11-21"},
  {"month":"Feb-27","workCentre":"WL-ROB1","requiredHrs":301,"availableHrs":327,"load":65.9,"action":"Add Sunday shift","status":"Approved","createdBy":"R. Sharma","createdOn":"2026-10-09","changedOn":"2026-12-07"},
  {"month":"Feb-27","workCentre":"PR-150","requiredHrs":285,"availableHrs":446,"load":64.8,"action":"Add Sunday shift","status":"Approved","createdBy":"D. Singh","createdOn":"2026-11-04","changedOn":"2026-12-14"},
  {"month":"Dec-26","workCentre":"WL-ROB1","requiredHrs":511,"availableHrs":467,"load":91.6,"action":"Shift to PR-150","status":"Approved","createdBy":"R. Sharma","createdOn":"2026-12-02","changedOn":"2026-11-14"},
  {"month":"Jan-27","workCentre":"AS-01","requiredHrs":438,"availableHrs":481,"load":109,"action":"Add Sunday shift","status":"Draft","createdBy":"S. Kulkarni","createdOn":"2026-08-26","changedOn":"2026-11-17"},
  {"month":"Dec-26","workCentre":"PR-400","requiredHrs":347,"availableHrs":364,"load":85.9,"action":"Outsource to jobworker","status":"Approved","createdBy":"P. Iyer","createdOn":"2026-08-30","changedOn":"2026-12-11"},
  {"month":"Jan-27","workCentre":"PR-PRG","requiredHrs":277,"availableHrs":389,"load":75.7,"action":"Add Sunday shift","status":"Approved","createdBy":"D. Singh","createdOn":"2026-09-07","changedOn":"2026-11-20"},
  {"month":"Dec-26","workCentre":"PR-PRG","requiredHrs":439,"availableHrs":308,"load":103.4,"action":"—","status":"Approved","createdBy":"H. Mehta","createdOn":"2026-10-12","changedOn":"2026-11-18"},
  {"month":"Feb-27","workCentre":"PR-250","requiredHrs":345,"availableHrs":343,"load":84.5,"action":"Add Sunday shift","status":"Approved","createdBy":"A. Verma","createdOn":"2026-09-06","changedOn":"2026-12-12"},
  {"month":"Jan-27","workCentre":"PT-ED1","requiredHrs":336,"availableHrs":321,"load":114.1,"action":"Overtime","status":"Draft","createdBy":"T. Nair","createdOn":"2026-10-17","changedOn":"2026-11-27"},
  {"month":"Jan-27","workCentre":"CN-VMC1","requiredHrs":506,"availableHrs":443,"load":77.3,"action":"Add Sunday shift","status":"Approved","createdBy":"D. Singh","createdOn":"2026-08-29","changedOn":"2026-11-21"},
  {"month":"Feb-27","workCentre":"AS-01","requiredHrs":355,"availableHrs":466,"load":95.3,"action":"—","status":"Approved","createdBy":"J. Bhatia","createdOn":"2026-09-17","changedOn":"2026-11-29"},
  {"month":"Dec-26","workCentre":"PR-150","requiredHrs":453,"availableHrs":326,"load":100.5,"action":"Shift to PR-150","status":"Draft","createdBy":"H. Mehta","createdOn":"2026-11-04","changedOn":"2026-12-05"}
]
