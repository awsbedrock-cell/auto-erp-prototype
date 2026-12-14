import type { EntitySpec } from "../app/lib/validation"

export interface StockRecord {
  "material": string
  "plant": string
  "storage_loc": string
  "batch": string
  "unrestricted": number
  "quality": number
  "blocked": number
  "value": number
  "last_movement": string
  "age_days": number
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
  "plant": {
    "label": "Plant",
    "required": false
  },
  "storage_loc": {
    "label": "Storage loc",
    "required": false
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "unrestricted": {
    "label": "Unrestricted",
    "required": false,
    "type": "number",
    "min": 0
  },
  "quality": {
    "label": "Quality",
    "required": false,
    "type": "number",
    "min": 0
  },
  "blocked": {
    "label": "Blocked",
    "required": false,
    "type": "number",
    "min": 0
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "last_movement": {
    "label": "Last movement",
    "required": false,
    "type": "date"
  },
  "age_days": {
    "label": "Age (days)",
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
  key: "stock",
  validation,
  rows: [] as StockRecord[],
  registration: ["MM","stock","Stock by batch","MM06 - Inventory Management","Material*|ref:mat;Plant|plant;Storage loc|ref:sloc;Batch|txt;Unrestricted|qty;Quality|qty;Blocked|qty;Value ₹|money;Last movement|date;Age (days)|qty;Status|st:Active",0,{}] as const
}
