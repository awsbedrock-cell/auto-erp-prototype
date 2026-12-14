import type { EntitySpec } from "../app/lib/validation"

export interface PmcompRecord {
  "month": string
  "shop": string
  "planned": number
  "done_on_time": number
  "done_late": number
  "missed": number
  "compliance": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "month": {
    "label": "Month",
    "required": true
  },
  "shop": {
    "label": "Shop",
    "required": false
  },
  "planned": {
    "label": "Planned",
    "required": false,
    "type": "number",
    "min": 0
  },
  "done_on_time": {
    "label": "Done on time",
    "required": false,
    "type": "number",
    "min": 0
  },
  "done_late": {
    "label": "Done late",
    "required": false,
    "type": "number",
    "min": 0
  },
  "missed": {
    "label": "Missed",
    "required": false,
    "type": "number",
    "min": 0
  },
  "compliance": {
    "label": "Compliance %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pmcomp",
  validation,
  rows: [] as PmcompRecord[],
  registration: ["PM","pmcomp","PM compliance","PM03 - Preventive Maintenance","Month*|pick:Sep-26,Oct-26,Nov-26;Shop|pick:Press shop,Weld shop,Paint shop,CNC shop,Utilities;Planned|qty:10:40;Done on time|qty:8:40;Done late|qty:0:4;Missed|qty:0:3;Compliance %|pct:80:100;Status|st:OK,Below target",15,{}] as const
}
