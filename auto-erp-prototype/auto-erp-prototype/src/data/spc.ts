import type { EntitySpec } from "../app/lib/validation"

export interface SpcRecord {
  "subgroup": string
  "material": string
  "characteristic": string
  "time": string
  "x1": number
  "x2": number
  "x3": number
  "x4": number
  "x5": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "subgroup": {
    "label": "Subgroup",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "characteristic": {
    "label": "Characteristic",
    "required": false
  },
  "time": {
    "label": "Time",
    "required": false
  },
  "x1": {
    "label": "x1",
    "required": false,
    "type": "number",
    "min": 0
  },
  "x2": {
    "label": "x2",
    "required": false,
    "type": "number",
    "min": 0
  },
  "x3": {
    "label": "x3",
    "required": false,
    "type": "number",
    "min": 0
  },
  "x4": {
    "label": "x4",
    "required": false,
    "type": "number",
    "min": 0
  },
  "x5": {
    "label": "x5",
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
  key: "spc",
  validation,
  rows: [] as SpcRecord[],
  registration: ["QM","spc","SPC subgroups","QM04 - In-Process Quality","Subgroup*|id:SG-:1;Material|ref:mat;Characteristic|pick:Hole diameter;Time|time;x1|num:7.92:8.08:3;x2|num:7.92:8.08:3;x3|num:7.92:8.08:3;x4|num:7.92:8.08:3;x5|num:7.92:8.08:3;Status|st:In control",0,{}] as const
}
