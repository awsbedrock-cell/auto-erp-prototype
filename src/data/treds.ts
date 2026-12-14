// Entity: Bill discounting / TReDS — FI03 - Accounts Receivable. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface BillDiscountingTReDS {
  bill: string
  customer: string
  platform: string
  invoiceValue: number
  discountRate: number
  funded: number
  fundedOn: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const tredsMeta: EntityMeta = {"key":"treds","file":"treds","type":"BillDiscountingTReDS","title":"Bill discounting / TReDS","module":"FI","area":"FI03 - Accounts Receivable","idField":"bill","master":false,"report":false,"transactional":true,"origins":["FI03C01-03"],"fields":[{"name":"bill","label":"Bill","kind":"id","prefix":"TRD-"},{"name":"customer","label":"Customer","kind":"ref","ref":"cust"},{"name":"platform","label":"Platform","kind":"pick","options":["RXIL","M1xchange","Invoicemart","Bank BD"]},{"name":"invoiceValue","label":"Invoice value ₹","kind":"money"},{"name":"discountRate","label":"Discount rate %","kind":"num"},{"name":"funded","label":"Funded ₹","kind":"money"},{"name":"fundedOn","label":"Funded on","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Funded","Pending"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const tredsSpec: EntitySpec = {"bill":{"label":"Bill","required":true},"customer":{"label":"Customer","required":true},"platform":{"label":"Platform","enum":["RXIL","M1xchange","Invoicemart","Bank BD"]},"invoiceValue":{"label":"Invoice value ₹","type":"money","min":0},"discountRate":{"label":"Discount rate %","type":"number","min":0},"funded":{"label":"Funded ₹","type":"money","min":0},"fundedOn":{"label":"Funded on","type":"date"},"status":{"label":"Status","enum":["Funded","Pending"]}}

export const tredsRules: RuleSpec[] = [{"origin":"FI03C01-03","id":"TREDS-NUM","cls":"numbering","kind":"numbering","title":"Auto number Bill","logic":"Next number = highest TRD-… + 1, gap-free","field":"bill","prefix":"TRD-","start":100},{"origin":"FI03C01-03","id":"TREDS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI03C01-03","id":"TREDS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Funded","Pending"],"title":"Status flow","logic":"Funded → Pending"},{"origin":"FI03C01-03","id":"TREDS-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI03C01-03","id":"TREDS-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI03C01-03","id":"TREDS-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"FI03C01-03","id":"TREDS-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI03C01-03","id":"TREDS-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI03C01-03","id":"TREDS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Treasury"},{"origin":"FI03C01-03","id":"TREDS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI03C01-03","id":"TREDS-REF-customer","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"customer","ref":"cust","title":"Customer must exist","logic":"Customer must exist in Customers (BP); referenced records cannot be deleted"},{"origin":"FI03C01-03","id":"TREDS-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["bill"],"title":"Unique Bill","logic":"Duplicate keys are rejected"}]

export const tredsRows: BillDiscountingTReDS[] = [
  {"bill":"TRD-101","customer":"C10008","platform":"Invoicemart","invoiceValue":3057566,"discountRate":8.83,"funded":8089612,"fundedOn":"2026-10-28","status":"Funded","createdBy":"M. Joshi","createdOn":"2026-11-28","changedOn":"2026-11-19"},
  {"bill":"TRD-102","customer":"C10001","platform":"Invoicemart","invoiceValue":6115477,"discountRate":7.04,"funded":6498416.5,"fundedOn":"2026-11-14","status":"Pending","createdBy":"R. Sharma","createdOn":"2026-10-15","changedOn":"2026-11-17"},
  {"bill":"TRD-103","customer":"C10011","platform":"Invoicemart","invoiceValue":5201067.5,"discountRate":8.99,"funded":3483291,"fundedOn":"2026-12-10","status":"Funded","createdBy":"M. Joshi","createdOn":"2026-09-24","changedOn":"2026-12-08"},
  {"bill":"TRD-104","customer":"C10005","platform":"Bank BD","invoiceValue":1596516,"discountRate":8.68,"funded":2185502.5,"fundedOn":"2026-10-23","status":"Funded","createdBy":"H. Mehta","createdOn":"2026-10-04","changedOn":"2026-11-19"},
  {"bill":"TRD-105","customer":"C10010","platform":"Invoicemart","invoiceValue":2073952,"discountRate":8.69,"funded":5781633.5,"fundedOn":"2026-12-07","status":"Funded","createdBy":"M. Joshi","createdOn":"2026-11-17","changedOn":"2026-11-26"},
  {"bill":"TRD-106","customer":"C10006","platform":"Bank BD","invoiceValue":7464239.5,"discountRate":9.87,"funded":3737781.5,"fundedOn":"2026-12-11","status":"Funded","createdBy":"M. Joshi","createdOn":"2026-09-07","changedOn":"2026-11-22"},
  {"bill":"TRD-107","customer":"C10002","platform":"Invoicemart","invoiceValue":796861,"discountRate":8.46,"funded":4382996.5,"fundedOn":"2026-11-21","status":"Funded","createdBy":"J. Bhatia","createdOn":"2026-10-10","changedOn":"2026-12-14"},
  {"bill":"TRD-108","customer":"C10011","platform":"M1xchange","invoiceValue":7295060,"discountRate":8.89,"funded":3655583.5,"fundedOn":"2026-11-16","status":"Funded","createdBy":"A. Verma","createdOn":"2026-08-17","changedOn":"2026-12-14"},
  {"bill":"TRD-109","customer":"C10001","platform":"M1xchange","invoiceValue":4657805,"discountRate":7.21,"funded":2332425,"fundedOn":"2026-10-27","status":"Funded","createdBy":"N. Gupta","createdOn":"2026-11-21","changedOn":"2026-11-24"},
  {"bill":"TRD-110","customer":"C10011","platform":"M1xchange","invoiceValue":893221.5,"discountRate":7.92,"funded":3926058.5,"fundedOn":"2026-12-02","status":"Funded","createdBy":"V. Patil","createdOn":"2026-10-11","changedOn":"2026-11-24"}
]
