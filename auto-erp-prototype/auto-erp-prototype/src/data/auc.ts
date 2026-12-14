import type { EntitySpec } from "../app/lib/validation"

export interface AucRecord {
  "auc": string
  "project": string
  "collected": number
  "settled_to_asset": string
  "settled": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "auc": {
    "label": "AUC",
    "required": true
  },
  "project": {
    "label": "Project",
    "required": false
  },
  "collected": {
    "label": "Collected ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "settled_to_asset": {
    "label": "Settled to asset",
    "required": false
  },
  "settled": {
    "label": "Settled ₹",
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
  key: "auc",
  validation,
  rows: [] as AucRecord[],
  registration: ["FI","auc","AUC settlement","FI06 - Asset Accounting","AUC*|ref:asset;Project|ref:proj;Collected ₹|money:500000:20000000;Settled to asset|doc:A;Settled ₹|money:0:20000000;Status|st:Settled,Open",8,{}] as const
}
