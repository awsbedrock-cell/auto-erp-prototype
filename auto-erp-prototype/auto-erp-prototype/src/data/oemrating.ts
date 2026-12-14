import type { EntitySpec } from "../app/lib/validation"

export interface OemratingRecord {
  "customer": string
  "month": string
  "quality_score": number
  "delivery_score": number
  "overall": number
  "rating": string
  "ppm_reported": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "customer": {
    "label": "Customer",
    "required": true
  },
  "month": {
    "label": "Month",
    "required": false
  },
  "quality_score": {
    "label": "Quality score",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "delivery_score": {
    "label": "Delivery score",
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
  "rating": {
    "label": "Rating",
    "required": false
  },
  "ppm_reported": {
    "label": "PPM reported",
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
  key: "oemrating",
  validation,
  rows: [] as OemratingRecord[],
  registration: ["CRM","oemrating","OEM supplier rating","CR04 - Customer Service","Customer*|ref:cust;Month|pick:Sep-26,Oct-26,Nov-26;Quality score|pct:70:100;Delivery score|pct:70:100;Overall|pct:70:100;Rating|pick:Green,Yellow,Red;PPM reported|qty:0:250;Status|st:Received",24,{}] as const
}
