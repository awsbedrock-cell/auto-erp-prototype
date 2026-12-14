import type { EntitySpec } from "../app/lib/validation"

export interface MpointRecord {
  "point": string
  "equipment": string
  "type": string
  "last_reading": number
  "limit": number
  "read_on": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "point": {
    "label": "Point",
    "required": true
  },
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "last_reading": {
    "label": "Last reading",
    "required": false,
    "type": "number",
    "min": 0
  },
  "limit": {
    "label": "Limit",
    "required": false,
    "type": "number",
    "min": 0
  },
  "read_on": {
    "label": "Read on",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "mpoint",
  validation,
  rows: [] as MpointRecord[],
  registration: ["PM","mpoint","Measuring points and counters","PM01 - Maintenance Master Data","Point*|id:MPT-:100;Equipment*|ref:eq;Type|pick:Stroke counter,Running hours,Oil temperature,Vibration mm/s;Last reading|num:10:500000;Limit|num:60:600000;Read on|date:-3:0;Status|st:OK,Warning",20,{}] as const
}
