// Entity: PM compliance — PM03 - Preventive Maintenance. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PMCompliance {
  month: string
  shop: string
  planned: number
  doneOnTime: number
  doneLate: number
  missed: number
  compliance: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const pmcompMeta: EntityMeta = {"key":"pmcomp","file":"pmcomp","type":"PMCompliance","title":"PM compliance","module":"PM","area":"PM03 - Preventive Maintenance","idField":"month","master":false,"report":true,"transactional":false,"origins":["PM03A01-03"],"fields":[{"name":"month","label":"Month","kind":"pick","options":["Sep-26","Oct-26","Nov-26"]},{"name":"shop","label":"Shop","kind":"pick","options":["Press shop","Weld shop","Paint shop","CNC shop","Utilities"]},{"name":"planned","label":"Planned","kind":"qty"},{"name":"doneOnTime","label":"Done on time","kind":"qty"},{"name":"doneLate","label":"Done late","kind":"qty"},{"name":"missed","label":"Missed","kind":"qty"},{"name":"compliance","label":"Compliance %","kind":"pct"},{"name":"status","label":"Status","kind":"st","options":["OK","Below target"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const pmcompSpec: EntitySpec = {"month":{"label":"Month","required":true,"enum":["Sep-26","Oct-26","Nov-26"]},"shop":{"label":"Shop","enum":["Press shop","Weld shop","Paint shop","CNC shop","Utilities"]},"planned":{"label":"Planned","type":"number","min":0},"doneOnTime":{"label":"Done on time","type":"number","min":0},"doneLate":{"label":"Done late","type":"number","min":0},"missed":{"label":"Missed","type":"number","min":0},"compliance":{"label":"Compliance %","type":"number","min":0,"max":100},"status":{"label":"Status","enum":["OK","Below target"]}}

export const pmcompRules: RuleSpec[] = [{"origin":"PM03A01-03","id":"PMCOMP-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PM03A01-03","id":"PMCOMP-FLOW","cls":"status flow","kind":"flow","field":"status","states":["OK","Below target"],"title":"Status flow","logic":"OK → Below target"},{"origin":"PM03A01-03","id":"PMCOMP-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PM03A01-03","id":"PMCOMP-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PM03A01-03","id":"PMCOMP-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PM03A01-03","id":"PMCOMP-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Maintenance Head"},{"origin":"PM03A01-03","id":"PMCOMP-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const pmcompRows: PMCompliance[] = [
  {"month":"Oct-26","shop":"Utilities","planned":38,"doneOnTime":37,"doneLate":2,"missed":2,"compliance":81.7,"status":"Below target","createdBy":"M. Joshi","createdOn":"2026-10-09","changedOn":"2026-12-10"},
  {"month":"Oct-26","shop":"Press shop","planned":11,"doneOnTime":25,"doneLate":4,"missed":0,"compliance":99.2,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-11-21","changedOn":"2026-12-03"},
  {"month":"Nov-26","shop":"CNC shop","planned":29,"doneOnTime":26,"doneLate":4,"missed":1,"compliance":92.6,"status":"Below target","createdBy":"A. Verma","createdOn":"2026-10-12","changedOn":"2026-12-14"},
  {"month":"Nov-26","shop":"Utilities","planned":30,"doneOnTime":15,"doneLate":0,"missed":1,"compliance":85.3,"status":"Below target","createdBy":"D. Singh","createdOn":"2026-08-26","changedOn":"2026-12-07"},
  {"month":"Sep-26","shop":"Press shop","planned":23,"doneOnTime":29,"doneLate":3,"missed":0,"compliance":82.4,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-11-22","changedOn":"2026-11-21"},
  {"month":"Sep-26","shop":"Paint shop","planned":12,"doneOnTime":24,"doneLate":0,"missed":3,"compliance":87.2,"status":"Below target","createdBy":"M. Joshi","createdOn":"2026-11-21","changedOn":"2026-11-16"},
  {"month":"Nov-26","shop":"CNC shop","planned":14,"doneOnTime":13,"doneLate":0,"missed":0,"compliance":93.1,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-09-17","changedOn":"2026-11-27"},
  {"month":"Nov-26","shop":"CNC shop","planned":39,"doneOnTime":27,"doneLate":2,"missed":0,"compliance":81.3,"status":"OK","createdBy":"A. Verma","createdOn":"2026-09-18","changedOn":"2026-11-23"},
  {"month":"Nov-26","shop":"Paint shop","planned":31,"doneOnTime":33,"doneLate":3,"missed":2,"compliance":81.9,"status":"OK","createdBy":"H. Mehta","createdOn":"2026-11-22","changedOn":"2026-11-28"},
  {"month":"Nov-26","shop":"Paint shop","planned":40,"doneOnTime":29,"doneLate":3,"missed":1,"compliance":97.4,"status":"OK","createdBy":"D. Singh","createdOn":"2026-09-18","changedOn":"2026-11-22"},
  {"month":"Nov-26","shop":"Utilities","planned":23,"doneOnTime":30,"doneLate":1,"missed":3,"compliance":84.4,"status":"Below target","createdBy":"K. Reddy","createdOn":"2026-10-20","changedOn":"2026-11-26"},
  {"month":"Nov-26","shop":"Press shop","planned":14,"doneOnTime":21,"doneLate":2,"missed":1,"compliance":99.6,"status":"OK","createdBy":"T. Nair","createdOn":"2026-09-14","changedOn":"2026-12-10"},
  {"month":"Nov-26","shop":"Paint shop","planned":35,"doneOnTime":31,"doneLate":3,"missed":2,"compliance":86.8,"status":"OK","createdBy":"M. Joshi","createdOn":"2026-10-19","changedOn":"2026-12-05"},
  {"month":"Nov-26","shop":"Utilities","planned":30,"doneOnTime":29,"doneLate":3,"missed":2,"compliance":98.6,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-10-08","changedOn":"2026-12-01"},
  {"month":"Oct-26","shop":"Utilities","planned":27,"doneOnTime":25,"doneLate":1,"missed":0,"compliance":97.7,"status":"Below target","createdBy":"H. Mehta","createdOn":"2026-10-10","changedOn":"2026-11-16"}
]
