// Entity: RCM and ITC reversal — FI07 - Taxation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface RCMAndITCReversal {
  entry: string
  type: string
  base: number
  tax: number
  period: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const rcmMeta: EntityMeta = {"key":"rcm","file":"rcm","type":"RCMAndITCReversal","title":"RCM and ITC reversal","module":"FI","area":"FI07 - Taxation","idField":"entry","master":false,"report":false,"transactional":true,"origins":["FI07A01-04"],"fields":[{"name":"entry","label":"Entry","kind":"id","prefix":"RCM-"},{"name":"type","label":"Type","kind":"pick","options":["RCM – GTA freight","RCM – legal fees","Rule 37 reversal (180 days unpaid)","Rule 42 common credit"]},{"name":"base","label":"Base ₹","kind":"money"},{"name":"tax","label":"Tax ₹","kind":"money"},{"name":"period","label":"Period","kind":"pick","options":["Oct-26","Nov-26"]},{"name":"status","label":"Status","kind":"st","options":["Posted","Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const rcmSpec: EntitySpec = {"entry":{"label":"Entry","required":true},"type":{"label":"Type","enum":["RCM – GTA freight","RCM – legal fees","Rule 37 reversal (180 days unpaid)","Rule 42 common credit"]},"base":{"label":"Base ₹","type":"money","min":0},"tax":{"label":"Tax ₹","type":"money","min":0},"period":{"label":"Period","enum":["Oct-26","Nov-26"]},"status":{"label":"Status","enum":["Posted","Draft"]}}

export const rcmRules: RuleSpec[] = [{"origin":"FI07A01-04","id":"RCM-NUM","cls":"numbering","kind":"numbering","title":"Auto number Entry","logic":"Next number = highest RCM-… + 1, gap-free","field":"entry","prefix":"RCM-","start":100},{"origin":"FI07A01-04","id":"RCM-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI07A01-04","id":"RCM-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted","Draft"],"title":"Status flow","logic":"Posted → Draft"},{"origin":"FI07A01-04","id":"RCM-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI07A01-04","id":"RCM-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI07A01-04","id":"RCM-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI07A01-04","id":"RCM-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI07A01-04","id":"RCM-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Tax Team"},{"origin":"FI07A01-04","id":"RCM-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI07A01-04","id":"RCM-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["entry"],"title":"Unique Entry","logic":"Duplicate keys are rejected"}]

export const rcmRows: RCMAndITCReversal[] = [
  {"entry":"RCM-101","type":"Rule 42 common credit","base":632501,"tax":127510,"period":"Oct-26","status":"Posted","createdBy":"P. Iyer","createdOn":"2026-12-05","changedOn":"2026-12-02"},
  {"entry":"RCM-102","type":"RCM – GTA freight","base":461109.5,"tax":76792.5,"period":"Oct-26","status":"Posted","createdBy":"N. Gupta","createdOn":"2026-11-26","changedOn":"2026-11-19"},
  {"entry":"RCM-103","type":"RCM – GTA freight","base":667009.5,"tax":57671.5,"period":"Nov-26","status":"Draft","createdBy":"N. Gupta","createdOn":"2026-09-02","changedOn":"2026-11-29"},
  {"entry":"RCM-104","type":"RCM – GTA freight","base":524583,"tax":108008.5,"period":"Oct-26","status":"Draft","createdBy":"D. Singh","createdOn":"2026-11-28","changedOn":"2026-11-16"},
  {"entry":"RCM-105","type":"Rule 37 reversal (180 days unpaid)","base":758195.5,"tax":94899.5,"period":"Oct-26","status":"Posted","createdBy":"A. Verma","createdOn":"2026-11-28","changedOn":"2026-12-03"},
  {"entry":"RCM-106","type":"RCM – GTA freight","base":47030,"tax":49126,"period":"Nov-26","status":"Draft","createdBy":"K. Reddy","createdOn":"2026-08-26","changedOn":"2026-11-18"},
  {"entry":"RCM-107","type":"RCM – legal fees","base":329889,"tax":11431.5,"period":"Oct-26","status":"Draft","createdBy":"M. Joshi","createdOn":"2026-09-29","changedOn":"2026-12-04"},
  {"entry":"RCM-108","type":"Rule 37 reversal (180 days unpaid)","base":665552.5,"tax":74517.5,"period":"Oct-26","status":"Draft","createdBy":"H. Mehta","createdOn":"2026-12-03","changedOn":"2026-12-07"},
  {"entry":"RCM-109","type":"Rule 42 common credit","base":151218,"tax":8418.5,"period":"Oct-26","status":"Draft","createdBy":"T. Nair","createdOn":"2026-10-17","changedOn":"2026-11-19"},
  {"entry":"RCM-110","type":"Rule 42 common credit","base":531492,"tax":18429.5,"period":"Oct-26","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-10-27","changedOn":"2026-11-18"},
  {"entry":"RCM-111","type":"Rule 37 reversal (180 days unpaid)","base":198919.5,"tax":32501,"period":"Nov-26","status":"Draft","createdBy":"V. Patil","createdOn":"2026-10-06","changedOn":"2026-12-01"},
  {"entry":"RCM-112","type":"Rule 37 reversal (180 days unpaid)","base":182244.5,"tax":79700.5,"period":"Nov-26","status":"Posted","createdBy":"V. Patil","createdOn":"2026-10-13","changedOn":"2026-12-08"},
  {"entry":"RCM-113","type":"RCM – GTA freight","base":333002,"tax":40679.5,"period":"Oct-26","status":"Draft","createdBy":"J. Bhatia","createdOn":"2026-12-09","changedOn":"2026-11-26"},
  {"entry":"RCM-114","type":"Rule 37 reversal (180 days unpaid)","base":433951,"tax":83454.5,"period":"Oct-26","status":"Draft","createdBy":"M. Joshi","createdOn":"2026-09-24","changedOn":"2026-12-09"}
]
