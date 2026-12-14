// Entity: Alert rules — ADM02 - Configuration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface AlertRule {
  alert: string
  description: string
  channel: string
  recipients: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const alertsMeta: EntityMeta = {"key":"alerts","file":"alerts","type":"AlertRule","title":"Alert rules","module":"ADM","area":"ADM02 - Configuration","idField":"alert","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"alert","label":"Alert","kind":"id","prefix":"AL-"},{"name":"description","label":"Description","kind":"pick","options":["MSME bill crossing 35 days","Die at 90% stroke life","Gauge due in 7 days","Credit limit 90%","Jobwork challan 300 days","PPAP not approved before SA","E-way bill expiring 6 hrs","Schedule increase >20%","Stock below safety","Calibration overdue"]},{"name":"channel","label":"Channel","kind":"pick","options":["In-app","E-mail","WhatsApp","SMS"]},{"name":"recipients","label":"Recipients","kind":"pick","options":["Finance","Plant Head","PPC","Quality","Stores","Sales"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const alertsSpec: EntitySpec = {"alert":{"label":"Alert","required":true},"description":{"label":"Description","enum":["MSME bill crossing 35 days","Die at 90% stroke life","Gauge due in 7 days","Credit limit 90%","Jobwork challan 300 days","PPAP not approved before SA","E-way bill expiring 6 hrs","Schedule increase >20%","Stock below safety","Calibration overdue"]},"channel":{"label":"Channel","enum":["In-app","E-mail","WhatsApp","SMS"]},"recipients":{"label":"Recipients","enum":["Finance","Plant Head","PPC","Quality","Stores","Sales"]},"status":{"label":"Status","enum":["Active"]}}

export const alertsRules: RuleSpec[] = [{"origin":"","id":"ALERTS-NUM","cls":"numbering","kind":"numbering","title":"Auto number Alert","logic":"Next number = highest AL-… + 1, gap-free","field":"alert","prefix":"AL-","start":10},{"origin":"","id":"ALERTS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"ALERTS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"ALERTS-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"ALERTS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"ALERTS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"ALERTS-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["alert"],"title":"Unique Alert","logic":"Duplicate keys are rejected"}]

export const alertsRows: AlertRule[] = [
  {"alert":"AL-11","description":"Calibration overdue","channel":"E-mail","recipients":"Stores","status":"Active","createdBy":"A. Verma","createdOn":"2026-08-26","changedOn":"2026-12-02"},
  {"alert":"AL-12","description":"Die at 90% stroke life","channel":"E-mail","recipients":"Stores","status":"Active","createdBy":"H. Mehta","createdOn":"2026-11-24","changedOn":"2026-12-06"},
  {"alert":"AL-13","description":"MSME bill crossing 35 days","channel":"E-mail","recipients":"Plant Head","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-12-08","changedOn":"2026-12-11"},
  {"alert":"AL-14","description":"PPAP not approved before SA","channel":"SMS","recipients":"Sales","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-08","changedOn":"2026-11-18"},
  {"alert":"AL-15","description":"Die at 90% stroke life","channel":"SMS","recipients":"Stores","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-22","changedOn":"2026-11-24"},
  {"alert":"AL-16","description":"Calibration overdue","channel":"WhatsApp","recipients":"Finance","status":"Active","createdBy":"H. Mehta","createdOn":"2026-10-13","changedOn":"2026-11-30"},
  {"alert":"AL-17","description":"Jobwork challan 300 days","channel":"SMS","recipients":"PPC","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-26","changedOn":"2026-12-07"},
  {"alert":"AL-18","description":"Credit limit 90%","channel":"E-mail","recipients":"Quality","status":"Active","createdBy":"M. Joshi","createdOn":"2026-12-06","changedOn":"2026-11-21"},
  {"alert":"AL-19","description":"Jobwork challan 300 days","channel":"E-mail","recipients":"Quality","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-08","changedOn":"2026-11-18"},
  {"alert":"AL-20","description":"Jobwork challan 300 days","channel":"SMS","recipients":"Stores","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-30","changedOn":"2026-11-26"}
]
