import type { EntitySpec } from "../app/lib/validation"

export interface JwscrapRecord {
  "entry": string
  "jobworker": string
  "challan": string
  "material": string
  "process_rejection": number
  "scrap_kg": number
  "allowance": number
  "excess_recoverable": number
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
  "jobworker": {
    "label": "Jobworker",
    "required": false
  },
  "challan": {
    "label": "Challan",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "process_rejection": {
    "label": "Process rejection",
    "required": false,
    "type": "number",
    "min": 0
  },
  "scrap_kg": {
    "label": "Scrap kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "allowance": {
    "label": "Allowance %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "excess_recoverable": {
    "label": "Excess recoverable ₹",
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
  key: "jwscrap",
  validation,
  rows: [] as JwscrapRecord[],
  registration: ["MM","jwscrap","Scrap / rejection at jobworker","MM04 - Subcontracting / Jobwork","Entry*|id:JS-:200;Jobworker|ref:vend;Challan|doc:JWC;Material|ref:mat;Process rejection|qty:0:80;Scrap kg|num:0:60:1;Allowance %|pct:0.5:2;Excess recoverable ₹|money:0:40000;Status|st:Accepted,Debited",14,{}] as const
}
