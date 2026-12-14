import type { EntitySpec } from "../app/lib/validation"

export interface OemdedRecord {
  "deduction": string
  "customer": string
  "payment_advice": string
  "invoice": string
  "type": string
  "amount": number
  "matched_to": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "deduction": {
    "label": "Deduction",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "payment_advice": {
    "label": "Payment advice",
    "required": false
  },
  "invoice": {
    "label": "Invoice",
    "required": false
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "matched_to": {
    "label": "Matched to",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "oemded",
  validation,
  rows: [] as OemdedRecord[],
  registration: ["FI","oemded","OEM deductions","FI03 - Accounts Receivable","Deduction*|id:DED-:1000;Customer*|ref:cust;Payment advice|doc:PA;Invoice|doc:INV;Type|pick:Rejection debit,Shortage,Line-stoppage penalty,Late delivery penalty,Price difference,TDS,Unexplained;Amount ₹|money:2000:250000;Matched to|pick:Debit note (OEM),Return order,Price PCR,—;Status|st:Matched,Disputed,Accepted,Open",36,{}] as const
}
