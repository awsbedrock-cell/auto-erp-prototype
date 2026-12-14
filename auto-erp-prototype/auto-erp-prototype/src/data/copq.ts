import type { EntitySpec } from "../app/lib/validation"

export interface CopqRecord {
  "month": string
  "category": string
  "amount": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "month": {
    "label": "Month",
    "required": true
  },
  "category": {
    "label": "Category",
    "required": false
  },
  "amount": {
    "label": "Amount ₹",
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
  key: "copq",
  validation,
  rows: [] as CopqRecord[],
  registration: ["QM","copq","Cost of poor quality","QM08 - Quality Reports","Month*|pick:Sep-26,Oct-26,Nov-26;Category|pick:Internal scrap,Rework,Customer rejection,Warranty,Sorting at OEM,Premium freight;Amount ₹|money:20000:400000;Status|st:Final",18,{}] as const
}
