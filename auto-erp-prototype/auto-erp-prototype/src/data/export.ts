import type { EntitySpec } from "../app/lib/validation"

export interface ExportRecord {
  "shipping_bill": string
  "customer": string
  "invoice": string
  "fob_value_usd": number
  "lut_no": string
  "realised_usd": number
  "due_by_9_months": string
  "e_brc": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "shipping_bill": {
    "label": "Shipping bill",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "invoice": {
    "label": "Invoice",
    "required": false
  },
  "fob_value_usd": {
    "label": "FOB value USD",
    "required": false,
    "type": "money",
    "min": 0
  },
  "lut_no": {
    "label": "LUT no",
    "required": false
  },
  "realised_usd": {
    "label": "Realised USD",
    "required": false,
    "type": "money",
    "min": 0
  },
  "due_by_9_months": {
    "label": "Due by (9 months)",
    "required": false,
    "type": "date"
  },
  "e_brc": {
    "label": "e-BRC",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "export",
  validation,
  rows: [] as ExportRecord[],
  registration: ["FI","export","Export realisation (BRC / e-BRC)","FI07 - Taxation","Shipping bill*|doc:SB;Customer|ref:cust;Invoice|doc:INV;FOB value USD|money:5000:120000;LUT no|pick:AD0612260001234;Realised USD|money:0:120000;Due by (9 months)|date:20:270;e-BRC|pick:Generated,Pending;Status|st:Realised,Open",10,{}] as const
}
