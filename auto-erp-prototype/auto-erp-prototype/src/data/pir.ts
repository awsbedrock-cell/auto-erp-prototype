import type { EntitySpec } from "../app/lib/validation"

export interface PirRecord {
  "info_record": string
  "vendor": string
  "material": string
  "net_price": number
  "price_unit": string
  "planned_delivery_days": number
  "min_order_qty": number
  "steel_linked": string
  "valid_to": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "info_record": {
    "label": "Info record",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "net_price": {
    "label": "Net price ₹",
    "required": true,
    "type": "money",
    "min": 0
  },
  "price_unit": {
    "label": "Price unit",
    "required": false
  },
  "planned_delivery_days": {
    "label": "Planned delivery days",
    "required": false,
    "type": "number",
    "min": 0
  },
  "min_order_qty": {
    "label": "Min. order qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "steel_linked": {
    "label": "Steel-linked",
    "required": false
  },
  "valid_to": {
    "label": "Valid to",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pir",
  validation,
  rows: [] as PirRecord[],
  registration: ["MM","pir","Purchase info records","MM01 - Material Master Data","Info record*|id:IR:5300000;Vendor*|ref:vend;Material*|ref:mat;Net price ₹*|money:1:500;Price unit|pick:1,100,1000;Planned delivery days|qty:2:30;Min. order qty|qty:100:10000;Steel-linked|bool:.5;Valid to|date:30:300;Status|st:Active",36,{}] as const
}
