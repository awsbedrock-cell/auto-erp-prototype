import type { EntitySpec } from "../app/lib/validation"

export interface SchemeRecord {
  "scheme": string
  "description": string
  "customer_group": string
  "slab_from_qty": number
  "slab_to_qty": number
  "discount": number
  "valid_from": string
  "valid_to": string
  "accrued": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "scheme": {
    "label": "Scheme",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": false
  },
  "customer_group": {
    "label": "Customer group",
    "required": false
  },
  "slab_from_qty": {
    "label": "Slab from qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "slab_to_qty": {
    "label": "Slab to qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "discount": {
    "label": "Discount %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "valid_from": {
    "label": "Valid from",
    "required": false,
    "type": "date"
  },
  "valid_to": {
    "label": "Valid to",
    "required": false,
    "type": "date"
  },
  "accrued": {
    "label": "Accrued ₹",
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
  key: "scheme",
  validation,
  rows: [] as SchemeRecord[],
  registration: ["SD","scheme","Aftermarket schemes","SD03 - Other Order Types","Scheme*|id:SCH-:100;Description|pick:Diwali volume bonus,Quarterly target slab,New-dealer launch,Cash discount 2%;Customer group|pick:Aftermarket;Slab from qty|qty:500:2000;Slab to qty|qty:2000:10000;Discount %|pct:1:8;Valid from|date:-60:-10;Valid to|date:10:90;Accrued ₹|money:10000:300000;Status|st:Active,Expired",8,{}] as const
}
