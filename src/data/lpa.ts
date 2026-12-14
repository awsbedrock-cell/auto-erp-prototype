// Entity: Layered process audits — QM04 - In-Process Quality. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface LayeredProcessAudit {
  audit: string
  layer: string
  area: string
  questions: number
  ncFound: number
  score: number
  auditor: string
  date: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const lpaMeta: EntityMeta = {"key":"lpa","file":"lpa","type":"LayeredProcessAudit","title":"Layered process audits","module":"QM","area":"QM04 - In-Process Quality","idField":"audit","master":false,"report":false,"transactional":true,"origins":["QM04A01-03"],"fields":[{"name":"audit","label":"Audit","kind":"id","prefix":"LPA-"},{"name":"layer","label":"Layer","kind":"pick","options":["L1 Supervisor","L2 Manager","L3 Plant Head"]},{"name":"area","label":"Area","kind":"ref","ref":"wc"},{"name":"questions","label":"Questions","kind":"qty"},{"name":"ncFound","label":"NC found","kind":"qty"},{"name":"score","label":"Score %","kind":"pct"},{"name":"auditor","label":"Auditor","kind":"person"},{"name":"date","label":"Date","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Closed","Open"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const lpaSpec: EntitySpec = {"audit":{"label":"Audit","required":true},"layer":{"label":"Layer","enum":["L1 Supervisor","L2 Manager","L3 Plant Head"]},"area":{"label":"Area"},"questions":{"label":"Questions","type":"number","min":0},"ncFound":{"label":"NC found","type":"number","min":0},"score":{"label":"Score %","type":"number","min":0,"max":100},"auditor":{"label":"Auditor"},"date":{"label":"Date","type":"date"},"status":{"label":"Status","enum":["Closed","Open"]}}

export const lpaRules: RuleSpec[] = [{"origin":"QM04A01-03","id":"LPA-NUM","cls":"numbering","kind":"numbering","title":"Auto number Audit","logic":"Next number = highest LPA-… + 1, gap-free","field":"audit","prefix":"LPA-","start":900},{"origin":"QM04A01-03","id":"LPA-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM04A01-03","id":"LPA-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Closed","Open"],"title":"Status flow","logic":"Closed → Open"},{"origin":"QM04A01-03","id":"LPA-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM04A01-03","id":"LPA-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"QM04A01-03","id":"LPA-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Work centres"},{"origin":"QM04A01-03","id":"LPA-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"QM04A01-03","id":"LPA-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Supervisor → QC Head"},{"origin":"QM04A01-03","id":"LPA-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"QM04A01-03","id":"LPA-REF-area","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"area","ref":"wc","title":"Area must exist","logic":"Area must exist in Work centres; referenced records cannot be deleted"},{"origin":"QM04A01-03","id":"LPA-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["audit"],"title":"Unique Audit","logic":"Duplicate keys are rejected"}]

export const lpaRows: LayeredProcessAudit[] = [
  {"audit":"LPA-901","layer":"L2 Manager","area":"CN-VMC1","questions":21,"ncFound":1,"score":99.8,"auditor":"P. Iyer","date":"2026-12-12","status":"Closed","createdBy":"T. Nair","createdOn":"2026-11-25","changedOn":"2026-11-28"},
  {"audit":"LPA-902","layer":"L2 Manager","area":"AS-01","questions":11,"ncFound":0,"score":84.6,"auditor":"M. Joshi","date":"2026-11-27","status":"Closed","createdBy":"P. Iyer","createdOn":"2026-11-08","changedOn":"2026-11-26"},
  {"audit":"LPA-903","layer":"L3 Plant Head","area":"AS-01","questions":10,"ncFound":4,"score":85.1,"auditor":"M. Joshi","date":"2026-11-24","status":"Closed","createdBy":"N. Gupta","createdOn":"2026-09-15","changedOn":"2026-11-18"},
  {"audit":"LPA-904","layer":"L1 Supervisor","area":"PR-250","questions":22,"ncFound":3,"score":84.5,"auditor":"J. Bhatia","date":"2026-11-23","status":"Open","createdBy":"K. Reddy","createdOn":"2026-11-08","changedOn":"2026-11-17"},
  {"audit":"LPA-905","layer":"L2 Manager","area":"PR-150","questions":12,"ncFound":0,"score":97.5,"auditor":"V. Patil","date":"2026-12-03","status":"Closed","createdBy":"T. Nair","createdOn":"2026-11-19","changedOn":"2026-11-22"},
  {"audit":"LPA-906","layer":"L3 Plant Head","area":"QA-PDI","questions":16,"ncFound":4,"score":82.8,"auditor":"M. Joshi","date":"2026-11-17","status":"Open","createdBy":"V. Patil","createdOn":"2026-10-07","changedOn":"2026-11-16"},
  {"audit":"LPA-907","layer":"L2 Manager","area":"WL-ROB1","questions":12,"ncFound":0,"score":93.4,"auditor":"J. Bhatia","date":"2026-12-12","status":"Open","createdBy":"H. Mehta","createdOn":"2026-10-02","changedOn":"2026-11-16"},
  {"audit":"LPA-908","layer":"L2 Manager","area":"WL-ROB1","questions":10,"ncFound":0,"score":90.1,"auditor":"R. Sharma","date":"2026-12-12","status":"Closed","createdBy":"V. Patil","createdOn":"2026-10-28","changedOn":"2026-12-13"},
  {"audit":"LPA-909","layer":"L2 Manager","area":"WL-ROB1","questions":15,"ncFound":0,"score":86,"auditor":"H. Mehta","date":"2026-12-07","status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-10-27","changedOn":"2026-12-05"},
  {"audit":"LPA-910","layer":"L3 Plant Head","area":"PR-PRG","questions":12,"ncFound":1,"score":91.4,"auditor":"V. Patil","date":"2026-12-07","status":"Closed","createdBy":"M. Joshi","createdOn":"2026-11-19","changedOn":"2026-12-11"},
  {"audit":"LPA-911","layer":"L1 Supervisor","area":"WL-ROB1","questions":24,"ncFound":0,"score":89.6,"auditor":"K. Reddy","date":"2026-11-17","status":"Closed","createdBy":"A. Verma","createdOn":"2026-08-19","changedOn":"2026-12-10"},
  {"audit":"LPA-912","layer":"L3 Plant Head","area":"QA-PDI","questions":19,"ncFound":3,"score":85.5,"auditor":"R. Sharma","date":"2026-12-11","status":"Closed","createdBy":"D. Singh","createdOn":"2026-10-25","changedOn":"2026-12-02"},
  {"audit":"LPA-913","layer":"L2 Manager","area":"PR-400","questions":22,"ncFound":3,"score":92.1,"auditor":"V. Patil","date":"2026-12-03","status":"Open","createdBy":"K. Reddy","createdOn":"2026-11-06","changedOn":"2026-11-23"},
  {"audit":"LPA-914","layer":"L1 Supervisor","area":"WL-ROB1","questions":13,"ncFound":3,"score":98.1,"auditor":"H. Mehta","date":"2026-11-15","status":"Open","createdBy":"P. Iyer","createdOn":"2026-11-22","changedOn":"2026-11-28"},
  {"audit":"LPA-915","layer":"L3 Plant Head","area":"CN-VMC2","questions":22,"ncFound":1,"score":87.3,"auditor":"D. Singh","date":"2026-12-10","status":"Closed","createdBy":"K. Reddy","createdOn":"2026-11-23","changedOn":"2026-11-26"},
  {"audit":"LPA-916","layer":"L3 Plant Head","area":"CN-VMC1","questions":13,"ncFound":2,"score":96.9,"auditor":"V. Patil","date":"2026-11-28","status":"Closed","createdBy":"K. Reddy","createdOn":"2026-10-08","changedOn":"2026-12-09"},
  {"audit":"LPA-917","layer":"L1 Supervisor","area":"CN-VMC1","questions":19,"ncFound":2,"score":80.7,"auditor":"M. Joshi","date":"2026-11-24","status":"Closed","createdBy":"T. Nair","createdOn":"2026-11-04","changedOn":"2026-12-05"},
  {"audit":"LPA-918","layer":"L2 Manager","area":"AS-01","questions":10,"ncFound":1,"score":95.7,"auditor":"H. Mehta","date":"2026-12-02","status":"Closed","createdBy":"K. Reddy","createdOn":"2026-09-07","changedOn":"2026-11-14"},
  {"audit":"LPA-919","layer":"L2 Manager","area":"CN-VMC2","questions":24,"ncFound":0,"score":82,"auditor":"M. Joshi","date":"2026-11-30","status":"Closed","createdBy":"H. Mehta","createdOn":"2026-11-20","changedOn":"2026-12-02"},
  {"audit":"LPA-920","layer":"L3 Plant Head","area":"CN-TRN1","questions":25,"ncFound":0,"score":99.4,"auditor":"R. Sharma","date":"2026-11-30","status":"Closed","createdBy":"M. Joshi","createdOn":"2026-12-02","changedOn":"2026-12-02"},
  {"audit":"LPA-921","layer":"L1 Supervisor","area":"QA-PDI","questions":19,"ncFound":3,"score":85.9,"auditor":"R. Sharma","date":"2026-12-08","status":"Closed","createdBy":"D. Singh","createdOn":"2026-09-12","changedOn":"2026-11-20"},
  {"audit":"LPA-922","layer":"L1 Supervisor","area":"PT-ED1","questions":11,"ncFound":1,"score":90.4,"auditor":"T. Nair","date":"2026-11-27","status":"Closed","createdBy":"T. Nair","createdOn":"2026-11-30","changedOn":"2026-11-15"},
  {"audit":"LPA-923","layer":"L1 Supervisor","area":"WL-ROB1","questions":19,"ncFound":4,"score":92.5,"auditor":"D. Singh","date":"2026-11-19","status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-10-04","changedOn":"2026-11-18"},
  {"audit":"LPA-924","layer":"L2 Manager","area":"WL-SPT2","questions":16,"ncFound":1,"score":94.8,"auditor":"M. Joshi","date":"2026-11-26","status":"Open","createdBy":"A. Verma","createdOn":"2026-10-31","changedOn":"2026-12-11"},
  {"audit":"LPA-925","layer":"L2 Manager","area":"WL-ROB1","questions":20,"ncFound":3,"score":95.8,"auditor":"J. Bhatia","date":"2026-11-20","status":"Open","createdBy":"N. Gupta","createdOn":"2026-09-05","changedOn":"2026-12-09"},
  {"audit":"LPA-926","layer":"L1 Supervisor","area":"CN-VMC2","questions":16,"ncFound":4,"score":92.4,"auditor":"S. Kulkarni","date":"2026-11-25","status":"Open","createdBy":"N. Gupta","createdOn":"2026-10-12","changedOn":"2026-12-04"},
  {"audit":"LPA-927","layer":"L3 Plant Head","area":"WL-SPT2","questions":11,"ncFound":2,"score":86.2,"auditor":"P. Iyer","date":"2026-11-15","status":"Closed","createdBy":"T. Nair","createdOn":"2026-08-22","changedOn":"2026-12-13"},
  {"audit":"LPA-928","layer":"L3 Plant Head","area":"CN-VMC2","questions":15,"ncFound":4,"score":97.8,"auditor":"P. Iyer","date":"2026-11-16","status":"Closed","createdBy":"D. Singh","createdOn":"2026-09-16","changedOn":"2026-12-07"},
  {"audit":"LPA-929","layer":"L2 Manager","area":"CN-VMC2","questions":21,"ncFound":3,"score":82.6,"auditor":"M. Joshi","date":"2026-11-28","status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-11-23","changedOn":"2026-12-03"},
  {"audit":"LPA-930","layer":"L2 Manager","area":"WL-SPT2","questions":15,"ncFound":1,"score":87.3,"auditor":"M. Joshi","date":"2026-11-22","status":"Closed","createdBy":"N. Gupta","createdOn":"2026-12-05","changedOn":"2026-12-08"}
]
