import type { EntitySpec } from "../app/lib/validation"

export interface BacklogRecord {
  "customer": string
  "material": string
  "scheduled_till_date": number
  "dispatched": number
  "backlog": number
  "oldest_pending": string
  "reason": string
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
  "material": {
    "label": "Material",
    "required": true
  },
  "scheduled_till_date": {
    "label": "Scheduled till date",
    "required": false,
    "type": "number",
    "min": 0
  },
  "dispatched": {
    "label": "Dispatched",
    "required": false,
    "type": "number",
    "min": 0
  },
  "backlog": {
    "label": "Backlog",
    "required": false,
    "type": "number",
    "min": 0
  },
  "oldest_pending": {
    "label": "Oldest pending",
    "required": false,
    "type": "date"
  },
  "reason": {
    "label": "Reason",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "backlog",
  validation,
  rows: [] as BacklogRecord[],
  registration: ["SD","backlog","Pending schedules and backlog","SD08 - Sales Reports","Customer*|ref:cust;Material*|ref:mat;Scheduled till date|qty:1000:40000;Dispatched|qty:900:40000;Backlog|qty:0:3000;Oldest pending|date:-20:0;Reason|pick:—,Die breakdown,RM shortage,Quality hold,Plating delay at jobworker;Status|st:OK,Backlog",24,{}] as const
}
