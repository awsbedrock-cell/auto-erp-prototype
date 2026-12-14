import type { EntitySpec } from "../app/lib/validation"

export interface CcbudgetRecord {
  "cost_centre": string
  "cost_element": string
  "plan_ytd": number
  "actual_ytd": number
  "variance": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "cost_centre": {
    "label": "Cost centre",
    "required": true
  },
  "cost_element": {
    "label": "Cost element",
    "required": false
  },
  "plan_ytd": {
    "label": "Plan YTD ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "actual_ytd": {
    "label": "Actual YTD ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "variance": {
    "label": "Variance %",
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
  key: "ccbudget",
  validation,
  rows: [] as CcbudgetRecord[],
  registration: ["CO","ccbudget","Cost centre plan vs actual","CO02 - Cost Centre Accounting","Cost centre*|ref:cc;Cost element|pick:Power,Consumables,Salaries,Contract labour,Repairs,Depreciation,Tool room consumables;Plan YTD ₹|money:200000:4000000;Actual YTD ₹|money:200000:4600000;Variance %|num:-15:22:1;Status|st:OK,Over budget",48,{}] as const
}
