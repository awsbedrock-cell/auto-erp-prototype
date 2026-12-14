import type { EntitySpec } from "../app/lib/validation"

export interface AmcRecord {
  "contract": string
  "vendor": string
  "scope": string
  "value": number
  "valid_from": string
  "valid_to": string
  "visits_done": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "contract": {
    "label": "Contract",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "scope": {
    "label": "Scope",
    "required": false
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "valid_from": {
    "label": "Valid from",
    "required": false,
    "type": "date"
  },
  "valid_to": {
    "label": "Valid to",
    "required": false,
    "type": "date"
  },
  "visits_done": {
    "label": "Visits done",
    "required": false,
    "type": "number",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "amc",
  validation,
  rows: [] as AmcRecord[],
  registration: ["PM","amc","AMC contracts","PM05 - External Services","Contract*|id:AMC-:50;Vendor*|ref:vend;Scope|pick:Compressor AMC,DG set AMC,Robot service,Crane statutory,Fire system;Value ₹|money:80000:900000;Valid from|date:-200:-50;Valid to|date:30:300;Visits done|qty:1:8;Status|st:Active",8,{}] as const
}
