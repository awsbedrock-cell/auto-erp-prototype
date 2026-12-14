import type { EntitySpec } from "../app/lib/validation"

export interface WarrantyRecord {
  "claim_no": string
  "customer": string
  "material": string
  "vehicle_vin": string
  "failure": string
  "claim": number
  "accepted": number
  "recover_from_vendor": string
  "recovered": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "claim_no": {
    "label": "Claim no",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "vehicle_vin": {
    "label": "Vehicle VIN",
    "required": false
  },
  "failure": {
    "label": "Failure",
    "required": false
  },
  "claim": {
    "label": "Claim ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "accepted": {
    "label": "Accepted ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "recover_from_vendor": {
    "label": "Recover from vendor",
    "required": false
  },
  "recovered": {
    "label": "Recovered ₹",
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
  key: "warranty",
  validation,
  rows: [] as WarrantyRecord[],
  registration: ["SD","warranty","Warranty claims from OEM","SD06 - Returns and Rejections","Claim no*|id:WC-:9000;Customer*|ref:cust;Material*|ref:mat;Vehicle VIN|txt;Failure|pick:Bracket crack,Rust,Weld failure,Noise;Claim ₹|money:5000:400000;Accepted ₹|money:0:300000;Recover from vendor|ref:vend;Recovered ₹|money:0:200000;Status|st:Open,Accepted,Rejected,Recovered",16,{}] as const
}
