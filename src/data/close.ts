// Entity: Month-end close checklist — FI08 - Period End Closing. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface MonthEndCloseChecklist {
  task: string
  owner: string
  dueDay: string
  doneOn: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const closeMeta: EntityMeta = {"key":"close","file":"close","type":"MonthEndCloseChecklist","title":"Month-end close checklist","module":"FI","area":"FI08 - Period End Closing","idField":"task","master":false,"report":true,"transactional":false,"origins":["FI08A01-01","FI08A01-03"],"fields":[{"name":"task","label":"Task","kind":"pick","options":["GR/IR clearing","Depreciation run","FX revaluation","Accruals and provisions","Inventory valuation","WIP calculation","Variance settlement","Allocation cycles","Open next period","TB review","Intercompany recon","GST reconciliation"]},{"name":"owner","label":"Owner","kind":"person"},{"name":"dueDay","label":"Due day","kind":"pick","options":["WD1","WD2","WD3"]},{"name":"doneOn","label":"Done on","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Done","Open","Overdue"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const closeSpec: EntitySpec = {"task":{"label":"Task","required":true,"enum":["GR/IR clearing","Depreciation run","FX revaluation","Accruals and provisions","Inventory valuation","WIP calculation","Variance settlement","Allocation cycles","Open next period","TB review","Intercompany recon","GST reconciliation"]},"owner":{"label":"Owner"},"dueDay":{"label":"Due day","enum":["WD1","WD2","WD3"]},"doneOn":{"label":"Done on","type":"date"},"status":{"label":"Status","enum":["Done","Open","Overdue"]}}

export const closeRules: RuleSpec[] = [{"origin":"FI08A01-01","id":"R-FI-31","cls":"ledger / settlement","kind":"policy","title":"GR/IR clearing at month end","logic":"Open GR/IR older than 60 days reported; provisions booked for GR without invoice."},{"origin":"FI08A01-01","id":"CLOSE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI08A01-01","id":"CLOSE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Done","Open","Overdue"],"title":"Status flow","logic":"Done → Open → Overdue"},{"origin":"FI08A01-01","id":"CLOSE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI08A01-01","id":"CLOSE-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI08A01-01","id":"CLOSE-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI08A01-01","id":"CLOSE-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI08A01-01","id":"CLOSE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Accounts, Costing"},{"origin":"FI08A01-01","id":"CLOSE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const closeRows: MonthEndCloseChecklist[] = [
  {"task":"Variance settlement","owner":"P. Iyer","dueDay":"WD1","doneOn":"2026-12-12","status":"Open","createdBy":"T. Nair","createdOn":"2026-09-24","changedOn":"2026-12-05"},
  {"task":"FX revaluation","owner":"P. Iyer","dueDay":"WD1","doneOn":"2026-12-11","status":"Done","createdBy":"R. Sharma","createdOn":"2026-11-14","changedOn":"2026-11-30"},
  {"task":"TB review","owner":"K. Reddy","dueDay":"WD2","doneOn":"2026-12-14","status":"Done","createdBy":"A. Verma","createdOn":"2026-08-19","changedOn":"2026-12-09"},
  {"task":"Open next period","owner":"P. Iyer","dueDay":"WD1","doneOn":"2026-12-12","status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-11-24","changedOn":"2026-12-07"},
  {"task":"GR/IR clearing","owner":"D. Singh","dueDay":"WD1","doneOn":"2026-12-13","status":"Done","createdBy":"M. Joshi","createdOn":"2026-09-22","changedOn":"2026-11-19"},
  {"task":"WIP calculation","owner":"S. Kulkarni","dueDay":"WD3","doneOn":"2026-12-13","status":"Done","createdBy":"T. Nair","createdOn":"2026-10-03","changedOn":"2026-12-02"},
  {"task":"Allocation cycles","owner":"R. Sharma","dueDay":"WD2","doneOn":"2026-12-11","status":"Done","createdBy":"N. Gupta","createdOn":"2026-09-06","changedOn":"2026-11-14"},
  {"task":"Allocation cycles","owner":"P. Iyer","dueDay":"WD3","doneOn":"2026-12-13","status":"Done","createdBy":"K. Reddy","createdOn":"2026-08-31","changedOn":"2026-11-26"},
  {"task":"Allocation cycles","owner":"P. Iyer","dueDay":"WD3","doneOn":"2026-12-12","status":"Done","createdBy":"D. Singh","createdOn":"2026-09-23","changedOn":"2026-12-01"},
  {"task":"GST reconciliation","owner":"P. Iyer","dueDay":"WD1","doneOn":"2026-12-11","status":"Open","createdBy":"P. Iyer","createdOn":"2026-11-05","changedOn":"2026-12-11"},
  {"task":"Variance settlement","owner":"V. Patil","dueDay":"WD1","doneOn":"2026-12-14","status":"Done","createdBy":"K. Reddy","createdOn":"2026-12-08","changedOn":"2026-11-25"},
  {"task":"GR/IR clearing","owner":"N. Gupta","dueDay":"WD3","doneOn":"2026-12-14","status":"Done","createdBy":"H. Mehta","createdOn":"2026-08-19","changedOn":"2026-11-26"}
]
