import type { EntitySpec } from "../app/lib/validation"

export interface MlRecord {
  "material": string
  "period": string
  "standard": number
  "periodic_actual": number
  "price_diff": number
  "exchange_diff": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "material": {
    "label": "Material",
    "required": true
  },
  "period": {
    "label": "Period",
    "required": false
  },
  "standard": {
    "label": "Standard ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "periodic_actual": {
    "label": "Periodic actual ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "price_diff": {
    "label": "Price diff ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "exchange_diff": {
    "label": "Exchange diff ₹",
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
  key: "ml",
  validation,
  rows: [] as MlRecord[],
  registration: ["CO","ml","Material ledger (actual cost)","CO05 - Material Ledger","Material*|ref:mat;Period|pick:Nov-26;Standard ₹|money:20:700;Periodic actual ₹|money:20:720;Price diff ₹|money:-30000:90000;Exchange diff ₹|money:0:5000;Status|st:Closed,Open",20,{}] as const
}
