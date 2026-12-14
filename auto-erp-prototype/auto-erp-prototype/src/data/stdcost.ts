import type { EntitySpec } from "../app/lib/validation"

export interface StdcostRecord {
  "material": string
  "costing_variant": string
  "material_cost": number
  "conversion": number
  "overhead": number
  "subcontract": number
  "total": number
  "valid_from": string
  "marked_released": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "material": {
    "label": "Material",
    "required": true
  },
  "costing_variant": {
    "label": "Costing variant",
    "required": false
  },
  "material_cost": {
    "label": "Material cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "conversion": {
    "label": "Conversion ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "overhead": {
    "label": "Overhead ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "subcontract": {
    "label": "Subcontract ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "total": {
    "label": "Total ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "valid_from": {
    "label": "Valid from",
    "required": false,
    "type": "date"
  },
  "marked_released": {
    "label": "Marked / released",
    "required": false
  }
}
export const entity = {
  key: "stdcost",
  validation,
  rows: [] as StdcostRecord[],
  registration: ["CO","stdcost","Standard cost estimates","CO03 - Product Costing","Material*|ref:mat;Costing variant|pick:PPC1 Standard;Material cost ₹|money:20:450;Conversion ₹|money:5:180;Overhead ₹|money:2:40;Subcontract ₹|money:0:20;Total ₹|money:30:700;Valid from|date:-250:-200;Marked / released|st:Released,Marked,Error",15,{}] as const
}
