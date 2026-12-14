// Entity: Customer-supplied material (free issue) — MM06 - Inventory Management. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CustomerSuppliedMaterial {
  customer: string
  material: string
  received: number
  consumed: number
  balance: number
  valuation: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const csmMeta: EntityMeta = {"key":"csm","file":"csm","type":"CustomerSuppliedMaterial","title":"Customer-supplied material (free issue)","module":"MM","area":"MM06 - Inventory Management","idField":"customer","master":false,"report":true,"transactional":false,"origins":["MM06C01-01"],"fields":[{"name":"customer","label":"Customer","kind":"ref","ref":"cust"},{"name":"material","label":"Material","kind":"pick","options":["Bracket insert (Maruti supplied)","Nut plate (Tata supplied)","Bush (M&M supplied)"]},{"name":"received","label":"Received","kind":"qty"},{"name":"consumed","label":"Consumed","kind":"qty"},{"name":"balance","label":"Balance","kind":"qty"},{"name":"valuation","label":"Valuation","kind":"pick","options":["Non-valuated"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const csmSpec: EntitySpec = {"customer":{"label":"Customer","required":true},"material":{"label":"Material","enum":["Bracket insert (Maruti supplied)","Nut plate (Tata supplied)","Bush (M&M supplied)"]},"received":{"label":"Received","type":"number","min":0},"consumed":{"label":"Consumed","type":"number","min":0},"balance":{"label":"Balance","type":"number","min":0},"valuation":{"label":"Valuation","enum":["Non-valuated"]},"status":{"label":"Status","enum":["Active"]}}

export const csmRules: RuleSpec[] = [{"origin":"MM06C01-01","id":"CSM-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"MM06C01-01","id":"CSM-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"MM06C01-01","id":"CSM-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"MM06C01-01","id":"CSM-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"MM06C01-01","id":"CSM-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"MM06C01-01","id":"CSM-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"MM06C01-01","id":"CSM-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Stores"},{"origin":"MM06C01-01","id":"CSM-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"MM06C01-01","id":"CSM-REF-customer","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"customer","ref":"cust","title":"Customer must exist","logic":"Customer must exist in Customers (BP); referenced records cannot be deleted"}]

export const csmRows: CustomerSuppliedMaterial[] = [
  {"customer":"C10010","material":"Bush (M&M supplied)","received":3751,"consumed":3498,"balance":105,"valuation":"Non-valuated","status":"Active","createdBy":"N. Gupta","createdOn":"2026-11-02","changedOn":"2026-11-24"},
  {"customer":"C10002","material":"Nut plate (Tata supplied)","received":3012,"consumed":561,"balance":213,"valuation":"Non-valuated","status":"Active","createdBy":"M. Joshi","createdOn":"2026-10-24","changedOn":"2026-11-21"},
  {"customer":"C10006","material":"Bracket insert (Maruti supplied)","received":1278,"consumed":252,"balance":421,"valuation":"Non-valuated","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-31","changedOn":"2026-11-23"},
  {"customer":"C10009","material":"Nut plate (Tata supplied)","received":2529,"consumed":1500,"balance":582,"valuation":"Non-valuated","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-08","changedOn":"2026-11-18"},
  {"customer":"C10004","material":"Nut plate (Tata supplied)","received":1803,"consumed":767,"balance":364,"valuation":"Non-valuated","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-21","changedOn":"2026-12-09"},
  {"customer":"C10001","material":"Nut plate (Tata supplied)","received":2629,"consumed":4349,"balance":996,"valuation":"Non-valuated","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-04","changedOn":"2026-11-14"},
  {"customer":"C10001","material":"Bracket insert (Maruti supplied)","received":1886,"consumed":249,"balance":169,"valuation":"Non-valuated","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-22","changedOn":"2026-12-04"},
  {"customer":"C10011","material":"Nut plate (Tata supplied)","received":2250,"consumed":3296,"balance":729,"valuation":"Non-valuated","status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-02","changedOn":"2026-12-09"}
]
