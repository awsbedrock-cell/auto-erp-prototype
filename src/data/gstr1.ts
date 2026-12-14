// Entity: GSTR-1 outward summary — FI07 - Taxation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface GSTR1OutwardSummary {
  period: string
  section: string
  invoices: number
  taxable: number
  igst: number
  cgst: number
  sgst: number
  eInvoiceMatched: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const gstr1Meta: EntityMeta = {"key":"gstr1","file":"gstr1","type":"GSTR1OutwardSummary","title":"GSTR-1 outward summary","module":"FI","area":"FI07 - Taxation","idField":"period","master":false,"report":true,"transactional":false,"origins":[],"fields":[{"name":"period","label":"Period","kind":"pick","options":["Sep-26","Oct-26","Nov-26"]},{"name":"section","label":"Section","kind":"pick","options":["B2B","B2CL","EXP (LUT)","CDNR","HSN summary"]},{"name":"invoices","label":"Invoices","kind":"qty"},{"name":"taxable","label":"Taxable ₹","kind":"money"},{"name":"igst","label":"IGST ₹","kind":"money"},{"name":"cgst","label":"CGST ₹","kind":"money"},{"name":"sgst","label":"SGST ₹","kind":"money"},{"name":"eInvoiceMatched","label":"E-invoice matched","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Filed","Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const gstr1Spec: EntitySpec = {"period":{"label":"Period","required":true,"enum":["Sep-26","Oct-26","Nov-26"]},"section":{"label":"Section","enum":["B2B","B2CL","EXP (LUT)","CDNR","HSN summary"]},"invoices":{"label":"Invoices","type":"number","min":0},"taxable":{"label":"Taxable ₹","type":"money","min":0},"igst":{"label":"IGST ₹","type":"money","min":0},"cgst":{"label":"CGST ₹","type":"money","min":0},"sgst":{"label":"SGST ₹","type":"money","min":0},"eInvoiceMatched":{"label":"E-invoice matched","enum":["Yes","No"]},"status":{"label":"Status","enum":["Filed","Draft"]}}

export const gstr1Rules: RuleSpec[] = [{"origin":"","id":"GSTR1-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"GSTR1-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Filed","Draft"],"title":"Status flow","logic":"Filed → Draft"},{"origin":"","id":"GSTR1-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"GSTR1-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"","id":"GSTR1-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"","id":"GSTR1-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"","id":"GSTR1-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"GSTR1-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const gstr1Rows: GSTR1OutwardSummary[] = [
  {"period":"Oct-26","section":"B2CL","invoices":781,"taxable":29992748.5,"igst":145167.5,"cgst":1782975,"sgst":75898,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"P. Iyer","createdOn":"2026-11-11","changedOn":"2026-11-14"},
  {"period":"Nov-26","section":"B2CL","invoices":50,"taxable":7608048.5,"igst":6575166,"cgst":3844215.5,"sgst":51755.5,"eInvoiceMatched":"Yes","status":"Draft","createdBy":"J. Bhatia","createdOn":"2026-09-26","changedOn":"2026-12-11"},
  {"period":"Oct-26","section":"HSN summary","invoices":398,"taxable":59613629.5,"igst":2541183.5,"cgst":3736935,"sgst":518897.5,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"V. Patil","createdOn":"2026-11-18","changedOn":"2026-12-10"},
  {"period":"Oct-26","section":"EXP (LUT)","invoices":508,"taxable":74330814.5,"igst":4872183,"cgst":686164,"sgst":1620309.5,"eInvoiceMatched":"Yes","status":"Draft","createdBy":"K. Reddy","createdOn":"2026-09-11","changedOn":"2026-12-01"},
  {"period":"Nov-26","section":"B2CL","invoices":161,"taxable":73386304,"igst":7253570,"cgst":3632107,"sgst":2203326,"eInvoiceMatched":"Yes","status":"Draft","createdBy":"S. Kulkarni","createdOn":"2026-08-31","changedOn":"2026-11-24"},
  {"period":"Sep-26","section":"HSN summary","invoices":106,"taxable":81358843.5,"igst":1321668.5,"cgst":78650.5,"sgst":3212580.5,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"H. Mehta","createdOn":"2026-09-12","changedOn":"2026-12-03"},
  {"period":"Sep-26","section":"B2B","invoices":674,"taxable":30090601,"igst":4647507,"cgst":272660.5,"sgst":1282004.5,"eInvoiceMatched":"No","status":"Filed","createdBy":"H. Mehta","createdOn":"2026-08-23","changedOn":"2026-11-23"},
  {"period":"Sep-26","section":"B2CL","invoices":718,"taxable":33075578.5,"igst":5402373.5,"cgst":3119443.5,"sgst":2397853,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"T. Nair","createdOn":"2026-09-20","changedOn":"2026-12-02"},
  {"period":"Sep-26","section":"CDNR","invoices":832,"taxable":69107621.5,"igst":7979376.5,"cgst":2071746.5,"sgst":907595,"eInvoiceMatched":"Yes","status":"Draft","createdBy":"M. Joshi","createdOn":"2026-12-03","changedOn":"2026-11-28"},
  {"period":"Sep-26","section":"B2CL","invoices":340,"taxable":23522662.5,"igst":684027,"cgst":1443126,"sgst":2390404,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"P. Iyer","createdOn":"2026-10-06","changedOn":"2026-11-29"},
  {"period":"Oct-26","section":"HSN summary","invoices":810,"taxable":7248861.5,"igst":1625704.5,"cgst":66510.5,"sgst":1749385,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"N. Gupta","createdOn":"2026-11-13","changedOn":"2026-11-27"},
  {"period":"Nov-26","section":"HSN summary","invoices":412,"taxable":87635625.5,"igst":4442596.5,"cgst":1567899.5,"sgst":1416258.5,"eInvoiceMatched":"Yes","status":"Draft","createdBy":"P. Iyer","createdOn":"2026-09-22","changedOn":"2026-12-12"},
  {"period":"Nov-26","section":"B2B","invoices":212,"taxable":76727320,"igst":4532589,"cgst":2840221.5,"sgst":280502,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"A. Verma","createdOn":"2026-08-23","changedOn":"2026-11-20"},
  {"period":"Sep-26","section":"HSN summary","invoices":154,"taxable":68580128,"igst":8775542,"cgst":3291720.5,"sgst":3673994.5,"eInvoiceMatched":"Yes","status":"Draft","createdBy":"K. Reddy","createdOn":"2026-10-01","changedOn":"2026-11-19"},
  {"period":"Oct-26","section":"EXP (LUT)","invoices":614,"taxable":60416812.5,"igst":7994258,"cgst":3304431.5,"sgst":2165365,"eInvoiceMatched":"Yes","status":"Filed","createdBy":"N. Gupta","createdOn":"2026-11-12","changedOn":"2026-11-30"}
]
