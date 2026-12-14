import type { EntitySpec } from "../app/lib/validation"

export interface CplanRecord {
  "control_plan": string
  "material": string
  "phase": string
  "characteristics": number
  "special_characteristics": number
  "rev": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "control_plan": {
    "label": "Control plan",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "phase": {
    "label": "Phase",
    "required": false
  },
  "characteristics": {
    "label": "Characteristics",
    "required": false,
    "type": "number",
    "min": 0
  },
  "special_characteristics": {
    "label": "Special characteristics",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rev": {
    "label": "Rev",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "cplan",
  validation,
  rows: [] as CplanRecord[],
  registration: ["QM","cplan","Control plans","QM03 - New Part Development (APQP / PPAP)","Control plan*|id:CP-:100;Material*|ref:mat;Phase|pick:Prototype,Pre-launch,Production;Characteristics|qty:6:30;Special characteristics|qty:0:4;Rev|pick:A,B,C;Status|st:Released,Draft",12,{}] as const
}
