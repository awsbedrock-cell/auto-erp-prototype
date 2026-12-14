import type { EntitySpec } from "../app/lib/validation"

export interface ScrapsaleRecord {
  "scrap_sale": string
  "buyer": string
  "scrap_type": string
  "weighbridge_slip": string
  "net_weight_kg": number
  "rate_kg": number
  "taxable": number
  "tcs_1": number
  "advance_received": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "scrap_sale": {
    "label": "Scrap sale",
    "required": true
  },
  "buyer": {
    "label": "Buyer",
    "required": true
  },
  "scrap_type": {
    "label": "Scrap type",
    "required": false
  },
  "weighbridge_slip": {
    "label": "Weighbridge slip",
    "required": false
  },
  "net_weight_kg": {
    "label": "Net weight kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rate_kg": {
    "label": "Rate ₹/kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "taxable": {
    "label": "Taxable ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "tcs_1": {
    "label": "TCS 1%",
    "required": false,
    "type": "money",
    "min": 0
  },
  "advance_received": {
    "label": "Advance received",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "scrapsale",
  validation,
  rows: [] as ScrapsaleRecord[],
  registration: ["SD","scrapsale","Scrap sales","SD07 - Other Sales","Scrap sale*|id:SS-:400;Buyer*|ref:cust;Scrap type|pick:CRCA skeleton,HR scrap,Turning chips,Aluminium swarf,MS punching;Weighbridge slip|doc:WB;Net weight kg|qty:800:9000;Rate ₹/kg|num:28:120:2;Taxable ₹|money:30000:600000;TCS 1%|money:300:6000;Advance received|bool:.8;Status|st:Posted,Open",20,{}] as const
}
