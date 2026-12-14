// Entity: AUC settlement — FI06 - Asset Accounting. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface AUCSettlement {
  auc: string
  project: string
  collected: number
  settledToAsset: string
  settled: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const aucMeta: EntityMeta = {"key":"auc","file":"auc","type":"AUCSettlement","title":"AUC settlement","module":"FI","area":"FI06 - Asset Accounting","idField":"auc","master":false,"report":false,"transactional":true,"origins":["FI06A01-02","PS04A01-01"],"fields":[{"name":"auc","label":"AUC","kind":"ref","ref":"asset"},{"name":"project","label":"Project","kind":"ref","ref":"proj"},{"name":"collected","label":"Collected ₹","kind":"money"},{"name":"settledToAsset","label":"Settled to asset","kind":"doc"},{"name":"settled","label":"Settled ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Settled","Open"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const aucSpec: EntitySpec = {"auc":{"label":"AUC","required":true},"project":{"label":"Project"},"collected":{"label":"Collected ₹","type":"money","min":0},"settledToAsset":{"label":"Settled to asset"},"settled":{"label":"Settled ₹","type":"money","min":0},"status":{"label":"Status","enum":["Settled","Open"]}}

export const aucRules: RuleSpec[] = [{"origin":"PS04A01-01","id":"R-PS-02","cls":"ledger / settlement","kind":"policy","title":"Tool settlement","logic":"Own tools settle to asset (AUC → final asset) at PPAP; customer-funded tools settle to billing."},{"origin":"FI06A01-02","id":"AUC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI06A01-02","id":"AUC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Settled","Open"],"title":"Status flow","logic":"Settled → Open"},{"origin":"FI06A01-02","id":"AUC-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI06A01-02","id":"AUC-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI06A01-02","id":"AUC-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Fixed assets, Projects (tooling / capex)"},{"origin":"FI06A01-02","id":"AUC-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI06A01-02","id":"AUC-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI06A01-02","id":"AUC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Finance"},{"origin":"FI06A01-02","id":"AUC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI06A01-02","id":"AUC-REF-auc","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"auc","ref":"asset","title":"AUC must exist","logic":"AUC must exist in Fixed assets; referenced records cannot be deleted"},{"origin":"FI06A01-02","id":"AUC-REF-project","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"project","ref":"proj","title":"Project must exist","logic":"Project must exist in Projects (tooling / capex); referenced records cannot be deleted"}]

export const aucRows: AUCSettlement[] = [
  {"auc":"A300030","project":"PRJ-05","collected":13168998.5,"settledToAsset":"A36903","settled":1363003.5,"status":"Open","createdBy":"A. Verma","createdOn":"2026-10-31","changedOn":"2026-11-14"},
  {"auc":"A300039","project":"PRJ-05","collected":14229875.5,"settledToAsset":"A56188","settled":9932903,"status":"Settled","createdBy":"P. Iyer","createdOn":"2026-11-06","changedOn":"2026-12-03"},
  {"auc":"A300004","project":"PRJ-02","collected":2081435.5,"settledToAsset":"A48030","settled":17615008,"status":"Settled","createdBy":"J. Bhatia","createdOn":"2026-11-07","changedOn":"2026-12-08"},
  {"auc":"A300021","project":"PRJ-02","collected":14663157.5,"settledToAsset":"A73902","settled":14300786,"status":"Settled","createdBy":"S. Kulkarni","createdOn":"2026-12-12","changedOn":"2026-11-23"},
  {"auc":"A300027","project":"PRJ-01","collected":5050199,"settledToAsset":"A61239","settled":13151138,"status":"Settled","createdBy":"D. Singh","createdOn":"2026-08-28","changedOn":"2026-12-05"},
  {"auc":"A300004","project":"PRJ-05","collected":3895694,"settledToAsset":"A49723","settled":8662283,"status":"Open","createdBy":"V. Patil","createdOn":"2026-11-18","changedOn":"2026-11-19"},
  {"auc":"A300020","project":"PRJ-04","collected":8230876.5,"settledToAsset":"A10546","settled":6585728.5,"status":"Settled","createdBy":"V. Patil","createdOn":"2026-10-01","changedOn":"2026-12-05"},
  {"auc":"A300036","project":"PRJ-04","collected":17239471.5,"settledToAsset":"A75854","settled":19035427,"status":"Settled","createdBy":"S. Kulkarni","createdOn":"2026-08-20","changedOn":"2026-12-09"}
]
