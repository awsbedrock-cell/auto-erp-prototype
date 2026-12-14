import type { EntitySpec } from "../app/lib/validation"

export interface ClaimsRecord {
  "claim": string
  "distributor": string
  "scheme": string
  "claimed": number
  "validated": number
  "credit_note": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "claim": {
    "label": "Claim",
    "required": true
  },
  "distributor": {
    "label": "Distributor",
    "required": false
  },
  "scheme": {
    "label": "Scheme",
    "required": false
  },
  "claimed": {
    "label": "Claimed ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "validated": {
    "label": "Validated ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "credit_note": {
    "label": "Credit note",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "claims",
  validation,
  rows: [] as ClaimsRecord[],
  registration: ["CRM","claims","Distributor scheme claims","CR05 - Aftermarket (if applicable)","Claim*|id:DCL-:300;Distributor|ref:cust;Scheme|ref:scheme;Claimed ₹|money:5000:200000;Validated ₹|money:4000:200000;Credit note|doc:CN;Status|st:Approved,Pending,Rejected",12,{}] as const
}
