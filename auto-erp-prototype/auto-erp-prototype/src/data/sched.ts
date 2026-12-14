import type { EntitySpec } from "../app/lib/validation"

export interface SchedRecord {
  "sa_no": string
  "week": string
  "delivery_date": string
  "scheduled_qty": number
  "dispatched_qty": number
  "balance": number
  "type": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "sa_no": {
    "label": "SA no",
    "required": true
  },
  "week": {
    "label": "Week",
    "required": false
  },
  "delivery_date": {
    "label": "Delivery date",
    "required": true,
    "type": "date"
  },
  "scheduled_qty": {
    "label": "Scheduled qty",
    "required": true,
    "type": "number",
    "min": 0
  },
  "dispatched_qty": {
    "label": "Dispatched qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "balance": {
    "label": "Balance",
    "required": false,
    "type": "number",
    "min": 0
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "sched",
  validation,
  rows: [] as SchedRecord[],
  registration: ["SD","sched","Schedule lines","SD02 - OEM Sales (Scheduling Agreement)","SA no*|ref:sa;Week|txt;Delivery date*|date;Scheduled qty*|qty;Dispatched qty|qty;Balance|qty;Type|pick:Firm,Trade-off,Forecast;Status|st:Open,Delivered,Partial,Overdue",0,{}] as const
}
