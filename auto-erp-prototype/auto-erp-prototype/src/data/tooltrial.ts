import type { EntitySpec } from "../app/lib/validation"

export interface TooltrialRecord {
  "trial": string
  "project": string
  "die": string
  "date": string
  "parts_made": number
  "result": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "trial": {
    "label": "Trial",
    "required": false
  },
  "project": {
    "label": "Project",
    "required": false
  },
  "die": {
    "label": "Die",
    "required": false
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "parts_made": {
    "label": "Parts made",
    "required": false,
    "type": "number",
    "min": 0
  },
  "result": {
    "label": "Result",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "tooltrial",
  validation,
  rows: [] as TooltrialRecord[],
  registration: ["PS","tooltrial","Tool trials","PS03 - Project Execution","Trial*|id:TT-:200;Project|ref:proj;Die|txt;Trial|pick:T0,T1,T2,T3;Date|date:-90:10;Parts made|qty:20:300;Result|pick:OK,NG – rework die,Conditional;Status|st:Done,Planned",16,{}] as const
}
