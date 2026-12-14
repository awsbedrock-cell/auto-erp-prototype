// Entity: Roles and authorisations — ADM01 - Users and roles. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface RoleAuthorisation {
  role: string
  module: string
  activity: string
  orgLevel: string
  segregationOfDutiesCheck: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const rolesMeta: EntityMeta = {"key":"roles","file":"roles","type":"RoleAuthorisation","title":"Roles and authorisations","module":"ADM","area":"ADM01 - Users and roles","idField":"role","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"role","label":"Role","kind":"pick","options":["Plant Head","Sales Admin","PPC Planner","Stores","Quality Engineer","Finance","Maintenance","NPD Engineer","Purchase","CFO"]},{"name":"module","label":"Module","kind":"pick","options":["SD","MM","PP","QM","PM","FI","CO","PS","CRM"]},{"name":"activity","label":"Activity","kind":"pick","options":["Create","Change","Display","Approve","Post","Release"]},{"name":"orgLevel","label":"Org level","kind":"pick","options":["Company","Plant","Storage loc","Sales org"]},{"name":"segregationOfDutiesCheck","label":"Segregation of duties check","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const rolesSpec: EntitySpec = {"role":{"label":"Role","required":true,"enum":["Plant Head","Sales Admin","PPC Planner","Stores","Quality Engineer","Finance","Maintenance","NPD Engineer","Purchase","CFO"]},"module":{"label":"Module","enum":["SD","MM","PP","QM","PM","FI","CO","PS","CRM"]},"activity":{"label":"Activity","enum":["Create","Change","Display","Approve","Post","Release"]},"orgLevel":{"label":"Org level","enum":["Company","Plant","Storage loc","Sales org"]},"segregationOfDutiesCheck":{"label":"Segregation of duties check","enum":["Yes","No"]},"status":{"label":"Status","enum":["Active"]}}

export const rolesRules: RuleSpec[] = [{"origin":"","id":"ROLES-KEY","cls":"numbering","kind":"unique","title":"Role is the key","logic":"Entered by user, must be unique","fields":["role"]},{"origin":"","id":"ROLES-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"ROLES-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"ROLES-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"ROLES-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"ROLES-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"ROLES-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["role"],"title":"Unique Role","logic":"Duplicate keys are rejected"}]

export const rolesRows: RoleAuthorisation[] = [
  {"role":"Maintenance","module":"CRM","activity":"Create","orgLevel":"Company","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-06","changedOn":"2026-12-04"},
  {"role":"Plant Head","module":"FI","activity":"Create","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-11-18","changedOn":"2026-11-29"},
  {"role":"Finance","module":"PP","activity":"Approve","orgLevel":"Company","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-28","changedOn":"2026-11-27"},
  {"role":"Quality Engineer","module":"CRM","activity":"Create","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-12-11","changedOn":"2026-11-28"},
  {"role":"Quality Engineer","module":"PP","activity":"Display","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-06","changedOn":"2026-12-06"},
  {"role":"NPD Engineer","module":"SD","activity":"Create","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-12-13","changedOn":"2026-11-30"},
  {"role":"Stores","module":"QM","activity":"Display","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-10-23","changedOn":"2026-12-06"},
  {"role":"PPC Planner","module":"FI","activity":"Approve","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-17","changedOn":"2026-11-15"},
  {"role":"PPC Planner","module":"SD","activity":"Change","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"M. Joshi","createdOn":"2026-11-15","changedOn":"2026-11-20"},
  {"role":"Plant Head","module":"MM","activity":"Change","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-25","changedOn":"2026-12-03"},
  {"role":"CFO","module":"CO","activity":"Create","orgLevel":"Company","segregationOfDutiesCheck":"No","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-27","changedOn":"2026-11-15"},
  {"role":"Finance","module":"MM","activity":"Approve","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-18","changedOn":"2026-12-04"},
  {"role":"Purchase","module":"FI","activity":"Approve","orgLevel":"Sales org","segregationOfDutiesCheck":"No","status":"Active","createdBy":"R. Sharma","createdOn":"2026-11-18","changedOn":"2026-11-25"},
  {"role":"Sales Admin","module":"PM","activity":"Change","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-06","changedOn":"2026-11-28"},
  {"role":"NPD Engineer","module":"CRM","activity":"Approve","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-11-04","changedOn":"2026-12-09"},
  {"role":"PPC Planner","module":"MM","activity":"Display","orgLevel":"Plant","segregationOfDutiesCheck":"No","status":"Active","createdBy":"H. Mehta","createdOn":"2026-10-18","changedOn":"2026-12-03"},
  {"role":"Purchase","module":"CO","activity":"Display","orgLevel":"Storage loc","segregationOfDutiesCheck":"No","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-28","changedOn":"2026-12-14"},
  {"role":"Stores","module":"PP","activity":"Change","orgLevel":"Company","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"H. Mehta","createdOn":"2026-08-30","changedOn":"2026-11-22"},
  {"role":"CFO","module":"PM","activity":"Post","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"M. Joshi","createdOn":"2026-11-22","changedOn":"2026-11-18"},
  {"role":"Stores","module":"CO","activity":"Post","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-03","changedOn":"2026-12-01"},
  {"role":"PPC Planner","module":"MM","activity":"Create","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-08","changedOn":"2026-11-18"},
  {"role":"Quality Engineer","module":"CRM","activity":"Release","orgLevel":"Company","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-13","changedOn":"2026-11-26"},
  {"role":"PPC Planner","module":"PM","activity":"Change","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-08-28","changedOn":"2026-11-16"},
  {"role":"PPC Planner","module":"PM","activity":"Create","orgLevel":"Company","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"N. Gupta","createdOn":"2026-09-24","changedOn":"2026-12-12"},
  {"role":"NPD Engineer","module":"PM","activity":"Approve","orgLevel":"Sales org","segregationOfDutiesCheck":"No","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-12","changedOn":"2026-11-26"},
  {"role":"NPD Engineer","module":"PP","activity":"Change","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"M. Joshi","createdOn":"2026-09-30","changedOn":"2026-12-02"},
  {"role":"PPC Planner","module":"CRM","activity":"Display","orgLevel":"Plant","segregationOfDutiesCheck":"No","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-11","changedOn":"2026-12-02"},
  {"role":"NPD Engineer","module":"CO","activity":"Release","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-08","changedOn":"2026-11-16"},
  {"role":"Stores","module":"MM","activity":"Display","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"H. Mehta","createdOn":"2026-10-05","changedOn":"2026-11-29"},
  {"role":"CFO","module":"CRM","activity":"Approve","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-19","changedOn":"2026-12-11"},
  {"role":"Sales Admin","module":"PS","activity":"Release","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-30","changedOn":"2026-11-18"},
  {"role":"CFO","module":"PP","activity":"Approve","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-11-05","changedOn":"2026-11-16"},
  {"role":"NPD Engineer","module":"PM","activity":"Change","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-28","changedOn":"2026-11-27"},
  {"role":"NPD Engineer","module":"FI","activity":"Create","orgLevel":"Company","segregationOfDutiesCheck":"No","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-15","changedOn":"2026-11-26"},
  {"role":"CFO","module":"PP","activity":"Post","orgLevel":"Company","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-27","changedOn":"2026-11-30"},
  {"role":"Quality Engineer","module":"FI","activity":"Approve","orgLevel":"Storage loc","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"T. Nair","createdOn":"2026-10-20","changedOn":"2026-11-28"},
  {"role":"NPD Engineer","module":"PS","activity":"Change","orgLevel":"Sales org","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-01","changedOn":"2026-12-04"},
  {"role":"Purchase","module":"QM","activity":"Create","orgLevel":"Company","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-20","changedOn":"2026-11-22"},
  {"role":"Stores","module":"CO","activity":"Approve","orgLevel":"Sales org","segregationOfDutiesCheck":"No","status":"Active","createdBy":"K. Reddy","createdOn":"2026-10-11","changedOn":"2026-12-06"},
  {"role":"Purchase","module":"CRM","activity":"Create","orgLevel":"Plant","segregationOfDutiesCheck":"Yes","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-04","changedOn":"2026-12-08"}
]
