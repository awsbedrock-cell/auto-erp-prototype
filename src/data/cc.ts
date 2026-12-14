// Entity: Cost centres — CO01 - Controlling Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CostCentre {
  costCentre: string
  description: string
  category: string
  plant: string
  personResponsible: string
  profitCentre: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const ccMeta: EntityMeta = {"key":"cc","file":"cc","type":"CostCentre","title":"Cost centres","module":"CO","area":"CO01 - Controlling Master Data","idField":"costCentre","master":true,"report":false,"transactional":false,"origins":["CO01A01-01"],"fields":[{"name":"costCentre","label":"Cost centre","kind":"id","prefix":"CC"},{"name":"description","label":"Description","kind":"text"},{"name":"category","label":"Category","kind":"pick","options":["Production","Service","Admin"]},{"name":"plant","label":"Plant","kind":"plant"},{"name":"personResponsible","label":"Person responsible","kind":"person"},{"name":"profitCentre","label":"Profit centre","kind":"ref","ref":"pc"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const ccSpec: EntitySpec = {"costCentre":{"label":"Cost centre","required":true},"description":{"label":"Description","required":true},"category":{"label":"Category","enum":["Production","Service","Admin"]},"plant":{"label":"Plant"},"personResponsible":{"label":"Person responsible"},"profitCentre":{"label":"Profit centre"},"status":{"label":"Status","enum":["Active"]}}

export const ccRules: RuleSpec[] = [{"origin":"CO01A01-01","id":"CC-NUM","cls":"numbering","kind":"numbering","title":"Auto number Cost centre","logic":"Next number = highest CC… + 1, gap-free","field":"costCentre","prefix":"CC","start":1000},{"origin":"CO01A01-01","id":"CC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO01A01-01","id":"CC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"CO01A01-01","id":"CC-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CO01A01-01","id":"CC-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Profit centres"},{"origin":"CO01A01-01","id":"CC-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Fixed assets, Work centres, Functional locations, Activity types and planned rates, Cost centre plan vs actual, Allocation cycles…"},{"origin":"CO01A01-01","id":"CC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO01A01-01","id":"CC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO01A01-01","id":"CC-REF-profitCentre","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"profitCentre","ref":"pc","title":"Profit centre must exist","logic":"Profit centre must exist in Profit centres; referenced records cannot be deleted"},{"origin":"CO01A01-01","id":"CC-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["costCentre"],"title":"Unique Cost centre","logic":"Duplicate keys are rejected"}]

export const ccRows: CostCentre[] = [
  {"costCentre":"1100","description":"Press shop","category":"Production","plant":"P100","personResponsible":"S. Kulkarni","profitCentre":"PC100","status":"Active","createdBy":"N. Gupta","createdOn":"2026-08-22","changedOn":"2026-11-27"},
  {"costCentre":"1200","description":"Weld shop","category":"Production","plant":"P100","personResponsible":"A. Verma","profitCentre":"PC200","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-03","changedOn":"2026-11-25"},
  {"costCentre":"1300","description":"Paint shop","category":"Production","plant":"P100","personResponsible":"K. Reddy","profitCentre":"PC200","status":"Active","createdBy":"A. Verma","createdOn":"2026-11-25","changedOn":"2026-11-14"},
  {"costCentre":"1400","description":"Assembly","category":"Production","plant":"P100","personResponsible":"T. Nair","profitCentre":"PC100","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-24","changedOn":"2026-11-30"},
  {"costCentre":"1500","description":"Tool room","category":"Service","plant":"P100","personResponsible":"V. Patil","profitCentre":"PC200","status":"Active","createdBy":"K. Reddy","createdOn":"2026-08-16","changedOn":"2026-11-16"},
  {"costCentre":"1600","description":"Quality","category":"Service","plant":"P100","personResponsible":"T. Nair","profitCentre":"PC900","status":"Active","createdBy":"T. Nair","createdOn":"2026-11-06","changedOn":"2026-12-13"},
  {"costCentre":"1700","description":"Maintenance","category":"Service","plant":"P100","personResponsible":"V. Patil","profitCentre":"PC100","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-20","changedOn":"2026-11-20"},
  {"costCentre":"1800","description":"Stores","category":"Service","plant":"P100","personResponsible":"P. Iyer","profitCentre":"PC100","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-30","changedOn":"2026-11-18"},
  {"costCentre":"1900","description":"Admin – Plant 1","category":"Admin","plant":"P100","personResponsible":"M. Joshi","profitCentre":"PC200","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-23","changedOn":"2026-11-14"},
  {"costCentre":"2100","description":"CNC shop","category":"Production","plant":"P200","personResponsible":"M. Joshi","profitCentre":"PC100","status":"Active","createdBy":"T. Nair","createdOn":"2026-10-04","changedOn":"2026-11-30"},
  {"costCentre":"2600","description":"Quality – Plant 2","category":"Service","plant":"P200","personResponsible":"J. Bhatia","profitCentre":"PC100","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-22","changedOn":"2026-11-20"},
  {"costCentre":"2900","description":"Admin – Plant 2","category":"Admin","plant":"P200","personResponsible":"P. Iyer","profitCentre":"PC900","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-20","changedOn":"2026-12-04"}
]
