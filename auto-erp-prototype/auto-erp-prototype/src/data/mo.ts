import type { EntitySpec } from "../app/lib/validation"

export interface MoRecord {
  "order": string
  "type": string
  "equipment": string
  "notification": string
  "planned_cost": number
  "actual_cost": number
  "spares_issued": number
  "technician": string
  "start": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "order": {
    "label": "Order",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "notification": {
    "label": "Notification",
    "required": false
  },
  "planned_cost": {
    "label": "Planned cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "actual_cost": {
    "label": "Actual cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "spares_issued": {
    "label": "Spares issued",
    "required": false,
    "type": "number",
    "min": 0
  },
  "technician": {
    "label": "Technician",
    "required": false
  },
  "start": {
    "label": "Start",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "mo",
  validation,
  rows: [] as MoRecord[],
  registration: ["PM","mo","Maintenance orders","PM02 - Breakdown Maintenance","Order*|id:MO:400000;Type|pick:PM01 Breakdown,PM02 Preventive,PM03 Die maintenance,PM04 External repair;Equipment*|ref:eq;Notification|ref:notif;Planned cost ₹|money:2000:90000;Actual cost ₹|money:2000:120000;Spares issued|qty:0:6;Technician|person;Start|date:-20:0;Status|st:Released,Completed,Settled",36,{}] as const
}
