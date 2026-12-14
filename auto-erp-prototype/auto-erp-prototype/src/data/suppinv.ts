import type { EntitySpec } from "../app/lib/validation"

export interface SuppinvRecord {
  "supp_invoice": string
  "customer": string
  "material": string
  "pcr": string
  "ref_invoices": number
  "qty": number
  "rate_diff": number
  "taxable": number
  "type": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "supp_invoice": {
    "label": "Supp. invoice",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "pcr": {
    "label": "PCR",
    "required": false
  },
  "ref_invoices": {
    "label": "Ref invoices",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rate_diff": {
    "label": "Rate diff ₹",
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
  "type": {
    "label": "Type",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "suppinv",
  validation,
  rows: [] as SuppinvRecord[],
  registration: ["SD","suppinv","Supplementary invoices (retro price)","SD05 - Billing","Supp. invoice*|id:SUP:26000;Customer*|ref:cust;Material|ref:mat;PCR|ref:pricechg;Ref invoices|qty:3:80;Qty|qty:500:40000;Rate diff ₹|num:-5:8:2;Taxable ₹|money:-200000:600000;Type|pick:Supplementary invoice,Credit note;Status|st:Posted,Draft",14,{}] as const
}
