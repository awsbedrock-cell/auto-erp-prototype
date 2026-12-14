// Entity: 26AS reconciliation — FI07 - Taxation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Tds26asReconciliation {
  customer: string
  tan: string
  tdsPer26as: number
  tdsInBooks: number
  difference: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const tds26asMeta: EntityMeta = {"key":"26as","file":"tds26as","type":"Tds26asReconciliation","title":"26AS reconciliation","module":"FI","area":"FI07 - Taxation","idField":"customer","master":false,"report":false,"transactional":true,"origins":["FI07B01-03"],"fields":[{"name":"customer","label":"Customer","kind":"ref","ref":"cust"},{"name":"tan","label":"TAN","kind":"text"},{"name":"tdsPer26as","label":"TDS per 26AS ₹","kind":"money"},{"name":"tdsInBooks","label":"TDS in books ₹","kind":"money"},{"name":"difference","label":"Difference ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Matched","Mismatch"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const tds26asSpec: EntitySpec = {"customer":{"label":"Customer","required":true},"tan":{"label":"TAN"},"tdsPer26as":{"label":"TDS per 26AS ₹","type":"money","min":0},"tdsInBooks":{"label":"TDS in books ₹","type":"money","min":0},"difference":{"label":"Difference ₹","type":"number"},"status":{"label":"Status","enum":["Matched","Mismatch"]}}

export const tds26asRules: RuleSpec[] = [{"origin":"FI07B01-03","id":"26AS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI07B01-03","id":"26AS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Matched","Mismatch"],"title":"Status flow","logic":"Matched → Mismatch"},{"origin":"FI07B01-03","id":"26AS-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI07B01-03","id":"26AS-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI07B01-03","id":"26AS-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"FI07B01-03","id":"26AS-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI07B01-03","id":"26AS-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI07B01-03","id":"26AS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Tax Team"},{"origin":"FI07B01-03","id":"26AS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI07B01-03","id":"26AS-REF-customer","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"customer","ref":"cust","title":"Customer must exist","logic":"Customer must exist in Customers (BP); referenced records cannot be deleted"}]

export const tds26asRows: Tds26asReconciliation[] = [
  {"customer":"C10008","tan":"Standard","tdsPer26as":470083,"tdsInBooks":411448.5,"difference":-6102,"status":"Mismatch","createdBy":"N. Gupta","createdOn":"2026-09-27","changedOn":"2026-11-23"},
  {"customer":"C10008","tan":"Regular","tdsPer26as":308744,"tdsInBooks":132623,"difference":-667,"status":"Mismatch","createdBy":"H. Mehta","createdOn":"2026-09-27","changedOn":"2026-11-18"},
  {"customer":"C10009","tan":"Standard","tdsPer26as":255834.5,"tdsInBooks":432921,"difference":-17113.5,"status":"Matched","createdBy":"T. Nair","createdOn":"2026-11-01","changedOn":"2026-11-22"},
  {"customer":"C10007","tan":"Regular","tdsPer26as":497299.5,"tdsInBooks":308312.5,"difference":12445.5,"status":"Matched","createdBy":"K. Reddy","createdOn":"2026-11-09","changedOn":"2026-11-21"},
  {"customer":"C10002","tan":"Regular","tdsPer26as":457316,"tdsInBooks":178827,"difference":12491,"status":"Matched","createdBy":"K. Reddy","createdOn":"2026-09-11","changedOn":"2026-11-23"},
  {"customer":"C10011","tan":"Regular","tdsPer26as":393898.5,"tdsInBooks":285827.5,"difference":232.5,"status":"Mismatch","createdBy":"S. Kulkarni","createdOn":"2026-11-13","changedOn":"2026-12-07"},
  {"customer":"C10013","tan":"Standard","tdsPer26as":211136.5,"tdsInBooks":448204,"difference":-1089,"status":"Matched","createdBy":"N. Gupta","createdOn":"2026-10-17","changedOn":"2026-11-22"},
  {"customer":"C10004","tan":"Standard","tdsPer26as":404927.5,"tdsInBooks":248507,"difference":-9203,"status":"Matched","createdBy":"V. Patil","createdOn":"2026-10-31","changedOn":"2026-12-07"},
  {"customer":"C10009","tan":"Regular","tdsPer26as":187220.5,"tdsInBooks":226251.5,"difference":10525.5,"status":"Matched","createdBy":"J. Bhatia","createdOn":"2026-08-18","changedOn":"2026-11-15"},
  {"customer":"C10002","tan":"General","tdsPer26as":181140.5,"tdsInBooks":51325.5,"difference":-16935,"status":"Matched","createdBy":"T. Nair","createdOn":"2026-11-08","changedOn":"2026-12-08"},
  {"customer":"C10001","tan":"General","tdsPer26as":40691,"tdsInBooks":333070.5,"difference":19319.5,"status":"Matched","createdBy":"T. Nair","createdOn":"2026-10-10","changedOn":"2026-12-05"},
  {"customer":"C10002","tan":"General","tdsPer26as":191875.5,"tdsInBooks":135001,"difference":-5777,"status":"Matched","createdBy":"T. Nair","createdOn":"2026-11-06","changedOn":"2026-11-27"},
  {"customer":"C10004","tan":"Standard","tdsPer26as":357508.5,"tdsInBooks":222517,"difference":-7527,"status":"Matched","createdBy":"N. Gupta","createdOn":"2026-08-21","changedOn":"2026-11-14"}
]
