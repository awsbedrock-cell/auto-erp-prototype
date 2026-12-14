// Entity: Foreign vendor payment (15CA/CB) — FI02 - Accounts Payable. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ForeignVendorPayment {
  payment: string
  vendor: string
  currency: string
  fcAmount: number
  purposeCode: string
  n15ca: string
  n15cb: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const form15caMeta: EntityMeta = {"key":"15ca","file":"form15ca","type":"ForeignVendorPayment","title":"Foreign vendor payment (15CA/CB)","module":"FI","area":"FI02 - Accounts Payable","idField":"payment","master":false,"report":false,"transactional":true,"origins":["FI02C03-02"],"fields":[{"name":"payment","label":"Payment","kind":"id","prefix":"FP-"},{"name":"vendor","label":"Vendor","kind":"ref","ref":"vend"},{"name":"currency","label":"Currency","kind":"pick","options":["JPY","USD","EUR"]},{"name":"fcAmount","label":"FC amount","kind":"money"},{"name":"purposeCode","label":"Purpose code","kind":"pick","options":["S1008 Import payment","S0803 Technical fees"]},{"name":"n15ca","label":"15CA","kind":"pick","options":["Filed","Not required"]},{"name":"n15cb","label":"15CB","kind":"pick","options":["Received","Not required"]},{"name":"status","label":"Status","kind":"st","options":["Paid","Pending"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const form15caSpec: EntitySpec = {"payment":{"label":"Payment","required":true},"vendor":{"label":"Vendor","required":true},"currency":{"label":"Currency","enum":["JPY","USD","EUR"]},"fcAmount":{"label":"FC amount","type":"money","min":0},"purposeCode":{"label":"Purpose code","enum":["S1008 Import payment","S0803 Technical fees"]},"n15ca":{"label":"15CA","enum":["Filed","Not required"]},"n15cb":{"label":"15CB","enum":["Received","Not required"]},"status":{"label":"Status","enum":["Paid","Pending"]}}

export const form15caRules: RuleSpec[] = [{"origin":"FI02C03-02","id":"15CA-NUM","cls":"numbering","kind":"numbering","title":"Auto number Payment","logic":"Next number = highest FP-… + 1, gap-free","field":"payment","prefix":"FP-","start":20},{"origin":"FI02C03-02","id":"15CA-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI02C03-02","id":"15CA-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Paid","Pending"],"title":"Status flow","logic":"Paid → Pending"},{"origin":"FI02C03-02","id":"15CA-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI02C03-02","id":"15CA-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI02C03-02","id":"15CA-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Vendors (BP)"},{"origin":"FI02C03-02","id":"15CA-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI02C03-02","id":"15CA-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI02C03-02","id":"15CA-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Treasury"},{"origin":"FI02C03-02","id":"15CA-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI02C03-02","id":"15CA-REF-vendor","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"vendor","ref":"vend","title":"Vendor must exist","logic":"Vendor must exist in Vendors (BP); referenced records cannot be deleted"},{"origin":"FI02C03-02","id":"15CA-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["payment"],"title":"Unique Payment","logic":"Duplicate keys are rejected"}]

export const form15caRows: ForeignVendorPayment[] = [
  {"payment":"FP-21","vendor":"V20003","currency":"JPY","fcAmount":50775.5,"purposeCode":"S0803 Technical fees","n15ca":"Filed","n15cb":"Not required","status":"Paid","createdBy":"T. Nair","createdOn":"2026-08-18","changedOn":"2026-12-02"},
  {"payment":"FP-22","vendor":"V20010","currency":"JPY","fcAmount":86700.5,"purposeCode":"S0803 Technical fees","n15ca":"Filed","n15cb":"Not required","status":"Pending","createdBy":"T. Nair","createdOn":"2026-11-24","changedOn":"2026-11-16"},
  {"payment":"FP-23","vendor":"V20012","currency":"USD","fcAmount":31642,"purposeCode":"S0803 Technical fees","n15ca":"Filed","n15cb":"Not required","status":"Paid","createdBy":"N. Gupta","createdOn":"2026-08-20","changedOn":"2026-11-28"},
  {"payment":"FP-24","vendor":"V20009","currency":"JPY","fcAmount":32707,"purposeCode":"S0803 Technical fees","n15ca":"Filed","n15cb":"Not required","status":"Paid","createdBy":"T. Nair","createdOn":"2026-08-19","changedOn":"2026-12-11"},
  {"payment":"FP-25","vendor":"V20001","currency":"EUR","fcAmount":51354.5,"purposeCode":"S1008 Import payment","n15ca":"Not required","n15cb":"Not required","status":"Paid","createdBy":"S. Kulkarni","createdOn":"2026-12-01","changedOn":"2026-12-07"},
  {"payment":"FP-26","vendor":"V20009","currency":"USD","fcAmount":47745,"purposeCode":"S0803 Technical fees","n15ca":"Not required","n15cb":"Received","status":"Pending","createdBy":"J. Bhatia","createdOn":"2026-08-19","changedOn":"2026-11-19"}
]
