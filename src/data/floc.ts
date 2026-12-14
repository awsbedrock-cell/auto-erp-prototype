// Entity: Functional locations — PM01 - Maintenance Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface FunctionalLocation {
  functionalLocation: string
  description: string
  level: string
  plant: string
  costCentre: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const flocMeta: EntityMeta = {"key":"floc","file":"floc","type":"FunctionalLocation","title":"Functional locations","module":"PM","area":"PM01 - Maintenance Master Data","idField":"functionalLocation","master":true,"report":false,"transactional":false,"origins":["PM01A01-01"],"fields":[{"name":"functionalLocation","label":"Functional location","kind":"id","prefix":"FL-"},{"name":"description","label":"Description","kind":"text"},{"name":"level","label":"Level","kind":"pick","options":["Plant","Shop","Line","Machine"]},{"name":"plant","label":"Plant","kind":"plant"},{"name":"costCentre","label":"Cost centre","kind":"ref","ref":"cc"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const flocSpec: EntitySpec = {"functionalLocation":{"label":"Functional location","required":true},"description":{"label":"Description","required":true},"level":{"label":"Level","enum":["Plant","Shop","Line","Machine"]},"plant":{"label":"Plant"},"costCentre":{"label":"Cost centre"},"status":{"label":"Status","enum":["Active"]}}

export const flocRules: RuleSpec[] = [{"origin":"PM01A01-01","id":"FLOC-NUM","cls":"numbering","kind":"numbering","title":"Auto number Functional location","logic":"Next number = highest FL-… + 1, gap-free","field":"functionalLocation","prefix":"FL-","start":1000},{"origin":"PM01A01-01","id":"FLOC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PM01A01-01","id":"FLOC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"PM01A01-01","id":"FLOC-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PM01A01-01","id":"FLOC-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Cost centres"},{"origin":"PM01A01-01","id":"FLOC-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Equipment"},{"origin":"PM01A01-01","id":"FLOC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Maintenance"},{"origin":"PM01A01-01","id":"FLOC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PM01A01-01","id":"FLOC-REF-costCentre","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"costCentre","ref":"cc","title":"Cost centre must exist","logic":"Cost centre must exist in Cost centres; referenced records cannot be deleted"},{"origin":"PM01A01-01","id":"FLOC-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["functionalLocation"],"title":"Unique Functional location","logic":"Duplicate keys are rejected"}]

export const flocRows: FunctionalLocation[] = [
  {"functionalLocation":"PLANT1","description":"Plant-1 Manesar","level":"Plant","plant":"P100","costCentre":"1400","status":"Active","createdBy":"P. Iyer","createdOn":"2026-12-01","changedOn":"2026-11-24"},
  {"functionalLocation":"PLANT1-PRESS","description":"Press shop","level":"Shop","plant":"P100","costCentre":"1700","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-21","changedOn":"2026-11-15"},
  {"functionalLocation":"PLANT1-PRESS-L1","description":"Press line 1","level":"Line","plant":"P100","costCentre":"1300","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-12","changedOn":"2026-11-30"},
  {"functionalLocation":"PLANT1-PRESS-L1-P400","description":"400T press","level":"Machine","plant":"P100","costCentre":"1300","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-24","changedOn":"2026-12-10"},
  {"functionalLocation":"PLANT1-WELD","description":"Weld shop","level":"Shop","plant":"P100","costCentre":"1400","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-27","changedOn":"2026-12-01"},
  {"functionalLocation":"PLANT1-PAINT","description":"Paint shop","level":"Shop","plant":"P100","costCentre":"1300","status":"Active","createdBy":"H. Mehta","createdOn":"2026-11-08","changedOn":"2026-12-06"},
  {"functionalLocation":"PLANT1-UTIL","description":"Utilities","level":"Shop","plant":"P100","costCentre":"2600","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-09","changedOn":"2026-11-26"},
  {"functionalLocation":"PLANT2","description":"Plant-2 Chakan","level":"Plant","plant":"P200","costCentre":"1700","status":"Active","createdBy":"A. Verma","createdOn":"2026-09-16","changedOn":"2026-12-13"},
  {"functionalLocation":"PLANT2-CNC","description":"CNC shop","level":"Shop","plant":"P200","costCentre":"2600","status":"Active","createdBy":"K. Reddy","createdOn":"2026-08-21","changedOn":"2026-12-07"},
  {"functionalLocation":"PLANT2-UTIL","description":"Utilities","level":"Shop","plant":"P200","costCentre":"2600","status":"Active","createdBy":"A. Verma","createdOn":"2026-12-04","changedOn":"2026-11-18"}
]
