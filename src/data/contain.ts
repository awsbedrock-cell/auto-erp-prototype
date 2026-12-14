// Entity: Containment actions — QM06 - Customer Quality. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ContainmentAction {
  action: string
  n8d: string
  location: string
  qtyChecked: number
  qtyNg: number
  method: string
  owner: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const containMeta: EntityMeta = {"key":"contain","file":"contain","type":"ContainmentAction","title":"Containment actions","module":"QM","area":"QM06 - Customer Quality","idField":"action","master":false,"report":true,"transactional":false,"origins":["QM06A01-02"],"fields":[{"name":"action","label":"Action","kind":"id","prefix":"CA-"},{"name":"n8d","label":"8D","kind":"text"},{"name":"location","label":"Location","kind":"pick","options":["OEM line","OEM hub","In transit","Our FG","Our WIP","Jobworker"]},{"name":"qtyChecked","label":"Qty checked","kind":"qty"},{"name":"qtyNg","label":"Qty NG","kind":"qty"},{"name":"method","label":"Method","kind":"pick","options":["100% sorting","Certified stock (green dot)","Gauge check"]},{"name":"owner","label":"Owner","kind":"person"},{"name":"status","label":"Status","kind":"st","options":["Done","Open"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const containSpec: EntitySpec = {"action":{"label":"Action","required":true},"n8d":{"label":"8D"},"location":{"label":"Location","enum":["OEM line","OEM hub","In transit","Our FG","Our WIP","Jobworker"]},"qtyChecked":{"label":"Qty checked","type":"number","min":0},"qtyNg":{"label":"Qty NG","type":"number","min":0},"method":{"label":"Method","enum":["100% sorting","Certified stock (green dot)","Gauge check"]},"owner":{"label":"Owner"},"status":{"label":"Status","enum":["Done","Open"]}}

export const containRules: RuleSpec[] = [{"origin":"QM06A01-02","id":"CONTAIN-NUM","cls":"numbering","kind":"numbering","title":"Auto number Action","logic":"Next number = highest CA-… + 1, gap-free","field":"action","prefix":"CA-","start":500},{"origin":"QM06A01-02","id":"CONTAIN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM06A01-02","id":"CONTAIN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Done","Open"],"title":"Status flow","logic":"Done → Open"},{"origin":"QM06A01-02","id":"CONTAIN-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM06A01-02","id":"CONTAIN-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"QM06A01-02","id":"CONTAIN-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"QM06A01-02","id":"CONTAIN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Customer Quality"},{"origin":"QM06A01-02","id":"CONTAIN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"QM06A01-02","id":"CONTAIN-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["action"],"title":"Unique Action","logic":"Duplicate keys are rejected"}]

export const containRows: ContainmentAction[] = [
  {"action":"CA-501","n8d":"Standard","location":"Our FG","qtyChecked":4480,"qtyNg":17,"method":"Certified stock (green dot)","owner":"V. Patil","status":"Open","createdBy":"P. Iyer","createdOn":"2026-09-02","changedOn":"2026-12-07"},
  {"action":"CA-502","n8d":"Regular","location":"In transit","qtyChecked":4421,"qtyNg":36,"method":"100% sorting","owner":"M. Joshi","status":"Done","createdBy":"H. Mehta","createdOn":"2026-09-17","changedOn":"2026-12-14"},
  {"action":"CA-503","n8d":"General","location":"Our FG","qtyChecked":2871,"qtyNg":26,"method":"Certified stock (green dot)","owner":"H. Mehta","status":"Done","createdBy":"K. Reddy","createdOn":"2026-08-23","changedOn":"2026-12-04"},
  {"action":"CA-504","n8d":"Regular","location":"In transit","qtyChecked":5844,"qtyNg":45,"method":"Gauge check","owner":"R. Sharma","status":"Open","createdBy":"A. Verma","createdOn":"2026-08-25","changedOn":"2026-11-28"},
  {"action":"CA-505","n8d":"General","location":"Jobworker","qtyChecked":824,"qtyNg":79,"method":"Gauge check","owner":"S. Kulkarni","status":"Done","createdBy":"N. Gupta","createdOn":"2026-10-17","changedOn":"2026-12-12"},
  {"action":"CA-506","n8d":"Regular","location":"Our FG","qtyChecked":5179,"qtyNg":64,"method":"100% sorting","owner":"R. Sharma","status":"Open","createdBy":"A. Verma","createdOn":"2026-11-28","changedOn":"2026-11-18"},
  {"action":"CA-507","n8d":"Standard","location":"In transit","qtyChecked":5841,"qtyNg":67,"method":"Gauge check","owner":"S. Kulkarni","status":"Open","createdBy":"M. Joshi","createdOn":"2026-12-08","changedOn":"2026-12-12"},
  {"action":"CA-508","n8d":"Regular","location":"Jobworker","qtyChecked":5873,"qtyNg":45,"method":"Certified stock (green dot)","owner":"J. Bhatia","status":"Done","createdBy":"P. Iyer","createdOn":"2026-12-05","changedOn":"2026-12-12"},
  {"action":"CA-509","n8d":"Standard","location":"OEM line","qtyChecked":3661,"qtyNg":49,"method":"Gauge check","owner":"T. Nair","status":"Done","createdBy":"V. Patil","createdOn":"2026-09-03","changedOn":"2026-12-07"},
  {"action":"CA-510","n8d":"Regular","location":"Our FG","qtyChecked":4350,"qtyNg":80,"method":"100% sorting","owner":"D. Singh","status":"Open","createdBy":"N. Gupta","createdOn":"2026-11-05","changedOn":"2026-12-09"},
  {"action":"CA-511","n8d":"Standard","location":"In transit","qtyChecked":1374,"qtyNg":95,"method":"Gauge check","owner":"H. Mehta","status":"Done","createdBy":"M. Joshi","createdOn":"2026-08-30","changedOn":"2026-11-24"},
  {"action":"CA-512","n8d":"Regular","location":"Our WIP","qtyChecked":5662,"qtyNg":75,"method":"100% sorting","owner":"S. Kulkarni","status":"Done","createdBy":"P. Iyer","createdOn":"2026-11-30","changedOn":"2026-11-17"},
  {"action":"CA-513","n8d":"Standard","location":"Jobworker","qtyChecked":4578,"qtyNg":65,"method":"Certified stock (green dot)","owner":"V. Patil","status":"Open","createdBy":"J. Bhatia","createdOn":"2026-09-23","changedOn":"2026-11-23"},
  {"action":"CA-514","n8d":"General","location":"In transit","qtyChecked":811,"qtyNg":102,"method":"Gauge check","owner":"R. Sharma","status":"Done","createdBy":"K. Reddy","createdOn":"2026-09-17","changedOn":"2026-12-04"},
  {"action":"CA-515","n8d":"General","location":"Jobworker","qtyChecked":2353,"qtyNg":9,"method":"100% sorting","owner":"N. Gupta","status":"Done","createdBy":"A. Verma","createdOn":"2026-11-22","changedOn":"2026-11-17"},
  {"action":"CA-516","n8d":"Standard","location":"Our WIP","qtyChecked":5795,"qtyNg":106,"method":"100% sorting","owner":"S. Kulkarni","status":"Done","createdBy":"T. Nair","createdOn":"2026-11-29","changedOn":"2026-12-07"},
  {"action":"CA-517","n8d":"General","location":"OEM line","qtyChecked":724,"qtyNg":114,"method":"Certified stock (green dot)","owner":"S. Kulkarni","status":"Done","createdBy":"J. Bhatia","createdOn":"2026-11-05","changedOn":"2026-11-14"},
  {"action":"CA-518","n8d":"General","location":"OEM hub","qtyChecked":3565,"qtyNg":97,"method":"Certified stock (green dot)","owner":"S. Kulkarni","status":"Done","createdBy":"P. Iyer","createdOn":"2026-10-25","changedOn":"2026-12-08"},
  {"action":"CA-519","n8d":"General","location":"Our FG","qtyChecked":480,"qtyNg":37,"method":"Gauge check","owner":"S. Kulkarni","status":"Done","createdBy":"H. Mehta","createdOn":"2026-10-16","changedOn":"2026-12-14"},
  {"action":"CA-520","n8d":"General","location":"OEM line","qtyChecked":4364,"qtyNg":51,"method":"Gauge check","owner":"T. Nair","status":"Open","createdBy":"T. Nair","createdOn":"2026-09-01","changedOn":"2026-11-15"},
  {"action":"CA-521","n8d":"General","location":"OEM hub","qtyChecked":4309,"qtyNg":71,"method":"100% sorting","owner":"J. Bhatia","status":"Done","createdBy":"P. Iyer","createdOn":"2026-10-09","changedOn":"2026-11-26"},
  {"action":"CA-522","n8d":"Standard","location":"OEM line","qtyChecked":4734,"qtyNg":23,"method":"Certified stock (green dot)","owner":"A. Verma","status":"Done","createdBy":"H. Mehta","createdOn":"2026-10-09","changedOn":"2026-12-07"},
  {"action":"CA-523","n8d":"General","location":"Our WIP","qtyChecked":4861,"qtyNg":75,"method":"Certified stock (green dot)","owner":"J. Bhatia","status":"Open","createdBy":"A. Verma","createdOn":"2026-10-09","changedOn":"2026-12-07"},
  {"action":"CA-524","n8d":"Regular","location":"In transit","qtyChecked":597,"qtyNg":65,"method":"Certified stock (green dot)","owner":"D. Singh","status":"Open","createdBy":"P. Iyer","createdOn":"2026-09-13","changedOn":"2026-12-02"}
]
