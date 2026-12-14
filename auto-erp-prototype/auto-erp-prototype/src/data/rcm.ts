import type { EntitySpec } from "../app/lib/validation"

export interface RcmRecord {
  "entry": string
  "type": string
  "base": number
  "tax": number
  "period": string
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
  "type": {
    "label": "Type",
    "required": false
  },
  "base": {
    "label": "Base ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "tax": {
    "label": "Tax ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "period": {
    "label": "Period",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "rcm",
  validation,
  rows: [] as RcmRecord[],
  registration: ["FI","rcm","RCM and ITC reversal","FI07 - Taxation","Entry*|id:RCM-:100;Type|pick:RCM – GTA freight,RCM – legal fees,Rule 37 reversal (180 days unpaid),Rule 42 common credit;Base ₹|money:10000:900000;Tax ₹|money:500:160000;Period|pick:Oct-26,Nov-26;Status|st:Posted,Draft",14,{}] as const
}
