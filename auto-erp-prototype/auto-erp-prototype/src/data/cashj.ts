import type { EntitySpec } from "../app/lib/validation"

export interface CashjRecord {
  "entry": string
  "date": string
  "type": string
  "description": string
  "amount": number
  "cost_centre": string
  "balance": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "entry": {
    "label": "Entry",
    "required": true
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "description": {
    "label": "Description",
    "required": false
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "cost_centre": {
    "label": "Cost centre",
    "required": false
  },
  "balance": {
    "label": "Balance ₹",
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
  key: "cashj",
  validation,
  rows: [] as CashjRecord[],
  registration: ["FI","cashj","Cash journal","FI05 - Cash and Bank","Entry*|id:CJ-:2000;Date|date:-30:0;Type|pick:Expense,Receipt,Imprest;Description|pick:Canteen,Courier,Conveyance,Petty spares,Scrap cash sale;Amount ₹|money:200:20000;Cost centre|ref:cc;Balance ₹|money:10000:80000;Status|st:Posted",30,{}] as const
}
