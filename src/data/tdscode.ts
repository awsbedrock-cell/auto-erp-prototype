// Entity: TDS / TCS codes — FI01 - Accounting Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface TdsTcsCode {
  code: string
  section: string
  description: string
  rate: number
  threshold: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const tdscodeMeta: EntityMeta = {"key":"tdscode","file":"tdscode","type":"TdsTcsCode","title":"TDS / TCS codes","module":"FI","area":"FI01 - Accounting Master Data","idField":"code","master":true,"report":false,"transactional":false,"origins":["FI01A05-02"],"fields":[{"name":"code","label":"Code","kind":"id","prefix":"TD"},{"name":"section","label":"Section","kind":"text"},{"name":"description","label":"Description","kind":"text"},{"name":"rate","label":"Rate %","kind":"num"},{"name":"threshold","label":"Threshold ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const tdscodeSpec: EntitySpec = {"code":{"label":"Code","required":true},"section":{"label":"Section","required":true},"description":{"label":"Description"},"rate":{"label":"Rate %","type":"number","min":0},"threshold":{"label":"Threshold ₹","type":"money","min":0},"status":{"label":"Status","enum":["Active"]}}

export const tdscodeRules: RuleSpec[] = [{"origin":"FI01A05-02","id":"TDSCODE-NUM","cls":"numbering","kind":"numbering","title":"Auto number Code","logic":"Next number = highest TD… + 1, gap-free","field":"code","prefix":"TD","start":1000},{"origin":"FI01A05-02","id":"TDSCODE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI01A05-02","id":"TDSCODE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI01A05-02","id":"TDSCODE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI01A05-02","id":"TDSCODE-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Vendors (BP)"},{"origin":"FI01A05-02","id":"TDSCODE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Tax Team"},{"origin":"FI01A05-02","id":"TDSCODE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI01A05-02","id":"TDSCODE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["code"],"title":"Unique Code","logic":"Duplicate keys are rejected"}]

export const tdscodeRows: TdsTcsCode[] = [
  {"code":"C1","section":"194C","description":"Contractor – company","rate":2,"threshold":30000,"status":"Active","createdBy":"K. Reddy","createdOn":"2026-10-25","changedOn":"2026-11-17"},
  {"code":"C2","section":"194C","description":"Contractor – individual","rate":1,"threshold":30000,"status":"Active","createdBy":"D. Singh","createdOn":"2026-11-11","changedOn":"2026-11-14"},
  {"code":"J1","section":"194J","description":"Professional / technical","rate":10,"threshold":30000,"status":"Active","createdBy":"D. Singh","createdOn":"2026-08-27","changedOn":"2026-11-23"},
  {"code":"Q1","section":"194Q","description":"Purchase of goods","rate":0.1,"threshold":5000000,"status":"Active","createdBy":"A. Verma","createdOn":"2026-09-12","changedOn":"2026-12-12"},
  {"code":"I1","section":"194I","description":"Rent – plant & machinery","rate":2,"threshold":240000,"status":"Active","createdBy":"K. Reddy","createdOn":"2026-10-04","changedOn":"2026-12-13"},
  {"code":"H1","section":"194H","description":"Commission","rate":2,"threshold":15000,"status":"Active","createdBy":"A. Verma","createdOn":"2026-11-14","changedOn":"2026-11-26"},
  {"code":"S1","section":"206C(1)","description":"TCS – scrap sale","rate":1,"threshold":0,"status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-19","changedOn":"2026-11-25"}
]
