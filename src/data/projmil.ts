// Entity: Project milestones — PS05 - Project Reports. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ProjectMilestone {
  project: string
  milestone: string
  planned: string
  forecast: string
  slipDays: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const projmilMeta: EntityMeta = {"key":"projmil","file":"projmil","type":"ProjectMilestone","title":"Project milestones","module":"PS","area":"PS05 - Project Reports","idField":"project","master":false,"report":true,"transactional":false,"origins":["PS05A01-02"],"fields":[{"name":"project","label":"Project","kind":"ref","ref":"proj"},{"name":"milestone","label":"Milestone","kind":"pick","options":["Design freeze","Tool order","T0 trial","T1 trial","PPAP","SOP","Capex commissioning"]},{"name":"planned","label":"Planned","kind":"date"},{"name":"forecast","label":"Forecast","kind":"date"},{"name":"slipDays","label":"Slip days","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Done","On track","Delayed"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const projmilSpec: EntitySpec = {"project":{"label":"Project","required":true},"milestone":{"label":"Milestone","enum":["Design freeze","Tool order","T0 trial","T1 trial","PPAP","SOP","Capex commissioning"]},"planned":{"label":"Planned","type":"date"},"forecast":{"label":"Forecast","type":"date"},"slipDays":{"label":"Slip days","type":"number","min":0},"status":{"label":"Status","enum":["Done","On track","Delayed"]}}

export const projmilRules: RuleSpec[] = [{"origin":"PS05A01-02","id":"PROJMIL-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PS05A01-02","id":"PROJMIL-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Done","On track","Delayed"],"title":"Status flow","logic":"Done → On track → Delayed"},{"origin":"PS05A01-02","id":"PROJMIL-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PS05A01-02","id":"PROJMIL-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PS05A01-02","id":"PROJMIL-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Projects (tooling / capex)"},{"origin":"PS05A01-02","id":"PROJMIL-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PS05A01-02","id":"PROJMIL-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: PMO"},{"origin":"PS05A01-02","id":"PROJMIL-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PS05A01-02","id":"PROJMIL-REF-project","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"project","ref":"proj","title":"Project must exist","logic":"Project must exist in Projects (tooling / capex); referenced records cannot be deleted"}]

export const projmilRows: ProjectMilestone[] = [
  {"project":"PRJ-02","milestone":"Capex commissioning","planned":"2026-12-07","forecast":"2027-03-15","slipDays":20,"status":"Delayed","createdBy":"N. Gupta","createdOn":"2026-09-01","changedOn":"2026-11-28"},
  {"project":"PRJ-03","milestone":"SOP","planned":"2026-11-25","forecast":"2027-04-14","slipDays":25,"status":"Delayed","createdBy":"J. Bhatia","createdOn":"2026-09-28","changedOn":"2026-11-19"},
  {"project":"PRJ-02","milestone":"T1 trial","planned":"2026-09-10","forecast":"2027-04-23","slipDays":11,"status":"On track","createdBy":"K. Reddy","createdOn":"2026-09-30","changedOn":"2026-12-11"},
  {"project":"PRJ-01","milestone":"SOP","planned":"2027-03-29","forecast":"2026-11-24","slipDays":24,"status":"Done","createdBy":"M. Joshi","createdOn":"2026-11-07","changedOn":"2026-11-15"},
  {"project":"PRJ-03","milestone":"Capex commissioning","planned":"2027-01-05","forecast":"2026-09-07","slipDays":1,"status":"Done","createdBy":"J. Bhatia","createdOn":"2026-11-23","changedOn":"2026-12-05"},
  {"project":"PRJ-02","milestone":"Capex commissioning","planned":"2027-01-14","forecast":"2026-10-07","slipDays":6,"status":"Done","createdBy":"N. Gupta","createdOn":"2026-10-12","changedOn":"2026-12-04"},
  {"project":"PRJ-05","milestone":"Capex commissioning","planned":"2026-10-31","forecast":"2026-10-08","slipDays":13,"status":"Done","createdBy":"R. Sharma","createdOn":"2026-12-06","changedOn":"2026-12-01"},
  {"project":"PRJ-05","milestone":"SOP","planned":"2026-08-22","forecast":"2027-02-20","slipDays":11,"status":"On track","createdBy":"P. Iyer","createdOn":"2026-08-25","changedOn":"2026-12-04"},
  {"project":"PRJ-04","milestone":"Tool order","planned":"2027-03-30","forecast":"2027-03-28","slipDays":2,"status":"Done","createdBy":"V. Patil","createdOn":"2026-09-04","changedOn":"2026-11-25"},
  {"project":"PRJ-02","milestone":"SOP","planned":"2027-02-14","forecast":"2027-03-11","slipDays":28,"status":"On track","createdBy":"N. Gupta","createdOn":"2026-10-28","changedOn":"2026-12-01"},
  {"project":"PRJ-03","milestone":"T0 trial","planned":"2027-03-07","forecast":"2026-11-19","slipDays":12,"status":"Done","createdBy":"R. Sharma","createdOn":"2026-09-13","changedOn":"2026-11-23"},
  {"project":"PRJ-05","milestone":"SOP","planned":"2026-09-13","forecast":"2027-03-23","slipDays":11,"status":"Delayed","createdBy":"D. Singh","createdOn":"2026-09-13","changedOn":"2026-11-26"},
  {"project":"PRJ-01","milestone":"Design freeze","planned":"2027-04-09","forecast":"2027-04-05","slipDays":12,"status":"Delayed","createdBy":"T. Nair","createdOn":"2026-11-04","changedOn":"2026-11-25"},
  {"project":"PRJ-05","milestone":"Capex commissioning","planned":"2027-01-08","forecast":"2027-01-27","slipDays":20,"status":"Done","createdBy":"V. Patil","createdOn":"2026-10-23","changedOn":"2026-11-30"},
  {"project":"PRJ-01","milestone":"Tool order","planned":"2027-03-21","forecast":"2027-04-23","slipDays":3,"status":"Done","createdBy":"R. Sharma","createdOn":"2026-10-15","changedOn":"2026-12-04"},
  {"project":"PRJ-03","milestone":"Capex commissioning","planned":"2026-09-10","forecast":"2026-09-18","slipDays":27,"status":"Done","createdBy":"J. Bhatia","createdOn":"2026-11-17","changedOn":"2026-11-16"},
  {"project":"PRJ-04","milestone":"Design freeze","planned":"2027-03-01","forecast":"2026-08-28","slipDays":1,"status":"Done","createdBy":"A. Verma","createdOn":"2026-08-24","changedOn":"2026-11-26"},
  {"project":"PRJ-03","milestone":"SOP","planned":"2026-10-22","forecast":"2026-09-10","slipDays":30,"status":"Done","createdBy":"M. Joshi","createdOn":"2026-10-16","changedOn":"2026-11-23"},
  {"project":"PRJ-04","milestone":"PPAP","planned":"2027-01-28","forecast":"2026-12-29","slipDays":16,"status":"Done","createdBy":"R. Sharma","createdOn":"2026-10-03","changedOn":"2026-11-16"},
  {"project":"PRJ-03","milestone":"Design freeze","planned":"2026-11-20","forecast":"2027-01-03","slipDays":27,"status":"Done","createdBy":"J. Bhatia","createdOn":"2026-10-25","changedOn":"2026-12-03"},
  {"project":"PRJ-05","milestone":"SOP","planned":"2027-02-09","forecast":"2027-01-27","slipDays":24,"status":"Delayed","createdBy":"V. Patil","createdOn":"2026-09-18","changedOn":"2026-11-20"},
  {"project":"PRJ-02","milestone":"Capex commissioning","planned":"2026-10-30","forecast":"2027-01-20","slipDays":15,"status":"Done","createdBy":"A. Verma","createdOn":"2026-10-05","changedOn":"2026-11-19"},
  {"project":"PRJ-04","milestone":"Design freeze","planned":"2027-03-10","forecast":"2027-02-27","slipDays":24,"status":"Done","createdBy":"P. Iyer","createdOn":"2026-11-10","changedOn":"2026-12-04"},
  {"project":"PRJ-01","milestone":"Design freeze","planned":"2027-02-02","forecast":"2026-11-21","slipDays":2,"status":"Done","createdBy":"N. Gupta","createdOn":"2026-11-29","changedOn":"2026-12-03"},
  {"project":"PRJ-04","milestone":"Design freeze","planned":"2026-12-17","forecast":"2027-04-17","slipDays":14,"status":"On track","createdBy":"R. Sharma","createdOn":"2026-09-01","changedOn":"2026-12-11"},
  {"project":"PRJ-01","milestone":"Design freeze","planned":"2027-01-23","forecast":"2027-02-03","slipDays":6,"status":"On track","createdBy":"R. Sharma","createdOn":"2026-12-12","changedOn":"2026-11-29"},
  {"project":"PRJ-02","milestone":"Tool order","planned":"2027-02-05","forecast":"2027-02-26","slipDays":29,"status":"Done","createdBy":"K. Reddy","createdOn":"2026-11-01","changedOn":"2026-11-24"},
  {"project":"PRJ-03","milestone":"SOP","planned":"2026-11-02","forecast":"2027-01-10","slipDays":25,"status":"Delayed","createdBy":"P. Iyer","createdOn":"2026-10-27","changedOn":"2026-12-05"},
  {"project":"PRJ-01","milestone":"T0 trial","planned":"2027-03-07","forecast":"2026-08-31","slipDays":26,"status":"Done","createdBy":"J. Bhatia","createdOn":"2026-10-14","changedOn":"2026-11-27"},
  {"project":"PRJ-05","milestone":"PPAP","planned":"2026-10-30","forecast":"2027-02-11","slipDays":29,"status":"On track","createdBy":"P. Iyer","createdOn":"2026-12-13","changedOn":"2026-12-05"}
]
