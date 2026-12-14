import type { EntitySpec } from "../app/lib/validation"

export interface MsmeRecord {
  "vendor": string
  "invoice": string
  "acceptance_date": string
  "45_day_date": string
  "days_left": number
  "amount": number
  "43b_h_at_risk": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "invoice": {
    "label": "Invoice",
    "required": false
  },
  "acceptance_date": {
    "label": "Acceptance date",
    "required": false,
    "type": "date"
  },
  "45_day_date": {
    "label": "45-day date",
    "required": false,
    "type": "date"
  },
  "days_left": {
    "label": "Days left",
    "required": false,
    "type": "number",
    "min": 0
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "43b_h_at_risk": {
    "label": "43B(h) at risk ₹",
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
  key: "msme",
  validation,
  rows: [] as MsmeRecord[],
  registration: ["FI","msme","MSME 45-day tracker","FI02 - Accounts Payable","Vendor*|ref:vend;Invoice|doc:VI;Acceptance date|date:-50:-1;45-day date|date:-5:44;Days left|num:-5:44;Amount ₹|money:20000:900000;43B(h) at risk ₹|money:0:900000;Status|st:Paid,Due,Overdue",30,{}] as const
}
