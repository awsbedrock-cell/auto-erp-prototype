import type { EntitySpec } from "../app/lib/validation"

export interface ParkedRecord {
  "doc": string
  "type": string
  "amount": number
  "maker": string
  "level": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "doc": {
    "label": "Doc",
    "required": true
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
  "maker": {
    "label": "Maker",
    "required": false
  },
  "level": {
    "label": "Level",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "parked",
  validation,
  rows: [] as ParkedRecord[],
  registration: ["FI","parked","Parked documents for approval","FI04 - General Ledger","Doc*|id:1900:20000;Type|pick:JV,Non-PO bill,Credit note;Amount ₹|money:10000:3000000;Maker|person;Level|pick:L1,L2;Status|st:Pending,Approved,Rejected",16,{}] as const
}
