import type { EntitySpec } from "../app/lib/validation"

export interface VratingRecord {
  "vendor": string
  "month": string
  "delivery_score": number
  "quality_score_ppm": number
  "price_score": number
  "response_score": number
  "overall": number
  "grade": string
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
  "month": {
    "label": "Month",
    "required": false
  },
  "delivery_score": {
    "label": "Delivery score",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "quality_score_ppm": {
    "label": "Quality score (PPM)",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "price_score": {
    "label": "Price score",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "response_score": {
    "label": "Response score",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "overall": {
    "label": "Overall",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "grade": {
    "label": "Grade",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "vrating",
  validation,
  rows: [] as VratingRecord[],
  registration: ["MM","vrating","Vendor performance rating","MM06 - Inventory Management","Vendor*|ref:vend;Month|pick:Sep-26,Oct-26,Nov-26;Delivery score|pct:70:100;Quality score (PPM)|pct:70:100;Price score|pct:70:100;Response score|pct:60:100;Overall|pct:65:98;Grade|pick:A,B,C;Status|st:Published,Draft",36,{}] as const
}
