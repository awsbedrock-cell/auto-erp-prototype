import type { EntitySpec } from "../app/lib/validation"

export interface FaiRecord {
  "fai": string
  "material": string
  "tool_trial": string
  "characteristics": number
  "ok": number
  "ng": number
  "cmm_report": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "fai": {
    "label": "FAI",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "tool_trial": {
    "label": "Tool trial",
    "required": false
  },
  "characteristics": {
    "label": "Characteristics",
    "required": false,
    "type": "number",
    "min": 0
  },
  "ok": {
    "label": "OK",
    "required": false,
    "type": "number",
    "min": 0
  },
  "ng": {
    "label": "NG",
    "required": false,
    "type": "number",
    "min": 0
  },
  "cmm_report": {
    "label": "CMM report",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "fai",
  validation,
  rows: [] as FaiRecord[],
  registration: ["QM","fai","First article inspection","QM03 - New Part Development (APQP / PPAP)","FAI*|id:FAI-:100;Material*|ref:mat;Tool trial|pick:T0,T1,T2;Characteristics|qty:20:80;OK|qty:18:80;NG|qty:0:6;CMM report|doc:CMM;Status|st:Pass,Fail,Pending",12,{}] as const
}
