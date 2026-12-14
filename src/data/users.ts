// Entity: Users — ADM01 - Users and roles. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface User {
  userId: string
  name: string
  role: string
  plant: string
  eMail: string
  mobile: string
  approvalLimit: number
  lastLogin: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const usersMeta: EntityMeta = {"key":"users","file":"users","type":"User","title":"Users","module":"ADM","area":"ADM01 - Users and roles","idField":"userId","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"userId","label":"User ID","kind":"id","prefix":"U"},{"name":"name","label":"Name","kind":"person"},{"name":"role","label":"Role","kind":"pick","options":["Plant Head","Sales Admin","PPC Planner","Stores","Quality Engineer","Finance","Maintenance","NPD Engineer","Purchase","CFO"]},{"name":"plant","label":"Plant","kind":"plant"},{"name":"eMail","label":"E-mail","kind":"email"},{"name":"mobile","label":"Mobile","kind":"phone"},{"name":"approvalLimit","label":"Approval limit ₹","kind":"money"},{"name":"lastLogin","label":"Last login","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active","Locked"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const usersSpec: EntitySpec = {"userId":{"label":"User ID","required":true},"name":{"label":"Name","required":true},"role":{"label":"Role","required":true,"enum":["Plant Head","Sales Admin","PPC Planner","Stores","Quality Engineer","Finance","Maintenance","NPD Engineer","Purchase","CFO"]},"plant":{"label":"Plant"},"eMail":{"label":"E-mail","type":"email"},"mobile":{"label":"Mobile","type":"phone"},"approvalLimit":{"label":"Approval limit ₹","type":"money","min":0},"lastLogin":{"label":"Last login","type":"date"},"status":{"label":"Status","enum":["Active","Locked"]}}

export const usersRules: RuleSpec[] = [{"origin":"","id":"USERS-NUM","cls":"numbering","kind":"numbering","title":"Auto number User ID","logic":"Next number = highest U… + 1, gap-free","field":"userId","prefix":"U","start":1000},{"origin":"","id":"USERS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"USERS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active","Locked"],"title":"Status flow","logic":"Active → Locked"},{"origin":"","id":"USERS-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"","id":"USERS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"USERS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"USERS-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["userId"],"title":"Unique User ID","logic":"Duplicate keys are rejected"}]

export const usersRows: User[] = [
  {"userId":"U1001","name":"T. Nair","role":"Sales Admin","plant":"P200","eMail":"t.@example.in","mobile":"+91 9674954304","approvalLimit":234571,"lastLogin":"2026-12-13","status":"Locked","createdBy":"R. Sharma","createdOn":"2026-11-23","changedOn":"2026-11-18"},
  {"userId":"U1002","name":"D. Singh","role":"NPD Engineer","plant":"P200","eMail":"d.@example.in","mobile":"+91 9674998030","approvalLimit":4538006.5,"lastLogin":"2026-12-13","status":"Active","createdBy":"N. Gupta","createdOn":"2026-08-20","changedOn":"2026-12-08"},
  {"userId":"U1003","name":"T. Nair","role":"Plant Head","plant":"P200","eMail":"t.@example.in","mobile":"+91 9840368986","approvalLimit":4323848,"lastLogin":"2026-12-12","status":"Active","createdBy":"M. Joshi","createdOn":"2026-09-05","changedOn":"2026-11-17"},
  {"userId":"U1004","name":"M. Joshi","role":"Sales Admin","plant":"P200","eMail":"m.@example.in","mobile":"+91 9962011478","approvalLimit":4390885.5,"lastLogin":"2026-12-10","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-12-07","changedOn":"2026-11-16"},
  {"userId":"U1005","name":"A. Verma","role":"NPD Engineer","plant":"P200","eMail":"a.@example.in","mobile":"+91 9164480995","approvalLimit":3396809.5,"lastLogin":"2026-12-10","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-12","changedOn":"2026-12-09"},
  {"userId":"U1006","name":"A. Verma","role":"PPC Planner","plant":"P200","eMail":"a.@example.in","mobile":"+91 9411245440","approvalLimit":4863429,"lastLogin":"2026-12-11","status":"Locked","createdBy":"P. Iyer","createdOn":"2026-12-08","changedOn":"2026-12-03"},
  {"userId":"U1007","name":"J. Bhatia","role":"Stores","plant":"P100","eMail":"j.@example.in","mobile":"+91 9419505049","approvalLimit":2566728,"lastLogin":"2026-12-14","status":"Locked","createdBy":"V. Patil","createdOn":"2026-10-27","changedOn":"2026-12-07"},
  {"userId":"U1008","name":"T. Nair","role":"Purchase","plant":"P200","eMail":"t.@example.in","mobile":"+91 9557968688","approvalLimit":2791517.5,"lastLogin":"2026-12-11","status":"Locked","createdBy":"J. Bhatia","createdOn":"2026-09-23","changedOn":"2026-11-23"},
  {"userId":"U1009","name":"M. Joshi","role":"Quality Engineer","plant":"P100","eMail":"m.@example.in","mobile":"+91 9177621979","approvalLimit":3351521,"lastLogin":"2026-12-14","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-28","changedOn":"2026-11-19"},
  {"userId":"U1010","name":"T. Nair","role":"Plant Head","plant":"P100","eMail":"t.@example.in","mobile":"+91 9428153401","approvalLimit":3905644.5,"lastLogin":"2026-12-11","status":"Active","createdBy":"V. Patil","createdOn":"2026-12-03","changedOn":"2026-11-17"},
  {"userId":"U1011","name":"D. Singh","role":"Maintenance","plant":"P100","eMail":"d.@example.in","mobile":"+91 9440306894","approvalLimit":2116877.5,"lastLogin":"2026-12-11","status":"Active","createdBy":"T. Nair","createdOn":"2026-10-27","changedOn":"2026-11-30"},
  {"userId":"U1012","name":"T. Nair","role":"PPC Planner","plant":"P200","eMail":"t.@example.in","mobile":"+91 9192561991","approvalLimit":1453145,"lastLogin":"2026-12-11","status":"Locked","createdBy":"N. Gupta","createdOn":"2026-09-12","changedOn":"2026-11-22"},
  {"userId":"U1013","name":"T. Nair","role":"PPC Planner","plant":"P200","eMail":"t.@example.in","mobile":"+91 9638806010","approvalLimit":1804850,"lastLogin":"2026-12-13","status":"Active","createdBy":"M. Joshi","createdOn":"2026-11-01","changedOn":"2026-11-15"},
  {"userId":"U1014","name":"T. Nair","role":"Purchase","plant":"P100","eMail":"t.@example.in","mobile":"+91 9843965815","approvalLimit":53794,"lastLogin":"2026-12-14","status":"Locked","createdBy":"V. Patil","createdOn":"2026-10-06","changedOn":"2026-12-11"},
  {"userId":"U1015","name":"R. Sharma","role":"Maintenance","plant":"P100","eMail":"r.@example.in","mobile":"+91 9639501217","approvalLimit":4619448,"lastLogin":"2026-12-11","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-12-13","changedOn":"2026-12-05"},
  {"userId":"U1016","name":"D. Singh","role":"NPD Engineer","plant":"P200","eMail":"d.@example.in","mobile":"+91 9717041301","approvalLimit":213226,"lastLogin":"2026-12-10","status":"Locked","createdBy":"D. Singh","createdOn":"2026-09-25","changedOn":"2026-12-12"},
  {"userId":"U1017","name":"V. Patil","role":"CFO","plant":"P200","eMail":"v.@example.in","mobile":"+91 9738434167","approvalLimit":228161.5,"lastLogin":"2026-12-13","status":"Locked","createdBy":"R. Sharma","createdOn":"2026-09-19","changedOn":"2026-11-19"},
  {"userId":"U1018","name":"S. Kulkarni","role":"Plant Head","plant":"P100","eMail":"s.@example.in","mobile":"+91 9887121823","approvalLimit":4443079.5,"lastLogin":"2026-12-10","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-10","changedOn":"2026-12-03"},
  {"userId":"U1019","name":"D. Singh","role":"Purchase","plant":"P200","eMail":"d.@example.in","mobile":"+91 9711445744","approvalLimit":3446417,"lastLogin":"2026-12-10","status":"Active","createdBy":"D. Singh","createdOn":"2026-12-13","changedOn":"2026-12-05"},
  {"userId":"U1020","name":"V. Patil","role":"CFO","plant":"P100","eMail":"v.@example.in","mobile":"+91 9632351811","approvalLimit":3880402,"lastLogin":"2026-12-14","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-18","changedOn":"2026-11-26"},
  {"userId":"U1021","name":"J. Bhatia","role":"Quality Engineer","plant":"P100","eMail":"j.@example.in","mobile":"+91 9711023403","approvalLimit":1518890,"lastLogin":"2026-12-11","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-08","changedOn":"2026-11-19"},
  {"userId":"U1022","name":"P. Iyer","role":"Maintenance","plant":"P100","eMail":"p.@example.in","mobile":"+91 9528324141","approvalLimit":3959552,"lastLogin":"2026-12-11","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-18","changedOn":"2026-11-30"},
  {"userId":"U1023","name":"K. Reddy","role":"Finance","plant":"P100","eMail":"k.@example.in","mobile":"+91 9741783146","approvalLimit":2103662,"lastLogin":"2026-12-09","status":"Active","createdBy":"N. Gupta","createdOn":"2026-11-12","changedOn":"2026-11-28"},
  {"userId":"U1024","name":"S. Kulkarni","role":"Plant Head","plant":"P200","eMail":"s.@example.in","mobile":"+91 9835992690","approvalLimit":1802952.5,"lastLogin":"2026-12-13","status":"Locked","createdBy":"H. Mehta","createdOn":"2026-10-16","changedOn":"2026-12-06"}
]
