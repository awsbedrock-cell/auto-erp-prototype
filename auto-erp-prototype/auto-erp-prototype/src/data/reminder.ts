import type { EntitySpec } from "../app/lib/validation"

export interface ReminderRecord {
  "run": string
  "customer": string
  "level": string
  "overdue": number
  "interest": number
  "sent": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "run": {
    "label": "Run",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "level": {
    "label": "Level",
    "required": false
  },
  "overdue": {
    "label": "Overdue ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "interest": {
    "label": "Interest ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "sent": {
    "label": "Sent",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "reminder",
  validation,
  rows: [] as ReminderRecord[],
  registration: ["FI","reminder","Dunning and statements","FI03 - Accounts Receivable","Run*|id:DUN-:100;Customer*|ref:cust;Level|pick:1 Reminder,2 Second notice,3 Interest notice;Overdue ₹|money:20000:900000;Interest ₹|money:0:30000;Sent|date:-20:0;Status|st:Sent,Draft",12,{}] as const
}
