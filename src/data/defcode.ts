// Entity: Defect and cause codes — QM01 - Quality Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface DefectAndCauseCode {
  code: string
  group: string
  description: string
  severity: string
  causeCode: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const defcodeMeta: EntityMeta = {"key":"defcode","file":"defcode","type":"DefectAndCauseCode","title":"Defect and cause codes","module":"QM","area":"QM01 - Quality Master Data","idField":"code","master":true,"report":false,"transactional":false,"origins":["QM01A01-03"],"fields":[{"name":"code","label":"Code","kind":"id","prefix":"DF-"},{"name":"group","label":"Group","kind":"pick","options":["Dimensional","Surface","Weld","Coating","Material","Packing"]},{"name":"description","label":"Description","kind":"pick","options":["Undersize hole","Oversize hole","Burr","Dent","Scratch","Weld crack","Porosity","Plating peel-off","White rust","Wrong label"]},{"name":"severity","label":"Severity","kind":"pick","options":["Critical","Major","Minor"]},{"name":"causeCode","label":"Cause code","kind":"pick","options":["Man","Machine","Method","Material","Measurement"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const defcodeSpec: EntitySpec = {"code":{"label":"Code","required":true},"group":{"label":"Group","enum":["Dimensional","Surface","Weld","Coating","Material","Packing"]},"description":{"label":"Description","enum":["Undersize hole","Oversize hole","Burr","Dent","Scratch","Weld crack","Porosity","Plating peel-off","White rust","Wrong label"]},"severity":{"label":"Severity","enum":["Critical","Major","Minor"]},"causeCode":{"label":"Cause code","enum":["Man","Machine","Method","Material","Measurement"]},"status":{"label":"Status","enum":["Active"]}}

export const defcodeRules: RuleSpec[] = [{"origin":"QM01A01-03","id":"DEFCODE-NUM","cls":"numbering","kind":"numbering","title":"Auto number Code","logic":"Next number = highest DF-… + 1, gap-free","field":"code","prefix":"DF-","start":10},{"origin":"QM01A01-03","id":"DEFCODE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM01A01-03","id":"DEFCODE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"QM01A01-03","id":"DEFCODE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM01A01-03","id":"DEFCODE-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Quality notifications, Supplier complaints and 8D"},{"origin":"QM01A01-03","id":"DEFCODE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Quality Engineer"},{"origin":"QM01A01-03","id":"DEFCODE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"QM01A01-03","id":"DEFCODE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["code"],"title":"Unique Code","logic":"Duplicate keys are rejected"}]

export const defcodeRows: DefectAndCauseCode[] = [
  {"code":"DF-11","group":"Coating","description":"White rust","severity":"Major","causeCode":"Measurement","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-26","changedOn":"2026-12-09"},
  {"code":"DF-12","group":"Dimensional","description":"Burr","severity":"Major","causeCode":"Man","status":"Active","createdBy":"A. Verma","createdOn":"2026-12-10","changedOn":"2026-12-01"},
  {"code":"DF-13","group":"Coating","description":"Wrong label","severity":"Critical","causeCode":"Material","status":"Active","createdBy":"H. Mehta","createdOn":"2026-10-30","changedOn":"2026-11-24"},
  {"code":"DF-14","group":"Weld","description":"Porosity","severity":"Major","causeCode":"Method","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-07","changedOn":"2026-12-08"},
  {"code":"DF-15","group":"Coating","description":"Plating peel-off","severity":"Critical","causeCode":"Measurement","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-16","changedOn":"2026-11-14"},
  {"code":"DF-16","group":"Coating","description":"Weld crack","severity":"Critical","causeCode":"Material","status":"Active","createdBy":"M. Joshi","createdOn":"2026-09-28","changedOn":"2026-11-16"},
  {"code":"DF-17","group":"Packing","description":"White rust","severity":"Major","causeCode":"Method","status":"Active","createdBy":"D. Singh","createdOn":"2026-12-06","changedOn":"2026-12-12"},
  {"code":"DF-18","group":"Surface","description":"Burr","severity":"Critical","causeCode":"Material","status":"Active","createdBy":"M. Joshi","createdOn":"2026-10-26","changedOn":"2026-11-15"},
  {"code":"DF-19","group":"Dimensional","description":"Dent","severity":"Major","causeCode":"Machine","status":"Active","createdBy":"V. Patil","createdOn":"2026-08-19","changedOn":"2026-11-28"},
  {"code":"DF-20","group":"Weld","description":"Plating peel-off","severity":"Minor","causeCode":"Machine","status":"Active","createdBy":"M. Joshi","createdOn":"2026-11-18","changedOn":"2026-12-06"},
  {"code":"DF-21","group":"Dimensional","description":"Weld crack","severity":"Major","causeCode":"Measurement","status":"Active","createdBy":"N. Gupta","createdOn":"2026-11-29","changedOn":"2026-12-01"},
  {"code":"DF-22","group":"Weld","description":"Wrong label","severity":"Major","causeCode":"Material","status":"Active","createdBy":"M. Joshi","createdOn":"2026-09-13","changedOn":"2026-11-26"},
  {"code":"DF-23","group":"Coating","description":"Dent","severity":"Major","causeCode":"Measurement","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-03","changedOn":"2026-11-15"},
  {"code":"DF-24","group":"Material","description":"Dent","severity":"Major","causeCode":"Machine","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-04","changedOn":"2026-11-16"},
  {"code":"DF-25","group":"Weld","description":"Weld crack","severity":"Critical","causeCode":"Material","status":"Active","createdBy":"T. Nair","createdOn":"2026-08-30","changedOn":"2026-11-20"},
  {"code":"DF-26","group":"Packing","description":"Burr","severity":"Major","causeCode":"Man","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-08-18","changedOn":"2026-11-25"},
  {"code":"DF-27","group":"Surface","description":"Plating peel-off","severity":"Critical","causeCode":"Method","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-03","changedOn":"2026-11-22"},
  {"code":"DF-28","group":"Dimensional","description":"Dent","severity":"Minor","causeCode":"Measurement","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-27","changedOn":"2026-11-17"},
  {"code":"DF-29","group":"Surface","description":"Burr","severity":"Critical","causeCode":"Man","status":"Active","createdBy":"H. Mehta","createdOn":"2026-10-16","changedOn":"2026-11-18"},
  {"code":"DF-30","group":"Dimensional","description":"Dent","severity":"Minor","causeCode":"Method","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-15","changedOn":"2026-11-17"}
]
