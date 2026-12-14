import type { EntitySpec } from "../app/lib/validation"

export interface WipRecord {
  "order": string
  "material": string
  "status_at_close": string
  "wip": number
  "period": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "order": {
    "label": "Order",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "status_at_close": {
    "label": "Status at close",
    "required": false
  },
  "wip": {
    "label": "WIP ₹",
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
  key: "wip",
  validation,
  rows: [] as WipRecord[],
  registration: ["CO","wip","WIP at month end","CO04 - Cost Object Controlling","Order*|doc:PRD;Material|ref:mat;Status at close|pick:REL,PDLV;WIP ₹|money:5000:300000;Period|pick:Nov-26;Status|st:Posted",20,{}] as const
}
