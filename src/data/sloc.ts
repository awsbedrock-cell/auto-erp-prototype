// Entity: Storage locations — ADM00 - Organisation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface StorageLocation {
  storageLoc: string
  description: string
  plant: string
  type: string
  binManaged: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const slocMeta: EntityMeta = {"key":"sloc","file":"sloc","type":"StorageLocation","title":"Storage locations","module":"ADM","area":"ADM00 - Organisation","idField":"storageLoc","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"storageLoc","label":"Storage loc","kind":"id","prefix":"SL"},{"name":"description","label":"Description","kind":"text"},{"name":"plant","label":"Plant","kind":"plant"},{"name":"type","label":"Type","kind":"pick","options":["Raw material","Bought-out","WIP","Finished goods","Quality","Rejection","Scrap yard","Jobwork","Consignment (OEM hub)","Spares"]},{"name":"binManaged","label":"Bin managed","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const slocSpec: EntitySpec = {"storageLoc":{"label":"Storage loc","required":true},"description":{"label":"Description","required":true},"plant":{"label":"Plant","required":true},"type":{"label":"Type","enum":["Raw material","Bought-out","WIP","Finished goods","Quality","Rejection","Scrap yard","Jobwork","Consignment (OEM hub)","Spares"]},"binManaged":{"label":"Bin managed","enum":["Yes","No"]},"status":{"label":"Status","enum":["Active"]}}

export const slocRules: RuleSpec[] = [{"origin":"","id":"SLOC-NUM","cls":"numbering","kind":"numbering","title":"Auto number Storage loc","logic":"Next number = highest SL… + 1, gap-free","field":"storageLoc","prefix":"SL","start":1000},{"origin":"","id":"SLOC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"SLOC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"SLOC-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"SLOC-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Stock by batch, Material documents (movements), Reservations and pick lists, Physical inventory / cycle count, Stock aging (non-moving)"},{"origin":"","id":"SLOC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"SLOC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"SLOC-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["storageLoc"],"title":"Unique Storage loc","logic":"Duplicate keys are rejected"}]

export const slocRows: StorageLocation[] = [
  {"storageLoc":"RM01","description":"Coil yard","plant":"P100","type":"Raw material","binManaged":"Yes","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-03","changedOn":"2026-12-11"},
  {"storageLoc":"BO01","description":"Bought-out stores","plant":"P100","type":"Bought-out","binManaged":"Yes","status":"Active","createdBy":"M. Joshi","createdOn":"2026-08-17","changedOn":"2026-11-27"},
  {"storageLoc":"WP01","description":"Press shop WIP","plant":"P100","type":"WIP","binManaged":"No","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-17","changedOn":"2026-11-26"},
  {"storageLoc":"FG01","description":"FG dispatch area","plant":"P100","type":"Finished goods","binManaged":"Yes","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-26","changedOn":"2026-12-02"},
  {"storageLoc":"QI01","description":"Quality hold","plant":"P100","type":"Quality","binManaged":"No","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-16","changedOn":"2026-12-13"},
  {"storageLoc":"RJ01","description":"Rejection cage","plant":"P100","type":"Rejection","binManaged":"Yes","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-08","changedOn":"2026-11-16"},
  {"storageLoc":"SC01","description":"Scrap yard","plant":"P100","type":"Scrap yard","binManaged":"No","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-12-09","changedOn":"2026-11-21"},
  {"storageLoc":"JW01","description":"At jobworker (virtual)","plant":"P100","type":"Jobwork","binManaged":"Yes","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-02","changedOn":"2026-12-04"},
  {"storageLoc":"CN01","description":"Maruti hub Manesar (consignment)","plant":"P100","type":"Consignment (OEM hub)","binManaged":"No","status":"Active","createdBy":"K. Reddy","createdOn":"2026-10-18","changedOn":"2026-11-29"},
  {"storageLoc":"SP01","description":"Maintenance spares","plant":"P100","type":"Spares","binManaged":"Yes","status":"Active","createdBy":"R. Sharma","createdOn":"2026-11-10","changedOn":"2026-11-14"},
  {"storageLoc":"RM02","description":"Bar stores","plant":"P200","type":"Raw material","binManaged":"Yes","status":"Active","createdBy":"M. Joshi","createdOn":"2026-10-31","changedOn":"2026-11-25"},
  {"storageLoc":"FG02","description":"FG dispatch","plant":"P200","type":"Finished goods","binManaged":"Yes","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-12-09","changedOn":"2026-11-16"}
]
