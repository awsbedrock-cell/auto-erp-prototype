import type { EntitySpec } from "../app/lib/validation"

export interface JwpoRecord {
  "subcon_po": string
  "jobworker": string
  "operation": string
  "output_material": string
  "component": string
  "qty": number
  "rate_per_piece": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "subcon_po": {
    "label": "Subcon PO",
    "required": true
  },
  "jobworker": {
    "label": "Jobworker",
    "required": true
  },
  "operation": {
    "label": "Operation",
    "required": false
  },
  "output_material": {
    "label": "Output material",
    "required": false
  },
  "component": {
    "label": "Component",
    "required": false
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rate_per_piece": {
    "label": "Rate per piece ₹",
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
  key: "jwpo",
  validation,
  rows: [] as JwpoRecord[],
  registration: ["MM","jwpo","Subcontract POs (jobwork)","MM04 - Subcontracting / Jobwork","Subcon PO*|id:PO:4500070000;Jobworker*|ref:vend;Operation|pick:Zinc plating,Heat treatment,CED coating,CNC machining,Powder coating;Output material|ref:mat;Component|ref:mat;Qty|qty:1000:20000;Rate per piece ₹|num:1:25:2;Status|st:Open,Partial,Closed",20,{}] as const
}
