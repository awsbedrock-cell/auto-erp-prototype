import type { EntitySpec } from "../app/lib/validation"

export interface DeprunRecord {
  "run": string
  "period": string
  "assets": number
  "depreciation": number
  "errors": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "run": {
    "label": "Run",
    "required": true
  },
  "period": {
    "label": "Period",
    "required": false
  },
  "assets": {
    "label": "Assets",
    "required": false,
    "type": "number",
    "min": 0
  },
  "depreciation": {
    "label": "Depreciation ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "errors": {
    "label": "Errors",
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
  key: "deprun",
  validation,
  rows: [] as DeprunRecord[],
  registration: ["FI","deprun","Depreciation runs","FI06 - Asset Accounting","Run*|pick:Book (Companies Act),Income Tax;Period|pick:Sep-26,Oct-26,Nov-26;Assets|qty:200:400;Depreciation ₹|money:2000000:6000000;Errors|qty:0:2;Status|st:Posted,Test run",6,{}] as const
}
