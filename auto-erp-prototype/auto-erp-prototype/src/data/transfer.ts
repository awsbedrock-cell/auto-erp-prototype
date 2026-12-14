import type { EntitySpec } from "../app/lib/validation"

export interface TransferRecord {
  "sto": string
  "from_plant": string
  "to_plant": string
  "material": string
  "qty": number
  "delivery_challan": string
  "e_way_bill": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "sto": {
    "label": "STO",
    "required": true
  },
  "from_plant": {
    "label": "From plant",
    "required": false
  },
  "to_plant": {
    "label": "To plant",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "delivery_challan": {
    "label": "Delivery challan",
    "required": false
  },
  "e_way_bill": {
    "label": "E-way bill",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "transfer",
  validation,
  rows: [] as TransferRecord[],
  registration: ["MM","transfer","Stock transfers (plant / store)","MM06 - Inventory Management","STO*|id:STO:4500900000;From plant|plant;To plant|plant;Material*|ref:mat;Qty|qty:100:5000;Delivery challan|doc:DC;E-way bill|doc:EWB;Status|st:In transit,Received",14,{}] as const
}
