import type { EntitySpec } from "../app/lib/validation"

export interface Gstr1Record {
  "period": string
  "section": string
  "invoices": number
  "taxable": number
  "igst": number
  "cgst": number
  "sgst": number
  "e_invoice_matched": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "period": {
    "label": "Period",
    "required": true
  },
  "section": {
    "label": "Section",
    "required": false
  },
  "invoices": {
    "label": "Invoices",
    "required": false,
    "type": "number",
    "min": 0
  },
  "taxable": {
    "label": "Taxable ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "igst": {
    "label": "IGST ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "cgst": {
    "label": "CGST ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "sgst": {
    "label": "SGST ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "e_invoice_matched": {
    "label": "E-invoice matched",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "gstr1",
  validation,
  rows: [] as Gstr1Record[],
  registration: ["FI","gstr1","GSTR-1 outward summary","FI07 - Taxation","Period*|pick:Sep-26,Oct-26,Nov-26;Section|pick:B2B,B2CL,EXP (LUT),CDNR,HSN summary;Invoices|qty:20:900;Taxable ₹|money:1000000:90000000;IGST ₹|money:0:9000000;CGST ₹|money:0:4000000;SGST ₹|money:0:4000000;E-invoice matched|bool:.9;Status|st:Filed,Draft",15,{}] as const
}
