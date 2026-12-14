// Entity: GST tax codes — FI01 - Accounting Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface GstTaxCode {
  taxCode: string
  description: string
  type: string
  cgst: number
  sgst: number
  igst: number
  rcm: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const taxcodeMeta: EntityMeta = {"key":"taxcode","file":"taxcode","type":"GstTaxCode","title":"GST tax codes","module":"FI","area":"FI01 - Accounting Master Data","idField":"taxCode","master":true,"report":false,"transactional":false,"origins":["FI01A05-01"],"fields":[{"name":"taxCode","label":"Tax code","kind":"id","prefix":"TX"},{"name":"description","label":"Description","kind":"text"},{"name":"type","label":"Type","kind":"pick","options":["Input","Output"]},{"name":"cgst","label":"CGST %","kind":"num"},{"name":"sgst","label":"SGST %","kind":"num"},{"name":"igst","label":"IGST %","kind":"num"},{"name":"rcm","label":"RCM","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const taxcodeSpec: EntitySpec = {"taxCode":{"label":"Tax code","required":true},"description":{"label":"Description","required":true},"type":{"label":"Type","enum":["Input","Output"]},"cgst":{"label":"CGST %","type":"number","min":0},"sgst":{"label":"SGST %","type":"number","min":0},"igst":{"label":"IGST %","type":"number","min":0},"rcm":{"label":"RCM","enum":["Yes","No"]},"status":{"label":"Status","enum":["Active"]}}

export const taxcodeRules: RuleSpec[] = [{"origin":"FI01A05-01","id":"TAXCODE-NUM","cls":"numbering","kind":"numbering","title":"Auto number Tax code","logic":"Next number = highest TX… + 1, gap-free","field":"taxCode","prefix":"TX","start":1000},{"origin":"FI01A05-01","id":"TAXCODE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI01A05-01","id":"TAXCODE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI01A05-01","id":"TAXCODE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI01A05-01","id":"TAXCODE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Tax Team"},{"origin":"FI01A05-01","id":"TAXCODE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI01A05-01","id":"TAXCODE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["taxCode"],"title":"Unique Tax code","logic":"Duplicate keys are rejected"}]

export const taxcodeRows: GstTaxCode[] = [
  {"taxCode":"I1","description":"Input intra-state 18%","type":"Input","cgst":9,"sgst":9,"igst":0,"rcm":"No","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-02","changedOn":"2026-12-05"},
  {"taxCode":"I2","description":"Input inter-state 18%","type":"Input","cgst":0,"sgst":0,"igst":18,"rcm":"No","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-22","changedOn":"2026-11-27"},
  {"taxCode":"I3","description":"Input intra-state 28%","type":"Input","cgst":14,"sgst":14,"igst":0,"rcm":"No","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-11","changedOn":"2026-11-23"},
  {"taxCode":"I4","description":"Input inter-state 28%","type":"Input","cgst":0,"sgst":0,"igst":28,"rcm":"No","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-19","changedOn":"2026-11-23"},
  {"taxCode":"R1","description":"RCM – GTA freight 5%","type":"Input","cgst":2.5,"sgst":2.5,"igst":0,"rcm":"Yes","status":"Active","createdBy":"V. Patil","createdOn":"2026-09-22","changedOn":"2026-11-19"},
  {"taxCode":"O1","description":"Output intra-state 18%","type":"Output","cgst":9,"sgst":9,"igst":0,"rcm":"No","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-01","changedOn":"2026-11-25"},
  {"taxCode":"O2","description":"Output inter-state 18%","type":"Output","cgst":0,"sgst":0,"igst":18,"rcm":"No","status":"Active","createdBy":"K. Reddy","createdOn":"2026-08-17","changedOn":"2026-11-18"},
  {"taxCode":"O3","description":"Output inter-state 28%","type":"Output","cgst":0,"sgst":0,"igst":28,"rcm":"No","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-15","changedOn":"2026-12-12"},
  {"taxCode":"E0","description":"Export under LUT 0%","type":"Output","cgst":0,"sgst":0,"igst":0,"rcm":"No","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-04","changedOn":"2026-11-14"},
  {"taxCode":"J0","description":"Jobwork challan – no tax","type":"Output","cgst":0,"sgst":0,"igst":0,"rcm":"No","status":"Active","createdBy":"K. Reddy","createdOn":"2026-12-01","changedOn":"2026-12-04"}
]
