import type { EntitySpec } from "../app/lib/validation"

export interface PricechgRecord {
  "request": string
  "customer": string
  "material": string
  "old_rate": number
  "new_rate": number
  "effective_from_back_date": string
  "reason": string
  "retro_impact": number
  "approval": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "request": {
    "label": "Request",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "old_rate": {
    "label": "Old rate",
    "required": false,
    "type": "money",
    "min": 0
  },
  "new_rate": {
    "label": "New rate",
    "required": false,
    "type": "money",
    "min": 0
  },
  "effective_from_back_date": {
    "label": "Effective from (back date)",
    "required": false,
    "type": "date"
  },
  "reason": {
    "label": "Reason",
    "required": false
  },
  "retro_impact": {
    "label": "Retro impact ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "approval": {
    "label": "Approval",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pricechg",
  validation,
  rows: [] as PricechgRecord[],
  registration: ["SD","pricechg","Price change requests","SD01 - Sales Master Data","Request*|id:PCR-:2600;Customer*|ref:cust;Material*|ref:mat;Old rate|money:40:800;New rate|money:40:820;Effective from (back date)|date:-90:0;Reason|pick:Steel price revision,Annual price-down,ECN change,Packing change,Tool amortisation end;Retro impact ₹|money:10000:900000;Approval|st:Pending,Approved,Rejected;Status|st:Open,Closed",18,{}] as const
}
