import type { EntitySpec } from "../app/lib/validation"

export interface FxrevalRecord {
  "item": string
  "partner": string
  "currency": string
  "fc_amount": number
  "booked_rate": number
  "month_end_rate": number
  "gain_loss": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "item": {
    "label": "Item",
    "required": true
  },
  "partner": {
    "label": "Partner",
    "required": false
  },
  "currency": {
    "label": "Currency",
    "required": false
  },
  "fc_amount": {
    "label": "FC amount",
    "required": false,
    "type": "money",
    "min": 0
  },
  "booked_rate": {
    "label": "Booked rate",
    "required": false,
    "type": "number",
    "min": 0
  },
  "month_end_rate": {
    "label": "Month-end rate",
    "required": false,
    "type": "number",
    "min": 0
  },
  "gain_loss": {
    "label": "Gain/loss ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "fxreval",
  validation,
  rows: [] as FxrevalRecord[],
  registration: ["FI","fxreval","Foreign currency revaluation","FI08 - Period End Closing","Item*|doc:DOC;Partner|pick:EuroDrive (AR),Kobe Precision (AP),PCFC loan;Currency|pick:EUR,JPY,USD;FC amount|money:5000:200000;Booked rate|num:0.55:92:4;Month-end rate|num:0.55:93:4;Gain/loss ₹|money:-90000:90000;Status|st:Posted",6,{}] as const
}
