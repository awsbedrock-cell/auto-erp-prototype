import type { EntitySpec } from "../app/lib/validation"

export interface AdvanceRecord {
  "advance": string
  "vendor": string
  "po": string
  "purpose": string
  "amount": number
  "adjusted": number
  "outstanding": number
  "paid_on": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "advance": {
    "label": "Advance",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "po": {
    "label": "PO",
    "required": false
  },
  "purpose": {
    "label": "Purpose",
    "required": false
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "adjusted": {
    "label": "Adjusted ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "outstanding": {
    "label": "Outstanding ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "paid_on": {
    "label": "Paid on",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "advance",
  validation,
  rows: [] as AdvanceRecord[],
  registration: ["FI","advance","PO and tooling advances","FI02 - Accounts Payable","Advance*|id:ADV-:300;Vendor*|ref:vend;PO|ref:po;Purpose|pick:Tooling,Capex machine,RM advance;Amount ₹|money:100000:3000000;Adjusted ₹|money:0:2000000;Outstanding ₹|money:0:2000000;Paid on|date:-200:-10;Status|st:Open,Adjusted",14,{}] as const
}
