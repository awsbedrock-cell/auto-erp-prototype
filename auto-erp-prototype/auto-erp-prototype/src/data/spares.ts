import type { EntitySpec } from "../app/lib/validation"

export interface SparesRecord {
  "issue": string
  "order": string
  "spare": string
  "qty": number
  "value": number
  "date": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "issue": {
    "label": "Issue",
    "required": true
  },
  "order": {
    "label": "Order",
    "required": false
  },
  "spare": {
    "label": "Spare",
    "required": false
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "spares",
  validation,
  rows: [] as SparesRecord[],
  registration: ["PM","spares","Spares consumption","PM02 - Breakdown Maintenance","Issue*|id:SI-:1000;Order|ref:mo;Spare|ref:mat;Qty|qty:1:4;Value ₹|money:500:40000;Date|date:-30:0;Status|st:Posted",30,{}] as const
}
