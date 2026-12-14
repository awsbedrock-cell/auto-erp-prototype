import type { EntitySpec } from "../app/lib/validation"

export interface PdiRecord {
  "pdi_no": string
  "delivery": string
  "material": string
  "batch": string
  "sample": number
  "result": string
  "inspector": string
  "date": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "pdi_no": {
    "label": "PDI no",
    "required": true
  },
  "delivery": {
    "label": "Delivery",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "sample": {
    "label": "Sample",
    "required": false,
    "type": "number",
    "min": 0
  },
  "result": {
    "label": "Result",
    "required": false
  },
  "inspector": {
    "label": "Inspector",
    "required": false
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
  key: "pdi",
  validation,
  rows: [] as PdiRecord[],
  registration: ["QM","pdi","PDI reports","QM05 - Final Inspection and Dispatch","PDI no*|id:PDI-:44000;Delivery|txt;Material*|ref:mat;Batch|txt;Sample|qty;Result|pick:Pass,Fail;Inspector|person;Date|date;Status|st:Pass,Fail,Pending",0,{}] as const
}
