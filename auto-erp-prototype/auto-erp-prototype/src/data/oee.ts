import type { EntitySpec } from "../app/lib/validation"

export interface OeeRecord {
  "date": string
  "work_centre": string
  "planned_min": number
  "downtime_min": number
  "availability": number
  "performance": number
  "quality": number
  "oee": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "date": {
    "label": "Date",
    "required": true,
    "type": "date"
  },
  "work_centre": {
    "label": "Work centre",
    "required": true
  },
  "planned_min": {
    "label": "Planned min",
    "required": false,
    "type": "number",
    "min": 0
  },
  "downtime_min": {
    "label": "Downtime min",
    "required": false,
    "type": "number",
    "min": 0
  },
  "availability": {
    "label": "Availability %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "performance": {
    "label": "Performance %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "quality": {
    "label": "Quality %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "oee": {
    "label": "OEE %",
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
  key: "oee",
  validation,
  rows: [] as OeeRecord[],
  registration: ["PP","oee","OEE daily","PP05 - Shop Floor Performance","Date*|date;Work centre*|ref:wc;Planned min|qty;Downtime min|qty;Availability %|pct;Performance %|pct;Quality %|pct;OEE %|pct;Status|st:OK,Below target",0,{}] as const
}
