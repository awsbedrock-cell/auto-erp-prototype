import type { EntitySpec } from "../app/lib/validation"

export interface MarginRecord {
  "customer": string
  "material": string
  "month": string
  "qty": number
  "revenue": number
  "cogs": number
  "gross_margin": number
  "gm": number
  "freight": number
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
  "material": {
    "label": "Material",
    "required": true
  },
  "month": {
    "label": "Month",
    "required": false
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "revenue": {
    "label": "Revenue ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "cogs": {
    "label": "COGS ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "gross_margin": {
    "label": "Gross margin ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "gm": {
    "label": "GM %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "freight": {
    "label": "Freight ₹",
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
  key: "margin",
  validation,
  rows: [] as MarginRecord[],
  registration: ["CO","margin","Margin analysis (OEM × part)","CO06 - Margin Analysis","Customer*|ref:cust;Material*|ref:mat;Month|pick:Sep-26,Oct-26,Nov-26;Qty|qty:1000:40000;Revenue ₹|money:200000:12000000;COGS ₹|money:150000:10000000;Gross margin ₹|money:20000:2500000;GM %|pct:8:28;Freight ₹|money:5000:200000;Status|st:Final",40,{}] as const
}
