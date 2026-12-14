import type { EntitySpec } from "../app/lib/validation"

export interface DowntimeRecord {
  "entry": string
  "work_centre": string
  "date": string
  "shift": string
  "category": string
  "minutes": number
  "remarks": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "entry": {
    "label": "Entry",
    "required": true
  },
  "work_centre": {
    "label": "Work centre",
    "required": true
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "category": {
    "label": "Category",
    "required": false
  },
  "minutes": {
    "label": "Minutes",
    "required": false,
    "type": "number",
    "min": 0
  },
  "remarks": {
    "label": "Remarks",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "downtime",
  validation,
  rows: [] as DowntimeRecord[],
  registration: ["PP","downtime","Downtime log","PP05 - Shop Floor Performance","Entry*|id:DT-:5000;Work centre*|ref:wc;Date|date:-30:0;Shift|pick:A,B,C;Category|pick:Breakdown,Die change,Material shortage,Quality hold,No operator,Power cut,Planned PM,Trial;Minutes|qty:5:240;Remarks|pick:Hydraulic leak,Die change BRK-1023→1024,Coil not received,First-off pending QA,Grid failure,Sensor fault;Status|st:Closed,Open",120,{}] as const
}
