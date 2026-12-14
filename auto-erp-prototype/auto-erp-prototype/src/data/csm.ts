import type { EntitySpec } from "../app/lib/validation"

export interface CsmRecord {
  "customer": string
  "material": string
  "received": number
  "consumed": number
  "balance": number
  "valuation": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "received": {
    "label": "Received",
    "required": false,
    "type": "number",
    "min": 0
  },
  "consumed": {
    "label": "Consumed",
    "required": false,
    "type": "number",
    "min": 0
  },
  "balance": {
    "label": "Balance",
    "required": false,
    "type": "number",
    "min": 0
  },
  "valuation": {
    "label": "Valuation",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "csm",
  validation,
  rows: [] as CsmRecord[],
  registration: ["MM","csm","Customer-supplied material (free issue)","MM06 - Inventory Management","Customer*|ref:cust;Material|pick:Bracket insert (Maruti supplied),Nut plate (Tata supplied),Bush (M&M supplied);Received|qty:500:5000;Consumed|qty:200:4500;Balance|qty:0:1000;Valuation|pick:Non-valuated;Status|st:Active",8,{}] as const
}
