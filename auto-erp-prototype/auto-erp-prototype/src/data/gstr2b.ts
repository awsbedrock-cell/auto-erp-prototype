import type { EntitySpec } from "../app/lib/validation"

export interface Gstr2bRecord {
  "supplier_gstin": string
  "vendor": string
  "invoice_no": string
  "invoice_date": string
  "taxable_2b": number
  "tax_2b": number
  "taxable_books": number
  "tax_books": number
  "difference": number
  "match": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "supplier_gstin": {
    "label": "Supplier GSTIN",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": false
  },
  "invoice_no": {
    "label": "Invoice no",
    "required": false
  },
  "invoice_date": {
    "label": "Invoice date",
    "required": false,
    "type": "date"
  },
  "taxable_2b": {
    "label": "Taxable (2B) ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "tax_2b": {
    "label": "Tax (2B) ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "taxable_books": {
    "label": "Taxable (books) ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "tax_books": {
    "label": "Tax (books) ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "difference": {
    "label": "Difference ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "match": {
    "label": "Match",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "gstr2b",
  validation,
  rows: [] as Gstr2bRecord[],
  registration: ["FI","gstr2b","GSTR-2B lines","FI07 - Taxation","Supplier GSTIN*|txt;Vendor|ref:vend;Invoice no|txt;Invoice date|date;Taxable (2B) ₹|money;Tax (2B) ₹|money;Taxable (books) ₹|money;Tax (books) ₹|money;Difference ₹|money;Match|st:Matched,Mismatch,Not in 2B,Not in books;Status|st:Open",0,{}] as const
}
