import type { EntitySpec } from "../app/lib/validation"

export interface AgingRecord {
  "material": string
  "storage_loc": string
  "qty": number
  "value": number
  "last_issue": string
  "bucket": string
  "action": string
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
  "storage_loc": {
    "label": "Storage loc",
    "required": false
  },
  "qty": {
    "label": "Qty",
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
  "last_issue": {
    "label": "Last issue",
    "required": false,
    "type": "date"
  },
  "bucket": {
    "label": "Bucket",
    "required": false
  },
  "action": {
    "label": "Action",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "aging",
  validation,
  rows: [] as AgingRecord[],
  registration: ["MM","aging","Stock aging (non-moving)","MM06 - Inventory Management","Material*|ref:mat;Storage loc|ref:sloc;Qty|qty:10:9000;Value ₹|money:5000:2000000;Last issue|date:-400:-5;Bucket|pick:0-30,31-90,91-180,181-365,>365;Action|pick:—,Use in alternate part,Return to vendor,Scrap,Sell;Status|st:Active,Flagged",30,{}] as const
}
