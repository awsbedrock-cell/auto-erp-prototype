import type { EntitySpec } from "../app/lib/validation"

export interface ConsvendRecord {
  "vendor": string
  "material": string
  "stock_qty": number
  "withdrawn_this_month": number
  "settled": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "stock_qty": {
    "label": "Stock qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "withdrawn_this_month": {
    "label": "Withdrawn this month",
    "required": false,
    "type": "number",
    "min": 0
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
  key: "consvend",
  validation,
  rows: [] as ConsvendRecord[],
  registration: ["MM","consvend","Vendor consignment stock","MM06 - Inventory Management","Vendor*|ref:vend;Material*|ref:mat;Stock qty|qty:500:20000;Withdrawn this month|qty:100:10000;Settled ₹|money:0:500000;Status|st:Active",8,{}] as const
}
