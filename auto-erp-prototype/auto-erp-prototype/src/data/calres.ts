import type { EntitySpec } from "../app/lib/validation"

export interface CalresRecord {
  "result": string
  "gauge": string
  "date": string
  "error_found": number
  "max_permissible": number
  "certificate": string
  "decision": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "result": {
    "label": "Result",
    "required": true
  },
  "gauge": {
    "label": "Gauge",
    "required": true
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "error_found": {
    "label": "Error found",
    "required": false,
    "type": "number",
    "min": 0
  },
  "max_permissible": {
    "label": "Max permissible",
    "required": false,
    "type": "number",
    "min": 0
  },
  "certificate": {
    "label": "Certificate",
    "required": false
  },
  "decision": {
    "label": "Decision",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "calres",
  validation,
  rows: [] as CalresRecord[],
  registration: ["QM","calres","Calibration results","QM07 - Calibration","Result*|id:CR-:3000;Gauge*|ref:gauge;Date|date:-200:0;Error found|num:-0.01:0.01:3;Max permissible|num:0.01:0.01:3;Certificate|doc:CERT;Decision|pick:Accept,Adjust,Scrap;Status|st:Closed",40,{}] as const
}
