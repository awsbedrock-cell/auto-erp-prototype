import type { EntitySpec } from "../app/lib/validation"

export interface IplanRecord {
  "plan": string
  "material": string
  "usage": string
  "characteristics": number
  "sampling": string
  "frequency": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "plan": {
    "label": "Plan",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "usage": {
    "label": "Usage",
    "required": false
  },
  "characteristics": {
    "label": "Characteristics",
    "required": false,
    "type": "number",
    "min": 0
  },
  "sampling": {
    "label": "Sampling",
    "required": false
  },
  "frequency": {
    "label": "Frequency",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "iplan",
  validation,
  rows: [] as IplanRecord[],
  registration: ["QM","iplan","Inspection plans","QM01 - Quality Master Data","Plan*|id:IP-:300;Material*|ref:mat;Usage|pick:Incoming (01),In-process (03),Final (04),PDI (10);Characteristics|qty:4:14;Sampling|pick:AQL 0.65 normal,AQL 1.0 normal,AQL 2.5 normal,100%,Skip-lot;Frequency|pick:Every lot,Every 2 hours,First-off/last-off;Status|st:Released",30,{}] as const
}
