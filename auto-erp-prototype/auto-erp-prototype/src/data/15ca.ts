import type { EntitySpec } from "../app/lib/validation"

export interface Form15caRecord {
  "payment": string
  "vendor": string
  "currency": string
  "fc_amount": number
  "purpose_code": string
  "15ca": string
  "15cb": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "payment": {
    "label": "Payment",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "currency": {
    "label": "Currency",
    "required": false
  },
  "fc_amount": {
    "label": "FC amount",
    "required": false,
    "type": "money",
    "min": 0
  },
  "purpose_code": {
    "label": "Purpose code",
    "required": false
  },
  "15ca": {
    "label": "15CA",
    "required": false
  },
  "15cb": {
    "label": "15CB",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "15ca",
  validation,
  rows: [] as Form15caRecord[],
  registration: ["FI","15ca","Foreign vendor payment (15CA/CB)","FI02 - Accounts Payable","Payment*|id:FP-:20;Vendor*|ref:vend;Currency|pick:JPY,USD,EUR;FC amount|money:5000:90000;Purpose code|pick:S1008 Import payment,S0803 Technical fees;15CA|pick:Filed,Not required;15CB|pick:Received,Not required;Status|st:Paid,Pending",6,{}] as const
}

