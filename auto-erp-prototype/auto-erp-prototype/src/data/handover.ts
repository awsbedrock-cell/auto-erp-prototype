import type { EntitySpec } from "../app/lib/validation"

export interface HandoverRecord {
  "entry": string
  "date": string
  "shift": string
  "work_centre": string
  "produced": number
  "issues": string
  "supervisor": string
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
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "work_centre": {
    "label": "Work centre",
    "required": false
  },
  "produced": {
    "label": "Produced",
    "required": false,
    "type": "number",
    "min": 0
  },
  "issues": {
    "label": "Issues",
    "required": false
  },
  "supervisor": {
    "label": "Supervisor",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "handover",
  validation,
  rows: [] as HandoverRecord[],
  registration: ["PP","handover","Shift handover","PP05 - Shop Floor Performance","Entry*|id:SH-:1000;Date|date:-7:0;Shift|pick:A,B,C;Work centre|ref:wc;Produced|qty:500:6000;Issues|pick:None,Die burr – PM raised,Coil end – next coil staged,Robot alarm reset,Gauge damaged;Supervisor|person;Status|st:Signed",30,{}] as const
}
