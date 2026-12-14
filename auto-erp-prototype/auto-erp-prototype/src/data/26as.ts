import type { EntitySpec } from "../app/lib/validation"

export interface Form26asRecord {
  "customer": string
  "tan": string
  "tds_per_26as": number
  "tds_in_books": number
  "difference": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "customer": {
    "label": "Customer",
    "required": true
  },
  "tan": {
    "label": "TAN",
    "required": false
  },
  "tds_per_26as": {
    "label": "TDS per 26AS ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "tds_in_books": {
    "label": "TDS in books ₹",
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
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "26as",
  validation,
  rows: [] as Form26asRecord[],
  registration: ["FI","26as","26AS reconciliation","FI07 - Taxation","Customer*|ref:cust;TAN|txt;TDS per 26AS ₹|money:10000:500000;TDS in books ₹|money:10000:500000;Difference ₹|money:-20000:20000;Status|st:Matched,Mismatch",13,{}] as const
}

