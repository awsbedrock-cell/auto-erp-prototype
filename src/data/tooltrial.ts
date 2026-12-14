// Entity: Tool trials — PS03 - Project Execution. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ToolTrial {
  trial: string
  project: string
  die: string
  trialRound: string
  date: string
  partsMade: number
  result: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const tooltrialMeta: EntityMeta = {"key":"tooltrial","file":"tooltrial","type":"ToolTrial","title":"Tool trials","module":"PS","area":"PS03 - Project Execution","idField":"trial","master":false,"report":false,"transactional":true,"origins":["PS03A01-03"],"fields":[{"name":"trial","label":"Trial","kind":"id","prefix":"TT-"},{"name":"project","label":"Project","kind":"ref","ref":"proj"},{"name":"die","label":"Die","kind":"text"},{"name":"trialRound","label":"Trial","kind":"pick","options":["T0","T1","T2","T3"]},{"name":"date","label":"Date","kind":"date"},{"name":"partsMade","label":"Parts made","kind":"qty"},{"name":"result","label":"Result","kind":"pick","options":["OK","NG – rework die","Conditional"]},{"name":"status","label":"Status","kind":"st","options":["Done","Planned"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const tooltrialSpec: EntitySpec = {"trial":{"label":"Trial","required":true},"project":{"label":"Project"},"die":{"label":"Die"},"trialRound":{"label":"Trial","enum":["T0","T1","T2","T3"]},"date":{"label":"Date","type":"date"},"partsMade":{"label":"Parts made","type":"number","min":0},"result":{"label":"Result","enum":["OK","NG – rework die","Conditional"]},"status":{"label":"Status","enum":["Done","Planned"]}}

export const tooltrialRules: RuleSpec[] = [{"origin":"PS03A01-03","id":"TOOLTRIAL-NUM","cls":"numbering","kind":"numbering","title":"Auto number Trial","logic":"Next number = highest TT-… + 1, gap-free","field":"trial","prefix":"TT-","start":200},{"origin":"PS03A01-03","id":"TOOLTRIAL-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PS03A01-03","id":"TOOLTRIAL-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Done","Planned"],"title":"Status flow","logic":"Done → Planned"},{"origin":"PS03A01-03","id":"TOOLTRIAL-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PS03A01-03","id":"TOOLTRIAL-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PS03A01-03","id":"TOOLTRIAL-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Projects (tooling / capex)"},{"origin":"PS03A01-03","id":"TOOLTRIAL-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PS03A01-03","id":"TOOLTRIAL-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: NPD, Quality"},{"origin":"PS03A01-03","id":"TOOLTRIAL-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PS03A01-03","id":"TOOLTRIAL-REF-project","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"project","ref":"proj","title":"Project must exist","logic":"Project must exist in Projects (tooling / capex); referenced records cannot be deleted"},{"origin":"PS03A01-03","id":"TOOLTRIAL-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["trial"],"title":"Unique Trial","logic":"Duplicate keys are rejected"}]

export const tooltrialRows: ToolTrial[] = [
  {"trial":"TT-201","project":"PRJ-04","die":"General","trialRound":"T2","date":"2026-09-18","partsMade":196,"result":"NG – rework die","status":"Done","createdBy":"K. Reddy","createdOn":"2026-10-19","changedOn":"2026-12-05"},
  {"trial":"TT-202","project":"PRJ-05","die":"General","trialRound":"T1","date":"2026-12-06","partsMade":104,"result":"OK","status":"Done","createdBy":"N. Gupta","createdOn":"2026-09-23","changedOn":"2026-11-29"},
  {"trial":"TT-203","project":"PRJ-05","die":"Regular","trialRound":"T0","date":"2026-11-12","partsMade":231,"result":"NG – rework die","status":"Done","createdBy":"P. Iyer","createdOn":"2026-10-20","changedOn":"2026-11-30"},
  {"trial":"TT-204","project":"PRJ-02","die":"General","trialRound":"T2","date":"2026-12-23","partsMade":281,"result":"NG – rework die","status":"Done","createdBy":"T. Nair","createdOn":"2026-11-23","changedOn":"2026-11-24"},
  {"trial":"TT-205","project":"PRJ-02","die":"Standard","trialRound":"T3","date":"2026-09-20","partsMade":239,"result":"Conditional","status":"Planned","createdBy":"J. Bhatia","createdOn":"2026-10-12","changedOn":"2026-12-14"},
  {"trial":"TT-206","project":"PRJ-02","die":"Standard","trialRound":"T0","date":"2026-11-11","partsMade":209,"result":"OK","status":"Done","createdBy":"V. Patil","createdOn":"2026-11-22","changedOn":"2026-12-06"},
  {"trial":"TT-207","project":"PRJ-02","die":"General","trialRound":"T3","date":"2026-11-20","partsMade":162,"result":"NG – rework die","status":"Done","createdBy":"D. Singh","createdOn":"2026-08-27","changedOn":"2026-11-18"},
  {"trial":"TT-208","project":"PRJ-05","die":"Regular","trialRound":"T0","date":"2026-10-22","partsMade":146,"result":"NG – rework die","status":"Planned","createdBy":"N. Gupta","createdOn":"2026-12-03","changedOn":"2026-11-28"},
  {"trial":"TT-209","project":"PRJ-04","die":"Standard","trialRound":"T2","date":"2026-10-07","partsMade":50,"result":"Conditional","status":"Done","createdBy":"P. Iyer","createdOn":"2026-10-02","changedOn":"2026-11-16"},
  {"trial":"TT-210","project":"PRJ-05","die":"Regular","trialRound":"T2","date":"2026-10-09","partsMade":119,"result":"Conditional","status":"Done","createdBy":"V. Patil","createdOn":"2026-10-02","changedOn":"2026-12-02"},
  {"trial":"TT-211","project":"PRJ-04","die":"Standard","trialRound":"T0","date":"2026-11-14","partsMade":124,"result":"OK","status":"Done","createdBy":"V. Patil","createdOn":"2026-09-07","changedOn":"2026-12-08"},
  {"trial":"TT-212","project":"PRJ-02","die":"General","trialRound":"T3","date":"2026-11-14","partsMade":28,"result":"NG – rework die","status":"Done","createdBy":"H. Mehta","createdOn":"2026-11-16","changedOn":"2026-11-24"},
  {"trial":"TT-213","project":"PRJ-03","die":"Regular","trialRound":"T1","date":"2026-09-20","partsMade":40,"result":"OK","status":"Done","createdBy":"T. Nair","createdOn":"2026-09-09","changedOn":"2026-11-17"},
  {"trial":"TT-214","project":"PRJ-02","die":"Regular","trialRound":"T1","date":"2026-10-01","partsMade":89,"result":"Conditional","status":"Done","createdBy":"D. Singh","createdOn":"2026-12-13","changedOn":"2026-11-26"},
  {"trial":"TT-215","project":"PRJ-05","die":"General","trialRound":"T2","date":"2026-12-20","partsMade":151,"result":"OK","status":"Done","createdBy":"N. Gupta","createdOn":"2026-11-13","changedOn":"2026-11-21"},
  {"trial":"TT-216","project":"PRJ-03","die":"Regular","trialRound":"T1","date":"2026-12-09","partsMade":247,"result":"NG – rework die","status":"Done","createdBy":"R. Sharma","createdOn":"2026-10-09","changedOn":"2026-11-21"}
]
