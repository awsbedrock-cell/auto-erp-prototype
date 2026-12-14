// Entity: Vendor consignment stock — MM06 - Inventory Management. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface VendorConsignmentStock {
  vendor: string
  material: string
  stockQty: number
  withdrawnThisMonth: number
  settled: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const consvendMeta: EntityMeta = {"key":"consvend","file":"consvend","type":"VendorConsignmentStock","title":"Vendor consignment stock","module":"MM","area":"MM06 - Inventory Management","idField":"vendor","master":false,"report":false,"transactional":false,"origins":["MM06C01-02"],"fields":[{"name":"vendor","label":"Vendor","kind":"ref","ref":"vend"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"stockQty","label":"Stock qty","kind":"qty"},{"name":"withdrawnThisMonth","label":"Withdrawn this month","kind":"qty"},{"name":"settled","label":"Settled ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const consvendSpec: EntitySpec = {"vendor":{"label":"Vendor","required":true},"material":{"label":"Material","required":true},"stockQty":{"label":"Stock qty","type":"number","min":0},"withdrawnThisMonth":{"label":"Withdrawn this month","type":"number","min":0},"settled":{"label":"Settled ₹","type":"money","min":0},"status":{"label":"Status","enum":["Active"]}}

export const consvendRules: RuleSpec[] = [{"origin":"MM06C01-02","id":"CONSVEND-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"MM06C01-02","id":"CONSVEND-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"MM06C01-02","id":"CONSVEND-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"MM06C01-02","id":"CONSVEND-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"MM06C01-02","id":"CONSVEND-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Vendors (BP), Material master"},{"origin":"MM06C01-02","id":"CONSVEND-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"MM06C01-02","id":"CONSVEND-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"MM06C01-02","id":"CONSVEND-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Stores"},{"origin":"MM06C01-02","id":"CONSVEND-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"MM06C01-02","id":"CONSVEND-REF-vendor","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"vendor","ref":"vend","title":"Vendor must exist","logic":"Vendor must exist in Vendors (BP); referenced records cannot be deleted"},{"origin":"MM06C01-02","id":"CONSVEND-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"}]

export const consvendRows: VendorConsignmentStock[] = [
  {"vendor":"V20005","material":"MNT-8104","stockQty":7689,"withdrawnThisMonth":9928,"settled":468098,"status":"Active","createdBy":"V. Patil","createdOn":"2026-11-17","changedOn":"2026-12-10"},
  {"vendor":"V20006","material":"BO-RB12","stockQty":9029,"withdrawnThisMonth":3789,"settled":97212,"status":"Active","createdBy":"D. Singh","createdOn":"2026-10-18","changedOn":"2026-11-15"},
  {"vendor":"V20001","material":"PK-VCI","stockQty":17594,"withdrawnThisMonth":4107,"settled":205785.5,"status":"Active","createdBy":"K. Reddy","createdOn":"2026-12-03","changedOn":"2026-11-30"},
  {"vendor":"V20005","material":"RM-ALC1","stockQty":5354,"withdrawnThisMonth":6480,"settled":142674.5,"status":"Active","createdBy":"D. Singh","createdOn":"2026-10-01","changedOn":"2026-11-20"},
  {"vendor":"V20013","material":"PNL-6101","stockQty":11634,"withdrawnThisMonth":827,"settled":406692,"status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-02","changedOn":"2026-11-24"},
  {"vendor":"V20008","material":"RM-ALC1","stockQty":18354,"withdrawnThisMonth":8510,"settled":79933.5,"status":"Active","createdBy":"V. Patil","createdOn":"2026-12-07","changedOn":"2026-11-26"},
  {"vendor":"V20004","material":"BRK-1023","stockQty":2755,"withdrawnThisMonth":6089,"settled":274830.5,"status":"Active","createdBy":"K. Reddy","createdOn":"2026-10-14","changedOn":"2026-11-30"},
  {"vendor":"V20010","material":"RBK-1023","stockQty":19288,"withdrawnThisMonth":5315,"settled":47020.5,"status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-23","changedOn":"2026-11-19"}
]
