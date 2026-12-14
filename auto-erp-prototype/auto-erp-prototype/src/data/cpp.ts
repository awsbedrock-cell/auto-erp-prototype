import type { EntitySpec } from "../app/lib/validation"

export interface CppRecord {
  "material": number
  "month": string
  "conversion": number
  "std": number
  "actual": number
  "actual_vs_std": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "material": {
    "label": "Material ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "month": {
    "label": "Month",
    "required": false
  },
  "conversion": {
    "label": "Conversion ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "std": {
    "label": "Std ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "actual": {
    "label": "Actual ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "actual_vs_std": {
    "label": "Actual vs std %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "cpp",
  validation,
  rows: [] as CppRecord[],
  registration: ["CO","cpp","Cost per piece and conversion cost","CO06 - Margin Analysis","Material*|ref:mat;Month|pick:Oct-26,Nov-26;Material ₹|money:20:450;Conversion ₹|money:5:180;Std ₹|money:30:650;Actual ₹|money:30:690;Actual vs std %|pct:94:112;Status|st:Final",24,{}] as const
}
