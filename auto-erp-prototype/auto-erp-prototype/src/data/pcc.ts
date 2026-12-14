import type { EntitySpec } from "../app/lib/validation"

export interface PccRecord {
  "order_pcc": string
  "material": string
  "target_cost": number
  "actual_cost": number
  "variance": number
  "variance_category": string
  "wip": number
  "settled": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "order_pcc": {
    "label": "Order / PCC",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "target_cost": {
    "label": "Target cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "actual_cost": {
    "label": "Actual cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "variance": {
    "label": "Variance ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "variance_category": {
    "label": "Variance category",
    "required": false
  },
  "wip": {
    "label": "WIP ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "settled": {
    "label": "Settled",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pcc",
  validation,
  rows: [] as PccRecord[],
  registration: ["CO","pcc","Product cost collectors / order costs","CO04 - Cost Object Controlling","Order / PCC*|doc:PRD;Material*|ref:mat;Target cost ₹|money:50000:900000;Actual cost ₹|money:50000:1000000;Variance ₹|money:-20000:90000;Variance category|pick:Input price,Quantity,Resource usage,Scrap,Lot size;WIP ₹|money:0:200000;Settled|bool:.7;Status|st:Settled,Open",40,{}] as const
}
