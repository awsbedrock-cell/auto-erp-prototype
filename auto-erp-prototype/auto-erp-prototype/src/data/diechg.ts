import type { EntitySpec } from "../app/lib/validation"

export interface DiechgRecord {
  "change": string
  "work_centre": string
  "from_die": string
  "to_die": string
  "start": string
  "minutes": number
  "target_min": number
  "shift": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "change": {
    "label": "Change",
    "required": true
  },
  "work_centre": {
    "label": "Work centre",
    "required": false
  },
  "from_die": {
    "label": "From die",
    "required": false
  },
  "to_die": {
    "label": "To die",
    "required": false
  },
  "start": {
    "label": "Start",
    "required": false
  },
  "minutes": {
    "label": "Minutes",
    "required": false,
    "type": "number",
    "min": 0
  },
  "target_min": {
    "label": "Target min",
    "required": false,
    "type": "number",
    "min": 0
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "diechg",
  validation,
  rows: [] as DiechgRecord[],
  registration: ["PP","diechg","Die change log (SMED)","PP04 - Tooling on Shop Floor","Change*|id:DC-:3000;Work centre|ref:wc;From die|pick:D1023-B,D1024-B,D4410-P,D7203-P,D9001-B;To die|pick:D1024-B,D1023-B,D2101-F,D3301-F,D5502-P;Start|time;Minutes|qty:12:55;Target min|qty:25:25;Shift|pick:A,B,C;Status|st:Done",40,{}] as const
}
