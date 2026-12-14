import type { EntitySpec } from "../app/lib/validation"

export interface MillcertRecord {
  "mtc": string
  "vendor": string
  "heat_no": string
  "grade": string
  "c": number
  "mn": number
  "yield_mpa": number
  "uts_mpa": number
  "elongation": number
  "verified": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "mtc": {
    "label": "MTC",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": false
  },
  "heat_no": {
    "label": "Heat no",
    "required": false
  },
  "grade": {
    "label": "Grade",
    "required": false
  },
  "c": {
    "label": "C %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "mn": {
    "label": "Mn %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "yield_mpa": {
    "label": "Yield MPa",
    "required": false,
    "type": "number",
    "min": 0
  },
  "uts_mpa": {
    "label": "UTS MPa",
    "required": false,
    "type": "number",
    "min": 0
  },
  "elongation": {
    "label": "Elongation %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "verified": {
    "label": "Verified",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "millcert",
  validation,
  rows: [] as MillcertRecord[],
  registration: ["QM","millcert","Mill test certificates","QM02 - Incoming Quality","MTC*|id:MTC-:5000;Vendor|ref:vend;Heat no|doc:H;Grade|pick:IS 513 D,IS 513 DD,IS 2062 E250,EN8;C %|num:0.04:0.12:3;Mn %|num:0.2:0.6:2;Yield MPa|qty:180:300;UTS MPa|qty:270:420;Elongation %|pct:28:42;Verified|pick:Yes,No,Mismatch;Status|st:Verified,Pending,Mismatch",24,{}] as const
}
