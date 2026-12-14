import type { EntitySpec } from "../app/lib/validation"

export interface CocRecord {
  "coc": string
  "customer": string
  "delivery": string
  "material": string
  "batch": string
  "salt_spray_hrs": number
  "coating_m": number
  "issued": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "coc": {
    "label": "CoC",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "delivery": {
    "label": "Delivery",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "salt_spray_hrs": {
    "label": "Salt spray hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "coating_m": {
    "label": "Coating µm",
    "required": false,
    "type": "number",
    "min": 0
  },
  "issued": {
    "label": "Issued",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "coc",
  validation,
  rows: [] as CocRecord[],
  registration: ["QM","coc","Certificates of conformance","QM05 - Final Inspection and Dispatch","CoC*|id:COC-:3000;Customer|ref:cust;Delivery|txt;Material|ref:mat;Batch|txt;Salt spray hrs|qty:96:240;Coating µm|num:8:14:1;Issued|date:-20:0;Status|st:Issued",20,{}] as const
}
