import type { EntitySpec } from "../app/lib/validation"

export interface ClabourRecord {
  "bill": string
  "contractor": string
  "month": string
  "headcount": number
  "man_days": number
  "amount": number
  "pf_esi_proof": string
  "tds_194c": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "bill": {
    "label": "Bill",
    "required": true
  },
  "contractor": {
    "label": "Contractor",
    "required": false
  },
  "month": {
    "label": "Month",
    "required": false
  },
  "headcount": {
    "label": "Headcount",
    "required": false,
    "type": "number",
    "min": 0
  },
  "man_days": {
    "label": "Man-days",
    "required": false,
    "type": "number",
    "min": 0
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "pf_esi_proof": {
    "label": "PF/ESI proof",
    "required": false
  },
  "tds_194c": {
    "label": "TDS 194C ₹",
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
  key: "clabour",
  validation,
  rows: [] as ClabourRecord[],
  registration: ["FI","clabour","Contract labour bills","FI04 - General Ledger","Bill*|id:CLB-:300;Contractor|ref:vend;Month|pick:Oct-26,Nov-26;Headcount|qty:20:120;Man-days|qty:500:3000;Amount ₹|money:300000:1800000;PF/ESI proof|pick:Received,Pending;TDS 194C ₹|money:3000:36000;Status|st:Posted,On hold",10,{}] as const
}
