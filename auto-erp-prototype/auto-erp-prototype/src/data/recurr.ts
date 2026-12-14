import type { EntitySpec } from "../app/lib/validation"

export interface RecurrRecord {
  "recurring": string
  "description": string
  "amount": number
  "frequency": string
  "next_run": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "recurring": {
    "label": "Recurring",
    "required": true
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
  "frequency": {
    "label": "Frequency",
    "required": false
  },
  "next_run": {
    "label": "Next run",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "recurr",
  validation,
  rows: [] as RecurrRecord[],
  registration: ["FI","recurr","Recurring entries","FI04 - General Ledger","Recurring*|id:RE-:10;Description|pick:Factory rent,Insurance amortisation,AMC amortisation,Loan interest accrual;Amount ₹|money:50000:900000;Frequency|pick:Monthly,Quarterly;Next run|date:1:30;Status|st:Active",6,{}] as const
}
