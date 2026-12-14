import type { EntitySpec } from "../app/lib/validation"

export interface MttrRecord {
  "equipment": string
  "month": string
  "breakdowns": number
  "breakdown_hrs": number
  "running_hrs": number
  "mttr_hrs": number
  "mtbf_hrs": number
  "cost": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "month": {
    "label": "Month",
    "required": false
  },
  "breakdowns": {
    "label": "Breakdowns",
    "required": false,
    "type": "number",
    "min": 0
  },
  "breakdown_hrs": {
    "label": "Breakdown hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "running_hrs": {
    "label": "Running hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "mttr_hrs": {
    "label": "MTTR hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "mtbf_hrs": {
    "label": "MTBF hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "cost": {
    "label": "Cost ₹",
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
  key: "mttr",
  validation,
  rows: [] as MttrRecord[],
  registration: ["PM","mttr","Breakdown analysis (MTTR / MTBF)","PM06 - Maintenance Reports","Equipment*|ref:eq;Month|pick:Oct-26,Nov-26;Breakdowns|qty:0:6;Breakdown hrs|num:0:20:1;Running hrs|qty:300:600;MTTR hrs|num:0.5:4:1;MTBF hrs|num:60:600:0;Cost ₹|money:0:150000;Status|st:OK,Watch",24,{}] as const
}
